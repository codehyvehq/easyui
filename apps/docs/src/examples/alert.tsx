import { Alert, AlertActions, AlertDescription, AlertTitle, Button } from '@codehyve/easyui';
import { InfoIcon, TriangleAlertIcon } from 'lucide-react';

const Demo = () => (
    <div className="flex flex-col gap-3">
        <Alert tone="warning">
            <TriangleAlertIcon strokeWidth={1.75} />
            <AlertTitle>Your card expires this month</AlertTitle>
            <AlertDescription>Add a new one before 31 March to keep the Pro plan.</AlertDescription>
            <AlertActions>
                <Button size="sm" variant="outline">
                    Update card
                </Button>
            </AlertActions>
        </Alert>
        <Alert tone="info">
            <InfoIcon strokeWidth={1.75} />
            <AlertTitle>Exports take a few minutes</AlertTitle>
            <AlertDescription>We email you a link when the file is ready.</AlertDescription>
        </Alert>
    </div>
);

export default Demo;
