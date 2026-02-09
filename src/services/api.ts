/**
 * API Service Layer
 * 
 * Centralizes all API calls to the Hack the North API.
 * 
 * Benefits:
 * - Single source of truth for API endpoints
 * - Consistent error handling
 * - Easy to mock for testing
 * - Type-safe with TypeScript
 */

import { TEvent } from '../types/event';

// Base URL for the HTN API
const API_BASE_URL = 'https://api.hackthenorth.com/v3';

/**
 * Fetch all events from the API
 * 
 * @returns Promise that resolves to array of events
 * @throws Error if the fetch fails
 */
export async function fetchEvents(): Promise<TEvent[]> {
    try {
        // Make HTTP GET request
        const response = await fetch(`${API_BASE_URL}/events`);

        // Check if response is OK (status 200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse JSON response
        const data: TEvent[] = await response.json();

        return data;
    } catch (error) {
        // Re-throw with more context
        if (error instanceof Error) {
            throw new Error(`Failed to fetch events: ${error.message}`);
        }
        throw new Error('Failed to fetch events: Unknown error');
    }
}

/**
 * Fetch a single event by ID
 * 
 * Since the API doesn't have a single-event endpoint,
 * we fetch all events and filter by ID.
 * 
 * @param id - Event ID to fetch
 * @returns Promise that resolves to the event or null if not found
 */
export async function fetchEventById(id: number): Promise<TEvent | null> {
    try {
        const events = await fetchEvents();
        const event = events.find(e => e.id === id);
        return event || null;
    } catch (error) {
        // Re-throw the error from fetchEvents
        throw error;
    }
}
