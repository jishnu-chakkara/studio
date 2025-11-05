import Link from "next/link";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import Nav from "./_components/nav";
import Header from "./_components/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <Sidebar>
          <SidebarHeader className="border-b">
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold font-headline"
            >
              <Logo className="h-6 w-6 text-primary" />
              <span>MediPanel Pro</span>
            </Link>
          </SidebarHeader>
          <SidebarContent className="p-2">
            <Nav />
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
