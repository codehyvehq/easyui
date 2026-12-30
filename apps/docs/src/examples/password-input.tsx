import { PasswordInput } from '@codehyve/easyui';

const Demo = () => (
    <div className="max-w-sm">
        <PasswordInput
            aria-label="New password"
            autoComplete="new-password"
            showStrength
            showRules
            defaultValue="harbor-lantern"
        />
    </div>
);

export default Demo;
