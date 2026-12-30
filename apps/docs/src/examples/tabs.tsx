import { Tabs, TabsContent, TabsList, TabsTrigger } from '@codehyve/easyui';

const Demo = () => (
    <div className="grid gap-8">
        {(['pill', 'underline'] as const).map((variant) => (
            <Tabs key={variant} defaultValue="members">
                <TabsList variant={variant}>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="members">Members</TabsTrigger>
                    <TabsTrigger value="billing">Billing</TabsTrigger>
                </TabsList>
                <TabsContent value="overview">The last 30 days.</TabsContent>
                <TabsContent value="members">12 people can sign in.</TabsContent>
                <TabsContent value="billing">Pro, billed yearly.</TabsContent>
            </Tabs>
        ))}
    </div>
);

export default Demo;
