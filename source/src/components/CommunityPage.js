import templateMarkup from '@/templates/CommunityPage.html?raw';
import { prepareTemplates } from '@/templates.js';
import { element, fragment } from '@/dom';
import { afterRender, reference, state } from '@/dom';
import { GripVertical, MessageCircle, PencilLine, X } from '@/icons';
import { dogParts } from '@/data/dogParts';
import { categories, commentTable, loadBoard, postCategory, postKey } from '@/lib/community';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
const view = prepareTemplates(templateMarkup);
const dateLabel = (date) => date ? new Date(date).toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul' }) : '';
const emptyDraft = { title: '', content: '', category: '일상·사진', body_part: '', image_url: '', anonymous: false };
const partOptions = Object.values(dogParts).map((part) => view("option-1", [
    { key: part.id, value: part.id },
    part.label,
]));
export default function CommunityPage({ initialPart, initialPost, startWriting, onRegister }) {
    const { user, nickname, loading: authLoading } = useAuth();
    const [posts, setPosts] = state([]);
    const [loading, setLoading] = state(true);
    const [loadError, setLoadError] = state(false);
    const [writable, setWritable] = state(false);
    const [category, setCategory] = state('');
    const [part, setPart] = state(initialPart);
    const [search, setSearch] = state('');
    const [selected, setSelected] = state(initialPost);
    const [editing, setEditing] = state(null);
    const [composing, setComposing] = state(startWriting);
    const [draft, setDraft] = state({ ...emptyDraft, ...initialPart && { body_part: initialPart, category: '건강·돌봄' } });
    const [file, setFile] = state(null);
    const [saving, setSaving] = state(false);
    const [message, setMessage] = state('');
    const [panelWidth, setPanelWidth] = state();
    const [isResizing, setIsResizing] = state(false);
    const boardRef = reference(null);
    const drag = reference(null);
    function stopResize() {
        drag.current = null;
        setIsResizing(false);
    }
    function closeComments() {
        stopResize();
        setSelected('');
        setPanelWidth(undefined);
    }
    function startResize(event) {
        if (event.button !== 0)
            return;
        const panel = document.getElementById('community-comments');
        if (!panel)
            return;
        drag.current = { x: event.clientX, width: panel.getBoundingClientRect().width };
        event.currentTarget.setPointerCapture(event.pointerId);
        setIsResizing(true);
    }
    function resizePanel(event) {
        if (!drag.current || !boardRef.current || window.matchMedia('(max-width: 760px)').matches)
            return;
        const width = drag.current.width - (event.clientX - drag.current.x);
        setPanelWidth(Math.max(235, Math.min(width, boardRef.current.clientWidth - 320)));
    }
    function endResize(event) {
        const start = drag.current;
        stopResize();
        if (!start)
            return;
        const delta = event.clientX - start.x;
        if (delta >= 70 && (window.matchMedia('(max-width: 760px)').matches || start.width - delta < 235)) {
            closeComments();
        }
    }
    async function refresh() {
        setLoading(true);
        const result = await loadBoard();
        setPosts(result.posts);
        setLoadError(result.error);
        setWritable(result.writable);
        setLoading(false);
    }
    afterRender(() => { void refresh(); }, []);
    const searchText = search.trim().toLowerCase();
    const visible = posts.filter((post) => (!category || postCategory(post) === category) && (!part || post.body_part === part) &&
        (!searchText || [post.title, post.content, post.nickname].some((value) => value?.toLowerCase().includes(searchText))));
    const selectedPost = visible.find((post) => postKey(post) === selected);
    function openEditor(post) {
        setMessage('');
        setFile(null);
        setEditing(post ?? null);
        setDraft(post ? {
            title: post.title ?? '', content: post.content, category: postCategory(post), body_part: post.body_part ?? '',
            image_url: post.image_url ?? '', anonymous: post.nickname === '익명 견주',
        } : { ...emptyDraft, category: category || (part ? '건강·돌봄' : '일상·사진'), body_part: part });
        setComposing(true);
    }
    async function savePost(event) {
        event.preventDefault();
        if (!user || saving || !draft.title.trim() || !draft.content.trim())
            return;
        setSaving(true);
        setMessage('');
        let uploadedPath = null;
        try {
            if (!writable) {
                const common = { nickname: draft.anonymous ? '익명 견주' : nickname || '함께하개 회원', content: draft.content.trim() };
                const source = draft.body_part ? 'community_posts' : 'feed_posts';
                const result = await supabase.from(source).insert(draft.body_part
                    ? { ...common, title: draft.title.trim(), body_part: draft.body_part }
                    : { ...common, content: draft.title.trim() + '\n\n' + common.content, image_url: draft.image_url.trim() || null })
                    .select('id').single();
                if (result.error || !result.data)
                    throw new Error('게시글을 저장하지 못했어요. 다시 시도해 주세요.');
                setSelected(source + ':' + result.data.id);
                setCategory('');
                setPart('');
                setSearch('');
                setComposing(false);
                await refresh();
                return;
            }
            let imageUrl = draft.image_url.trim() || null;
            if (file) {
                const extension = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' }[file.type];
                if (!extension || file.size > 5 * 1024 * 1024)
                    throw new Error('5MB 이하의 JPG, PNG, WebP, GIF 사진을 선택해 주세요.');
                const path = user.id + '/' + crypto.randomUUID() + '.' + extension;
                const upload = await supabase.storage.from('community-images').upload(path, file);
                if (upload.error)
                    throw new Error('사진을 올리지 못했어요. 잠시 후 다시 시도해 주세요.');
                uploadedPath = path;
                imageUrl = supabase.storage.from('community-images').getPublicUrl(path).data.publicUrl;
            }
            const values = {
                title: draft.title.trim(), content: draft.content.trim(), category: draft.category, body_part: draft.body_part || null,
                image_url: imageUrl, nickname: draft.anonymous ? '익명 견주' : nickname || '함께하개 회원',
            };
            const query = editing
                ? supabase.from('feed_posts').update(values).eq('id', editing.id).eq('user_id', user.id)
                : supabase.from('feed_posts').insert({ ...values, user_id: user.id });
            const { data, error } = await query.select('id').single();
            if (error || !data)
                throw new Error('게시글을 저장하지 못했어요. 다시 시도해 주세요.');
            uploadedPath = null;
            setSelected('feed_posts:' + data.id);
            setCategory('');
            setPart('');
            setSearch('');
            setComposing(false);
            await refresh();
        }
        catch (error) {
            if (uploadedPath)
                await supabase.storage.from('community-images').remove([uploadedPath]);
            setMessage(error instanceof Error ? error.message : '저장 중 오류가 발생했어요.');
        }
        finally {
            setSaving(false);
        }
    }
    async function deletePost(post) {
        if (!user || post.user_id !== user.id || !window.confirm('이 게시글을 삭제할까요?'))
            return;
        const result = await supabase.from('feed_posts').delete().eq('id', post.id).eq('user_id', user.id).select('id').single();
        if (result.error) {
            setMessage('게시글을 삭제하지 못했어요.');
            return;
        }
        setSelected('');
        await refresh();
    }
    return (view("main-2", [
    { onClick: () => openEditor() },
    element(PencilLine, { size: 17 }),
    composing && view("section-3", [
    editing ? '게시글 수정' : '새 게시글',
    { disabled: saving, onClick: () => { setComposing(false); setMessage(''); } },
    authLoading ? view("p-4") : !user ? view("div-5", [
    { onClick: onRegister },
]) : loading ? view("p-6") :
                view("form-7", [
    { onSubmit: savePost },
    { value: draft.title, onChange: (event) => setDraft({ ...draft, title: event.target.value }) },
    !writable && view("p-8"),
    writable && view("label-9", [
    { value: draft.category, onChange: (event) => setDraft({ ...draft, category: event.target.value }) },
    categories.map((item) => view("option-10", [
    { key: item },
    item,
])),
]),
    { value: draft.body_part, onChange: (event) => setDraft({ ...draft, body_part: event.target.value }) },
    partOptions,
    { value: draft.content, onChange: (event) => setDraft({ ...draft, content: event.target.value }) },
    writable && view("label-11", [
    { onChange: (event) => setFile(event.target.files?.[0] ?? null) },
]),
    (writable || !draft.body_part) && view("label-12", [
    { value: draft.image_url, onChange: (event) => setDraft({ ...draft, image_url: event.target.value }) },
]),
    { checked: draft.anonymous, onChange: (event) => setDraft({ ...draft, anonymous: event.target.checked }) },
    { disabled: saving },
    saving ? '저장 중…' : '저장하기',
]),
]),
    message && view("p-13", [
    message,
]),
    { value: category, onChange: (event) => setCategory(event.target.value) },
    categories.map((item) => view("option-14", [
    { key: item },
    item,
])),
    { value: part, onChange: (event) => setPart(event.target.value) },
    partOptions,
    { value: search, onChange: (event) => setSearch(event.target.value) },
    loadError && view("p-15", [
    { onClick: refresh },
]),
    loading ? view("p-16") : visible.length === 0 ? view("p-17", [
    loadError ? '현재 표시할 수 있는 글이 없어요.' : '조건에 맞는 게시글이 없어요.',
]) :
            view("div-18", [
    { ref: boardRef, className: `community-board${selectedPost ? ' has-comments' : ''}${isResizing ? ' is-resizing' : ''}`, style: selectedPost && panelWidth ? { gridTemplateColumns: `minmax(0, 1fr) minmax(0, min(${panelWidth}px, 65%))` } : undefined },
    visible.map((post) => {
                    const key = postKey(post);
                    const expanded = selectedPost === post;
                    return view("article-19", [
    { className: `community-post${expanded ? ' is-selected' : ''}`, key: key },
    { "aria-expanded": expanded, "aria-controls": expanded ? 'community-comments' : undefined, onClick: () => expanded ? closeComments() : setSelected(key) },
    post.nickname.slice(0, 1),
    post.nickname,
    dateLabel(post.created_at),
    postCategory(post),
    post.body_part && dogParts[post.body_part] && view("span-20", [
    dogParts[post.body_part].label,
]),
    post.title && view("strong-21", [
    post.title,
]),
    post.content,
    post.image_url && /^https?:\/\//i.test(post.image_url) && view("img-22", [
    { src: post.image_url },
]),
    element(MessageCircle, { size: 19, "aria-hidden": "true" }),
    expanded ? '댓글 닫기' : '댓글 보기',
    user && post.user_id === user.id && view("div-23", [
    { onClick: () => openEditor(post) },
    { onClick: () => void deletePost(post) },
]),
]);
                }),
    selectedPost && view("aside-24", [
    { className: `community-panel-handle${isResizing ? ' is-resizing' : ''}`, onPointerDown: startResize, onPointerMove: resizePanel, onPointerUp: endResize, onPointerCancel: stopResize, onLostPointerCapture: stopResize, onClick: (event) => { if (event.detail === 0)
                            closeComments(); } },
    element(GripVertical, { size: 18, "aria-hidden": "true" }),
    element(MessageCircle, { size: 20, "aria-hidden": "true" }),
    { onClick: closeComments },
    element(X, { size: 20, "aria-hidden": "true" }),
    selectedPost.title || selectedPost.content,
    element(Comments, { key: postKey(selectedPost), post: selectedPost, onRegister: onRegister }),
]),
]),
]));
}
function Comments({ post, onRegister }) {
    const { user, nickname } = useAuth();
    const [comments, setComments] = state(null);
    const [error, setError] = state('');
    const [content, setContent] = state('');
    const [replyTo, setReplyTo] = state(null);
    const commentInput = reference(null);
    const [saving, setSaving] = state(false);
    const table = commentTable(post);
    afterRender(() => {
        let active = true;
        async function fetchComments() {
            const result = await supabase.from(table).select('id,nickname,content').eq('post_id', post.id).order('created_at');
            if (active) {
                setComments(result.data ?? []);
                if (result.error)
                    setError('댓글을 불러오지 못했어요.');
            }
        }
        void fetchComments();
        return () => { active = false; };
    }, [post.id, table]);
    async function submit(event) {
        event.preventDefault();
        if (!user || !content.trim() || saving)
            return;
        setSaving(true);
        setError('');
        const draft = {
            id: crypto.randomUUID(),
            post_id: post.id,
            nickname: nickname || '함께하개 회원',
            content: replyTo ? '[reply:' + replyTo.id + ']\n' + content.trim() : content.trim(),
        };
        setComments((previous) => [...(previous ?? []), { ...draft, pending: true }]);
        try {
            let result = await supabase.from(table)
                .insert({ ...draft, user_id: user.id })
                .select('id,nickname,content').single();
            if (result.error?.code === '42703' || result.error?.code === 'PGRST204') {
                result = await supabase.from(table).insert(draft).select('id,nickname,content').single();
            }
            if (result.error || !result.data) throw result.error ?? new Error('Missing saved comment');
            setComments((previous) => previous.map((comment) => comment.id === draft.id ? result.data : comment));
            setContent('');
            setReplyTo(null);
        } catch {
            setComments((previous) => previous.filter((comment) => comment.id !== draft.id));
            setError(replyTo ? '답글을 저장하지 못했어요. 다시 등록해 주세요.' : '댓글을 저장하지 못했어요. 다시 등록해 주세요.');
        } finally {
            setSaving(false);
        }
    }
    // The existing comment tables share the same text schema. Encode only the
    // parent UUID in the stored text, and resolve it within this post's comments.
    const entries = (comments ?? []).map((comment) => {
        const link = /^\[reply:([a-f0-9-]{36})\]\n/i.exec(comment.content);
        return { ...comment, parent: link?.[1], text: link ? comment.content.slice(link[0].length) : comment.content };
    });
    const roots = entries.filter((comment) => !comment.parent || !entries.some((candidate) => candidate.id === comment.parent && !candidate.parent));
    const rootIds = new Set(roots.map((comment) => comment.id));
    return view("div-25", [
    comments === null ? view("p-26") : comments.length === 0 && !error ? view("p-27") : roots.map((comment) => view("div-28", [
    { key: comment.id },
    comment.nickname,
    comment.pending ? comment.text + ' · 등록 중…' : comment.text,
    { "aria-label": comment.nickname + ' 댓글에 답글', onClick: () => {
                    if (!user) {
                        onRegister();
                        return;
                    }
                    setReplyTo(comment);
                    commentInput.current?.focus();
                } },
    entries.filter((reply) => reply.parent === comment.id && !rootIds.has(reply.id)).map((reply) => view("p-29", [
    { key: reply.id },
    reply.nickname,
    reply.pending ? reply.text + ' · 등록 중…' : reply.text,
])),
])),
    error && view("p-30", [
    error,
]),
    !user ? view("button-31", [
    { onClick: onRegister },
]) :
            element(fragment, null,
                replyTo && view("div-32", [
    replyTo.nickname,
    { onClick: () => setReplyTo(null) },
]),
                view("form-33", [
    { onSubmit: submit },
    { ref: commentInput, "aria-label": replyTo ? '답글 내용' : '댓글 내용', value: content, onChange: (event) => setContent(event.target.value) },
    { disabled: !comments || saving || !content.trim() },
    replyTo ? '답글 등록' : '등록',
])),
]);
}
