import { EntityTile, HoverCard, HoverCardContent, HoverCardTrigger } from '@codehyve/easyui';

const Demo = () => (
    <HoverCard defaultOpen>
        <HoverCardTrigger asChild>
            <a href="#" className="text-body font-medium text-brand-deep">
                Maya Lindqvist
            </a>
        </HoverCardTrigger>
        <HoverCardContent align="start">
            <div className="flex gap-3">
                <EntityTile size="lg" shape="round" name="Maya Lindqvist" />
                <div className="flex flex-col text-description">
                    <span className="font-medium text-ink">Maya Lindqvist</span>
                    <span className="text-ink-3">Owner of Harbor Studio</span>
                </div>
            </div>
        </HoverCardContent>
    </HoverCard>
);

export default Demo;
