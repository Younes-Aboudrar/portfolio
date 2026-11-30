export function formatDate(date: Date, lang: 'fr' | 'en' = 'fr'): string {
	return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'fr-FR', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	}).format(date);
}

/** Short date as written in the margin of the journal: "10 sept. 2026". */
export function formatDateShort(date: Date, lang: 'fr' | 'en' = 'fr'): string {
	return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'fr-FR', {
		day: 'numeric',
		month: 'short',
		year: 'numeric'
	}).format(date);
}

export function readingTime(text: string | undefined): string {
	const words = (text ?? '').trim().split(/\s+/).length;
	const minutes = Math.max(1, Math.round(words / 200));
	return `${minutes} min`;
}

export function uniqueTags(
	posts: { data: { tags: string[] } }[]
): { tag: string; count: number }[] {
	const counts = new Map<string, number>();
	for (const post of posts) {
		for (const tag of post.data.tags) {
			counts.set(tag, (counts.get(tag) ?? 0) + 1);
		}
	}
	return [...counts.entries()].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count);
}

/** Journal entries are numbered in the order they were written: the first post is entry 01. */
export function entryNumbers(posts: { id: string; data: { pubDate: Date } }[]): Map<string, string> {
	const ordered = [...posts].sort((a, b) => a.data.pubDate.valueOf() - b.data.pubDate.valueOf());
	return new Map(ordered.map((post, index) => [post.id, String(index + 1).padStart(2, '0')]));
}
