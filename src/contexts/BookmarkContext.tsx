/**
 * Bookmark Context
 * 
 * Manages the state of bookmarked events.
 * Persists data to localStorage so bookmarks remain after refresh.
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface BookmarkContextType {
    bookmarkedIds: number[];
    toggleBookmark: (eventId: number) => void;
    isBookmarked: (eventId: number) => boolean;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export function BookmarkProvider({ children }: { children: ReactNode }) {
    // Initialize state from localStorage if available
    const [bookmarkedIds, setBookmarkedIds] = useState<number[]>(() => {
        try {
            const saved = localStorage.getItem('htn_bookmarks');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('Failed to parse bookmarks from localStorage', error);
            return [];
        }
    });

    // Save to localStorage whenever bookmarks change
    useEffect(() => {
        localStorage.setItem('htn_bookmarks', JSON.stringify(bookmarkedIds));
    }, [bookmarkedIds]);

    const toggleBookmark = (eventId: number) => {
        setBookmarkedIds(prev => {
            if (prev.includes(eventId)) {
                // Remove bookmark
                return prev.filter(id => id !== eventId);
            } else {
                // Add bookmark
                return [...prev, eventId];
            }
        });
    };

    const isBookmarked = (eventId: number) => {
        return bookmarkedIds.includes(eventId);
    };

    return (
        <BookmarkContext.Provider value={{ bookmarkedIds, toggleBookmark, isBookmarked }}>
            {children}
        </BookmarkContext.Provider>
    );
}

export function useBookmark() {
    const context = useContext(BookmarkContext);
    if (context === undefined) {
        throw new Error('useBookmark must be used within a BookmarkProvider');
    }
    return context;
}
