import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
    getPaginationRange,
} from '@codehyve/easyui';

const Demo = () => (
    <Pagination className="justify-start">
        <PaginationContent>
            <PaginationItem>
                <PaginationPrevious href="#" />
            </PaginationItem>
            {getPaginationRange(4, 12).map((page, at) => (
                <PaginationItem key={at}>
                    {page === 'ellipsis' ? (
                        <PaginationEllipsis />
                    ) : (
                        <PaginationLink href="#" isActive={page === 4}>
                            {page}
                        </PaginationLink>
                    )}
                </PaginationItem>
            ))}
            <PaginationItem>
                <PaginationNext href="#" />
            </PaginationItem>
        </PaginationContent>
    </Pagination>
);

export default Demo;
