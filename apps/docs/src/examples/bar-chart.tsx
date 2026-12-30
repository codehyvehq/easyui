import { BarChart } from '@codehyve/easyui';

const Demo = () => (
    <BarChart
        stacked
        label="Revenue by plan"
        format={(value) => `$${value}k`}
        labels={['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']}
        series={[
            { name: 'Business', values: [18, 19, 21, 22, 24, 27] },
            { name: 'Pro', values: [11, 12, 12, 14, 15, 16] },
        ]}
    />
);

export default Demo;
