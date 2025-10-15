
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { CreditCard, Download } from 'lucide-react';

const feeDetails = {
    breakdown: [
        { item: 'Tuition Fee', amount: 4000 },
        { item: 'Exam Fee', amount: 250 },
        { item: 'Library Fee', amount: 100 },
        { item: 'Sports Fee', amount: 150 },
    ],
    total: 4500,
    paid: 4500,
    balance: 0,
    dueDate: '2023-09-01'
}

const paymentHistory = [
    { id: 'TXN12345', date: '2023-08-25', amount: 4500, method: 'Online Transfer', status: 'Completed' },
    { id: 'TXN09876', date: '2023-03-15', amount: 500, method: 'Credit Card', status: 'Completed' },
];


export default function PaymentsPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold md:text-3xl">Fees & Payments</h1>
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Fee Summary</CardTitle>
                    <CardDescription>For the current academic year.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {feeDetails.breakdown.map(item => (
                            <div key={item.item} className="flex justify-between">
                                <span className="text-muted-foreground">{item.item}</span>
                                <span className="font-medium">${item.amount.toLocaleString()}</span>
                            </div>
                        ))}
                         <div className="flex justify-between border-t pt-4 mt-4">
                            <span className="text-lg font-semibold">Total</span>
                            <span className="text-lg font-semibold">${feeDetails.total.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Amount Paid</span>
                            <span className="font-medium text-green-600">${feeDetails.paid.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Balance</span>
                            <span className={`font-medium ${feeDetails.balance > 0 ? 'text-red-600' : ''}`}>${feeDetails.balance.toLocaleString()}</span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    {feeDetails.balance > 0 ? (
                        <Button className="w-full">
                            <CreditCard className="mr-2 h-4 w-4" />
                            Pay Now
                        </Button>
                    ) : (
                        <p className="text-sm text-green-600 text-center w-full">All fees cleared. No outstanding balance.</p>
                    )}
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Payment History</CardTitle>
                    <CardDescription>Your past transactions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead className="hidden sm:table-cell">Status</TableHead>
                                <TableHead className="text-right">Receipt</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paymentHistory.map(payment => (
                                <TableRow key={payment.id}>
                                    <TableCell>{payment.date}</TableCell>
                                    <TableCell>${payment.amount.toLocaleString()}</TableCell>
                                    <TableCell className="hidden sm:table-cell">
                                        <Badge>{payment.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="icon">
                                            <Download className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
