/**
 * Event Detail Page
 * 
 * Displays detailed information about a specific event.
 * Fetches all events to support both the current event view and the related events section.
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { fetchEvents } from '../services/api';
import { TEvent } from '../types/event';
import { Button } from '../components/ui/Button';
import { RelatedEvents } from '../components/RelatedEvents';
import { BookmarkButton } from '../components/BookmarkButton';
import { formatEventDuration } from '../utils/dateFormat';
import styles from './EventDetailPage.module.css';

export function EventDetailPage() {
    const { id } = useParams<{ id: string }>();
    const eventId = Number(id);
    const { isLoggedIn } = useAuth();

    // State
    const [event, setEvent] = useState<TEvent | null>(null);
    const [allEvents, setAllEvents] = useState<TEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch data
    useEffect(() => {
        const loadData = async () => {
            // If valid ID provided
            if (isNaN(eventId)) {
                setError('Invalid event ID');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                // Fetch all events (needed for related events functionality)
                const events = await fetchEvents();
                setAllEvents(events);

                // Find current event
                const foundEvent = events.find(e => e.id === eventId);

                if (foundEvent) {
                    setEvent(foundEvent);
                } else {
                    setError('Event not found');
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load event');
            } finally {
                setLoading(false);
            }
        };

        loadData();

        // Scroll to top when ID changes (navigation from related events)
        window.scrollTo(0, 0);
    }, [eventId]);

    // Loading state
    if (loading) {
        return (
            <div className={styles.page}>
                <div className="container">
                    <div className={styles.loadingContainer}>
                        <div className={styles.spinner}></div>
                        <p>Loading event details...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Error state
    if (error || !event) {
        return (
            <div className={styles.page}>
                <div className="container">
                    <div className={styles.errorContainer}>
                        <h2>Event not found</h2>
                        <p>{error || "The event you're looking for doesn't exist."}</p>
                        <Link to="/">
                            <Button variant="primary">Back to Events</Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const isPrivate = event.permission === 'private';

    return (
        <div className={styles.page}>
            <div className="container">
                {/* Back Navigation */}
                <Link to="/" className={styles.backLink}>
                    ← Back to Events
                </Link>

                {/* Event Header */}
                <div className={styles.header}>
                    <div className={styles.badges}>
                        <span className={`${styles.badge} ${styles[event.event_type]}`}>
                            {event.event_type.replace('_', ' ')}
                        </span>
                        {isPrivate && (
                            <span className={styles.privateBadge}>
                                🔒 Private Event
                            </span>
                        )}
                    </div>

                    <h1 className={styles.title}>{event.name}</h1>

                    <div className={styles.meta}>
                        <p className={styles.time}>
                            {formatEventDuration(event.start_time, event.end_time)}
                        </p>
                        <BookmarkButton eventId={event.id} size="lg" className={styles.bookmarkBtn} />
                    </div>
                </div>

                {/* Main Content Layout */}
                <div className={styles.contentGrid}>
                    {/* Left Column: Description & Actions */}
                    <div className={styles.mainContent}>
                        <div className={styles.description}>
                            <h3>About this event</h3>
                            <p>{event.description}</p>
                        </div>

                        {/* Event Links (Public/Private) */}
                        <div className={styles.actions}>
                            {event.public_url && (
                                <a
                                    href={event.public_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.actionLink}
                                >
                                    <Button variant="primary">
                                        View Public Stream
                                    </Button>
                                </a>
                            )}

                            {event.private_url && (
                                isLoggedIn ? (
                                    <a
                                        href={event.private_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.actionLink}
                                    >
                                        <Button variant={event.public_url ? "secondary" : "primary"}>
                                            View Private Stream 🔒
                                        </Button>
                                    </a>
                                ) : (
                                    <div className={styles.loginPrompt}>
                                        <p>Log in to access the private stream for this event.</p>
                                        <Link to="/login">
                                            <Button variant="secondary">Log In to View</Button>
                                        </Link>
                                    </div>
                                )
                            )}
                        </div>
                    </div>

                    {/* Right Column: Speakers */}
                    <div className={styles.sidebar}>
                        <div className={styles.speakersCard}>
                            <h3>Speakers</h3>
                            {event.speakers && event.speakers.length > 0 ? (
                                <div className={styles.speakersList}>
                                    {event.speakers.map((speaker, index) => (
                                        <div key={index} className={styles.speakerItem}>
                                            {speaker.profile_pic ? (
                                                <img
                                                    src={speaker.profile_pic}
                                                    alt={speaker.name}
                                                    className={styles.speakerAvatar}
                                                />
                                            ) : (
                                                <div className={styles.speakerAvatarPlaceholder}>
                                                    {speaker.name.charAt(0)}
                                                </div>
                                            )}
                                            <span className={styles.speakerName}>{speaker.name}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className={styles.noSpeakers}>No speakers listed.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Related Events Section */}
                {event.related_events && event.related_events.length > 0 && (
                    <RelatedEvents
                        relatedEventIds={event.related_events}
                        allEvents={allEvents}
                        isLoggedIn={isLoggedIn}
                    />
                )}
            </div>
        </div>
    );
}
