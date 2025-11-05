import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, HeartPulse, Brain, Bone, Baby, Microscope } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";

const departments = [
  { name: "Cardiology", description: "Specializing in heart and blood vessel disorders.", icon: HeartPulse },
  { name: "Neurology", description: "Focused on the diagnosis and treatment of nervous system disorders.", icon: Brain },
  { name: "Orthopedics", description: "Deals with conditions involving the musculoskeletal system.", icon: Bone },
  { name: "Pediatrics", description: "Provides medical care for infants, children, and adolescents.", icon: Baby },
  { name: "Oncology", description: "Manages tumors and cancer treatment.", icon: Microscope },
  { name: "Radiology", description: "Uses medical imaging to diagnose and treat diseases.", icon: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.23,3.77,12,6,9.77,3.77A2.8,2.8,0,0,1,12,2h0a2.8,2.8,0,0,1,2.23,1.77Z"/><path d="M3.77,9.77,6,12,3.77,14.23A2.8,2.8,0,0,1,2,12H2a2.8,2.8,0,0,1,1.77-2.23Z"/><path d="M9.77,20.23,12,18,14.23,20.23A2.8,2.8,0,0,1,12,22h0a2.8,2.8,0,0,1-2.23-1.77Z"/><path d="M20.23,14.23,18,12,20.23,9.77A2.8,2.8,0,0,1,22,12h0A2.8,2.8,0,0,1,20.23,14.23Z"/></svg> },
];

export default function DepartmentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-2xl font-bold tracking-tight">Departments</h1>
            <p className="text-muted-foreground">Browse and manage hospital departments.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" className="h-8 gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add Department
              </span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Department</DialogTitle>
              <DialogDescription>
                Fill in the details for the new department.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="dept-name">Department Name</Label>
                <Input id="dept-name" placeholder="e.g. Emergency" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dept-desc">Description</Label>
                <Textarea id="dept-desc" placeholder="A brief description of the department." />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Create Department</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => (
          <Card key={dept.name}>
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-md">
                <dept.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>{dept.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{dept.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
