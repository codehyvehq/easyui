import {
    Timeline,
    TimelineContent,
    TimelineDescription,
    TimelineIndicator,
    TimelineItem,
    TimelineTime,
    TimelineTitle,
} from '@codehyve/easyui';
import { ArrowUpIcon, CheckIcon } from 'lucide-react';

const Demo = () => (
    <Timeline>
        <TimelineItem>
            <TimelineIndicator tone="success">
                <CheckIcon strokeWidth={1.75} />
            </TimelineIndicator>
            <TimelineContent>
                <TimelineTitle>
                    <span className="font-medium text-ink">Payment of $290.00</span> received
                </TimelineTitle>
                <TimelineTime dateTime="2026-03-17">17 March, 09:41</TimelineTime>
            </TimelineContent>
        </TimelineItem>
        <TimelineItem>
            <TimelineIndicator tone="brand">
                <ArrowUpIcon strokeWidth={1.75} />
            </TimelineIndicator>
            <TimelineContent>
                <TimelineTitle>
                    <span className="font-medium text-ink">Maya Lindqvist</span> upgraded to Pro
                </TimelineTitle>
                <TimelineDescription>From Starter, billed yearly.</TimelineDescription>
                <TimelineTime dateTime="2026-03-17">17 March, 09:40</TimelineTime>
            </TimelineContent>
        </TimelineItem>
        <TimelineItem>
            <TimelineIndicator />
            <TimelineContent>
                <TimelineTitle>
                    <span className="font-medium text-ink">Jonas Weber</span> joined the workspace
                </TimelineTitle>
                <TimelineTime dateTime="2026-03-12">12 March, 15:02</TimelineTime>
            </TimelineContent>
        </TimelineItem>
    </Timeline>
);

export default Demo;
