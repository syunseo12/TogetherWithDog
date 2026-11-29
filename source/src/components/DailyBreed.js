import templateMarkup from '@/templates/DailyBreed.html?raw';
import { prepareTemplates } from '@/templates.js';
import { paradeDogs } from '@/data/paradeDogs';
const view = prepareTemplates(templateMarkup);
const breedNotes = [
    '카디건 웰시 코기는 목양견 출신입니다. 짧은 다리와 긴 몸을 가졌고, 산책과 놀이를 즐기는 친구가 많아요.',
    '비글은 후각을 쓰는 활동을 즐기는 하운드입니다. 산책 중 냄새를 탐색할 시간을 충분히 주세요.',
    '테리어는 여러 견종을 아우르는 그룹입니다. 생김새도 다양하고, 탐색 놀이를 즐기는 친구가 많아요.',
    '포메라니안은 풍성한 이중모가 특징입니다. 엉키기 쉬운 부분을 살피며 빗질해 주세요.',
    '닥스훈트의 이름은 독일어로 오소리 사냥개를 뜻해요. 기다란 몸과 짧은 다리가 특징이에요.',
    '푸들은 크기에 따라 여러 종류가 있어요. 곱슬털은 엉키기 쉬워 꾸준히 빗질하고 미용 일정을 챙겨 주세요.',
    '퍼그는 둥근 머리와 짧은 주둥이가 특징입니다. 더운 날에는 시원한 곳에서 쉬도록 해 주세요.',
    '달마시안은 흰 바탕에 점박이 무늬를 가진 견종이에요. 산책과 놀이 시간을 충분히 마련해 주세요.',
];
export default function DailyBreed() {
    const seoulDay = Math.floor((Date.now() + 9 * 3600000) / 86400000);
    const breed = seoulDay % breedNotes.length;
    return (view("div-1", [
    paradeDogs[breed].label,
    breedNotes[breed],
    { src: import.meta.env.BASE_URL + 'breeds/' + paradeDogs[breed].id + '.jpg', alt: paradeDogs[breed].label + ' 사진' },
    paradeDogs[breed].id === 'poodle'
                    ? view("a-2")
                    : view("a-3"),
]));
}
