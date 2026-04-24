import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Outlet } from "react-router-dom";

export default function Routes() {
  return (
    <SidebarProvider>
      <TooltipProvider>
        <Navbar />
        <SidebarInset>
          <Header />
          <main className="flex-1 p-6">
            <Outlet />
          </main>
        </SidebarInset>
      </TooltipProvider>
    </SidebarProvider>
  );
}
