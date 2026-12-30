import { LinkTab, LinkTabs } from '@codehyve/easyui';

const Demo = () => (
    <LinkTabs aria-label="Content">
        <LinkTab href="#pages" active>
            Pages
        </LinkTab>
        <LinkTab href="#posts">Posts</LinkTab>
        <LinkTab href="#categories">Categories</LinkTab>
    </LinkTabs>
);

export default Demo;
