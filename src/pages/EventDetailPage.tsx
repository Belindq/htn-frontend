/**
 * Event Detail Page
 * 
 * This page (route: /events/:id) shows detailed information about a single event.
 * 
 * Features to be added:
 * - Fetch event by ID from API
 * - Display full event details
 * - Show speakers
 * - Display related events
 * - Share button
 * - Bookmark button
 * - Handle private event access control
 */

import { useParams } from 'react-router-dom';
import styles from './EventDetailPage.module.css';

export function EventDetailPage() {
    // useParams hook extracts the :id from the URL
    // Example: /events/5 → params.id = "5"
    const params = useParams<{ id: string }>();
    const eventId = params.id;

    return (
        <div className={styles.page}>
            <div className="container">
                <h1 className={styles.title}>Event Details</h1>
                <p className={styles.subtitle}>Event ID: {eventId}</p>

                {/* TODO: Fetch and display event details */}
                <div className={styles.placeholder}>
                    <p>Event details will appear here...</p>
                </div>
            </div>
        </div>
    );
}
