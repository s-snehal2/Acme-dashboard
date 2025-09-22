import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Sidebars } from "./side-bar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebars />
      <main className="w-full h-full">{children}</main>
    </SidebarProvider>
  );
}
