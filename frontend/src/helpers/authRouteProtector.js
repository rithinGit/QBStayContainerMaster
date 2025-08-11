'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAtom } from 'jotai';
import { userSessionData } from '@/dataSets/userSessionDataAtom';

export default function ProtectedRoute({ children }) {
    ////
    const [userSessionDataSet] = useAtom(userSessionData);
    const router = useRouter();
    const [hydrated, setHydrated] = useState(false);
    // This makes sure hydration is complete before we run auth logic
    useEffect(() => {
        if (typeof window !== 'undefined') {
            setHydrated(true);
        }
    }, []);
    ////
    useEffect(() => {
        ////
        if (!hydrated) return;
        ////
        const token = userSessionDataSet?.accessToken;
        const isValid = typeof token === 'string' && token.length > 10;
        ////
        if (!isValid) {
            ////
            console.warn('🚫 Not authenticated. Redirecting...');
            router.replace('/home');
            ////
        } else {
            ////
            //console.info('✅ Authenticated');
            ////
        }
    }, [hydrated, userSessionDataSet, router]);
    // Don't render children until hydration is confirmed
    if (!hydrated) return null;
    ////
    return children;
    ////
}
