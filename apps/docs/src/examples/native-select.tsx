import { NativeSelect, NativeSelectOption } from '@codehyve/easyui';

const Demo = () => (
    <NativeSelect aria-label="Country" defaultValue="se" className="w-56">
        <NativeSelectOption value="bd">Bangladesh</NativeSelectOption>
        <NativeSelectOption value="de">Germany</NativeSelectOption>
        <NativeSelectOption value="se">Sweden</NativeSelectOption>
    </NativeSelect>
);

export default Demo;
