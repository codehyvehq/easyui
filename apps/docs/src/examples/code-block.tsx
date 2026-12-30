import { CodeBlock, InlineCode } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex flex-col gap-3">
        <CodeBlock code={'curl https://api.example.com/v1/invoices \\\n  -H "Authorization: Bearer $API_KEY"'} />
        <p className="text-body text-ink-2">
            Keep the key in <InlineCode>API_KEY</InlineCode>, never in the code.
        </p>
    </div>
);

export default Demo;
