/**
 * BookmarkButton Component
 * 
 * A button that toggles the bookmarked state of an event.
 * Uses the BookmarkContext to persist changes.
 */

import { useBookmark } from '../contexts/BookmarkContext';
import styles from './BookmarkButton.module.css';

interface BookmarkButtonProps {
    eventId: number;
    className?: string;
    size?: 'sm' | 'md' | 'lg';
}

export function BookmarkButton({ eventId, className = '', size = 'md' }: BookmarkButtonProps) {
    const { isBookmarked, toggleBookmark } = useBookmark();
    const bookmarked = isBookmarked(eventId);

    const handleClick = (e: React.MouseEvent) => {
        // Prevent the click from propagating to parent elements (like the card link)
        e.preventDefault();
        e.stopPropagation();
        toggleBookmark(eventId);
    };

    return (
        <button
            className={`${styles.button} ${styles[size]} ${bookmarked ? styles.active : ''} ${className}`}
            onClick={handleClick}
            aria-label={bookmarked ? "Remove bookmark" : "Bookmark event"}
            title={bookmarked ? "Remove bookmark" : "Bookmark event"}
        >
            {bookmarked ? (
                // Filled Heart
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
            ) : (
                // Outline Heart
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                </svg>
            )}
        </button>
    );
}
