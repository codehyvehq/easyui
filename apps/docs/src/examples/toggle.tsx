import { Toggle } from '@codehyve/easyui';
import { BoldIcon, ItalicIcon, PinIcon } from 'lucide-react';

const Demo = () => (
    <div className="flex items-center gap-2">
        <Toggle aria-label="Bold" defaultPressed>
            <BoldIcon aria-hidden strokeWidth={1.75} />
        </Toggle>
        <Toggle aria-label="Italic">
            <ItalicIcon aria-hidden strokeWidth={1.75} />
        </Toggle>
        <Toggle variant="outline">
            <PinIcon aria-hidden strokeWidth={1.75} />
            Pin this view
        </Toggle>
    </div>
);

export default Demo;
