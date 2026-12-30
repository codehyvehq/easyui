import { QueryBoundary, SkeletonText } from '@codehyve/easyui';

const Demo = () => (
    <div className="grid gap-6 sm:grid-cols-2">
        <QueryBoundary
            query={{ status: 'pending', data: undefined as string | undefined, refetch() {} }}
            skeleton={<SkeletonText lines={4} />}
        >
            {(data) => data}
        </QueryBoundary>
        <QueryBoundary
            query={{ status: 'success', data: ['Harbor Studio', 'Field Notes'], refetch() {} }}
            skeleton={null}
        >
            {(data) => (
                <ul className="text-body text-ink">
                    {data.map((name) => (
                        <li key={name}>{name}</li>
                    ))}
                </ul>
            )}
        </QueryBoundary>
    </div>
);

export default Demo;
