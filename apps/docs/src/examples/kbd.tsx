import { Kbd, KbdGroup } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex items-center gap-4 text-body text-ink-2">
        <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
        </KbdGroup>
        <Kbd>Esc</Kbd>
        <KbdGroup>
            <Kbd>G</Kbd> then <Kbd>M</Kbd>
        </KbdGroup>
    </div>
);

export default Demo;
