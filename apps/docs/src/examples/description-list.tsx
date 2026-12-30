import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm, Section } from '@codehyve/easyui';

const Demo = () => (
    <Section title="Billing">
        <DescriptionList>
            <DescriptionItem>
                <DescriptionTerm>Plan</DescriptionTerm>
                <DescriptionDetails>Pro, billed yearly</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
                <DescriptionTerm>Renews</DescriptionTerm>
                <DescriptionDetails>17 March 2027</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
                <DescriptionTerm>Paid with</DescriptionTerm>
                <DescriptionDetails>Visa ending in 4242</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
                <DescriptionTerm>Billing email</DescriptionTerm>
                <DescriptionDetails>accounts@example.com</DescriptionDetails>
            </DescriptionItem>
        </DescriptionList>
    </Section>
);

export default Demo;
