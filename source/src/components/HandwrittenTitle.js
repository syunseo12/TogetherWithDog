import templateMarkup from '@/templates/HandwrittenTitle.html?raw';
import { prepareTemplates } from '@/templates.js';
const view = prepareTemplates(templateMarkup);
/** Outline lettering redrawn by hand from the supplied TOGETHER WITH DOG sketch. */
export default function HandwrittenTitle() {
    return (view("svg-1"));
}
