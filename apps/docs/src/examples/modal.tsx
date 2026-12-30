import {
    Button,
    Field,
    FieldControl,
    FieldGroup,
    FieldLabel,
    Modal,
    ModalBody,
    ModalBreadcrumb,
    ModalClose,
    ModalContent,
    ModalFooter,
    ModalHeader,
    ModalTrigger,
    TagInput,
    Textarea,
} from '@codehyve/easyui';

const Demo = () => (
    <Modal defaultOpen>
        <ModalTrigger asChild>
            <Button variant="outline">Open</Button>
        </ModalTrigger>
        <ModalContent size="md">
            <ModalHeader>
                <ModalBreadcrumb items={[{ label: 'Harbor Studio' }, { label: 'Members' }, { label: 'Invite' }]} />
            </ModalHeader>
            <ModalBody>
                <FieldGroup>
                    <Field>
                        <FieldLabel>Email addresses</FieldLabel>
                        <FieldControl>
                            <TagInput mode="email" defaultValue={['priya@example.com']} />
                        </FieldControl>
                    </Field>
                    <Field>
                        <FieldLabel>Message</FieldLabel>
                        <FieldControl>
                            <Textarea rows={3} />
                        </FieldControl>
                    </Field>
                </FieldGroup>
            </ModalBody>
            <ModalFooter start={<span className="text-description text-ink-3">3 seats left</span>}>
                <ModalClose asChild>
                    <Button variant="outline">Cancel</Button>
                </ModalClose>
                <Button>Send invitation</Button>
            </ModalFooter>
        </ModalContent>
    </Modal>
);

export default Demo;
