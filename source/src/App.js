import templateMarkup from '@/templates/App.html?raw';
import { prepareTemplates } from '@/templates.js';
import { element } from '@/dom';
import { state } from '@/dom';
import { LogOut, PawPrint, UserCircle } from '@/icons';
import AdoptionPage from '@/components/AdoptionPage';
import AboutPage from '@/components/AboutPage';
import CarePage from '@/components/CarePage';
import CommunityPage from '@/components/CommunityPage';
import RegisterPage from '@/components/RegisterPage';
import { useAuth } from '@/lib/auth';
const view = prepareTemplates(templateMarkup);
const tabs = [
    { id: 'about', label: '함께하개' },
    { id: 'care', label: '돌봐주개' },
    { id: 'community', label: '소통하개' },
    { id: 'adoption', label: '입양하개' },
    { id: 'register', label: '등록하개' },
];
export default function App() {
    const [activeTab, setActiveTab] = state('about');
    const [boardTarget, setBoardTarget] = state({ part: '', post: '', write: false });
    const { user, nickname, signOut } = useAuth();
    const navigate = (tab, part = '', post = '', write = false) => {
        if (tab === 'community')
            setBoardTarget({ part, post, write });
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'instant' });
    };
    function reloadHome() {
        if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
        window.location.assign(import.meta.env.BASE_URL);
    }
    return (view("div-1", [
    { onClick: reloadHome },
    element(PawPrint, { strokeWidth: 1.6, "aria-hidden": "true" }),
    tabs.map((tab) => (view("button-2", [
    { key: tab.id, onClick: tab.id === 'about' ? reloadHome : () => navigate(tab.id), "aria-current": activeTab === tab.id ? 'page' : undefined, className: `bookmark ${activeTab === tab.id ? 'is-active' : ''} ${tab.id === 'register' ? 'bookmark-join' : ''}` },
    tab.label,
]))),
    user && (view("div-3", [
    element(UserCircle, { size: 15 }),
    nickname ?? '함께하개 회원',
    { onClick: signOut },
    element(LogOut, { size: 13 }),
])),
    { className: `page-content page-${activeTab}` },
    activeTab === 'about' && element(AboutPage, { onNavigate: navigate }),
    activeTab === 'care' && element(CarePage, { onOpenBoard: (part, post, write) => navigate('community', part, post, write) }),
    activeTab === 'community' && element(CommunityPage, { key: JSON.stringify(boardTarget), initialPart: boardTarget.part, initialPost: boardTarget.post, startWriting: boardTarget.write, onRegister: () => navigate('register') }),
    activeTab === 'adoption' && element(AdoptionPage, null),
    activeTab === 'register' && element(RegisterPage, null),
]));
}
