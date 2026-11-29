import templateMarkup from '@/templates/CarePage.html?raw';
import { prepareTemplates } from '@/templates.js';
import { element } from '@/dom';
import { afterRender, reference, state } from '@/dom';
import { PawPrint, Stethoscope } from '@/icons';
import DogIllustration from '@/components/DogIllustration';
import InfoPanel from '@/components/InfoPanel';
import { loadBoard, postKey } from '@/lib/community';
import VetHospitalPanel from '@/components/VetHospitalPanel';
import { dogParts } from '@/data/dogParts';
const view = prepareTemplates(templateMarkup);
export default function CarePage({ onOpenBoard }) {
    const [selection, setSelection] = state(null);
    const panelRef = reference(null);
    const showVet = selection === 'vet';
    const partInfo = selection && !showVet ? dogParts[selection] : null;
    function select(id) {
        setSelection(id);
        if (panelRef.current)
            panelRef.current.scrollTop = 0;
    }
    return (view("main-1", [
    element(DogIllustration, { selectedPart: partInfo ? partInfo.id : null, onSelectPart: select, collarActive: showVet, onCollarClick: () => select('vet') }),
    Object.values(dogParts).map((part) => (view("button-2", [
    { key: part.id, onClick: () => select(part.id), "aria-pressed": selection === part.id },
    part.emoji,
    " ",
    part.label,
]))),
    { onClick: () => select('vet'), "aria-pressed": showVet },
    element(Stethoscope, { size: 16, "aria-hidden": "true" }),
    { ref: panelRef, "aria-label": showVet ? '동물병원 안내' : partInfo ? partInfo.label + ' 돌봄 정보' : '돌봄 안내' },
    partInfo ? (view("div-3", [
    { key: partInfo.id },
    element(InfoPanel, { partInfo: partInfo, onWritePost: () => onOpenBoard(partInfo.id, '', true) }),
    element(RelatedPosts, { part: partInfo.id, label: partInfo.label, onOpenBoard: onOpenBoard }),
])) : showVet ? element(VetHospitalPanel, null) : (view("div-4", [
    element(PawPrint, { size: 38, "aria-hidden": "true" }),
])),
]));
}
function RelatedPosts({ part, label, onOpenBoard }) {
    const [result, setResult] = state(null);
    afterRender(() => {
        let active = true;
        void loadBoard().then(({ posts, error }) => {
            if (active)
                setResult({ posts: posts.filter((post) => post.body_part === part).slice(0, 3), error });
        });
        return () => { active = false; };
    }, [part]);
    return view("section-5", [
    { "aria-label": label + ' 관련 경험담' },
    label,
    !result ? view("p-6") :
            result.posts.length === 0 ? view("p-7", [
    result.error ? '경험담을 불러오지 못했어요.' : '이 부위에 등록된 경험담이 없어요.',
]) :
                view("ul-8", [
    result.posts.map((post) => view("li-9", [
    { key: postKey(post) },
    { onClick: () => onOpenBoard(part, postKey(post)) },
    post.title || post.content,
])),
]),
    { onClick: () => onOpenBoard(part) },
]);
}
