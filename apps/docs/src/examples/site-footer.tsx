import { BrandLogo, SiteFooter } from '@codehyve/easyui';

const Demo = () => (
    <SiteFooter
        brand={<BrandLogo name="Easy" />}
        description="Everything a small team needs to get paid."
        groups={[
            {
                title: 'Product',
                links: [
                    { label: 'Features', href: '#' },
                    { label: 'Pricing', href: '#' },
                ],
            },
            {
                title: 'Company',
                links: [
                    { label: 'About', href: '#' },
                    { label: 'Contact', href: '#' },
                ],
            },
            {
                title: 'Legal',
                links: [
                    { label: 'Terms', href: '#' },
                    { label: 'Privacy', href: '#' },
                ],
            },
        ]}
        legal="© 2026 Easy"
    />
);

export default Demo;
