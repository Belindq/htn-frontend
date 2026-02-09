/**
 * Header Component
 * 
 * The main navigation header that appears on all pages.
 * Now integrated with AuthContext to show login/logout based on auth state.
 */

import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/Button';
import styles from './Header.module.css';

export function Header() {
    // Get auth state and logout function from context
    const { isLoggedIn, user, logout } = useAuth();

    return (
        <header className={styles.header}>
            <div className="container">
                <div className={styles.content}>
                    {/* Logo/Title */}
                    {/* Logo/Title */}
                    <Link to="/" className={styles.logo}>
                        <img
                            src="https://hackthenorth.com/apple-touch-icon.png"
                            alt="Hack the North Logo"
                            className={styles.logoImage}
                        />
                    </Link>

                    {/* Navigation */}
                    <nav className={styles.nav}>
                        <Link to="/" className={styles.navLink}>
                            Events
                        </Link>

                        {isLoggedIn ? (
                            <div className={styles.userSection}>
                                <span className={styles.username}>
                                    {user?.username}
                                </span>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={logout}
                                >
                                    Logout
                                </Button>
                            </div>
                        ) : (
                            <Link to="/login">
                                <Button variant="primary" size="sm">
                                    Login
                                </Button>
                            </Link>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    );
}
