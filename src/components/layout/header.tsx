"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { LogTransactionForm } from "../log-transaction-form";
import { PlusCircle } from "lucide-react";
import { useState } from "react";
import { SidebarTrigger } from "../ui/sidebar";
import { usePathname } from "next/navigation";
import { ModeToggle } from "../mode-toggle";

const getTitleFromPathname = (pathname: string) => {
    if (pathname === '/') return 'Dashboard';
    const title = pathname.split('/').pop()?.replace('-', ' ') ?? '';
    return title.charAt(0).toUpperCase() + title.slice(1);
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const title = getTitleFromPathname(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
       <div className="md:hidden">
         <SidebarTrigger />
       </div>
       <h1 className="text-xl font-semibold md:text-2xl">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        <ModeToggle />
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Log Transaction
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[480px]">
            <DialogHeader>
              <DialogTitle>Log a New Transaction</DialogTitle>
              <DialogDescription>
                Add an income or expense to your tracker. Click save when you're done.
              </DialogDescription>
            </DialogHeader>
            <LogTransactionForm setOpen={setOpen} />
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}
