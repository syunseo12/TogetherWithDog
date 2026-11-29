import templateMarkup from '@/templates/VetHospitalPanel.html?raw';
import { prepareTemplates } from '@/templates.js';
import { element } from '@/dom';
import { state } from '@/dom';
import { MapPin, Phone, Clock, Search, Stethoscope } from '@/icons';
import { vetRegions } from '@/data/vetHospitals';
const view = prepareTemplates(templateMarkup);
export default function VetHospitalPanel() {
    const [selectedRegion, setSelectedRegion] = state(vetRegions[0].id);
    const region = vetRegions.find((r) => r.id === selectedRegion) || vetRegions[0];
    return (view("div-1", [
    element(Stethoscope, { className: "w-6 h-6 text-white" }),
    vetRegions.map((r) => (view("button-2", [
    { key: r.id, onClick: () => setSelectedRegion(r.id), "aria-pressed": selectedRegion === r.id, className: `px-3.5 py-2 rounded-full text-sm font-semibold transition-all active:scale-95 ${selectedRegion === r.id
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-md'
                    : 'bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200'}` },
    r.label,
]))),
    region.hospitals.map((hospital, idx) => (element(HospitalCard, { key: idx, hospital: hospital }))),
]));
}
function HospitalCard({ hospital }) {
    return (view("div-3", [
    hospital.name,
    element(MapPin, { className: "w-3.5 h-3.5 text-teal-500 flex-shrink-0" }),
    hospital.area,
    hospital.tags.includes('24시간') && (view("span-4")),
    element(Phone, { className: "w-3.5 h-3.5 text-gray-400" }),
    hospital.phone,
    element(Clock, { className: "w-3.5 h-3.5 text-gray-400" }),
    hospital.hours,
    hospital.tags.length > 0 && (view("div-5", [
    hospital.tags
            .filter((t) => t !== '24시간')
            .map((tag, i) => (view("span-6", [
    { key: i },
    tag,
]))),
])),
    { href: hospital.naverSearchUrl },
    element(Search, { className: "w-3.5 h-3.5" }),
]));
}
