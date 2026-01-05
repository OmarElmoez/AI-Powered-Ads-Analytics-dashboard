
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonTable({ column, row }: { column: number, row: number }) {
    return (

        <div className="overflow-x-auto">
            <table className="w-full table-auto overflow-hidden">
                <thead>
                    <tr className="h-12">
                        {Array.from({ length: column }).map((_, i) => (
                            <th key={i} className="text-left py-4 px-4 ">
                                <Skeleton className="h-5 w-28 rounded-md" />
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {Array.from({ length: row }).map((_, row) => (
                        <tr key={row} className="border-t">
                            {Array.from({ length: column }).map((_, col) => (
                                <td key={col} className="py-4 px-4 align-top">
                                    <Skeleton className="h-7 w-full max-w-32 rounded-md" />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

    );
}
