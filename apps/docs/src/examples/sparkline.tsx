import { Sparkline, Stat, StatLabel, StatValue } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex items-center gap-10">
        <Stat>
            <StatLabel>Sign-ups</StatLabel>
            <StatValue size="sm">189</StatValue>
        </Stat>
        <Sparkline values={[12, 14, 13, 18, 17, 21, 20, 26, 24, 29]} label="Sign-ups, rising over ten weeks" />
    </div>
);

export default Demo;
