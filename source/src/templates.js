import { element } from './dom.js';

const tagNames = { clippath: 'clipPath' };
const attrNames = { viewbox: 'viewBox', preserveaspectratio: 'preserveAspectRatio', readonly: 'readOnly' };
const booleanAttributes = new Set(['checked', 'disabled', 'hidden', 'multiple', 'readOnly', 'required', 'selected']);

function readTemplate(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (node.data.trim()) return () => node.data;
    return null;
  }
  if (node.nodeType === Node.COMMENT_NODE) {
    const slot = /^slot:(\d+)$/.exec(node.data);
    return slot ? (values) => values[Number(slot[1])] : null;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return null;

  const properties = {};
  for (const attribute of node.attributes) {
    if (attribute.name === 'data-bind') continue;
    const name = attrNames[attribute.name] ?? attribute.name;
    properties[name] = booleanAttributes.has(name) ? true : attribute.value;
  }

  const index = node.getAttribute('data-bind');
  const tag = tagNames[node.localName] ?? node.localName;
  const children = Array.from(node.childNodes, readTemplate).filter(Boolean);

  return (values) => element(
    tag,
    index === null ? properties : { ...properties, ...values[Number(index)] },
    ...children.map((child) => child(values)),
  );
}

// Load the HTML once. JavaScript supplies event handlers, values and repeated rows.
export function prepareTemplates(markup) {
  const documentFragment = document.createElement('template');
  documentFragment.innerHTML = markup;
  const templates = new Map();
  for (const template of documentFragment.content.querySelectorAll('template')) {
    const root = template.content.firstElementChild;
    if (root) templates.set(template.id, readTemplate(root));
  }
  return (name, values = []) => {
    const render = templates.get(name);
    if (!render) throw new Error('Unknown HTML template: ' + name);
    return render(values);
  };
}
