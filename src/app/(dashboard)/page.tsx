import {
  Activity,
  ArrowUpRight,
  CircleUser,
  CreditCard,
  DollarSign,
  Menu,
  Package2,
  Search,
  Users,
  CalendarCheck,
  Stethoscope,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DailyAppointmentsChart } from "./_components/daily-appointments-chart";
import { DepartmentRevenueChart } from "./_components/department-revenue-chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { IncomeExpenseChart } from "./_components/income-expense-chart";

const recentAppointments = [
    { name: "Liam Johnson", doctor: "Dr. Chen", time: "9:00 AM", status: "Confirmed" },
    { name: "Olivia Smith", doctor: "Dr. Reed", time: "10:30 AM", status: "Pending" },
    { name: "Noah Williams", doctor: "Dr. Tanaka", time: "11:00 AM", status: "Completed" },
    { name: "Emma Brown", doctor: "Dr. Ramirez", time: "1:15 PM", status: "Cancelled" },
    { name: "Ava Jones", doctor: "Dr. Sharma", time: "2:00 PM", status: "Confirmed" },
]

export default function Dashboard() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+2350</div>
            <p className="text-xs text-muted-foreground">
              +180.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Appointments Today</CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12,234</div>
            <p className="text-xs text-muted-foreground">
              +19% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Doctors</CardTitle>
            <Stethoscope className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+573</div>
            <p className="text-xs text-muted-foreground">
              +201 since last hour
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
           <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
            <CardDescription>An overview of today's scheduled appointments.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentAppointments.map(appt => (
                <TableRow key={appt.name}>
                  <TableCell>
                    <div className="font-medium">{appt.name}</div>
                  </TableCell>
                  <TableCell>{appt.doctor}</TableCell>
                  <TableCell>{appt.time}</TableCell>
                  <TableCell>
                    <Badge variant={
                        appt.status === "Confirmed" ? "default" : 
                        appt.status === "Completed" ? "secondary" : 
                        appt.status === "Cancelled" ? "destructive" : "outline"
                    }
                    className={appt.status === "Confirmed" ? "bg-green-500/20 text-green-700 border-green-500/30" : ""}>
                        {appt.status}
                    </Badge>
                  </TableCell>
                </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <DailyAppointmentsChart />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
         <DepartmentRevenueChart />
         <IncomeExpenseChart />
      </div>
    </>
  );
}
