import { Label, RadioGroup, RadioGroupCard, RadioGroupItem } from '@codehyve/easyui';
import { LinkIcon, UsersIcon } from 'lucide-react';

const Demo = () => (
    <div className="grid gap-6 sm:grid-cols-[10rem_1fr]">
        <RadioGroup defaultValue="monthly" aria-label="Billed" className="content-start">
            <div className="flex items-center gap-2">
                <RadioGroupItem value="monthly" id="monthly" />
                <Label htmlFor="monthly">Every month</Label>
            </div>
            <div className="flex items-center gap-2">
                <RadioGroupItem value="yearly" id="yearly" />
                <Label htmlFor="yearly">Every year</Label>
            </div>
        </RadioGroup>
        <RadioGroup defaultValue="team" aria-label="Who can see it">
            <RadioGroupCard
                value="team"
                icon={<UsersIcon strokeWidth={1.75} />}
                title="The team"
                description="Everyone in the workspace can open it."
                aside="12 people"
            />
            <RadioGroupCard
                value="link"
                icon={<LinkIcon strokeWidth={1.75} />}
                title="Anyone with the link"
                description="People without an account too."
            />
        </RadioGroup>
    </div>
);

export default Demo;
