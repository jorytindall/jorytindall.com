import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import full from 'lib/resume/__fixtures__/designEngineerFull.json';
import { toJsonResume } from 'lib/resume/toJsonResume';
import type { ResumeQueryResult } from 'lib/resume/types';
import { Resume } from './Resume';

const resume = toJsonResume(full as ResumeQueryResult);
const html = renderToStaticMarkup(<Resume resume={resume} />);

describe('Resume', () => {
	it('renders every role, highlight, skill group and school', () => {
		for (const job of resume.work) {
			expect(html).toContain(job.name);
			for (const highlight of job.highlights ?? []) {
				// React escapes apostrophes; compare against the escaped form.
				expect(html).toContain(highlight.replace(/'/g, '&#x27;'));
			}
		}
		for (const group of resume.skills) expect(html).toContain(group.name);
		expect(html).toContain('University of Northern Colorado');
	});

	it('uses one h2 per section and an h3 per entry', () => {
		expect(html.match(/<h2/g)).toHaveLength(3);
		expect(html.match(/<h3/g)).toHaveLength(resume.work.length + resume.education.length);
	});

	it('shows dates the same way as the PDF', () => {
		expect(html).toContain('Jun 2025 – Present');
		expect(html).toContain('Jun 2022 – Jun 2025');
	});

	it('links employers that have a URL', () => {
		expect(html).toContain('href="https://ibm.com"');
	});
});
