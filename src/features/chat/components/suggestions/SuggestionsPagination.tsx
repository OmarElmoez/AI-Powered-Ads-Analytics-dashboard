import { Button } from '@/components/ui/button';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink } from '@/components/ui/pagination';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';


const SuggestionsPagination = ({ currentPage, totalPages, setPage }: { currentPage: number, totalPages: number, setPage: Dispatch<SetStateAction<number>> }) => {
    return (
        <div className={cn("px-4 pt-6  flex items-center justify-between ")}>
            <span className="font-semibold text-sm ">Showing {currentPage} of {totalPages} {totalPages > 1 ? 'pages' : 'page'}</span>
            <Pagination>
                <PaginationContent className="flex gap-2.5">
                    <PaginationItem>
                        <Button
                            variant={"ghost"}
                            className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                            onClick={() => setPage(currentPage - 1)}
                        >
                            <ChevronLeft />
                        </Button>
                    </PaginationItem>
                    {
                        totalPages <= 3 ?
                            Array.from({ length: totalPages }).map((_, index) => (
                                <PaginationItem key={index}>
                                    <PaginationLink
                                        isActive={currentPage === index + 1}
                                        onClick={() => setPage(index + 1)}
                                    >
                                        {index + 1}
                                    </PaginationLink>
                                </PaginationItem>
                            )) : <>
                                <PaginationItem>
                                    <PaginationLink
                                        isActive={currentPage === 1}
                                        onClick={() => setPage(1)}
                                    >
                                        1
                                    </PaginationLink>
                                </PaginationItem>

                                <PaginationItem >
                                    <PaginationEllipsis />
                                </PaginationItem>

                                <PaginationItem >
                                    <PaginationLink
                                        isActive={currentPage >= 2}
                                        onClick={() => {
                                            if (currentPage < 2) {
                                                setPage(2);
                                            }
                                        }}
                                    >
                                        {currentPage <= 2 ? 2 : currentPage}
                                    </PaginationLink>
                                </PaginationItem>

                            </>
                    }

                    <PaginationItem>
                        <Button
                            variant={"ghost"}
                            disabled={currentPage === totalPages}

                            onClick={() => setPage(currentPage + 1)}
                        >
                            <ChevronRight />
                        </Button>
                    </PaginationItem>
                </PaginationContent>
            </Pagination >
        </div>
    )
}

export default SuggestionsPagination