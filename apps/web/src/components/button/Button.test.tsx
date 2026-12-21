import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
	it('renders a button that defaults to type="button", so it never submits a form by accident', () => {
		render(<Button>Save</Button>);
		expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button');
	});

	it('passes type="submit" through', () => {
		render(<Button type="submit">Send</Button>);
		expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
	});

	it.each(['primary', 'secondary', 'inverse'] as const)(
		'applies the %s variant class',
		(variant) => {
			render(<Button variant={variant}>Label</Button>);
			expect(screen.getByRole('button')).toHaveClass(variant);
		},
	);

	it.each(['small', 'default', 'large'] as const)('applies the %s size class', (size) => {
		render(<Button size={size}>Label</Button>);
		expect(screen.getByRole('button')).toHaveClass(size);
	});

	it('defaults to the primary variant at the default size', () => {
		render(<Button>Label</Button>);
		expect(screen.getByRole('button')).toHaveClass('primary', 'default');
	});

	it('adds fullWidth and a custom className without stray "false" or "undefined" classes', () => {
		render(
			<Button isFullWidth className="extra">
				Label
			</Button>,
		);
		const button = screen.getByRole('button');
		expect(button).toHaveClass('fullWidth', 'extra');
		expect(button.className).not.toMatch(/false|undefined/);
	});

	it('calls onClick, and not when disabled', async () => {
		const onClick = vi.fn();
		const { rerender } = render(<Button onClick={onClick}>Go</Button>);
		await userEvent.click(screen.getByRole('button'));
		expect(onClick).toHaveBeenCalledTimes(1);

		rerender(
			<Button onClick={onClick} disabled>
				Go
			</Button>,
		);
		await userEvent.click(screen.getByRole('button'));
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it('renders an internal href as a same-tab link', () => {
		render(<Button href="/portfolio">Portfolio</Button>);
		const link = screen.getByRole('link', { name: 'Portfolio' });
		expect(link).toHaveAttribute('href', '/portfolio');
		expect(link).not.toHaveAttribute('target');
		expect(link).not.toHaveAttribute('download');
	});

	it('adds the download attribute with isDownload', () => {
		render(
			<Button href="/resume.pdf" isDownload>
				Download
			</Button>,
		);
		expect(screen.getByRole('link')).toHaveAttribute('download');
	});

	it('adds rel="noopener noreferrer" to target="_blank" unless rel is given', () => {
		const { rerender } = render(
			<Button href="https://example.com" target="_blank">
				Out
			</Button>,
		);
		expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer');

		rerender(
			<Button href="https://example.com" target="_blank" rel="me">
				Out
			</Button>,
		);
		expect(screen.getByRole('link')).toHaveAttribute('rel', 'me');
	});

	describe('icon slot', () => {
		const icon = <svg data-testid="icon" />;

		it('puts the icon before the label by default, hidden from assistive tech', () => {
			render(<Button icon={icon}>Listen</Button>);
			const button = screen.getByRole('button', { name: 'Listen' });
			expect(button).toHaveClass('withIcon');
			expect(button.firstElementChild).toHaveAttribute('aria-hidden', 'true');
			expect(button.firstElementChild).toContainElement(screen.getByTestId('icon'));
		});

		it('puts the icon after the label with iconPosition="trailing"', () => {
			render(
				<Button icon={icon} iconPosition="trailing">
					Next
				</Button>,
			);
			const button = screen.getByRole('button', { name: 'Next' });
			expect(button.lastElementChild).toContainElement(screen.getByTestId('icon'));
		});

		it('keeps an accessible name for an icon-only button', () => {
			render(
				<Button icon={icon} iconPosition="only" href="https://open.spotify.com">
					Spotify
				</Button>,
			);
			const link = screen.getByRole('link', { name: 'Spotify' });
			expect(link).toHaveClass('withIcon', 'iconOnly');
			expect(screen.getByText('Spotify')).toHaveClass('visuallyHidden');
		});

		it('ignores iconPosition without an icon', () => {
			render(<Button iconPosition="only">Plain</Button>);
			const button = screen.getByRole('button', { name: 'Plain' });
			expect(button).not.toHaveClass('withIcon');
			expect(screen.getByText('Plain')).not.toHaveClass('visuallyHidden');
		});
	});
});
