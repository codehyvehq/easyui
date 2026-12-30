import { BrandLogo, BrandMark } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex items-center gap-8">
        <BrandLogo name="Harbor Studio" />
        <BrandMark name="Field Notes" />
        <BrandMark name="Oak and Iron" className="size-9" />
    </div>
);

export default Demo;
