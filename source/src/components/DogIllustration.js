import templateMarkup from '@/templates/DogIllustration.html?raw';
import { prepareTemplates } from '@/templates.js';
import { uniqueId, state } from '@/dom';
import { careHotspots, pupilOffset } from '@/lib/dogMotion';
const view = prepareTemplates(templateMarkup);
export default function DogIllustration({ selectedPart, onSelectPart, collarActive, onCollarClick }) {
    const [hoveredPart, setHoveredPart] = state(null);
    const [collarHovered, setCollarHovered] = state(false);
    const [clickedPoint, setClickedPoint] = state(null);
    const id = uniqueId().replace(/:/g, '');
    const target = collarActive ? { x: 150, y: 242 }
        : selectedPart && careHotspots[selectedPart]
            ? clickedPoint?.part === selectedPart ? clickedPoint : careHotspots[selectedPart]
            : null;
    const motion = (part) => selectedPart === part ? ' is-selected' : '';
    function selectPart(part, event) {
        const svg = event?.currentTarget.ownerSVGElement;
        const matrix = svg?.getScreenCTM();
        if (event && svg && matrix) {
            const point = svg.createSVGPoint();
            point.x = event.clientX;
            point.y = event.clientY;
            const local = point.matrixTransform(matrix.inverse());
            setClickedPoint({ x: local.x, y: local.y, part });
        }
        else {
            setClickedPoint({ ...careHotspots[part], part });
        }
        onSelectPart(part);
    }
    function keyboardSelect(event, action) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            action();
        }
    }
    return (view("div-1", [
    [127, 173].map((x, index) => view("clipPath-2", [
    { key: x, id: `${id}-eye-${index}` },
    { cx: x },
])),
    { className: `care-tail care-part-motion${motion('tail')}`, style: { transformOrigin: '311px 218px' } },
    { className: `care-body care-part-motion${motion('back')}`, style: { transformOrigin: '231px 283px' } },
    { className: `care-fur care-part-motion${motion('fur')}`, style: { transformOrigin: '270px 234px' } },
    { className: `care-paws care-part-motion${motion('paws')}`, style: { transformOrigin: '213px 293px' } },
    { className: `care-ear-left care-part-motion${motion('ears')}`, style: { transformOrigin: '87px 105px' } },
    { className: `care-ear-right care-part-motion${motion('ears')}`, style: { transformOrigin: '212px 107px' } },
    { className: `care-eyes care-part-motion${motion('eyes')}`, style: { transformOrigin: '150px 143px' } },
    [127, 173].map((x, index) => {
                    const offset = pupilOffset({ x, y: 143 }, target);
                    return view("g-3", [
    { key: x },
    { cx: x },
    { clipPath: `url(#${id}-eye-${index})` },
    { style: { transform: `translate(${offset.x}px, ${offset.y}px)` }, "data-gaze-x": offset.x.toFixed(3), "data-gaze-y": offset.y.toFixed(3) },
    { cx: x },
    { cx: x - 2.2 },
]);
                }),
    { className: `care-nose care-part-motion${motion('nose')}`, style: { transformOrigin: '150px 175px' } },
    { className: `care-mouth care-part-motion${motion('mouth')}`, style: { transformOrigin: '150px 190px' } },
    { className: `care-collar${collarActive ? ' is-active' : ''}`, style: { transformOrigin: '150px 228px' }, "aria-pressed": !!collarActive, onMouseEnter: () => setCollarHovered(true), onMouseLeave: () => setCollarHovered(false), onClick: onCollarClick, onKeyDown: (event) => keyboardSelect(event, () => onCollarClick?.()) },
    Object.entries(careHotspots).map(([part, position]) => {
                const active = selectedPart === part || hoveredPart === part;
                const rx = part === 'eyes' ? 38 : part === 'paws' ? 80 : position.r;
                const ry = part === 'eyes' ? 17 : part === 'paws' ? 23 : position.r;
                return view("g-4", [
    { key: part, "aria-label": `${position.label} 정보 보기`, "aria-pressed": selectedPart === part, className: `care-hotspot${active ? ' is-active' : ''}${selectedPart === part ? ' is-selected' : ''}`, onMouseEnter: () => setHoveredPart(part), onMouseLeave: () => setHoveredPart(null), onFocus: () => setHoveredPart(part), onBlur: () => setHoveredPart(null), onClick: (event) => selectPart(part, event), onKeyDown: (event) => keyboardSelect(event, () => selectPart(part)) },
    { cx: position.x, cy: position.y, rx: rx, ry: ry },
    active && view("g-5", [
    { x: position.x - 22, y: position.y - ry - 26 },
    { x: position.x, y: position.y - ry - 13 },
    position.label,
]),
]);
            }),
    (collarActive || collarHovered) && view("g-6"),
    selectedPart && careHotspots[selectedPart] ? `${careHotspots[selectedPart].label} 정보를 선택했습니다.` : collarActive ? '동물병원 찾기를 선택했습니다.' : '강아지 그림의 부위를 선택하세요.',
]));
}
