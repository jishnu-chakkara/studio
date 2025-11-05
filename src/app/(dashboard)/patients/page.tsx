import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal } from "lucide-react";

const patients = [
    { id: "PAT001", name: "Liam Johnson", age: 34, gender: "Male", doctor: "Dr. Evelyn Reed", room: "302A", status: "Admitted" },
    { id: "PAT002", name: "Olivia Smith", age: 28, gender: "Female", doctor: "Dr. Marcus Chen", room: "N/A", status: "Outpatient" },
    { id: "PAT003", name: "Noah Williams", age: 45, gender: "Male", doctor: "Dr. Kenji Tanaka", room: "410B", status: "Admitted" },
    { id: "PAT004", name: "Emma Brown", age: 62, gender: "Female", doctor: "Dr. Sofia Ramirez", room: "N/A", status: "Discharged" },
    { id: "PAT005", name: "Ava Jones", age: 19, gender: "Female", doctor: "Dr. Anya Sharma", room: "501C", status: "Admitted" },
    { id: "PAT006", name: "William Garcia", age: 55, gender: "Male", doctor: "Dr. Evelyn Reed", room: "305A", status: "Admitted" },
];

export default function PatientsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Patient Records</CardTitle>
                <CardDescription>
                    A list of all patients currently in the system.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Patient Name</TableHead>
                            <TableHead className="hidden sm:table-cell">Age</TableHead>
                            <TableHead className="hidden sm:table-cell">Gender</TableHead>
                            <TableHead>Assigned Doctor</TableHead>
                            <TableHead className="hidden md:table-cell">Room</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>
                                <span className="sr-only">Actions</span>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {patients.map(patient => (
                            <TableRow key={patient.id}>
                                <TableCell className="font-medium">{patient.name}</TableCell>
                                <TableCell className="hidden sm:table-cell">{patient.age}</TableCell>
                                <TableCell className="hidden sm:table-cell">{patient.gender}</TableCell>
                                <TableCell>{patient.doctor}</TableCell>
                                <TableCell className="hidden md:table-cell">{patient.room}</TableCell>
                                <TableCell>
                                     <Badge variant={
                                        patient.status === "Admitted" ? "default" :
                                        patient.status === "Discharged" ? "secondary" : "outline"
                                    } className={
                                        patient.status === "Admitted" ? "bg-blue-100 text-blue-800" :
                                        patient.status === "Discharged" ? "bg-gray-100 text-gray-800" :
                                        ""
                                    }>
                                        {patient.status}
                                    </Badge>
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
                                            <DropdownMenuItem>View Full Profile</DropdownMenuItem>
                                            <DropdownMenuItem>Edit Details</DropdownMenuItem>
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
