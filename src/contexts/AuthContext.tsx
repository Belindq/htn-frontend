/**
 * Authentication Context
 * 
 * This context provides authentication state and functions to the entire app.
 * Any component can access auth state without prop drilling.
 * 
 * Key Concepts:
 * - Context: A way to share data across the component tree without passing props
 * - Provider: A component that makes the context value available to children
 * - Custom Hook: A reusable function that uses React hooks (useAuth)
 */

import { createContext, useContext, useState, ReactNode } from 'react';

// ===== Types =====

type User = {
    username: string;
};

type AuthContextType = {
    isLoggedIn: boolean;
    user: User | null;
    login: (username: string, password: string) => boolean;
    logout: () => void;
};

// ===== Context Creation =====

// createContext creates a "container" for our auth state
// We pass null as default, but will provide real values via Provider
const AuthContext = createContext<AuthContextType | null>(null);

// ===== Provider Component =====

type AuthProviderProps = {
    children: ReactNode;  // ReactNode = any valid React content (components, strings, etc.)
};

export function AuthProvider({ children }: AuthProviderProps) {
    // State to track if user is logged in
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // State to store user information
    const [user, setUser] = useState<User | null>(null);

    /**
     * Login function
     * 
     * Checks credentials against hardcoded values (as per requirements).
     * In a real app, this would call an API.
     * 
     * @param username - The username to check
     * @param password - The password to check
     * @returns true if login successful, false otherwise
     */
    const login = (username: string, password: string): boolean => {
        // Hardcoded credentials from requirements
        if (username === 'hacker' && password === 'htn2026') {
            setIsLoggedIn(true);
            setUser({ username });
            return true;
        }
        return false;
    };

    /**
     * Logout function
     * 
     * Clears user state and sets isLoggedIn to false.
     */
    const logout = () => {
        setIsLoggedIn(false);
        setUser(null);
    };

    // The value object that will be available to all consumers
    const value: AuthContextType = {
        isLoggedIn,
        user,
        login,
        logout,
    };

    // Provider makes the value available to all children
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// ===== Custom Hook =====

/**
 * useAuth Hook
 * 
 * Custom hook to access auth context in any component.
 * This is a convenience wrapper around useContext.
 * 
 * Usage:
 *   const { isLoggedIn, user, login, logout } = useAuth();
 * 
 * @throws Error if used outside AuthProvider
 */
export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);

    // If context is null, it means we're using useAuth outside of AuthProvider
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}
