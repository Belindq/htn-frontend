/**
 * Login Page
 * 
 * Allows users to log in to view private events.
 * 
 * Key Concepts Demonstrated:
 * - Controlled components (React manages input values via state)
 * - Form validation
 * - Using Context (useAuth hook)
 * - Form submission handling
 * - Error states
 */

import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import styles from './LoginPage.module.css';

export function LoginPage() {
    // ===== State =====

    // Controlled component: React owns the input values
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    // Error message state
    const [error, setError] = useState('');

    // Loading state (for better UX)
    const [isLoading, setIsLoading] = useState(false);

    // ===== Hooks =====

    // Get login function from AuthContext
    const { login } = useAuth();

    // useNavigate hook for programmatic navigation
    const navigate = useNavigate();

    // ===== Handlers =====

    /**
     * Handle form submission
     * 
     * FormEvent<HTMLFormElement> is the TypeScript type for form submit events
     */
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        // Prevent default form submission (which would reload the page)
        e.preventDefault();

        // Clear any previous errors
        setError('');

        // Basic validation
        if (!username || !password) {
            setError('Please enter both username and password');
            return;
        }

        // Simulate loading state (makes it feel more real)
        setIsLoading(true);

        // Attempt login
        const success = login(username, password);

        setIsLoading(false);

        if (success) {
            // Redirect to home page on successful login
            navigate('/');
        } else {
            // Show error message
            setError('Invalid username or password');
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <Card>
                    <h1 className={styles.title}>Welcome Back</h1>
                    <p className={styles.subtitle}>
                        Log in to access all events
                    </p>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className={styles.form}>
                        {/* Username Input */}
                        <Input
                            label="Username"
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            disabled={isLoading}
                            autoComplete="username"
                        />

                        {/* Password Input */}
                        <Input
                            label="Password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={isLoading}
                            autoComplete="current-password"
                        />

                        {/* Error Message */}
                        {error && (
                            <div className={styles.errorMessage} role="alert">
                                {error}
                            </div>
                        )}

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            disabled={isLoading}
                            className={styles.submitButton}
                        >
                            {isLoading ? 'Logging in...' : 'Log In'}
                        </Button>
                    </form>

                    {/* Hint for testing */}
                    <div className={styles.hint}>
                        <p className={styles.hintTitle}>Demo Credentials:</p>
                        <p className={styles.hintText}>Username: <code>hacker</code></p>
                        <p className={styles.hintText}>Password: <code>htn2026</code></p>
                    </div>
                </Card>
            </div>
        </div>
    );
}
