import templateMarkup from '@/templates/CommunityPosts.html?raw';
import { prepareTemplates } from '@/templates.js';
import { element } from '@/dom';
import { afterRender, state } from '@/dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { MessageCircle, Trash2, Send, X, ChevronDown, ChevronUp, EyeOff } from '@/icons';
const view = prepareTemplates(templateMarkup);
export default function CommunityPosts({ bodyPart, partLabel, isWriteOpen, onCloseWrite }) {
    const { nickname: userNickname } = useAuth();
    const [posts, setPosts] = state([]);
    const [loading, setLoading] = state(true);
    const [isAnonymous, setIsAnonymous] = state(false);
    const [title, setTitle] = state('');
    const [content, setContent] = state('');
    const [submitting, setSubmitting] = state(false);
    const [error, setError] = state(null);
    const activeNickname = isAnonymous ? '익명 견주' : (userNickname || '익명 견주');
    // Expanded post id (for showing comments)
    const [expandedPostId, setExpandedPostId] = state(null);
    // Comments state keyed by post id
    const [commentsByPost, setCommentsByPost] = state({});
    const [commentInputByPost, setCommentInputByPost] = state({});
    const [commentsLoading, setCommentsLoading] = state(false);
    afterRender(() => {
        loadPosts();
        setExpandedPostId(null);
    }, [bodyPart]);
    async function loadPosts() {
        setLoading(true);
        const { data, error } = await supabase
            .from('community_posts')
            .select('id, nickname, body_part, title, content, created_at')
            .eq('body_part', bodyPart)
            .order('created_at', { ascending: false });
        if (error) {
            setError('게시글을 불러오지 못했습니다.');
        }
        else {
            setPosts(data || []);
            setError(null);
        }
        setLoading(false);
    }
    async function loadComments(postId) {
        setCommentsLoading(true);
        const { data, error } = await supabase
            .from('community_post_comments')
            .select('id, post_id, nickname, content, created_at')
            .eq('post_id', postId)
            .order('created_at', { ascending: true });
        if (!error) {
            setCommentsByPost((prev) => ({ ...prev, [postId]: data || [] }));
        }
        setCommentsLoading(false);
    }
    function toggleComments(postId) {
        if (expandedPostId === postId) {
            setExpandedPostId(null);
        }
        else {
            setExpandedPostId(postId);
            if (!commentsByPost[postId]) {
                loadComments(postId);
            }
        }
    }
    async function handleSubmit(e) {
        e.preventDefault();
        if (!title.trim() || !content.trim())
            return;
        setSubmitting(true);
        const { data, error } = await supabase
            .from('community_posts')
            .insert({
            nickname: activeNickname,
            body_part: bodyPart,
            title: title.trim(),
            content: content.trim(),
        })
            .select('id, nickname, body_part, title, content, created_at')
            .single();
        if (error) {
            setError('게시글 작성에 실패했습니다. 다시 시도해주세요.');
        }
        else if (data) {
            setPosts([data, ...posts]);
            setTitle('');
            setContent('');
            onCloseWrite();
        }
        setSubmitting(false);
    }
    async function handleDeletePost(id) {
        const { error } = await supabase.from('community_posts').delete().eq('id', id);
        if (!error) {
            setPosts(posts.filter((p) => p.id !== id));
            setCommentsByPost((prev) => {
                const next = { ...prev };
                delete next[id];
                return next;
            });
            if (expandedPostId === id)
                setExpandedPostId(null);
        }
    }
    async function handleCommentSubmit(e, postId) {
        e.preventDefault();
        const input = commentInputByPost[postId];
        if (!input?.content?.trim())
            return;
        const commentNick = input.anonymous ? '익명 견주' : (userNickname || '익명 견주');
        const { data, error } = await supabase
            .from('community_post_comments')
            .insert({
            post_id: postId,
            nickname: commentNick,
            content: input.content.trim(),
        })
            .select('id, post_id, nickname, content, created_at')
            .single();
        if (!error && data) {
            setCommentsByPost((prev) => ({
                ...prev,
                [postId]: [...(prev[postId] || []), data],
            }));
            setCommentInputByPost((prev) => ({
                ...prev,
                [postId]: { ...prev[postId], content: '' },
            }));
        }
    }
    async function handleDeleteComment(postId, commentId) {
        const { error } = await supabase.from('community_post_comments').delete().eq('id', commentId);
        if (!error) {
            setCommentsByPost((prev) => ({
                ...prev,
                [postId]: (prev[postId] || []).filter((c) => c.id !== commentId),
            }));
        }
    }
    function formatDate(dateStr) {
        const date = new Date(dateStr);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMin = Math.floor(diffMs / 60000);
        const diffHour = Math.floor(diffMin / 60);
        const diffDay = Math.floor(diffHour / 24);
        if (diffMin < 1)
            return '방금 전';
        if (diffMin < 60)
            return `${diffMin}분 전`;
        if (diffHour < 24)
            return `${diffHour}시간 전`;
        if (diffDay < 7)
            return `${diffDay}일 전`;
        return date.toLocaleDateString('ko-KR');
    }
    function updateCommentInput(postId, field, value) {
        setCommentInputByPost((prev) => ({
            ...prev,
            [postId]: {
                nickname: prev[postId]?.nickname ?? '',
                content: prev[postId]?.content ?? '',
                anonymous: prev[postId]?.anonymous ?? false,
                [field]: value,
            },
        }));
    }
    return (view("div-1", [
    element(MessageCircle, { className: "w-7 h-7 text-white" }),
    partLabel,
    loading ? (view("div-2")) : error ? (view("div-3", [
    error,
    { onClick: loadPosts },
])) : posts.length === 0 ? (view("div-4")) : (view("div-5", [
    posts.map((post) => {
            const isExpanded = expandedPostId === post.id;
            const comments = commentsByPost[post.id] || [];
            return (view("div-6", [
    { key: post.id },
    post.nickname.charAt(0),
    post.nickname,
    formatDate(post.created_at),
    { onClick: () => handleDeletePost(post.id) },
    element(Trash2, { className: "w-4 h-4" }),
    post.title,
    post.content,
    { onClick: () => toggleComments(post.id) },
    element(MessageCircle, { className: "w-3.5 h-3.5" }),
    isExpanded ? '댓글 숨기기' : `댓글 ${comments.length > 0 ? comments.length : '보기'}`,
    isExpanded ? element(ChevronUp, { className: "w-3.5 h-3.5" }) : element(ChevronDown, { className: "w-3.5 h-3.5" }),
    isExpanded && (view("div-7", [
    commentsLoading ? (view("div-8")) : comments.length === 0 ? (view("p-9")) : (comments.map((comment) => (view("div-10", [
    { key: comment.id },
    comment.nickname.charAt(0),
    comment.nickname,
    formatDate(comment.created_at),
    comment.content,
    { onClick: () => handleDeleteComment(post.id, comment.id) },
    element(Trash2, { className: "w-3.5 h-3.5" }),
])))),
    { onSubmit: (e) => handleCommentSubmit(e, post.id) },
    (commentInputByPost[post.id]?.anonymous ?? false) ? '익명 견주' : (userNickname || '익명 견주'),
    { onClick: () => updateCommentInput(post.id, 'anonymous', !(commentInputByPost[post.id]?.anonymous ?? false)), className: `text-xs font-semibold px-2 py-0.5 rounded-full transition-colors flex items-center gap-1 ${(commentInputByPost[post.id]?.anonymous ?? false)
                                    ? 'bg-gray-200 text-gray-600'
                                    : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'}` },
    element(EyeOff, { className: "w-3 h-3" }),
    (commentInputByPost[post.id]?.anonymous ?? false) ? '익명 중' : '익명',
    { value: commentInputByPost[post.id]?.content || '', onChange: (e) => updateCommentInput(post.id, 'content', e.target.value) },
    { disabled: !commentInputByPost[post.id]?.content?.trim() },
    element(Send, { className: "w-3.5 h-3.5" }),
])),
]));
        }),
])),
    isWriteOpen && (view("div-11", [
    { onClick: onCloseWrite },
    { onClick: (e) => e.stopPropagation() },
    partLabel,
    { onClick: onCloseWrite },
    element(X, { className: "w-5 h-5" }),
    { onSubmit: handleSubmit },
    { className: `flex-1 px-4 py-2.5 rounded-xl border text-sm ${isAnonymous
                                    ? 'border-gray-200 bg-gray-50 text-gray-400 italic'
                                    : 'border-emerald-200 bg-emerald-50/50 text-gray-800 font-semibold'}` },
    isAnonymous ? '익명 견주' : (userNickname || '닉네임 미설정'),
    { onClick: () => setIsAnonymous(!isAnonymous), className: `px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-1.5 flex-shrink-0 ${isAnonymous
                                    ? 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                                    : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'}` },
    element(EyeOff, { className: "w-4 h-4" }),
    isAnonymous ? '익명 중' : '익명',
    userNickname
                            ? '로그인한 닉네임으로 자동 등록돼요. 익명을 누르면 익명으로 올라가요.'
                            : '닉네임은 등록하개에서 설정할 수 있어요. 지금은 익명으로 올라가요.',
    { value: title, onChange: (e) => setTitle(e.target.value) },
    { value: content, onChange: (e) => setContent(e.target.value), placeholder: `${partLabel}에 대한 경험이나 꿀팁을 나눠주세요!` },
    content.length,
    error && (view("div-12", [
    error,
])),
    { disabled: submitting || !title.trim() || !content.trim() },
    element(Send, { className: "w-4 h-4" }),
    submitting ? '작성 중...' : '게시하기',
])),
]));
}
