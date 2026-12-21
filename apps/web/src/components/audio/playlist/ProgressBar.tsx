import type { AudioRef, RangeRef } from './types';
import styles from './Playlist.module.css';

interface ProgressBarProps {
	progressBarRef: RangeRef;
	audioRef: AudioRef;
	timeProgress: number;
	duration: number;
}

/** Seconds as mm:ss; anything unusable reads 00:00. */
export const formatTime = (time: number) => {
	if (!time || Number.isNaN(time)) {
		return '00:00';
	}
	const minutes = String(Math.floor(time / 60)).padStart(2, '0');
	const seconds = String(Math.floor(time % 60)).padStart(2, '0');
	return `${minutes}:${seconds}`;
};

export const ProgressBar = ({
	progressBarRef,
	audioRef,
	timeProgress,
	duration,
}: ProgressBarProps) => {
	const handleProgressChange = () => {
		if (audioRef.current && progressBarRef.current) {
			audioRef.current.currentTime = Number(progressBarRef.current.value);
		}
	};

	return (
		<div className={styles.progress}>
			<span>{formatTime(timeProgress)}</span>
			<input
				type="range"
				aria-label="Seek"
				className={styles.progressBar}
				ref={progressBarRef}
				defaultValue="0"
				onChange={handleProgressChange}
			/>
			<span>{formatTime(duration)}</span>
		</div>
	);
};
