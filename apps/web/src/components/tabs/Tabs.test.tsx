import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './index';

const Example = (props: React.ComponentProps<typeof Tabs>) => (
	<Tabs defaultValue="a" {...props}>
		<TabsList>
			<TabsTrigger value="a">Overview</TabsTrigger>
			<TabsTrigger value="b">Process</TabsTrigger>
			<TabsTrigger value="c" disabled>
				Later
			</TabsTrigger>
		</TabsList>
		<TabsContent value="a">Overview panel</TabsContent>
		<TabsContent value="b">Process panel</TabsContent>
		<TabsContent value="c">Later panel</TabsContent>
	</Tabs>
);

describe('Tabs', () => {
	it('shows the default tab', () => {
		render(<Example />);
		expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute(
			'aria-selected',
			'true',
		);
		expect(screen.getByRole('tabpanel')).toHaveTextContent('Overview panel');
	});

	it('switches on click and reports the change', async () => {
		const onValueChange = vi.fn();
		render(<Example onValueChange={onValueChange} />);
		await userEvent.click(screen.getByRole('tab', { name: 'Process' }));
		expect(screen.getByRole('tabpanel')).toHaveTextContent('Process panel');
		expect(onValueChange).toHaveBeenCalledWith('b');
	});

	it('moves with the arrow keys and skips disabled tabs', async () => {
		render(<Example />);
		await userEvent.click(screen.getByRole('tab', { name: 'Process' }));
		await userEvent.keyboard('{ArrowRight}');
		expect(screen.getByRole('tab', { name: 'Overview' })).toHaveFocus();
	});

	it('applies its classes', () => {
		render(<Example className="extra" />);
		expect(screen.getByRole('tablist')).toHaveClass('tabs--list');
		expect(screen.getByRole('tab', { name: 'Overview' })).toHaveClass('tabs--trigger');
	});
});
