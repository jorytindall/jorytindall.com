'use client';

import { useRef, useState } from 'react';
import { DisplayTrack } from './DisplayTrack';
import { ProgressBar } from './ProgressBar';
import { Controls } from './Controls';
import type { Track } from './types';
import styles from './Playlist.module.css';

export type { Track };

export interface PlaylistProps {
	tracks: Track[];
}

/** An audio player for one or more tracks, with skip, seek and volume. */
export const Playlist = ({ tracks }: PlaylistProps) => {
	const [trackIndex, setTrackIndex] = useState(0);
	const [timeProgress, setTimeProgress] = useState(0);
	const [duration, setDuration] = useState(0);

	const audioRef = useRef<HTMLAudioElement>(null);
	const progressBarRef = useRef<HTMLInputElement>(null);

	if (!tracks || tracks.length === 0) {
		return null;
	}

	const currentTrack = tracks[trackIndex] ?? tracks[0];

	const handleNext = () => setTrackIndex((i) => (i >= tracks.length - 1 ? 0 : i + 1));
	const handlePrevious = () => setTrackIndex((i) => (i === 0 ? tracks.length - 1 : i - 1));

	return (
		<div className={styles.audioPlayer}>
			<DisplayTrack
				currentTrack={currentTrack}
				audioRef={audioRef}
				progressBarRef={progressBarRef}
				setDuration={setDuration}
				handleNext={handleNext}
				trackIndex={trackIndex}
				trackCount={tracks.length}
			/>
			<ProgressBar
				progressBarRef={progressBarRef}
				audioRef={audioRef}
				timeProgress={timeProgress}
				duration={duration}
			/>
			<Controls
				audioRef={audioRef}
				progressBarRef={progressBarRef}
				duration={duration}
				setTimeProgress={setTimeProgress}
				trackCount={tracks.length}
				handleNext={handleNext}
				handlePrevious={handlePrevious}
			/>
		</div>
	);
};
