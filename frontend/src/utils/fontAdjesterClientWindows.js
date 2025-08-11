'use client';
import { useEffect } from 'react';

export default function FontAdjuster() {
    ////
    useEffect(() => {
        const userAgent = navigator.userAgent || navigator.vendor || window.opera;
        if (userAgent.includes('Windows')) {
            document.body.classList.add('adjust-windows-font');
        }
    }, []);
    ////
    return null;
}
