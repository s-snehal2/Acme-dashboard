import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  Home,
  Inbox,
  LogOutIcon,
  OrigamiIcon,
  Search,
  Settings,
} from "lucide-react";
import Link from "next/link";

const items = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Inbox",
    url: "#",
    icon: Inbox,
  },

  {
    title: "Search",
    url: "#",
    icon: Search,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
];

export function Sidebars() {
  return (
    <Sidebar className="">
      <SidebarHeader className="p-2 border-b border-border ">
        <SidebarGroupLabel className=" group flex justify-start text-primary font-bold text-2xl">
          <p className="flex flex-row justify-center items-center gap-2">
            <OrigamiIcon className="size-6 rounded-full bg-muted group-hover:rotate-180 scale-105 transition-all duration-500" />{" "}
            Acme
          </p>
        </SidebarGroupLabel>
      </SidebarHeader>
      <SidebarContent className="py-2">
        <SidebarMenu className="gap-2 px-2">
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild>
                <Link href={item.url} className="px-4">
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu className="px-2">
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="#" className="px-4">
                <LogOutIcon />
                <span>Logout</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
