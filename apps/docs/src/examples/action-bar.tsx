import { ActionBar, Button } from 'easyuikit';

const Demo = () => (
    <ActionBar label="Save the page" status="Unsaved changes">
        <Button variant="outline">Discard</Button>
        <Button>Publish</Button>
    </ActionBar>
);

export default Demo;
