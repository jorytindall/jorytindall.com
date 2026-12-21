import { useState, useEffect, useRef } from 'react';
import {
	TbPlayerPlayFilled,
	TbPlayerPauseFilled,
	TbPlayerSkipBackFilled,
	TbPlayerSkipForwardFilled,
	TbPlayerTrackNextFilled,
	TbPlayerTrackPrevFilled,
	TbVolume,
	TbVolumeOff,
	TbVolume2,
} from 'react-icons/tb';
import type { AudioRef, RangeRef } from './types';
import styles from './Playlist.module.css';

interface ControlsProps {
	audioRef: AudioRef;
	progressBarRef: RangeRef;
	duration: number;
	setTimeProgress: (seconds: number) => void;
	trackCount: number;
	handleNext: () => void;
	handlePrevious: () => void;
}

export const Controls = ({
	audioRef,
	progressBarRef,
	duration,
	setTimeProgress,
	trackCount,
	handleNext,
	handlePrevious,
}: ControlsProps) => {
	const [isPlaying, setIsPlaying] = useState(false);
	const [volume, setVolume] = useState(80);
	const [muteVolume, setMuteVolume] = useState(false);

	const playAnimationRef = useRef<number>(0);

	const togglePlayPause = () => {
		setIsPlaying((prev) => !prev);
	};

	useEffect(() => {
		const audio = audioRef.current;
		if (!audio) return;
		if (isPlaying) {
			// play() rejects if the browser blocks it; reflect that in the button.
			audio.play()?.catch(() => setIsPlaying(false));
		} else {
			audio.pause();
		}

		const animate = () => {
			const bar = progressBarRef.current;
			if (audioRef.current && bar) {
				const currentTime = audioRef.current.currentTime ?? 0;
				setTimeProgress(currentTime);
				bar.value = String(currentTime);
				bar.style.setProperty(
					'--range-progress',
					`${duration ? (currentTime / duration) * 100 : 0}%`,
				);
			}
			playAnimationRef.current = requestAnimationFrame(animate);
		};

		playAnimationRef.current = requestAnimationFrame(animate);

		return () => cancelAnimationFrame(playAnimationRef.current);
	}, [isPlaying, audioRef, duration, progressBarRef, setTimeProgress]);

	// Navigation between tracks
	const skipForward = () => {
		if (audioRef.current) audioRef.current.currentTime += 15;
	};

	const skipBackward = () => {
		if (audioRef.current) audioRef.current.currentTime -= 15;
	};

	useEffect(() => {
		if (audioRef.current) {
			audioRef.current.volume = volume / 100;
			audioRef.current.muted = muteVolume;
		}
	}, [volume, audioRef, muteVolume]);

	return (
		<div className={styles.controlsWrapper}>
			<div className={styles.controls}>
				{trackCount > 1 && (
					<>
						<button
							type="button"
							onClick={handlePrevious}
							className={styles.controlButtonSmall}
							aria-label="Previous track"
						>
							<TbPlayerSkipBackFilled />
						</button>
						<button
							type="button"
							onClick={skipBackward}
							className={styles.controlButtonSmall}
							aria-label="Skip backwards"
						>
							<TbPlayerTrackPrevFilled />
						</button>
					</>
				)}
				<button
					onClick={togglePlayPause}
					type="button"
					className={styles.controlButton}
					aria-label={isPlaying ? 'Pause' : 'Play'}
				>
					{isPlaying ? <TbPlayerPauseFilled /> : <TbPlayerPlayFilled />}
				</button>
				{trackCount > 1 && (
					<>
						<button
							type="button"
							onClick={skipForward}
							className={styles.controlButtonSmall}
							aria-label="Skip forwards"
						>
							<TbPlayerTrackNextFilled />
						</button>
						<button
							type="button"
							onClick={handleNext}
							className={styles.controlButtonSmall}
							aria-label="Next track"
						>
							<TbPlayerSkipForwardFilled />
						</button>
					</>
				)}
			</div>
			<div className={styles.volume}>
				<button
					onClick={() => setMuteVolume((prev) => !prev)}
					type="button"
					className={styles.controlButtonSmall}
					aria-label={muteVolume ? 'Unmute' : 'Mute'}
					aria-pressed={muteVolume}
				>
					{muteVolume || volume < 5 ? (
						<TbVolumeOff />
					) : volume < 40 ? (
						<TbVolume2 />
					) : (
						<TbVolume />
					)}
				</button>
				<input
					type="range"
					min={0}
					max={100}
					value={volume}
					onChange={(e) => setVolume(Number(e.target.value))}
					aria-label="Volume"
					className={styles.volumeSlider}
				/>
			</div>
		</div>
	);
};
