import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Burger } from './header/Burger';
import { NavItem } from './header/NavItem';
import { ThemePicker } from './header/ThemePicker';
import { Footer } from './footer';

const setTheme = vi.fn();
vi.mock('next-themes', () => ({ useTheme: () => ({ theme: 'dark', setTheme }) }));
vi.mock('next/navigation', () => ({ usePathname: () => '/portfolio/helios' }));

describe('Burger', () => {
	it('reports whether the menu is open and toggles it', async () => {
		const toggle = vi.fn();
		const { rerender } = render(<Burger overlay={false} toggle={toggle} />);
		const button = screen.getByRole('button', { name: 'Toggle navigation menu' });
		expect(button).toHaveAttribute('aria-expanded', 'false');
		await userEvent.click(button);
		expect(toggle).toHaveBeenCalledWith(true);

		rerender(<Burger overlay toggle={toggle} />);
		expect(button).toHaveAttribute('aria-expanded', 'true');
	});
});

describe('NavItem', () => {
	it('marks the current section, including nested routes', () => {
		render(
			<ul>
				<NavItem slug="/portfolio" text="Portfolio" />
				<NavItem slug="/" text="Home" />
			</ul>,
		);
		expect(screen.getByRole('link', { name: 'Portfolio' })).toHaveAttribute(
			'aria-current',
			'page',
		);
		expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
	});
});

describe('ThemePicker', () => {
	it('labels each option correctly and marks the active one', async () => {
		render(<ThemePicker />);
		expect(screen.getByRole('button', { name: 'Use dark theme' })).toHaveAttribute(
			'aria-pressed',
			'true',
		);
		expect(screen.getByRole('button', { name: 'Use light theme' })).toHaveAttribute(
			'aria-pressed',
			'false',
		);
		await userEvent.click(screen.getByRole('button', { name: 'Use system theme' }));
		expect(setTheme).toHaveBeenCalledWith('system');
	});
});

describe('Footer', () => {
	it('renders internal links and opens social links safely in a new tab', () => {
		render(
			<Footer
				internalLinks={[{ _key: 'a', title: 'Contact', link: '/contact' }]}
				socialLinks={[{ _key: 'b', text: 'GitHub', link: 'https://github.com/x' }]}
			/>,
		);
		expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
		const social = screen.getByRole('link', { name: 'GitHub' });
		expect(social).toHaveAttribute('target', '_blank');
		expect(social).toHaveAttribute('rel', 'noopener noreferrer');
	});

	it('renders without links', () => {
		render(<Footer />);
		expect(screen.getByRole('contentinfo')).toBeInTheDocument();
	});
});
