import Image from 'next/image';
import { Container } from 'components/layout';
import { Headline, Paragraph } from 'components/typography';
import { getSanityImageUrl } from 'utils/getSanityImage';
import type { SanityImage } from 'types/sanity';
import s from './Features.module.css';

export interface FeatureItemProps {
	title?: string;
	description?: string;
	image?: SanityImage;
}

export const FeatureItem = ({ image, title, description }: FeatureItemProps) => {
	const src = getSanityImageUrl(image);

	return (
		<Container isFlex flexDirection="column" density="collapse" gap="default">
			{src && (
				<div className={s.imageWrapper}>
					<Image
						src={src}
						className={s.imageWrapper}
						alt={image?.alternativeText ?? ''}
						fill
					/>
				</div>
			)}
			{title && (
				<Headline tag="h5" collapse>
					{title}
				</Headline>
			)}
			{description && (
				<Paragraph variant="primary" collapse>
					{description}
				</Paragraph>
			)}
		</Container>
	);
};
