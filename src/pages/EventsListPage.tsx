/**
 * Events List Page
 * 
 * This is the main page (route: /) that displays all events.
 * 
 * Features to be added:
 * - Fetch events from API
 * - Sort by start_time
 * - Filter public/private based on login
 * - Search and filter UI
 * - Event cards grid
 */

import styles from './EventsListPage.module.css';

export function EventsListPage() {
    return (
        <div className={styles.page}>
            <div className="container">
                <h1 className={styles.title}>Events</h1>
                <p className={styles.subtitle}>
                    Discover workshops, activities, and tech talks at Hack the North 2026
                </p>

                {/* TODO: Add search and filter controls */}

                {/* TODO: Add event cards grid */}
                <div className={styles.placeholder}>
                    <p>Events will appear here...</p>
                </div>
            </div>
        </div>
    );
}
