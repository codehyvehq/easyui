import { LineChart } from '@codehyve/easyui';

const Demo = () => (
    <LineChart
        label="Workspaces, new and closed, by month"
        labels={['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']}
        series={[
            { name: 'New', values: [118, 132, 127, 156, 171, 189] },
            { name: 'Closed', values: [31, 28, 40, 36, 33, 29] },
        ]}
    />
);

export default Demo;
