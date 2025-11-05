import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, Upload, Download } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const labTests = [
    { id: "LAB001", testName: "Complete Blood Count (CBC)", patient: "Liam Johnson", doctor: "Dr. Reed", date: "2024-07-25", status: "Completed" },
    { id: "LAB002", testName: "MRI Scan", patient: "Olivia Smith", doctor: "Dr. Chen", date: "2024-07-25", status: "Pending" },
    { id: "LAB003", testName: "X-Ray - Left Arm", patient: "Noah Williams", doctor: "Dr. Tanaka", date: "2024-07-25", status: "Completed" },
    { id: "LAB004", testName: "Lipid Panel", patient: "Emma Brown", doctor: "Dr. Reed", date: "2024-07-26", status: "Pending" },
    { id: "LAB005", testName: "Urinalysis", patient: "Ava Jones", doctor: "Dr. Sharma", date: "2024-07-26", status: "In Progress" },
];

export default function LabPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Lab Test Results</CardTitle>
                    <CardDescription>
                        Manage and track all laboratory tests and results.
                    </CardDescription>
                </div>
                 <Dialog>
                    <DialogTrigger asChild>
                        <Button size="sm" className="h-8 gap-1">
                            <PlusCircle className="h-3.5 w-3.5" />
                            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                New Test Order
                            </span>
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>New Lab Test Order</DialogTitle>
                            <DialogDescription>Fill in the details to order a new test.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="patient-name">Patient Name</Label>
                                <Input id="patient-name" placeholder="John Doe" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="test-name">Test Name</Label>
                                <Input id="test-name" placeholder="e.g., CBC" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="ordering-doctor">Ordering Doctor</Label>
                                <Input id="ordering-doctor" placeholder="Dr. Smith" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit">Place Order</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Test Name</TableHead>
                            <TableHead>Patient</TableHead>
                            <TableHead className="hidden md:table-cell">Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Report</TableHead>
                            <TableHead>
                                <span className="sr-only">Actions</span>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {labTests.map(test => (
                            <TableRow key={test.id}>
                                <TableCell className="font-medium">{test.testName}</TableCell>
                                <TableCell>{test.patient}</TableCell>
                                <TableCell className="hidden md:table-cell">{test.date}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        test.status === "Completed" ? "secondary" : 
                                        test.status === "In Progress" ? "default" : "outline"
                                    } className={
                                        test.status === "Completed" ? "bg-green-100 text-green-800" :
                                        test.status === "In Progress" ? "bg-blue-100 text-blue-800" :
                                        "bg-yellow-100 text-yellow-800"
                                    }>
                                        {test.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    {test.status === "Completed" ? (
                                        <Button variant="outline" size="sm" className="gap-1">
                                            <Download className="h-3 w-3" /> Download
                                        </Button>
                                    ) : (
                                        <Button variant="outline" size="sm" className="gap-1">
                                            <Upload className="h-3 w-3" /> Upload
                                        </Button>
                                    )}
                                </TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">Toggle menu</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem>View Details</DropdownMenuItem>
                                            <DropdownMenuItem>Update Status</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
