import Link from 'next/link';
import { linkResolver } from 'utils/linkResolver';
import { formatEventSchedule } from 'utils/datetimeFormat';
import type { Event } from 'types/event';
import styles from './EventList.module.css';

export interface EventListProps {
	events: Event[];
	/** Shown when there are no events. */
	emptyMessage?: string;
}

export const EventList = ({
	events,
	emptyMessage = 'No upcoming events, check back soon!',
}: EventListProps) => {
	if (events.length === 0) {
		return (
			<div className={styles.wrapper}>
				<p className={styles.noEvents}>{emptyMessage}</p>
			</div>
		);
	}

	return (
		<div className={styles.wrapper}>
			{events.map((event) => (
				<div className={styles.event} key={event._id}>
					<Link href={`/${linkResolver('event', event.slug)}`} className={styles.content}>
						<p className={styles.title}>
							<strong>{event.title}</strong>
						</p>
						<p className={styles.date}>{formatEventSchedule(event)}</p>
					</Link>
				</div>
			))}
		</div>
	);
};
