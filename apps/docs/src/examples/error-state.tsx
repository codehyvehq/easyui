import { ErrorState } from '@codehyve/easyui';

const Demo = () => (
    <ErrorState
        variant="section"
        title="The invoices did not load"
        description="Check your connection and try again."
        onRetry={() => {}}
    />
);

export default Demo;
