import { Banner, BannerAction, ImpersonationBanner } from '@codehyve/easyui';

const Demo = () => (
    <div className="-mx-6 flex flex-col gap-3">
        <Banner tone="brand" dismissible>
            Your trial ends in 3 days. <BannerAction>Choose a plan</BannerAction>
        </Banner>
        <Banner tone="warning">
            Payments are slower than usual. <BannerAction>See the status</BannerAction>
        </Banner>
        <ImpersonationBanner name="Jonas Weber" onReturn={() => {}} />
    </div>
);

export default Demo;
