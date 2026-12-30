'use client';

import { Columns3Icon } from 'lucide-react';
import { Button } from '../ui/button.js';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu.js';

export interface ColumnMenuProps {
    /** The columns that may be hidden. Leave out the one that names the row. */
    options: ReadonlyArray<{ value: string; label: string }>;
    /** The ids of the hidden ones, for `hiddenColumns` of a `DataTable`. */
    hidden: ReadonlyArray<string>;
    onHiddenChange: (hidden: Array<string>) => void;
}

/** Which columns a table shows. It stands last in the toolbar, after the sort. */
export function ColumnMenu({ options, hidden, onHiddenChange }: ColumnMenuProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    <Columns3Icon aria-hidden strokeWidth={1.75} />
                    Columns
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-44">
                {options.map((option) => (
                    <DropdownMenuCheckboxItem
                        key={option.value}
                        checked={!hidden.includes(option.value)}
                        onSelect={(event) => event.preventDefault()}
                        onCheckedChange={(isShown) =>
                            onHiddenChange(
                                isShown ? hidden.filter((one) => one !== option.value) : [...hidden, option.value],
                            )
                        }
                    >
                        {option.label}
                    </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
