import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';

import { Button } from '../src/index.js';

test('a click runs its action', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Create invoice</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Create invoice' }));
    expect(onClick).toHaveBeenCalledOnce();
});

test('while it is loading a click does nothing', async () => {
    const onClick = vi.fn();
    render(
        <Button loading onClick={onClick}>
            Saving
        </Button>,
    );
    await userEvent.click(screen.getByRole('button'), { pointerEventsCheck: 0 });
    expect(onClick).not.toHaveBeenCalled();
});

test('asChild gives a link the look of a button', () => {
    render(
        <Button asChild>
            <a href="/plans">See plans</a>
        </Button>,
    );
    expect(screen.getByRole('link', { name: 'See plans' })).toHaveAttribute('href', '/plans');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

test('a class of the caller wins over its own', () => {
    render(<Button className="px-8">Wide</Button>);
    const { classList } = screen.getByRole('button');
    expect([...classList].filter((name) => /^px-/.test(name))).toEqual(['px-8']);
});
