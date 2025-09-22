import { SidebarTrigger } from "@/components/ui/sidebar";
import { BellIcon, MailIcon, MailXIcon } from "lucide-react";
import React from "react";
import SearchBar from "../searchbar/search-bar";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ModeToggle } from "../mode";

export default function HeaderSection() {
  return (
    <div>
      <header className="flex flex-row gap-2 justify-between w-full h-full text-2xl px-1 font-medium  text-primary ">
        <SidebarTrigger className="sm:hidden  text-secondary-foreground" />

        <SearchBar />

        <div className="hidden sm:flex justify-end items-center gap-2 ">
          <ModeToggle />
          <Button size="icon" className=" relative rounded-full bg-muted">
            <MailIcon className="size-6  " />
            <Badge className="absolute justify-center text-[8px] -top-0 -right-1 size-4 p-2 bg-red-600 text-white">
              +2
            </Badge>
          </Button>

          <Button size="icon" className="relative rounded-full bg-muted">
            <BellIcon className="size-6" />
            <Badge className=" absolute bg-red-600 text-white text-[6px] size-3 p-2 -top-0 -right-1 rounded-full">
              +11
            </Badge>
          </Button>

          <div className=" flex items-center gap-2 p-0 ">
            <Avatar className="size-10">
              <AvatarImage src="photo.png" alt="User" />
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm text-start font-semibold text-secondary-foreground">
                Jammy
              </span>
              <p className="font-light text-xs text-center text-muted-foreground">
                jammy@gmail.com
              </p>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
