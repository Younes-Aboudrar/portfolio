import type { Locale } from './i18n/types';

// The portfolio is laid out as a notebook: every top-level section has a page number.
const pageNumbers: Record<string, string> = {
	'': '01',
	about: '02',
	experience: '03',
	projects: '04',
	education: '05',
	skills: '06',
	now: '07',
	contact: '08'
};

export function pageNumber(pathname: string): string {
	return pageNumbers[pathname.split('/')[1] ?? ''] ?? '—';
}

// Fixed month names keep the prerendered page and the browser in agreement.
const months: Record<Locale, string[]> = {
	en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
	fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
};

/** Date of the last build, as written in the page header. */
export function buildDate(locale: Locale): string {
	const [year, month, day] = __BUILD_DATE__.split('-').map(Number);
	return `${day} ${months[locale][month - 1]} ${year}`;
}
