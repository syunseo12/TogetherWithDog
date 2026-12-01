import templateMarkup from '@/templates/AboutPage.html?raw';
import { prepareTemplates } from '@/templates.js';
import { element } from '@/dom';
import { state } from '@/dom';
import { Pause, Play } from '@/icons';
import DailyBreed from './DailyBreed';
import ParadeDog from './ParadeDog';
import HandwrittenTitle from './HandwrittenTitle';
import { paradeDogs } from '@/data/paradeDogs';
import useScrollReveal from '@/hooks/useScrollReveal';
const view = prepareTemplates(templateMarkup);
const chapters = [
    { label: '함께하개', desc: '반려견의 건강 정보를 알아보고, 견주들과 경험을 나누는 공간입니다.\n입양 준비부터 보호견 찾기까지 한곳에서 살펴보세요.', variant: 1 },
    { label: '돌봐주개', desc: '강아지 그림의 부위를 누르면 질병과 증상, 세척법, 행동 정보를 볼 수 있어요.\n목줄의 뼈다귀를 누르면 지역별 동물병원도 찾을 수 있습니다.', action: '건강 정보 살펴보기', target: 'care', variant: 0 },
    { label: '소통하개', desc: '강아지 사진과 반려생활 이야기를 올리고, 궁금한 점을 물어보세요.\n게시글과 댓글로 견주들의 경험을 나눌 수 있어요.', action: '커뮤니티 보기', target: 'community', variant: 3 },
    { label: '입양하개', desc: '지역별 보호견 공고를 살펴보고, 가족과의 합의부터 데려온 첫 주까지 체크리스트로 준비해 보세요.\n보호센터에 연락하기 전에 물어볼 질문도 모아두었어요.', action: '입양하개 둘러보기', target: 'adoption', variant: 5 },
    { label: '등록하개', desc: '로그인하거나 새 계정을 만들 수 있어요.\n회원가입 후 닉네임을 설정해 커뮤니티에 참여하세요.', action: '로그인 · 회원가입', target: 'register', variant: 2 },
];
export default function AboutPage({ onNavigate }) {
    const [chapter, setChapter] = state(0);
    const [paused, setPaused] = state(false);
    const [hoppingDogs] = state(() => {
        const first = Math.floor(Math.random() * paradeDogs.length);
        const second = (first + 1 + Math.floor(Math.random() * (paradeDogs.length - 1))) % paradeDogs.length;
        return [first, second];
    });
    const [shakingDogs] = state(() => paradeDogs.map((_, index) => index).filter((index) => !hoppingDogs.includes(index))
        .map((index) => ({ index, draw: Math.random() })).sort((a, b) => a.draw - b.draw)
        .slice(0, 2).map(({ index }) => index));
    const current = chapters[chapter];
    const storyReveal = useScrollReveal();
    return (view("main-1", [
    element(HandwrittenTitle, null),
    { "aria-label": paradeDogs.length + "종의 강아지 행렬", className: `dog-parade ${paused ? 'is-paused' : ''}` },
    [0, 1].map((copy) => (view("div-2", [
    { key: copy },
    paradeDogs.map((dog, variant) => (view("div-3", [
    { className: `parade-friend friend-${variant}${variant === hoppingDogs[0] ? ' is-hopping hop-front' : variant === hoppingDogs[1] ? ' is-hopping hop-zigzag' : shakingDogs.includes(variant) ? ' is-shaking' : ''}`, key: dog.id },
    element(ParadeDog, { variant: variant }),
]))),
]))),
    { onClick: () => setPaused(!paused), "aria-label": paused ? '강아지 행진 재생' : '강아지 행진 일시정지', "aria-pressed": paused },
    paused ? element(Play, { size: 12 }) : element(Pause, { size: 12 }),
    paused ? '재생' : '일시정지',
    { ref: storyReveal.ref, className: `story-section reveal-${storyReveal.state}` },
    chapters.map((item, index) => view("button-4", [
    { key: item.label, id: `chapter-${index}`, "aria-selected": chapter === index, tabIndex: chapter === index ? 0 : -1, onClick: () => setChapter(index), onKeyDown: (event) => {
                            let next = index;
                            if (event.key === 'ArrowDown' || event.key === 'ArrowRight')
                                next = (index + 1) % chapters.length;
                            else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft')
                                next = (index + chapters.length - 1) % chapters.length;
                            else if (event.key === 'Home')
                                next = 0;
                            else if (event.key === 'End')
                                next = chapters.length - 1;
                            else
                                return;
                            event.preventDefault();
                            setChapter(next);
                            document.getElementById(`chapter-${next}`)?.focus();
                        }, className: chapter === index ? 'selected' : '' },
    item.label,
])),
    { "aria-labelledby": `chapter-${chapter}` },
    { key: chapter },
    current.label,
    current.desc,
    current.action && view("story-action", [
        { onClick: () => onNavigate(current.target) },
        current.action,
    ]),
    element(ParadeDog, { variant: current.variant }),
    element(DailyBreed, null),
]));
}
