import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download } from "lucide-react"
import type { TInvoice } from "../types"



const Invoices = ({ invoices }: { invoices: TInvoice[] | undefined }) => {

    return (
        <section>
            <h4 className="text-xl font-medium mt-8 ">Invoices</h4>

            <Table className="md:table-fixed mt-6">
                <TableHeader className=" rounded-3xl">
                    <TableRow className="divide-x divide-accent">
                        <TableHead  >
                            Date
                        </TableHead>
                        <TableHead
                        >
                            Invoice
                        </TableHead>
                        <TableHead>
                            Amount
                        </TableHead>
                        <TableHead>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {invoices && invoices?.length > 0 ? invoices?.map((invoice: TInvoice) => (
                        <TableRow key={invoice.id} className="w-full ">
                            <TableCell className="font-medium text-muted-foreground flex gap-3">
                                {invoice?.paidAt?.slice(0, 10)}
                            </TableCell>

                            <TableCell className={"text-muted-foreground font-medium"}>
                                {invoice?.id}
                            </TableCell>
                            <TableCell className="text-muted-foreground font-medium">
                                {invoice?.amount / 100}

                                {invoice?.amount > 0 &&
                                    <>
                                        <span> / </span>
                                        {invoice?.currency?.charAt(0)?.toLocaleUpperCase() + invoice?.currency?.slice(1)}
                                    </>

                                }
                            </TableCell>
                            <TableCell className="">
                                <a href={invoice?.invoicePdf}>
                                    <Download className="cursor-pointer" />
                                </a>

                            </TableCell>
                        </TableRow>
                    )) :
                        <TableRow>
                            <TableCell colSpan={4} className='text-center  font-medium p-6 text-muted-foreground'>
                                No invoices found
                            </TableCell>
                        </TableRow>

                    }


                </TableBody>
            </Table>
        </section>
    )
}

export default Invoices