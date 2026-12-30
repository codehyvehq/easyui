import { Button, ButtonGroup, SplitButton, SplitButtonMenu } from '@codehyve/easyui';
import { ChevronLeftIcon, ChevronRightIcon, DownloadIcon, SendIcon } from 'lucide-react';

const Demo = () => (
    <div className="flex flex-wrap items-center gap-4">
        <ButtonGroup>
            <Button variant="outline" size="icon" aria-label="Previous month">
                <ChevronLeftIcon aria-hidden strokeWidth={1.75} />
            </Button>
            <Button variant="outline">March 2026</Button>
            <Button variant="outline" size="icon" aria-label="Next month">
                <ChevronRightIcon aria-hidden strokeWidth={1.75} />
            </Button>
        </ButtonGroup>
        <SplitButton>
            <Button>
                <SendIcon aria-hidden strokeWidth={1.75} />
                Send invoice
            </Button>
            <SplitButtonMenu
                label="More ways to send"
                items={[
                    { label: 'Send a copy to me', onSelect() {} },
                    { label: 'Download PDF', onSelect() {} },
                ]}
            />
        </SplitButton>
        <SplitButton>
            <Button variant="outline">
                <DownloadIcon aria-hidden strokeWidth={1.75} />
                Export
            </Button>
            <SplitButtonMenu
                variant="outline"
                label="More ways to export"
                items={[
                    { label: 'As CSV', onSelect() {} },
                    { label: 'As PDF', onSelect() {} },
                ]}
            />
        </SplitButton>
    </div>
);

export default Demo;
