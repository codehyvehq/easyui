'use client';

import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from 'lucide-react';
import { Button } from '../ui/button.js';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu.js';
import { Tag } from '../ui/tag.js';

export interface SortOption {
    value: string;
    label: string;
    /** What each direction is called, such as "smallest first". */
    up: string;
    down: string;
    /** It is down when it is put on. */
    startsDown?: boolean;
}

export interface SortMenuProps {
    /** The orders that are on, the most important one first: `type`, or `-size` for down. */
    value: Array<string>;
    options: Array<SortOption>;
    onValueChange: (value: Array<string>) => void;
    /** Open at first, when the menu keeps its own state. */
    defaultOpen?: boolean;
}

const read = (order: string) => ({ order, by: order.replace(/^-/, ''), isDown: order.startsWith('-') });

/** The orders of a list, behind a button like the one of `FilterMenu`. Several can be on. */
export function SortMenu({ value, options, onValueChange, defaultOpen }: SortMenuProps) {
    const on = value.map(read);
    const turn = ({ value: by, startsDown }: SortOption) => {
        const others = on.filter((order) => order.by !== by).map(({ order }) => order);
        onValueChange(others.length < on.length ? others : [...others, startsDown ? `-${by}` : by]);
    };

    return (
        <DropdownMenu modal={false} defaultOpen={defaultOpen}>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" aria-label={on.length > 0 ? `Sort, ${on.length} on` : undefined}>
                    <ArrowUpDownIcon aria-hidden strokeWidth={1.75} />
                    <span className="@max-[34rem]:sr-only">Sort</span>
                    {on.length > 0 && <span className="text-meta text-ink-3 tabular-nums">{on.length}</span>}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" aria-label="Sort">
                {options.map((option) => (
                    <DropdownMenuCheckboxItem
                        key={option.value}
                        checked={on.some(({ by }) => by === option.value)}
                        onSelect={(event) => event.preventDefault()}
                        onCheckedChange={() => turn(option)}
                    >
                        {option.label}
                    </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export type SortTagsProps = Omit<SortMenuProps, 'defaultOpen'>;

/** The orders that are on, as chips. A press turns one around; its cross takes it off. */
export function SortTags({ value, options, onValueChange }: SortTagsProps) {
    const on = value.map(read);
    if (on.length === 0) return null;

    return (
        <ul aria-label="Sorted by" className="flex min-w-0 flex-wrap items-center gap-2">
            {on.map(({ by, isDown }, at) => {
                const option = options.find((one) => one.value === by);
                if (!option) return null;
                const Arrow = isDown ? ArrowDownIcon : ArrowUpIcon;

                return (
                    <li key={by} className="flex min-w-0">
                        <Tag
                            removeLabel={`Take off ${option.label}`}
                            onPress={() => onValueChange(value.toSpliced(at, 1, isDown ? by : `-${by}`))}
                            onRemove={() => onValueChange(value.toSpliced(at, 1))}
                        >
                            <Arrow aria-hidden strokeWidth={1.75} className="size-3.5" />
                            {option.label}, {isDown ? option.down : option.up}
                        </Tag>
                    </li>
                );
            })}
        </ul>
    );
}
