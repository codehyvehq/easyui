import { NavCommandPalette } from '@codehyve/easyui';
import { useState } from 'react';
import { Outlet, ScrollRestoration, useNavigate } from 'react-router';

import { found } from './docs-nav.ts';
import { TopBar } from './top-bar.tsx';

/** What every page has: the bar at the top and the search. */
export function Site() {
    const navigate = useNavigate();
    const [isSearching, setIsSearching] = useState(false);

    return (
        <div className="flex min-h-dvh flex-col bg-canvas">
            <TopBar onSearch={() => setIsSearching(true)} />
            <Outlet />
            <NavCommandPalette
                open={isSearching}
                onOpenChange={setIsSearching}
                placeholder="Search the docs"
                empty="Nothing matches."
                groups={found}
                onSelect={(href) => void navigate(href)}
            />
            <ScrollRestoration />
        </div>
    );
}
