import { ToggleGroup, ToggleGroupItem } from '@codehyve/easyui';
import { BoldIcon, ItalicIcon, LayoutGridIcon, LinkIcon, ListIcon } from 'lucide-react';

const Demo = () => (
    <div className="flex items-center gap-4">
        <ToggleGroup type="multiple" defaultValue={['bold']} aria-label="Text style">
            <ToggleGroupItem value="bold" aria-label="Bold">
                <BoldIcon aria-hidden strokeWidth={1.75} />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic">
                <ItalicIcon aria-hidden strokeWidth={1.75} />
            </ToggleGroupItem>
            <ToggleGroupItem value="link" aria-label="Link">
                <LinkIcon aria-hidden strokeWidth={1.75} />
            </ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup type="single" variant="outline" defaultValue="grid" aria-label="Layout">
            <ToggleGroupItem value="grid" aria-label="Grid">
                <LayoutGridIcon aria-hidden strokeWidth={1.75} />
            </ToggleGroupItem>
            <ToggleGroupItem value="list" aria-label="List">
                <ListIcon aria-hidden strokeWidth={1.75} />
            </ToggleGroupItem>
        </ToggleGroup>
    </div>
);

export default Demo;
