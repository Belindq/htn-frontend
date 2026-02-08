/**
 * Card Component
 * 
 * A simple container component for grouping related content.
 * Provides consistent padding, background, and shadow.
 */

import { HTMLAttributes, ReactNode } from 'react';
import styles from './Card.module.css';

// ===== Types =====

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

// ===== Component =====

export function Card({ children, className = '', ...rest }: CardProps) {
    const cardClasses = [styles.card, className].filter(Boolean).join(' ');

    return (
        <div className={cardClasses} {...rest}>
            {children}
        </div>
    );
}
