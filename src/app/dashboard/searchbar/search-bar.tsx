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
    <div className="relative flex items-center  ">
      {open ? (
        <SearchIcon className="absolute right-2 size-4 flex justify-between  " />
      ) : (
        ""
      )}

      <Input
        type="text"
        placeholder="Search"
        className="h-10 "
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
      />
    </div>
  );
}
