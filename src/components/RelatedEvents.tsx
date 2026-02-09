/**
 * RelatedEvents Component
 * 
 * Displays a horizontal list of related events.
 * Filters the full event list to find events matching the provided IDs.
 */

import { Link } from 'react-router-dom';
import { TEvent } from '../types/event';
import { Card } from './ui/Card';
import { formatEventTime } from '../utils/dateFormat';
import styles from './RelatedEvents.module.css';

interface RelatedEventsProps {
    relatedEventIds: number[];
    allEvents: TEvent[];
    isLoggedIn: boolean;
}

export function RelatedEvents({ relatedEventIds, allEvents, isLoggedIn }: RelatedEventsProps) {
    // Filter all events to find the ones that match the related IDs
    // Also filter based on auth status (same logic as main list)
    const relatedEvents = allEvents.filter(event => {
        const isRelated = relatedEventIds.includes(event.id);
        const isVisible = isLoggedIn || event.permission === 'public';
        return isRelated && isVisible;
    });

    if (relatedEvents.length === 0) {
        return null;
    }

    return (
        <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Related Events</h2>

            <div className={styles.grid}>
                {relatedEvents.map(event => (
                    <Link key={event.id} to={`/events/${event.id}`} className={styles.link}>
                        <Card className={styles.card}>
                            <div className={styles.cardHeader}>
                                <span className={`${styles.badge} ${styles[event.event_type]}`}>
                                    {event.event_type.replace('_', ' ')}
                                </span>
                                {event.permission === 'private' && (
                                    <span className={styles.privateIndicator} title="Private Event">🔒</span>
                                )}
                            </div>

                            <h3 className={styles.eventTitle}>{event.name}</h3>
                            <p className={styles.eventTime}>{formatEventTime(event.start_time)}</p>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
