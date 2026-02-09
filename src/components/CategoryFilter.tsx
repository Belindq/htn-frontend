/**
 * CategoryFilter Component
 * 
 * A set of pills to filter events by type.
 */
import styles from './CategoryFilter.module.css';

interface CategoryFilterProps {
    selectedType: string | null;
    onSelectType: (type: string | null) => void;
    showSavedOnly: boolean;
    onToggleSaved: () => void;
}

const EVENT_TYPES: { id: string | null; label: string }[] = [
    { id: null, label: 'All' },
    { id: 'workshop', label: 'Workshops' },
    { id: 'tech_talk', label: 'Tech Talks' },
    { id: 'activity', label: 'Activities' },
];

export function CategoryFilter({ selectedType, onSelectType, showSavedOnly, onToggleSaved }: CategoryFilterProps) {
    return (
        <div className={styles.container}>
            {EVENT_TYPES.map((type) => (
                <button
                    key={type.id || 'all'}
                    className={`${styles.pill} ${selectedType === type.id ? styles.active : ''}`}
                    onClick={() => onSelectType(type.id)}
                >
                    {type.label}
                </button>
            ))}
            <div className={styles.separator} />
            <button
                className={`${styles.pill} ${showSavedOnly ? styles.active : ''}`}
                onClick={onToggleSaved}
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
                Saved Only
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
            </button>
        </div>
    );
}
