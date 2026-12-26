import { Headline, InlineLink, Item, List, Paragraph } from 'components/typography';
import { displayUrl, formatRange } from 'lib/resume/format';
import type { JsonResume } from 'lib/resume';
import s from './Resume.module.css';

export interface ResumeProps {
	resume: JsonResume;
}

/**
 * The on-page résumé. Renders the same JSON Resume document as /resume.pdf and
 * /resume.json, so the three cannot disagree. Contact details and the headline live in
 * the page header, not here.
 */
export const Resume = ({ resume }: ResumeProps) => {
	const { basics, work, skills, education } = resume;
	const profiles = (basics.profiles ?? []).filter(
		(profile): profile is typeof profile & { url: string } => Boolean(profile.url),
	);

	return (
		<div className={s.resume}>
			{basics.summary && (
				<Paragraph variant="lead" collapse>
					{basics.summary}
				</Paragraph>
			)}

			{work.length > 0 && (
				<section className={s.section} aria-labelledby="resume-experience">
					<Headline tag="h2" size="h3" collapse className={s.sectionTitle}>
						<span id="resume-experience">Experience</span>
					</Headline>
					{work.map((job) => (
						<article key={`${job.name}-${job.startDate}`} className={s.role}>
							<header>
								<Headline tag="h3" size="h5" color="primary" collapse>
									{job.position}
									{job.name && (
										<>
											,{' '}
											{job.url ? (
												<a href={job.url} className={s.employerLink}>
													{job.name}
												</a>
											) : (
												job.name
											)}
										</>
									)}
								</Headline>
								<Paragraph variant="secondary" collapse>
									{[
										formatRange(job.startDate, job.endDate),
										job.location,
										job.summary,
									]
										.filter(Boolean)
										.join(' · ')}
								</Paragraph>
							</header>
							{job.highlights && job.highlights.length > 0 && (
								<List type="ul">
									{job.highlights.map((highlight) => (
										<Item key={highlight}>{highlight}</Item>
									))}
								</List>
							)}
						</article>
					))}
				</section>
			)}

			{skills.length > 0 && (
				<section className={s.section} aria-labelledby="resume-skills">
					<Headline tag="h2" size="h3" collapse className={s.sectionTitle}>
						<span id="resume-skills">Skills</span>
					</Headline>
					{skills.map((group) => (
						<Paragraph key={group.name} variant="primary" collapse>
							<strong>{group.name}:</strong> {(group.keywords ?? []).join(', ')}
						</Paragraph>
					))}
				</section>
			)}

			{education.length > 0 && (
				<section className={s.section} aria-labelledby="resume-education">
					<Headline tag="h2" size="h3" collapse className={s.sectionTitle}>
						<span id="resume-education">Education</span>
					</Headline>
					{education.map((edu) => (
						<article key={edu.institution} className={s.role}>
							<header>
								<Headline tag="h3" size="h5" color="primary" collapse>
									{edu.institution}
								</Headline>
								<Paragraph variant="secondary" collapse>
									{[
										formatRange(edu.startDate, edu.endDate),
										[edu.studyType, edu.area].filter(Boolean).join(', '),
										edu.score,
									]
										.filter(Boolean)
										.join(' · ')}
								</Paragraph>
							</header>
						</article>
					))}
				</section>
			)}

			{profiles.length > 0 && (
				<Paragraph variant="secondary" collapse>
					Also on{' '}
					{profiles.map((profile, i) => (
						<span key={profile.url}>
							{i > 0 && ', '}
							<InlineLink href={profile.url} variant="primary">
								{profile.network ?? displayUrl(profile.url)}
							</InlineLink>
						</span>
					))}
					.
				</Paragraph>
			)}
		</div>
	);
};
