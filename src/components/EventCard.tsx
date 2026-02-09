/**
 * EventCard Component
 * 
 * Displays a single event in a card format.
 * Shows event name, type, time, description, and private indicator.
 * Clickable to navigate to event detail page.
 */

import { Link } from 'react-router-dom';
import { TEvent } from '../types/event';
import { Card } from './ui/Card';
import { formatEventTime } from '../utils/dateFormat';
import { BookmarkButton } from './BookmarkButton';
import styles from './EventCard.module.css';

// ===== Types =====

interface EventCardProps {
    event: TEvent;
}

// ===== Component =====

export function EventCard({ event }: EventCardProps) {
    const isPrivate = event.permission === 'private';

    // Truncate description to ~150 characters
    const truncatedDescription =
        event.description && event.description.length > 150
            ? event.description.substring(0, 150) + '...'
            : event.description;

    return (
        <Link to={`/events/${event.id}`} className={styles.link}>
            <Card className={styles.card}>
                {/* Event Type Badge */}
                <div className={styles.header}>
                    <span className={`${styles.badge} ${styles[event.event_type]}`}>
                        {event.event_type.replace('_', ' ')}
                    </span>

                    {/* Private Indicator */}
                    {isPrivate && (
                        <span className={styles.privateIndicator} title="Private Event">
                            🔒
                        </span>
                    )}

                    {/* Bookmark Button */}
                    <div className={styles.actionArea}>
                        <BookmarkButton eventId={event.id} size="sm" />
                    </div>
                </div>

                {/* Event Name */}
                <h3 className={styles.title}>{event.name}</h3>

                {/* Event Time */}
                <p className={styles.time}>
                    {formatEventTime(event.start_time)}
                </p>

                {/* Event Description */}
                {truncatedDescription && (
                    <p className={styles.description}>{truncatedDescription}</p>
                )}

                {/* Speakers (if any) */}
                {event.speakers && event.speakers.length > 0 && (
                    <div className={styles.speakers}>
                        <span className={styles.speakersLabel}>Speakers:</span>
                        {event.speakers.map((speaker, index) => (
                            <span key={index} className={styles.speaker}>
                                {speaker.name}
                            </span>
                        ))}
                    </div>
                )}
            </Card>
        </Link>
    );
}
