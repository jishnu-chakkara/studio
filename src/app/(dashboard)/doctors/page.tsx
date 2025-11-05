import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Mail, MoreVertical, Phone } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

const doctors = [
  {
    name: "Dr. Evelyn Reed",
    specialization: "Cardiologist",
    status: "Active",
    email: "e.reed@medipanel.pro",
    phone: "+1 (555) 123-4567",
    image: PlaceHolderImages.find((img) => img.id === "doctor-1"),
  },
  {
    name: "Dr. Marcus Chen",
    specialization: "Neurologist",
    status: "Active",
    email: "m.chen@medipanel.pro",
    phone: "+1 (555) 234-5678",
    image: PlaceHolderImages.find((img) => img.id === "doctor-2"),
  },
  {
    name: "Dr. Sofia Ramirez",
    specialization: "Orthopedic Surgeon",
    status: "On Leave",
    email: "s.ramirez@medipanel.pro",
    phone: "+1 (555) 345-6789",
    image: PlaceHolderImages.find((img) => img.id === "doctor-3"),
  },
  {
    name: "Dr. Kenji Tanaka",
    specialization: "Pediatrician",
    status: "Active",
    email: "k.tanaka@medipanel.pro",
    phone: "+1 (555) 456-7890",
    image: PlaceHolderImages.find((img) => img.id === "doctor-4"),
  },
  {
    name: "Dr. Anya Sharma",
    specialization: "Oncologist",
    status: "Active",
    email: "a.sharma@medipanel.pro",
    phone: "+1 (555) 567-8901",
    image: PlaceHolderImages.find((img) => img.id === "doctor-5"),
  },
];

export default function DoctorsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Doctors</h1>
          <p className="text-muted-foreground">
            Find and manage all doctors in the system.
          </p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
            <Input placeholder="Search by name..." className="w-full md:w-auto" />
            <Select>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by Department" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                    <SelectItem value="neurology">Neurology</SelectItem>
                    <SelectItem value="orthopedics">Orthopedics</SelectItem>
                    <SelectItem value="pediatrics">Pediatrics</SelectItem>
                    <SelectItem value="oncology">Oncology</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {doctors.map((doctor) => (
          <Card key={doctor.name} className="overflow-hidden">
            <CardHeader className="p-0">
              <div className="bg-muted h-24 flex items-center justify-center relative">
                 {doctor.image && (
                  <Image
                    src={doctor.image.imageUrl}
                    alt={doctor.image.description}
                    data-ai-hint={doctor.image.imageHint}
                    width={100}
                    height={100}
                    className="rounded-full border-4 border-background -bottom-12 absolute"
                  />
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-16 text-center relative">
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

              <CardTitle className="text-xl">{doctor.name}</CardTitle>
              <p className="text-primary font-medium">
                {doctor.specialization}
              </p>
              <Badge
                className={`mt-2 ${
                  doctor.status === "Active"
                    ? "bg-green-100 text-green-800"
                    : "bg-yellow-100 text-yellow-800"
                }`}
                variant={doctor.status === "Active" ? "default" : "outline"}
              >
                {doctor.status}
              </Badge>
            </CardContent>
            <CardFooter className="flex justify-center gap-2 border-t pt-4">
              <Button variant="outline" size="icon" asChild>
                <a href={`mailto:${doctor.email}`}>
                  <Mail className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href={`tel:${doctor.phone}`}>
                  <Phone className="h-4 w-4" />
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
