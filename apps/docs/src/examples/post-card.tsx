import { PostCard } from '@codehyve/easyui';

const Demo = () => (
    <div className="grid gap-6 sm:grid-cols-2">
        <PostCard href="#" meta="17 March 2026" title="How we price seats">
            Why we count the people who can sign in, and not the ones who do.
        </PostCard>
        <PostCard href="#" meta="2 March 2026" title="Invoices in your own colors">
            Your logo and accent are now on every invoice.
        </PostCard>
    </div>
);

export default Demo;
