import { Button, Kbd, Tooltip, TooltipContent, TooltipTrigger } from '@codehyve/easyui';
import { ArchiveIcon } from 'lucide-react';

const Demo = () => (
    <div className="pt-8">
        <Tooltip defaultOpen>
            <TooltipTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Archive">
                    <ArchiveIcon aria-hidden strokeWidth={1.75} />
                </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
                Archive <Kbd variant="inverse">E</Kbd>
            </TooltipContent>
        </Tooltip>
    </div>
);

export default Demo;
