/**
 * Events List Page
 * 
 * Main page that displays all events in a grid layout.
 * 
 * Key Concepts Demonstrated:
 * - useEffect for data fetching
 * - Async/await in React
 * - Loading and error states
 * - Array sorting and filtering
 * - Conditional rendering
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useBookmark } from '../contexts/BookmarkContext';
import { fetchEvents } from '../services/api';
import { TEvent } from '../types/event';
import { EventCard } from '../components/EventCard';
import { Button } from '../components/ui/Button';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilter } from '../components/CategoryFilter';
import styles from './EventsListPage.module.css';

export function EventsListPage() {
    // ===== State =====

    const [events, setEvents] = useState<TEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Filter State
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState<string | null>(null);
    const [showSavedOnly, setShowSavedOnly] = useState(false);

    // ===== Hooks =====

    const { isLoggedIn } = useAuth();
    const { isBookmarked } = useBookmark();

    // ===== Data Fetching =====

    /**
     * Load events from API
     * 
     * This is an async function because fetching data takes time.
     * We use try/catch to handle errors gracefully.
     */
    const loadEvents = async () => {
        try {
            setLoading(true);
            setError(null);

            // Fetch events from API
            const data = await fetchEvents();

            // Sort by start_time (earliest first)
            const sortedEvents = data.sort((a, b) => a.start_time - b.start_time);

            setEvents(sortedEvents);
        } catch (err) {
            // Handle errors
            const errorMessage = err instanceof Error
                ? err.message
                : 'Failed to load events';
            setError(errorMessage);
        } finally {
            // Always runs, whether success or error
            setLoading(false);
        }
    };

    /**
     * useEffect Hook
     * 
     * Runs after component mounts (first render).
     * Empty dependency array [] means "run once on mount".
     */
    useEffect(() => {
        loadEvents();
    }, []); // Empty array = run once on mount

    // ===== Event Filtering =====

    /**
     * Filter events based on authentication status
     * 
     * - Logged out: Show only public events (public_url is not empty)
     * - Logged in: Show all events
     */
    const visibleEvents = events.filter(event => {
        // 1. Permission Check
        if (!isLoggedIn && event.permission === 'private') {
            return false;
        }

        // 2. Search Check
        if (searchQuery && !event.name.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false;
        }

        // 3. Type Check
        if (selectedType && event.event_type !== selectedType) {
            return false;
        }

        // 4. Saved Check
        if (showSavedOnly && !isBookmarked(event.id)) {
            return false;
        }

        return true;
    });

    // ===== Render =====

    // Loading state
    if (loading) {
        return (
            <div className={styles.page}>
                <div className="container">
                    <div className={styles.loadingContainer}>
                        <div className={styles.spinner}></div>
                        <p className={styles.loadingText}>Loading events...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className={styles.page}>
                <div className="container">
                    <div className={styles.errorContainer}>
                        <h2 className={styles.errorTitle}>Oops! Something went wrong</h2>
                        <p className={styles.errorMessage}>{error}</p>
                        <Button onClick={loadEvents} variant="primary">
                            Try Again
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    // Empty state
    if (visibleEvents.length === 0) {
        return (
            <div className={styles.page}>
                <div className="container">
                    <div className={styles.header}>
                        <h1 className={styles.title}>Events</h1>
                        <p className={styles.subtitle}>
                            Discover workshops, activities, and tech talks at Hack the North 2026
                        </p>
                    </div>
                    <div className={styles.emptyContainer}>
                        <p className={styles.emptyText}>
                            {isLoggedIn
                                ? 'No events found.'
                                : 'No public events available. Log in to see all events.'}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // Success state - Display events
    return (
        <div className={styles.page}>
            <div className="container">
                {/* Login Banner for non-authenticated users */}
                {!isLoggedIn && (
                    <div className={styles.banner}>
                        <span className={styles.bannerIcon}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                            </svg>
                        </span>
                        <p className={styles.bannerText}>
                            You're viewing public events only.{' '}
                            <Link to="/login" className={styles.bannerLink}>
                                Log in
                            </Link>{' '}
                            to see all events including private workshops and activities!
                        </p>
                    </div>
                )}

                {/* Page Header */}
                <div className={styles.header}>
                    <h1 className={styles.title}>Events</h1>
                    <p className={styles.subtitle}>
                        Discover workshops, activities, and tech talks at Hack the North 2026
                    </p>

                    <div className={styles.filters}>
                        <SearchBar
                            value={searchQuery}
                            onChange={setSearchQuery}
                        />
                        <CategoryFilter
                            selectedType={selectedType}
                            onSelectType={setSelectedType}
                            showSavedOnly={showSavedOnly}
                            onToggleSaved={() => setShowSavedOnly(!showSavedOnly)}
                        />
                    </div>


                    <p className={styles.count}>
                        Showing {visibleEvents.length} {visibleEvents.length === 1 ? 'event' : 'events'}
                        {!isLoggedIn && ' (public only)'}
                    </p>
                </div>

                {/* Events Grid */}
                <div className={styles.grid}>
                    {visibleEvents.map(event => (
                        <EventCard
                            key={event.id}
                            event={event}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
