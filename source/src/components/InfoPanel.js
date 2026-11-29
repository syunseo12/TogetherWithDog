import templateMarkup from '@/templates/InfoPanel.html?raw';
import { prepareTemplates } from '@/templates.js';
import { element } from '@/dom';
import { state } from '@/dom';
import { Heart, Droplets, Activity, Stethoscope, Sparkles } from '@/icons';
const view = prepareTemplates(templateMarkup);
export default function InfoPanel({ partInfo, onWritePost }) {
    const [activeTab, setActiveTab] = state('diseases');
    return (view("div-1", [
    partInfo.emoji,
    partInfo.label,
    element(TabButton, { active: activeTab === 'diseases', onClick: () => setActiveTab('diseases'), icon: element(Stethoscope, { className: "w-4 h-4" }), label: "질병" }),
    element(TabButton, { active: activeTab === 'cleaning', onClick: () => setActiveTab('cleaning'), icon: element(Droplets, { className: "w-4 h-4" }), label: "세척법" }),
    element(TabButton, { active: activeTab === 'behaviors', onClick: () => setActiveTab('behaviors'), icon: element(Activity, { className: "w-4 h-4" }), label: "행동 반응" }),
    activeTab === 'diseases' && (view("div-2", [
    partInfo.diseases.map((disease, idx) => (view("div-3", [
    { key: idx },
    element(Heart, { className: "w-4 h-4 text-rose-500", fill: "currentColor" }),
    disease.name,
    disease.description,
    disease.symptoms.map((symptom, i) => (view("span-4", [
    { key: i },
    symptom,
]))),
]))),
])),
    activeTab === 'cleaning' && (view("div-5", [
    element(Droplets, { className: "w-5 h-5 text-sky-500" }),
    partInfo.cleaning.method,
    element(Sparkles, { className: "w-4 h-4 text-amber-600" }),
    partInfo.cleaning.frequency,
    partInfo.cleaning.tips.map((tip, i) => (view("li-6", [
    { key: i },
    tip,
]))),
])),
    activeTab === 'behaviors' && (view("div-7", [
    partInfo.behaviors.map((behavior, idx) => (view("div-8", [
    { key: idx },
    behavior.title,
    behavior.description,
    behavior.meaning,
]))),
])),
    { onClick: onWritePost },
    partInfo.label,
]));
}
function TabButton({ active, onClick, icon, label }) {
    return (view("button-9", [
    { onClick: onClick, className: `flex-1 flex items-center justify-center gap-1.5 py-3.5 text-sm font-semibold border-b-2 transition-colors ${active
            ? 'border-amber-500 text-amber-700 bg-amber-50/50'
            : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50'}` },
    icon,
    label,
]));
}
