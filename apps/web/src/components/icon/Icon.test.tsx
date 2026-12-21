import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Icon } from './Icon';
import { icons, type IconName } from './icons';

describe('Icon', () => {
	it('is decorative by default', () => {
		const { container } = render(<Icon name="spotify" />);
		expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
	});

	it('is announced with a label', () => {
		render(<Icon name="strava" label="Strava" size={16} />);
		const svg = screen.getByRole('img', { name: 'Strava' });
		expect(svg).toHaveAttribute('width', '16');
		expect(svg).toHaveAttribute('viewBox', '0 0 14 14');
	});

	it.each(Object.keys(icons) as IconName[])('renders "%s"', (name) => {
		const { container } = render(<Icon name={name} />);
		expect(container.querySelector('svg')).not.toBeNull();
	});
});
