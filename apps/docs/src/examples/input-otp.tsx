import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@codehyve/easyui';

const Demo = () => (
    <InputOTP maxLength={6} defaultValue="4821" aria-label="One-time code">
        <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
        </InputOTPGroup>
    </InputOTP>
);

export default Demo;
