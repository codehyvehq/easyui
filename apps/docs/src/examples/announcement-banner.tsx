import { AnnouncementBanner, BannerAction } from '@codehyve/easyui';

const Demo = () => (
    <div className="-mx-6">
        <AnnouncementBanner tone="info" action={<BannerAction>Read more</BannerAction>}>
            Invoices can now be sent in your own colors.
        </AnnouncementBanner>
    </div>
);

export default Demo;
