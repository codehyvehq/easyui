import {
    UnderlineTabs,
    UnderlineTabsContent,
    UnderlineTabsCount,
    UnderlineTabsList,
    UnderlineTabsTrigger,
} from '@codehyve/easyui';

const Demo = () => (
    <UnderlineTabs defaultValue="members">
        <UnderlineTabsList>
            <UnderlineTabsTrigger value="overview">Overview</UnderlineTabsTrigger>
            <UnderlineTabsTrigger value="members">
                Members<UnderlineTabsCount>12</UnderlineTabsCount>
            </UnderlineTabsTrigger>
            <UnderlineTabsTrigger value="history">History</UnderlineTabsTrigger>
        </UnderlineTabsList>
        <UnderlineTabsContent value="overview">Overview</UnderlineTabsContent>
        <UnderlineTabsContent value="members">12 people can sign in.</UnderlineTabsContent>
        <UnderlineTabsContent value="history">History</UnderlineTabsContent>
    </UnderlineTabs>
);

export default Demo;
