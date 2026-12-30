import {
    Badge,
    Button,
    DescriptionDetails,
    DescriptionItem,
    DescriptionList,
    DescriptionTerm,
    EntityTile,
    SideDrawer,
    SideDrawerSection,
} from '@codehyve/easyui';
import { DownloadIcon, ReceiptTextIcon } from 'lucide-react';
import { useState } from 'react';

const Demo = () => {
    const [open, setOpen] = useState(true);
    return (
        <>
            <Button variant="outline" onClick={() => setOpen(true)}>
                INV-1042
            </Button>
            <SideDrawer
                open={open}
                onOpenChange={setOpen}
                title="INV-1042"
                noun="invoice"
                position="1 of 36"
                onNext={() => {}}
                actions={
                    <Button variant="outline" size="sm">
                        <DownloadIcon aria-hidden strokeWidth={1.75} />
                        PDF
                    </Button>
                }
                hero={
                    <div className="flex items-start gap-3.5">
                        <EntityTile size="2xl" shape="square" icon={<ReceiptTextIcon strokeWidth={1.75} />} />
                        <div className="flex min-w-0 flex-col gap-1">
                            <div className="flex items-center gap-2.5">
                                <h2 className="text-page-title text-ink">$290.00</h2>
                                <Badge tone="success">Paid</Badge>
                            </div>
                            <p className="text-body text-ink-3">INV-1042 · Harbor Studio</p>
                        </div>
                    </div>
                }
            >
                <SideDrawerSection title="Details" card>
                    <DescriptionList>
                        <DescriptionItem>
                            <DescriptionTerm>Plan</DescriptionTerm>
                            <DescriptionDetails>Pro, yearly</DescriptionDetails>
                        </DescriptionItem>
                        <DescriptionItem>
                            <DescriptionTerm>Issued</DescriptionTerm>
                            <DescriptionDetails>17 March 2026</DescriptionDetails>
                        </DescriptionItem>
                        <DescriptionItem>
                            <DescriptionTerm>Paid with</DescriptionTerm>
                            <DescriptionDetails>Visa ending in 4242</DescriptionDetails>
                        </DescriptionItem>
                    </DescriptionList>
                </SideDrawerSection>
            </SideDrawer>
        </>
    );
};

export default Demo;
