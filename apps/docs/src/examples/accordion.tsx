import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@codehyve/easyui';

const Demo = () => (
    <Accordion type="single" collapsible defaultValue="cancel">
        <AccordionItem value="cancel">
            <AccordionTrigger>Can I cancel at any time?</AccordionTrigger>
            <AccordionContent>
                Yes. The workspace keeps its plan until the end of the period you paid for.
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="seats">
            <AccordionTrigger>What counts as a seat?</AccordionTrigger>
            <AccordionContent>Everyone who can sign in to the workspace.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="refund">
            <AccordionTrigger>Do you give refunds?</AccordionTrigger>
            <AccordionContent>Within 14 days of a payment.</AccordionContent>
        </AccordionItem>
    </Accordion>
);

export default Demo;
