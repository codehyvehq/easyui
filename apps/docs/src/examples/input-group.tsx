import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from '@codehyve/easyui';
import { CopyIcon } from 'lucide-react';

const Demo = () => (
    <div className="flex max-w-sm flex-col gap-3">
        <InputGroup>
            <InputGroupAddon>
                <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput aria-label="Domain" defaultValue="shop.example.com" />
            <InputGroupAddon align="inline-end">
                <InputGroupButton aria-label="Copy">
                    <CopyIcon aria-hidden strokeWidth={1.75} />
                </InputGroupButton>
            </InputGroupAddon>
        </InputGroup>
        <InputGroup>
            <InputGroupAddon>
                <InputGroupText>$</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput aria-label="Price" inputMode="decimal" defaultValue="29.00" />
            <InputGroupAddon align="inline-end">
                <InputGroupText>per month</InputGroupText>
            </InputGroupAddon>
        </InputGroup>
    </div>
);

export default Demo;
