import { Stat, StatDelta, StatDescription, StatLabel, StatValue } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex gap-12">
        <Stat>
            <StatLabel>Monthly revenue</StatLabel>
            <StatValue>$48,290</StatValue>
            <StatDescription>
                <StatDelta trend="up">12.4%</StatDelta> since February
            </StatDescription>
        </Stat>
        <Stat>
            <StatLabel>Churn</StatLabel>
            <StatValue>1.8%</StatValue>
            <StatDescription>
                <StatDelta trend="down" sentiment="positive">
                    0.4 points
                </StatDelta>{' '}
                since February
            </StatDescription>
        </Stat>
    </div>
);

export default Demo;
