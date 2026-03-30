import { getCollection, type CollectionEntry } from 'astro:content';

export type LibraryEntry = CollectionEntry<'library'>;

export interface LibraryDocument {
	id: string;
	title: string;
	summary: string;
	sectionSlug: string;
	slug: string;
	url: string;
	segments: string[];
	tags: string[];
	date?: Date;
	order?: number;
	kind: 'section-index' | 'doc';
}

export interface LibrarySection {
	slug: string;
	title: string;
	summary: string;
	url: string;
	indexId: string;
	documents: LibraryDocument[];
}

function normalizeStatus(status?: string) {
	if (status === 'draft') {
		return 'draft';
	}

	if (status === 'deprecated') {
		return 'deprecated';
	}

	return 'published';
}

function isPublishedEntry(entry: LibraryEntry) {
	return normalizeStatus(entry.data.status) === 'published';
}

export function getEntrySegments(entry: LibraryEntry) {
	return entry.id.split('/');
}

function isSectionIndex(entry: LibraryEntry) {
	const filePath = entry.filePath?.replace(/\\/g, '/') ?? '';
	return filePath.endsWith('/index.md') || filePath.endsWith('/index.mdx')
		? entry.id.split('/').length === 1
		: false;
}

function compareDocuments(a: LibraryDocument, b: LibraryDocument) {
	const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
	const orderB = b.order ?? Number.MAX_SAFE_INTEGER;

	if (orderA !== orderB) {
		return orderA - orderB;
	}

	return a.slug.localeCompare(b.slug, 'es');
}

export function normalizeLibraryEntry(entry: LibraryEntry): LibraryDocument {
	const segments = getEntrySegments(entry);

	return {
		id: entry.id,
		title: entry.data.title,
		summary: entry.data.summary ?? '',
		sectionSlug: segments[0] ?? '',
		slug: segments.join('/'),
		url: `/documentacion/${segments.join('/')}`,
		segments,
		tags: entry.data.tags ?? [],
		date: entry.data.date,
		order: entry.data.order,
		kind: isSectionIndex(entry) ? 'section-index' : 'doc',
	};
}

function assertLibraryContracts(entries: LibraryEntry[]) {
	const normalized = entries.map(normalizeLibraryEntry);
	const sectionSlugs = new Set(
		normalized.filter((entry) => entry.kind === 'section-index').map((entry) => entry.sectionSlug),
	);
	const seenSlugs = new Set<string>();

	for (const entry of normalized) {
		if (!sectionSlugs.has(entry.sectionSlug)) {
			throw new Error(`Library section missing index document: ${entry.sectionSlug}`);
		}

		if (seenSlugs.has(entry.slug)) {
			throw new Error(`Duplicate library slug detected: ${entry.slug}`);
		}

		seenSlugs.add(entry.slug);
	}
}

export async function getPublishedLibraryEntries() {
	const entries = await getCollection('library');
	const publishedEntries = entries.filter(isPublishedEntry);
	assertLibraryContracts(publishedEntries);
	return publishedEntries;
}

export async function getLibrarySections() {
	const entries = await getPublishedLibraryEntries();
	const normalized = entries.map(normalizeLibraryEntry);
	const sectionEntries = normalized
		.filter((entry) => entry.kind === 'section-index')
		.sort(compareDocuments);

	return sectionEntries.map((sectionEntry) => ({
		slug: sectionEntry.sectionSlug,
		title: sectionEntry.title,
		summary: sectionEntry.summary,
		url: sectionEntry.url,
		indexId: sectionEntry.id,
		documents: normalized
			.filter((entry) => entry.sectionSlug === sectionEntry.sectionSlug && entry.kind !== 'section-index')
			.sort(compareDocuments),
	})) satisfies LibrarySection[];
}

export async function getLibrarySectionBySlug(sectionSlug: string) {
	const sections = await getLibrarySections();
	return sections.find((section) => section.slug === sectionSlug);
}
