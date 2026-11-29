import templateMarkup from '@/templates/RegisterPage.html?raw';
import { prepareTemplates } from '@/templates.js';
import { element } from '@/dom';
import { state } from '@/dom';
import { PawPrint, LogOut, Mail, Check, Loader2, UserCircle, Eye, EyeOff } from '@/icons';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
const view = prepareTemplates(templateMarkup);
const referralOptions = [
    ['friend', '지인 추천'], ['direct', '직접 방문'], ['search', '검색'], ['social', 'SNS'], ['other', '기타'],
];
export default function RegisterPage() {
    const { user, loading, signIn, signUp, signOut, nickname } = useAuth();
    const [mode, setMode] = state('login');
    const [email, setEmail] = state('');
    const [password, setPassword] = state('');
    const [showPassword, setShowPassword] = state(false);
    const [isOwner, setIsOwner] = state(null);
    const [signupNick, setSignupNick] = state('');
    const [referral, setReferral] = state('');
    const [nickCheck, setNickCheck] = state();
    const [checkingSignupNick, setCheckingSignupNick] = state(false);
    const [signupNotice, setSignupNotice] = state('');
    const [error, setError] = state(null);
    const [submitting, setSubmitting] = state(false);
    async function handleLogin(e) {
        e.preventDefault();
        if (!email.trim() || !password.trim())
            return;
        setSubmitting(true);
        setError(null);
        const { error } = await signIn(email.trim(), password);
        if (error) {
            setError(error);
        }
        else {
            setEmail('');
            setPassword('');
        }
        setSubmitting(false);
    }
    async function checkSignupNickname() {
        const candidate = signupNick.trim();
        setCheckingSignupNick(true);
        const { data, error } = await supabase.rpc('signup_nickname_available', { candidate });
        setNickCheck({
            candidate, available: !error && data === true,
            message: error ? '닉네임 확인 서비스에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.'
                : data === true ? '사용할 수 있는 닉네임이에요.' : '이미 사용 중인 닉네임이에요.',
        });
        setCheckingSignupNick(false);
    }
    async function handleSignup(e) {
        e.preventDefault();
        if (!email.trim() || !password.trim())
            return;
        setSubmitting(true);
        setError(null);
        const { error } = await signUp(email.trim(), password, isOwner, signupNick, referral);
        if (error) {
            setError(error);
        }
        else {
            setError(null);
            setMode('login');
            setEmail('');
            setPassword('');
            setIsOwner(null);
            setSignupNick('');
            setReferral('');
            setNickCheck(undefined);
            setSignupNotice('가입 요청을 보냈어요. 이메일 인증이 필요한 경우 메일함을 확인해 주세요.');
        }
        setSubmitting(false);
    }
    if (loading) {
        return (view("div-1", [
    element(Loader2, { className: "w-7 h-7 text-emerald-400 animate-spin" }),
]));
    }
    // Logged in
    if (user) {
        const ownerMeta = user.user_metadata?.is_owner;
        return (view("div-2", [
    element(PawPrint, { className: "w-9 h-9 text-white" }),
    element(Mail, { className: "w-4 h-4 text-emerald-500" }),
    user.email,
    element(UserCircle, { className: "w-4 h-4 text-emerald-500" }),
    nickname ?? '함께하개 회원',
    ownerMeta === true && '견주 🐕',
    ownerMeta === false && '비견주 (예비 견주) 🐾',
    ownerMeta == null && '선택 안 함',
    { onClick: signOut },
    element(LogOut, { className: "w-4 h-4" }),
]));
    }
    // Logged out — login or signup
    return (view("div-3", [
    element(PawPrint, { className: "w-8 h-8 text-white" }),
    mode === 'login' ? '로그인' : '회원가입',
    mode === 'login' ? '함께하개에 로그인하세요' : '간단한 정보로 가입할 수 있어요',
    mode === 'login' ? (view("form-4", [
    { onSubmit: handleLogin },
    signupNotice && view("p-5", [
    signupNotice,
]),
    { value: email, onChange: (e) => setEmail(e.target.value) },
    { type: showPassword ? 'text' : 'password', value: password, onChange: (e) => setPassword(e.target.value) },
    { onClick: () => setShowPassword(!showPassword) },
    showPassword ? element(EyeOff, { className: "w-4 h-4" }) : element(Eye, { className: "w-4 h-4" }),
    error && (view("div-6", [
    error,
])),
    { disabled: submitting },
    submitting ? element(Loader2, { className: "w-4 h-4 animate-spin" }) : '로그인',
    { onClick: () => {
                            setMode('signup');
                            setError(null);
                        } },
])) : (view("form-7", [
    { onSubmit: handleSignup },
    { value: email, onChange: (e) => setEmail(e.target.value) },
    { type: showPassword ? 'text' : 'password', value: password, onChange: (e) => setPassword(e.target.value) },
    { onClick: () => setShowPassword(!showPassword) },
    showPassword ? element(EyeOff, { className: "w-4 h-4" }) : element(Eye, { className: "w-4 h-4" }),
    { value: signupNick, onChange: (event) => { setSignupNick(event.target.value); setNickCheck(undefined); } },
    { disabled: checkingSignupNick || signupNick.trim().length < 2, onClick: () => void checkSignupNickname() },
    nickCheck?.candidate === signupNick.trim() && view("p-8", [
    nickCheck.message,
]),
    { onClick: () => setIsOwner(isOwner === true ? null : true), className: `px-3 py-2.5 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${isOwner === true
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-700 ring-2 ring-emerald-100'
                                : 'border-gray-200 text-gray-500 hover:border-gray-300'}` },
    isOwner === true && element(Check, { className: "w-4 h-4" }),
    { onClick: () => setIsOwner(isOwner === false ? null : false), className: `px-3 py-2.5 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${isOwner === false
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-700 ring-2 ring-emerald-100'
                                : 'border-gray-200 text-gray-500 hover:border-gray-300'}` },
    isOwner === false && element(Check, { className: "w-4 h-4" }),
    referralOptions.map(([value, label]) => (view("label-9", [
    { key: value },
    { value: value, checked: referral === value, onChange: () => setReferral(value) },
    label,
]))),
    error && (view("div-10", [
    error,
])),
    { disabled: submitting },
    submitting ? element(Loader2, { className: "w-4 h-4 animate-spin" }) : '가입하기',
    { onClick: () => {
                            setMode('login');
                            setError(null);
                        } },
])),
]));
}
