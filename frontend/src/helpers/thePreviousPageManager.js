const STORAGE_KEY = 'previousPage';

export const storePreviousPage = ({ type, route, location }) => {
    if (typeof window !== 'undefined') {
        const newEntry = { type, route, location };
        const existing = sessionStorage.getItem(STORAGE_KEY);
        try {
            let parsed = existing ? JSON.parse(existing) : [];
            if (!Array.isArray(parsed)) {
                parsed = [];
            }
            const index = parsed.findIndex(item => item.type === type);
            if (index !== -1) {
                // Remove the existing item
                parsed.splice(index, 1);
            }
            // Push the new item to the end
            parsed.push(newEntry);
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        } catch (e) {
            // Fallback: store as new array
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify([newEntry]));
        }
    }
};

export const getPreviousPage = (fromWhere) => {
    if (typeof window === 'undefined') {
        return { type: 1, route: 'Home', location: '/home' };
    }
    const stored = sessionStorage.getItem(STORAGE_KEY);
    try {
        const parsed = stored ? JSON.parse(stored) : [];
        if (!Array.isArray(parsed)) {
            return { type: 1, route: 'Home', location: '/home' };
        }
        if (fromWhere === 1) {
            const match = [...parsed].reverse().find(
                item => item.type === 1 || item.type === 2
            );
            return match || { type: 1, route: 'Home', location: '/home' };
        }
        if (fromWhere === 2) {
            const match = [...parsed].reverse().find(
                item => item.type === 3
            );
            return match || { type: 1, route: 'Home', location: '/home' };
        }
        // Default fallback
        return { type: 1, route: 'Home', location: '/home' };
    } catch (e) {
        return { type: 1, route: 'Home', location: '/home' };
    }
};
