import { element } from '@/dom';
import { createScope, readScope, afterRender, state } from '@/dom';
import { supabase } from '@/lib/supabase';
const AuthContext = createScope(undefined);
export function AuthProvider({ children }) {
    const [user, setUser] = state(null);
    const [session, setSession] = state(null);
    const [loading, setLoading] = state(true);
    const [nickname, setNicknameState] = state(null);
    async function loadNickname(userId) {
        const { data } = await supabase
            .from('profiles')
            .select('nickname')
            .eq('user_id', userId)
            .maybeSingle();
        setNicknameState(data?.nickname ?? null);
    }
    afterRender(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session);
            setUser(data.session?.user ?? null);
            if (data.session?.user) {
                loadNickname(data.session.user.id);
            }
            setLoading(false);
        });
        const { data: { subscription }, } = supabase.auth.onAuthStateChange((_event, sess) => {
            setSession(sess);
            setUser(sess?.user ?? null);
            setLoading(false);
            if (sess?.user) {
                loadNickname(sess.user.id);
            }
            else {
                setNicknameState(null);
            }
        });
        return () => subscription.unsubscribe();
    }, []);
    async function signIn(email, password) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        return { error: error?.message ?? null };
    }
    async function signUp(email, password, isOwner, nickname, referralSource) {
        const candidate = nickname?.trim();
        if (candidate) {
            const { data, error } = await supabase.rpc('signup_nickname_available', { candidate });
            if (error)
                return { error: '닉네임 확인 서비스에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.' };
            if (!data)
                return { error: '이 닉네임은 사용할 수 없어요. 다른 닉네임을 입력해 주세요.' };
        }
        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { is_owner: isOwner ?? null, signup_nickname: candidate || null, referral_source: referralSource || null } },
        });
        return { error: error?.message ?? null };
    }
    async function signOut() {
        await supabase.auth.signOut();
        setNicknameState(null);
    }
    async function checkNickname(nick) {
        if (!nick.trim())
            return { available: false, error: '닉네임을 입력해주세요.' };
        const { data, error } = await supabase
            .from('profiles')
            .select('id')
            .eq('nickname', nick.trim())
            .maybeSingle();
        if (error)
            return { available: false, error: '닉네임 확인 중 오류가 발생했어요.' };
        if (data)
            return { available: false, error: '이미 사용 중인 닉네임이에요.' };
        return { available: true, error: null };
    }
    async function setNickname(nick) {
        if (!user)
            return { error: '로그인이 필요해요.' };
        const trimmed = nick.trim();
        if (!trimmed)
            return { error: '닉네임을 입력해주세요.' };
        // Check uniqueness again (race-safe)
        const { data: existing } = await supabase
            .from('profiles')
            .select('id')
            .eq('nickname', trimmed)
            .neq('user_id', user.id)
            .maybeSingle();
        if (existing)
            return { error: '이미 사용 중인 닉네임이에요.' };
        // Upsert: insert if new, update if exists
        const { data: current } = await supabase
            .from('profiles')
            .select('id')
            .eq('user_id', user.id)
            .maybeSingle();
        if (current) {
            const { error } = await supabase
                .from('profiles')
                .update({ nickname: trimmed })
                .eq('user_id', user.id);
            if (error)
                return { error: '닉네임 저장에 실패했어요.' };
        }
        else {
            const { error } = await supabase
                .from('profiles')
                .insert({ user_id: user.id, nickname: trimmed });
            if (error)
                return { error: '닉네임 저장에 실패했어요.' };
        }
        setNicknameState(trimmed);
        return { error: null };
    }
    return (element(AuthContext.Provider, { value: { user, session, loading, nickname, signIn, signUp, signOut, checkNickname, setNickname } }, children));
}
export function useAuth() {
    const ctx = readScope(AuthContext);
    if (!ctx)
        throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
