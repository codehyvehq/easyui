import { AppLink } from '@codehyve/easyui';
import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';

import { menuFor } from './docs-nav.ts';

/** A page of the docs beside its menu. */
export function DocsLayout() {
    const { pathname } = useLocation();
    const menu = useRef<HTMLElement>(null);

    // A page far down the menu is in sight when it opens.
    useEffect(() => {
        const row = menu.current?.querySelector<HTMLElement>('[aria-current=page]');
        if (!menu.current || !row) return;
        const { offsetTop } = row;
        const { scrollTop, clientHeight } = menu.current;
        if (offsetTop < scrollTop || offsetTop > scrollTop + clientHeight - 80) {
            menu.current.scrollTop = offsetTop - clientHeight / 2;
        }
    }, [pathname]);

    return (
        <div className="mx-auto flex w-full max-w-wide flex-1 px-4 md:px-6">
            <nav
                ref={menu}
                aria-label="Docs"
                className="sticky top-14 -ml-3 hidden h-[calc(100dvh-3.5rem)] w-56 flex-none scroll-fade-y overflow-y-auto overscroll-contain py-6 lg:block"
            >
                {menuFor(pathname).map(({ label, items }, index) => (
                    <div key={label ?? index} className="mb-5">
                        {label && <h2 className="mb-1 px-3 text-meta text-ink-3">{label}</h2>}
                        <ul>
                            {items.map((item) => (
                                <li key={item.href}>
                                    <AppLink
                                        href={item.href}
                                        aria-current={item.href === pathname ? 'page' : undefined}
                                        className="flex h-control-sm items-center rounded-control px-3 text-description text-ink-2 transition-colors duration-fast ease-standard hover:bg-hover hover:text-ink aria-[current=page]:bg-pressed aria-[current=page]:font-medium aria-[current=page]:text-ink"
                                    >
                                        <span className="truncate">{item.label}</span>
                                    </AppLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>
            <main id="content" className="min-w-0 flex-1 py-8 lg:pl-10">
                <Outlet />
            </main>
        </div>
    );
}
