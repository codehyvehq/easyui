import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { expect, test, vi } from 'vitest';

import {
    Combobox,
    Field,
    FieldControl,
    FieldDescription,
    FieldError,
    FieldLabel,
    Input,
    NumberInput,
    PasswordInput,
    Switch,
    TagInput,
} from '../src/index.js';

test('a field ties its label, help and error to the control', () => {
    render(
        <Field invalid>
            <FieldLabel>Billing email</FieldLabel>
            <FieldControl>
                <Input />
            </FieldControl>
            <FieldDescription>Where receipts go.</FieldDescription>
            <FieldError>Write the whole address.</FieldError>
        </Field>,
    );
    const input = screen.getByLabelText('Billing email');
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription(/Write the whole address\./);
});

test('a combobox finds an option by what is typed and gives its value', async () => {
    const onValueChange = vi.fn();
    render(
        <Combobox
            aria-label="Workspace"
            value=""
            onValueChange={onValueChange}
            options={[
                { value: 'harbor', label: 'Harbor Studio' },
                { value: 'oak', label: 'Oak and Iron' },
            ]}
        />,
    );
    await userEvent.click(screen.getByRole('combobox', { name: 'Workspace' }));
    await userEvent.keyboard('oak');
    expect(screen.queryByRole('option', { name: /Harbor/ })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('option', { name: /Oak and Iron/ }));
    expect(onValueChange).toHaveBeenCalledWith('oak');
});

test('a password can be shown and hidden again', async () => {
    render(<PasswordInput aria-label="Password" />);
    const input = screen.getByLabelText('Password');
    expect(input).toHaveAttribute('type', 'password');
    await userEvent.click(screen.getByRole('button', { name: /show/i }));
    expect(input).toHaveAttribute('type', 'text');
    await userEvent.click(screen.getByRole('button', { name: /hide/i }));
    expect(input).toHaveAttribute('type', 'password');
});

test('a number stops at its highest value', async () => {
    render(<NumberInput aria-label="Seats" defaultValue={9} max={10} />);
    const input = screen.getByLabelText('Seats');
    await userEvent.click(input);
    await userEvent.keyboard('{ArrowUp}{ArrowUp}{ArrowUp}');
    expect(input).toHaveValue('10');
});

test('Enter turns what is typed into a tag', async () => {
    const onValueChange = vi.fn();
    render(<TagInput aria-label="Invite" defaultValue={['a@example.com']} onValueChange={onValueChange} />);
    await userEvent.type(screen.getByLabelText('Invite'), 'b@example.com{Enter}');
    expect(onValueChange).toHaveBeenLastCalledWith(['a@example.com', 'b@example.com']);
});

test('a switch follows the state of its owner', async () => {
    function Owner() {
        const [on, setOn] = useState(false);
        return <Switch aria-label="Emails" checked={on} onCheckedChange={setOn} />;
    }
    render(<Owner />);
    const control = screen.getByRole('switch', { name: 'Emails' });
    await userEvent.click(control);
    expect(control).toBeChecked();
});
