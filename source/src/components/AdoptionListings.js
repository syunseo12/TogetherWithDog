import templateMarkup from '@/templates/AdoptionListings.html?raw';
import { prepareTemplates } from '@/templates.js';
import { element, fragment } from '@/dom';
import { afterRender, reference, state } from '@/dom';
import { ChevronLeft, ChevronRight, ImageOff } from '@/icons';
const view = prepareTemplates(templateMarkup);
const officialListings = 'https://www.animal.go.kr/front/awtis/protection/protectionList.do?menuNo=1000000060';
const isGitHubPages = import.meta.env.BASE_URL === '/TogetherWithDog/';
const regions = ['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];
function NoticeCard({ dog }) {
    const [imageFailed, setImageFailed] = state(false);
    const [tilted, setTilted] = state(false);
    const photo = dog.image_url?.replace(/^http:\/\//i, 'https://');
    return view("li-1", [
    { id: 'notice-' + dog.id, className: `notice-card${tilted ? " is-tilted" : ""}`, onAnimationEnd: () => setTilted(false) },
    { onClick: () => setTilted(true), href: 'https://www.animal.go.kr/front/awtis/public/publicDtl.do?menuNo=1000000055&desertionNo=' + encodeURIComponent(dog.id), "aria-label": dog.breed + ' 공식 상세 공고 새 탭에서 보기' },
    photo?.startsWith('https://') && !imageFailed
                ? view("img-2", [
    { src: photo, alt: dog.breed + ' 보호견 공고 사진', onError: () => setImageFailed(true) },
])
                : view("span-3", [
    element(ImageOff, { size: 22, "aria-hidden": "true" }),
]),
    dog.process_state,
    dog.breed || '보호견',
    [dog.sex === 'M' ? '수컷' : dog.sex === 'F' ? '암컷' : '', dog.age].filter(Boolean).join(' · '),
    dog.shelter_name,
    dog.shelter_phone && ' · ' + dog.shelter_phone,
    dog.notice_no && view("p-4", [
    dog.notice_no,
]),
    dog.found_at && view("p-5", [
    dog.found_at,
]),
    dog.features && view("p-6", [
    dog.features,
]),
    dog.notice_end && view("p-7", [
    dog.notice_end,
]),
]);
}
export default function AdoptionListings({ guide }) {
    const [selection, setSelection] = state('');
    const [query, setQuery] = state({ region: '', request: 0 });
    const [dogs, setDogs] = state(null);
    const [failed, setFailed] = state(false);
    const [snapshotAt, setSnapshotAt] = state();
    const saved = reference(new Map());
    const rail = reference(null);
    afterRender(() => {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 26000);
        let mounted = true;
        const params = new URLSearchParams();
        if (query.region)
            params.set('region', query.region);
        const endpoint = isGitHubPages ? import.meta.env.BASE_URL + 'adoption-official.json' : '/api/adoption-notices?' + params;
        fetch(endpoint, {
            signal: controller.signal, headers: { Accept: 'application/json' },
        }).then(async (response) => {
            if (!response.ok)
                throw new Error('Service unavailable');
            const body = await response.json();
            const result = isGitHubPages ? { ok: true, data: body[query.region] } : body;
            if (!result.ok || !Array.isArray(result.data))
                throw new Error('Unexpected data');
            if (!mounted)
                return;
            const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
            const notices = result.data.filter((dog) => dog.notice_end && dog.notice_end >= today);
            saved.current.set(query.region, { at: Date.now(), dogs: notices });
            setDogs(notices);
            setSnapshotAt(undefined);
        }).catch(() => {
            if (mounted)
                setFailed(true);
        }).finally(() => window.clearTimeout(timeout));
        const recent = saved.current.get(query.region);
        if (recent && Date.now() - recent.at < 86400000 && recent.dogs.length) {
            const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
            setDogs(recent.dogs.filter((dog) => dog.notice_end && dog.notice_end >= today));
            setSnapshotAt(recent.at);
        }
        return () => {
            mounted = false;
            window.clearTimeout(timeout);
            controller.abort();
        };
    }, [query]);
    function lookup(region) {
        setDogs(null);
        setSnapshotAt(undefined);
        setFailed(false);
        setQuery((previous) => ({ region, request: previous.request + 1 }));
    }
    function move(direction) {
        const list = rail.current;
        if (!list)
            return;
        list.scrollBy({ left: direction * list.clientWidth * 0.82, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
    return element(fragment, null,
        view("section-8", [
    query.region ? query.region + '에서 보호 중인 강아지' : '오늘 만나는 입양 공고',
    { onSubmit: (event) => {
                        event.preventDefault();
                        lookup(selection);
                    } },
    { value: selection, onChange: (event) => setSelection(event.target.value) },
    regions.map((region) => view("option-9", [
    { key: region },
    region,
])),
    !!dogs?.length && view("div-10", [
    { onClick: () => move(-1) },
    element(ChevronLeft, { size: 22 }),
    { onClick: () => move(1) },
    element(ChevronRight, { size: 22 }),
]),
    snapshotAt && view("p-11", [
    new Date(snapshotAt).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium', timeStyle: 'short' }),
    failed ? ' · 최신 조회에 실패했어요. ' : ' · 최신 공고를 확인 중이에요.',
    failed && view("button-12", [
    { onClick: () => lookup(query.region) },
]),
]),
    failed && !snapshotAt ? view("div-13", [
    { onClick: () => lookup(query.region) },
    { href: officialListings },
]) : dogs === null ? view("p-14") :
                dogs.length ? view("ul-15", [
    { key: query.request, ref: rail },
    dogs.map((dog) => element(NoticeCard, { dog: dog, key: dog.id })),
]) : view("p-16"),
    { href: officialListings },
    isGitHubPages && view("snapshot-note"),
]),
        view("section-17", [
    guide,
    { href: officialListings },
]));
}
