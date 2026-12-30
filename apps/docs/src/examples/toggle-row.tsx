import { SettingsCard, ToggleRow } from 'easyuikit';

const Demo = () => (
    <SettingsCard title="Notifications" description="What we email you about.">
        <ToggleRow label="Payment failed" description="When a card is declined or expires." defaultChecked />
        <ToggleRow label="Weekly summary" description="New members and revenue, every Monday." />
    </SettingsCard>
);

export default Demo;
