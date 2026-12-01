import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { beforeAll, describe, expect, it } from 'vitest';
import full from '../__fixtures__/designEngineerFull.json';
import { toJsonResume } from '../toJsonResume';
import type { ResumeQueryResult } from '../types';
import { renderResumePdf } from './renderResumePdf';

/**
 * A stand-in for how applicant tracking systems read the PDF: extract the text with
 * pdf.js and check that it comes out whole, in reading order, with nothing spaced apart.
 * This is what a layout change (two columns, letter-spacing, hyphenation, text drawn as
 * shapes) would break without changing how the PDF looks.
 */

const resume = toJsonResume(full as ResumeQueryResult);
let text = '';
let links: string[] = [];

const normalize = (value: string) => value.replace(/\s+/g, ' ').trim();

beforeAll(async () => {
	const pdf = await renderResumePdf(resume);
	const task = getDocument({ data: new Uint8Array(pdf), disableFontFace: true });
	const doc = await task.promise;
	const page = await doc.getPage(1);
	const content = await page.getTextContent();
	text = normalize(
		content.items
			.map((item) => ('str' in item ? item.str + (item.hasEOL ? ' ' : '') : ''))
			.join(''),
	);
	links = (await page.getAnnotations())
		.filter((annotation) => annotation.subtype === 'Link' && annotation.url)
		.map((annotation) => annotation.url as string);
	await task.destroy();
}, 30_000);

describe('PDF text extraction', () => {
	it('starts with the name and headline', () => {
		expect(text.startsWith(`${resume.basics.name} ${resume.basics.label}`)).toBe(true);
	});

	it('keeps section headings whole and in order', () => {
		const positions = ['EXPERIENCE', 'SKILLS', 'EDUCATION'].map((heading) =>
			text.indexOf(heading),
		);
		expect(positions.every((position) => position >= 0)).toBe(true);
		expect([...positions].sort((a, b) => a - b)).toEqual(positions);
	});

	it('never spaces a word out letter by letter', () => {
		expect(text).not.toMatch(/\b(?:\p{L} ){3,}\p{L}\b/u);
	});

	it('reads roles in order, each followed by its own highlights', () => {
		let cursor = text.indexOf('EXPERIENCE');
		for (const job of resume.work) {
			const title = text.indexOf(`${job.position}, ${job.name}`, cursor);
			expect(title, `${job.name} title`).toBeGreaterThan(cursor);
			cursor = title;
			for (const highlight of job.highlights ?? []) {
				const at = text.indexOf(normalize(highlight), cursor);
				expect(at, `highlight: ${highlight.slice(0, 40)}…`).toBeGreaterThan(cursor);
				cursor = at;
			}
		}
		expect(text.indexOf('SKILLS')).toBeGreaterThan(cursor);
	});

	it('extracts contact details as text and as working links', () => {
		expect(text).toContain(resume.basics.email);
		expect(text).toContain('linkedin.com/in/jory-tindall');
		expect(links).toEqual(
			expect.arrayContaining([
				`mailto:${resume.basics.email}`,
				'https://jorytindall.com/portfolio',
				'https://www.linkedin.com/in/jory-tindall/',
			]),
		);
	});

	it('includes every skill and the education entry', () => {
		for (const group of resume.skills) {
			expect(text).toContain(`${group.name}: ${(group.keywords ?? []).join(', ')}`);
		}
		expect(text).toContain('University of Northern Colorado');
	});
});
