/**
 * Date Formatting Utilities
 * 
 * Helper functions for formatting timestamps into human-readable dates.
 */

/**
 * Format a Unix timestamp (milliseconds) to a readable date and time string
 * 
 * @param timestamp - Unix timestamp in milliseconds
 * @returns Formatted string like "Jan 12, 2021 at 2:00 PM"
 * 
 * Example:
 * formatEventTime(1610442000000) → "Jan 12, 2021 at 2:00 PM"
 */
export function formatEventTime(timestamp: number): string {
    const date = new Date(timestamp);

    // Format date part (e.g., "Jan 12, 2021")
    const dateStr = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });

    // Format time part (e.g., "2:00 PM")
    const timeStr = date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });

    return `${dateStr} at ${timeStr}`;
}

/**
 * Format a Unix timestamp to just the date
 * 
 * @param timestamp - Unix timestamp in milliseconds
 * @returns Formatted string like "January 12, 2021"
 */
export function formatEventDate(timestamp: number): string {
    const date = new Date(timestamp);

    return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
}

/**
 * Format event duration (start and end time)
 * 
 * @param startTime - Start time Unix timestamp in milliseconds
 * @param endTime - End time Unix timestamp in milliseconds
 * @returns Formatted string like "Jan 12, 2021 • 4:00 AM - 5:30 AM"
 */
export function formatEventDuration(startTime: number, endTime: number): string {
    const startDate = new Date(startTime);
    const endDate = new Date(endTime);

    // Format date part (e.g., "Jan 12, 2021")
    const dateStr = startDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });

    // Format start time (e.g., "4:00 AM")
    const startTimeStr = startDate.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });

    // Format end time (e.g., "5:30 AM")
    const endTimeStr = endDate.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });

    return `${dateStr} • ${startTimeStr} - ${endTimeStr}`;
}
