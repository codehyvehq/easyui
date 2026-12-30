import {
    Stepper,
    StepperIndicator,
    StepperItem,
    StepperPills,
    StepperProgress,
    StepperSeparator,
    StepperTitle,
    StepperTrigger,
} from '@codehyve/easyui';

const Demo = () => (
    <div className="flex flex-col gap-8">
        <Stepper value={1}>
            {['Workspace', 'Plan', 'Payment'].map((title, step, all) => (
                <StepperItem key={title} step={step}>
                    <StepperTrigger>
                        <StepperIndicator />
                        <StepperTitle>{title}</StepperTitle>
                    </StepperTrigger>
                    {step < all.length - 1 && <StepperSeparator />}
                </StepperItem>
            ))}
        </Stepper>
        <StepperProgress value={1} steps={['Workspace details', 'Choose a plan', 'Payment']} className="max-w-sm" />
        <StepperPills
            value={1}
            steps={[
                { title: 'Workspace', description: 'Name and address' },
                { title: 'Plan', description: 'What you need' },
            ]}
            className="max-w-xl"
        />
    </div>
);

export default Demo;
