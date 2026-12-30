import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';

import {
    Button,
    ConfirmDangerDialog,
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    Toaster,
    toast,
} from '../src/index.js';

test('a dialog opens, closes with Escape and gives the focus back', async () => {
    render(
        <Dialog>
            <DialogTrigger asChild>
                <Button>Share</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle>Share this report</DialogTitle>
                <DialogDescription>Anyone with the link can read it.</DialogDescription>
            </DialogContent>
        </Dialog>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Share' }));
    expect(screen.getByRole('dialog', { name: 'Share this report' })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Share' })).toHaveFocus();
});

test('a dangerous action waits for the exact phrase', async () => {
    const onConfirm = vi.fn();
    render(
        <ConfirmDangerDialog
            open
            onOpenChange={() => {}}
            title="Delete Harbor Studio"
            warning="Every file goes with it."
            phrase="harbor-studio"
            confirmLabel="Delete workspace"
            onConfirm={onConfirm}
        />,
    );
    const confirm = screen.getByRole('button', { name: 'Delete workspace' });
    await userEvent.type(screen.getByRole('textbox'), 'harbor');
    expect(confirm).toBeDisabled();
    await userEvent.type(screen.getByRole('textbox'), '-studio');
    await userEvent.click(confirm);
    expect(onConfirm).toHaveBeenCalledOnce();
});

test('a menu works with the keyboard alone', async () => {
    const onSelect = vi.fn();
    render(
        <DropdownMenu>
            <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem onSelect={onSelect}>Archive</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>,
    );
    await userEvent.tab();
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');
    expect(onSelect).toHaveBeenCalledOnce();
});

test('a toast shows what was said from anywhere', () => {
    render(<Toaster />);
    act(() => void toast.success('Invoice sent'));
    expect(screen.getByText('Invoice sent')).toBeInTheDocument();
});
