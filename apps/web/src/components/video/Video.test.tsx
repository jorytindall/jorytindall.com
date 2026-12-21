import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Video } from './index';

describe('Video', () => {
	it('embeds a YouTube video', () => {
		const { container } = render(
			<Video source="youTube" youTubeId="dQw4w9WgXcQ" title="Talk" />,
		);
		expect(screen.queryByText('Unsupported video source.')).not.toBeInTheDocument();
		expect(container.innerHTML).toContain('dQw4w9WgXcQ');
	});

	it('shows a notice for an unsupported source or a missing id', () => {
		const { rerender } = render(<Video source="mux" />);
		expect(screen.getByText('Unsupported video source.')).toBeInTheDocument();
		rerender(<Video source="youTube" />);
		expect(screen.getByText('Unsupported video source.')).toBeInTheDocument();
	});
});
