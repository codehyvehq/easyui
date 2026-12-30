import { BrandLogo, Button, SiteHeader } from '@codehyve/easyui';

const Demo = () => (
    <SiteHeader
        homeHref="#"
        homeLabel="Easy, home"
        brand={<BrandLogo name="Easy" />}
        links={[
            { label: 'Features', href: '#f', active: true },
            { label: 'Pricing', href: '#p' },
            { label: 'Blog', href: '#b' },
        ]}
        secondaryActions={
            <Button variant="ghost" className="rounded-full">
                Log in
            </Button>
        }
        primaryAction={<Button className="rounded-full">Start free</Button>}
    />
);

export default Demo;
