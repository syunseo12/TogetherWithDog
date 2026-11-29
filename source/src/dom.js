// Small DOM binding for screen state. Existing nodes stay in place during updates
// so typing, scrolling, pointer capture, and animations keep working.
const svgNamespace = 'http://www.w3.org/2000/svg';
const fragment = Symbol('fragment');
const text = Symbol('text');
const attrNames = { className: 'class', htmlFor: 'for', tabIndex: 'tabindex' };
const dashedSvg = new Set('strokeWidth strokeLinecap strokeLinejoin strokeDasharray fillRule clipRule fillOpacity strokeOpacity paintOrder stopColor stopOpacity'.split(' '));
const managedProperties = new Set(['value', 'checked', 'selected', 'disabled', 'required', 'hidden', 'multiple', 'readOnly']);
let active;
let renderRoot;
let scheduled = false;
let pendingEffects = [];
let nextId = 0;

export function element(type, props, ...children) {
  props ??= {};
  return { type, key: props.key, props, children };
}

export { fragment };

export function mount(view, root) {
  renderRoot = () => {
    tree = patch(root, tree, view, null, false);
    const effects = pendingEffects;
    pendingEffects = [];
    for (const run of effects) run();
  };
  let tree;
  renderRoot();
}

function update() {
  if (scheduled) return;
  scheduled = true;
  queueMicrotask(() => {
    scheduled = false;
    renderRoot();
  });
}

function slot(initialize) {
  const index = active.cursor++;
  return active.slots[index] ??= initialize();
}

export function state(initial) {
  const owner = active;
  const record = slot(() => ({ value: typeof initial === 'function' ? initial() : initial }));
  return [record.value, (value) => {
    if (owner.disposed) return;
    const next = typeof value === 'function' ? value(record.value) : value;
    if (!Object.is(next, record.value)) {
      record.value = next;
      update();
    }
  }];
}

export function reference(initial) {
  return slot(() => ({ current: initial }));
}

export function uniqueId() {
  return slot(() => ({ value: 'dom-' + ++nextId })).value;
}

export function afterRender(callback, dependencies) {
  const owner = active;
  const record = slot(() => ({}));
  if (dependencies && record.dependencies?.length === dependencies.length &&
      dependencies.every((value, index) => Object.is(value, record.dependencies[index]))) return;
  record.dependencies = dependencies;
  pendingEffects.push(() => {
    if (owner.disposed) return;
    record.cleanup?.();
    record.cleanup = callback();
  });
}

export function createScope() {
  const scope = { value: undefined };
  scope.Provider = ({ value, children }) => {
    scope.value = value;
    return children;
  };
  return scope;
}

export function readScope(scope) {
  return scope.value;
}

function normalize(value) {
  if (Array.isArray(value)) return element(fragment, null, ...value);
  if (value == null || typeof value === 'boolean') return element(fragment, null);
  return typeof value === 'object' ? value : { type: text, props: {}, children: [], value: String(value) };
}

function first(node) {
  return node.child ? first(node.child) : node.dom;
}

function last(node) {
  return node.child ? last(node.child) : node.end ?? node.dom;
}

function dispose(node) {
  node.disposed = true;
  node.slots?.forEach((record) => record.cleanup?.());
  if (node.child) dispose(node.child);
  node.children?.forEach(dispose);
  if (node.props?.ref) node.props.ref.current = null;
}

function remove(node) {
  dispose(node);
  const end = last(node).nextSibling;
  let cursor = first(node);
  while (cursor !== end) {
    const next = cursor.nextSibling;
    cursor.remove();
    cursor = next;
  }
}

function patchChildren(parent, previous, values, start, end, svg) {
  const views = values.flat(Infinity).map(normalize);
  const keyed = new Map(previous.filter((item) => item.key != null).map((item) => [item.key, item]));
  const unkeyed = previous.filter((item) => item.key == null);
  const retained = new Set();
  let index = 0;
  let cursor = start ? start.nextSibling : parent.firstChild;
  const children = views.map((view) => {
    const old = view.key != null ? keyed.get(view.key) : unkeyed[index++];
    if (old && first(old) === cursor) cursor = last(old).nextSibling;
    const node = patch(parent, old, view, cursor ?? end, svg);
    if (old) retained.add(old);
    if (last(node).nextSibling !== cursor) {
      const nodes = [];
      const lastNode = last(node);
      for (let item = first(node); item; item = item.nextSibling) {
        nodes.push(item);
        if (item === lastNode) break;
      }
      for (const item of nodes) parent.insertBefore(item, cursor ?? end);
    }
    return node;
  });
  for (const old of previous) if (!retained.has(old)) remove(old);
  return children;
}

function patch(parent, old, value, before, svg) {
  const view = normalize(value);
  if (old && (old.type !== view.type || old.key !== view.key)) {
    const replacePosition = first(old);
    const next = patch(parent, null, view, replacePosition, svg);
    remove(old);
    return next;
  }
  const node = old ?? { type: view.type, key: view.key };
  if (typeof view.type === 'function') {
    node.slots ??= [];
    node.cursor = 0;
    const previousOwner = active;
    active = node;
    let result;
    try {
      result = view.type({ ...view.props, children: view.children });
    } finally {
      active = previousOwner;
    }
    node.child = patch(parent, node.child, result, before, svg);
    return node;
  }
  if (view.type === fragment) {
    if (!old) {
      node.dom = parent.insertBefore(document.createComment(''), before);
      node.end = parent.insertBefore(document.createComment(''), before);
    }
    node.children = patchChildren(parent, node.children ?? [], view.children, node.dom, node.end, svg);
    return node;
  }
  if (view.type === text) {
    if (!old) node.dom = parent.insertBefore(document.createTextNode(view.value), before);
    else if (node.dom.data !== view.value) node.dom.data = view.value;
    return node;
  }
  svg ||= view.type === 'svg';
  if (!old) {
    node.dom = svg ? document.createElementNS(svgNamespace, view.type) : document.createElement(view.type);
    parent.insertBefore(node.dom, before);
  }
  const oldProps = node.props ?? {};
  for (const name of new Set([...Object.keys(oldProps), ...Object.keys(view.props)])) {
    if (name === 'value' && !svg && 'value' in node.dom) continue;
    if (oldProps[name] !== view.props[name]) setProperty(node.dom, name, oldProps[name], view.props[name], svg);
  }
  node.children = patchChildren(node.dom, node.children ?? [], view.children, null, null, svg && view.type !== 'foreignObject');
  if (!svg && 'value' in node.dom && view.props.value != null && node.dom.value !== String(view.props.value)) {
    node.dom.value = view.props.value;
  }
  node.props = view.props;
  return node;
}

function setProperty(dom, name, oldValue, value, svg) {
  if (name === 'key') return;
  if (name === 'ref') {
    if (oldValue) oldValue.current = null;
    if (value) value.current = dom;
    return;
  }
  if (name.startsWith('on')) {
    const textInput = dom.localName === 'textarea' || (dom.localName === 'input' && !['checkbox', 'radio', 'file'].includes(dom.type));
    const event = name === 'onChange' && textInput ? 'input' : name.slice(2).toLowerCase();
    if (oldValue) dom.removeEventListener(event, oldValue);
    if (value) dom.addEventListener(event, value);
    return;
  }
  if (name === 'style') {
    for (const property of Object.keys(oldValue ?? {})) if (!(property in (value ?? {}))) dom.style[property] = '';
    Object.assign(dom.style, value);
    return;
  }
  if (!svg && managedProperties.has(name) && name in dom) {
    dom[name] = name === 'value' ? value ?? '' : Boolean(value);
    return;
  }
  const attribute = attrNames[name] ?? (svg && dashedSvg.has(name)
    ? name.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase()) : name);
  if (value == null || (value === false && !name.startsWith('aria-') && !name.startsWith('data-'))) {
    dom.removeAttribute(attribute);
  } else {
    dom.setAttribute(attribute, value === true && !name.startsWith('aria-') && !name.startsWith('data-') ? '' : String(value));
  }
}
