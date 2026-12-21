import { TbMusic } from 'react-icons/tb';
import { getSanityFileUrl } from 'utils/getSanityFileUrl';
import type { AudioRef, RangeRef, Track } from './types';
import styles from './Playlist.module.css';

interface DisplayTrackProps {
	currentTrack: Track;
	audioRef: AudioRef;
	progressBarRef: RangeRef;
	setDuration: (seconds: number) => void;
	handleNext: () => void;
	trackIndex: number;
	trackCount: number;
}

export const DisplayTrack = ({
	currentTrack,
	audioRef,
	progressBarRef,
	setDuration,
	handleNext,
	trackIndex,
	trackCount,
}: DisplayTrackProps) => {
	let src: string | undefined;
	try {
		src = getSanityFileUrl(currentTrack.file)?.url;
	} catch {
		src = undefined;
	}

	const onLoadedMetadata = () => {
		const seconds = audioRef.current?.duration ?? 0;
		setDuration(seconds);
		if (progressBarRef.current) {
			progressBarRef.current.max = String(seconds);
		}
	};

	return (
		<div>
			<audio
				src={src}
				ref={audioRef}
				onLoadedMetadata={onLoadedMetadata}
				onEnded={handleNext}
			/>
			<div className={styles.audioInfo}>
				<p className={styles.title}>{currentTrack.title}</p>
				{currentTrack.artist && <p className={styles.artist}>By {currentTrack.artist}</p>}
				{trackCount > 1 && (
					<p className={styles.trackNumber}>
						<TbMusic aria-hidden />
						{trackIndex + 1} / {trackCount}
					</p>
				)}
			</div>
		</div>
	);
};
