import { ScrollArea } from '@codehyve/easyui';

const Demo = () => (
    <ScrollArea className="h-32 w-64 rounded-card border border-line">
        <ul className="p-3 text-body text-ink-2">
            {Array.from({ length: 12 }, (_, at) => (
                <li key={at} className="py-1">
                    INV-{1042 - at}
                </li>
            ))}
        </ul>
    </ScrollArea>
);

export default Demo;
