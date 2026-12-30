import { SegmentedControl, SegmentedControlItem } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex flex-wrap gap-6">
        <SegmentedControl defaultValue="month" aria-label="Period">
            <SegmentedControlItem value="week">Week</SegmentedControlItem>
            <SegmentedControlItem value="month">Month</SegmentedControlItem>
            <SegmentedControlItem value="year">Year</SegmentedControlItem>
        </SegmentedControl>
        <SegmentedControl size="sm" defaultValue="open" aria-label="Status">
            <SegmentedControlItem value="open" count={8}>
                Open
            </SegmentedControlItem>
            <SegmentedControlItem value="done" count={41}>
                Done
            </SegmentedControlItem>
        </SegmentedControl>
    </div>
);

export default Demo;
