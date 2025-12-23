import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download } from "lucide-react"


const INVOICES = [
    {
        id: "1",
        date: "12/5/2025",
        invoice: "T1234RFT-122025",
        Amount: "$199",
    },

    {
        id: "2",
        date: "12/5/2025",
        invoice: "T1234RFT-122025",
        Amount: "$199",
    },

    {
        id: "3",
        date: "12/5/2025",
        invoice: "T1234RFT-122025",
        Amount: "$199",
    },
]


const Invoices = () => {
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
                    {INVOICES.map((invoice) => (
                        <TableRow key={invoice.id} className="w-full ">
                            <TableCell className="font-medium text-muted-foreground flex gap-3">
                                {invoice.date}
                            </TableCell>

                            <TableCell className={"text-muted-foreground font-medium"}>
                                {invoice.invoice}
                            </TableCell>
                            <TableCell className="text-muted-foreground font-medium">
                                {invoice.Amount}
                            </TableCell>
                            <TableCell className="">
                                <Download className="cursor-pointer"/>
                            </TableCell>
                        </TableRow>
                    ))}


                </TableBody>
            </Table>
        </section>
    )
}

export default Invoices