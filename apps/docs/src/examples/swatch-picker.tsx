import { SwatchPicker, SwatchPickerItem } from '@codehyve/easyui';

const Demo = () => (
    <SwatchPicker defaultValue="blue" aria-label="Label color">
        {(['blue', 'jade', 'amber', 'orange', 'pink', 'plum'] as const).map((name) => (
            <SwatchPickerItem
                key={name}
                value={name}
                label={name[0]!.toUpperCase() + name.slice(1)}
                color={`var(--color-${name}-9)`}
            />
        ))}
    </SwatchPicker>
);

export default Demo;
