/**
 * Event Types
 * 
 * These types define the structure of event data from the HTN API.
 * They ensure type safety throughout the application.
 */

// Each event belongs to one of these categories
export type TEventType = "workshop" | "activity" | "tech_talk";

// Events can be public (anyone can see) or private (login required)
export type TPermission = "public" | "private";

// Speaker information for an event
export type TSpeaker = {
    name: string;
    profile_pic?: string; // Optional URL to speaker's avatar
};

// Main event data structure
export type TEvent = {
    id: number;
    name: string;
    event_type: TEventType;
    permission?: TPermission; // Optional: defaults to public if not specified

    start_time: number; // Unix timestamp in milliseconds
    end_time: number; // Unix timestamp in milliseconds

    description?: string; // Optional: paragraph describing the event
    speakers: TSpeaker[]; // List of speakers (can be empty array)

    public_url?: string; // Optional: URL for general public
    private_url: string; // URL for logged-in hackers
    related_events: number[]; // Array of event IDs that are related
};

// API response can be a single event or array of events
export type TEndpointResponse = TEvent | TEvent[];
