'use client';

import * as React from 'react';

import { SettingsNav, SettingsNavGroup, SettingsNavItem } from './settings-layout.js';
import { AppLink } from '../../lib/link.js';
import { activeItem, navItems } from '../../lib/navigation.js';
import type { NavGroup } from '../../lib/navigation.js';

/**
 * A settings menu drawn from menu groups: a {@link SettingsNav} with the current page's row
 * active, its links through `LinkProvider`. Pass it as `SettingsLayout`'s `nav`.
 */
function SettingsMenu({ groups, currentPath }: { groups: ReadonlyArray<NavGroup>; currentPath: string }) {
    const current = activeItem(currentPath, navItems(groups))?.href;
    const row = React.useRef<HTMLElement>(null);

    // Where the menu is one row, the current page may be past its edge.
    React.useEffect(() => {
        row.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    }, [current]);

    return (
        <SettingsNav ref={row}>
            {groups
                .filter((group) => group.items.length > 0)
                .map((group, index) => (
                    <SettingsNavGroup key={group.label ?? index} label={group.label}>
                        {group.items.map((item) => (
                            <SettingsNavItem key={item.href} asChild isActive={item.href === current}>
                                <AppLink href={item.href}>
                                    {item.icon ? <item.icon strokeWidth={1.75} /> : null}
                                    {item.label}
                                </AppLink>
                            </SettingsNavItem>
                        ))}
                    </SettingsNavGroup>
                ))}
        </SettingsNav>
    );
}

export { SettingsMenu };

export type SettingsMenuProps = React.ComponentProps<typeof SettingsMenu>;
