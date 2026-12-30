import { Button, ListCard, PaymentMethod, RowActionsMenu } from '@codehyve/easyui';

const Demo = () => (
    <ListCard aria-label="Ways to pay" className="max-w-xl">
        <div className="divide-y divide-line-2">
            <PaymentMethod
                brand="Visa"
                last4="4242"
                expires="03/2026"
                state="expiring"
                isDefault
                actions={
                    <Button size="sm" variant="outline">
                        Replace
                    </Button>
                }
            />
            <PaymentMethod
                brand="Mastercard"
                last4="8210"
                expires="11/2028"
                actions={
                    <RowActionsMenu
                        label="Actions for Mastercard ending in 8210"
                        items={[
                            { label: 'Make default', onSelect() {} },
                            { label: 'Remove…', destructive: true, separator: true, onSelect() {} },
                        ]}
                    />
                }
            />
        </div>
    </ListCard>
);

export default Demo;
