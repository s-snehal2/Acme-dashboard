"use client";
import { Input } from "@/components/ui/input";
import { SearchIcon, Type } from "lucide-react";
import React, { useState } from "react";

export default function SearchBar() {
  const [open, setOpen] = useState<boolean>(true);
  function handleMouseOver() {
    setOpen(false);
  }
  function handleMouseOut() {
    setOpen(true);
  }

  return (
    <div className="relative flex items-center bg-secondary rounded-xl w-80">
      <SearchIcon className="absolute right-3 size-5 z-10" />

      <Input
        type="text"
        placeholder="Search"
        className="h-10 
               bg-white/18 backdrop-blur-lg
               border border-white/30
               rounded-xl
               text-secondary-foreground placeholder-white/70
               focus:outline-none focus:ring-0 focus:border-white/40"
      />
    </div>
  );
}
