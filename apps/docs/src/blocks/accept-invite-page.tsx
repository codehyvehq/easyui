import { AppLink, AuthHeading, AuthLayout, AuthLink, BrandLogo, Button, EntityTile } from '@codehyve/easyui';

const Legal = () => (
    <>
        <AppLink href="#terms">Terms</AppLink>
        <AppLink href="#privacy">Privacy</AppLink>
        <AppLink href="#help">Help</AppLink>
    </>
);

const Demo = () => (
    <AuthLayout
        logo={<BrandLogo name="Easy" />}
        below={
            <>
                Not you? <AuthLink href="#">Use another account</AuthLink>
            </>
        }
        footer={<Legal />}
    >
        <AuthHeading
            icon={<EntityTile shape="square" size="lg" name="Harbor Studio" decorative />}
            title="Join Harbor Studio"
            description="Maya Lindqvist invited you to work with 12 others."
        />
        <dl className="flex flex-col divide-y divide-line-2 rounded-card border border-line text-description">
            {[
                ['Your email', 'ana@example.com'],
                ['Your role', 'Member'],
                ['Ends', '23 Mar 2026'],
            ].map(([term, value]) => (
                <div key={term} className="flex h-10 items-center justify-between gap-3 px-3">
                    <dt className="text-ink-3">{term}</dt>
                    <dd className="truncate font-medium text-ink">{value}</dd>
                </div>
            ))}
        </dl>
        <div className="flex flex-col gap-2">
            <Button size="xl">Join workspace</Button>
            <Button size="xl" variant="ghost">
                Decline
            </Button>
        </div>
    </AuthLayout>
);

export default Demo;
