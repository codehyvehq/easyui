import { PageTabs } from '@codehyve/easyui';

const Demo = () => (
    <PageTabs
        label="Content"
        currentUrl="/content/posts"
        items={[
            { href: '/content/pages', label: 'Pages' },
            { href: '/content/posts', label: 'Posts' },
            { href: '/content/categories', label: 'Categories' },
        ]}
    />
);

export default Demo;
