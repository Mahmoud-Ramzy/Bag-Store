"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { NavItem } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MobileMenu } from "@/components/store/layout/mobile-menu";

export interface MobileNavigationProps {
  items: NavItem[];
  storeName: string;
}

/**
 * Mobile menu trigger and slide-over Sheet drawer (hidden at `lg` and above).
 * Opens from the right edge (start side in Arabic RTL), supports keyboard/focus
 * trapping via Radix Sheet, and closes automatically after link navigation.
 *
 * Runtime: Client Component.
 */
export function MobileNavigation({
  items,
  storeName,
}: MobileNavigationProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="فتح القائمة"
            aria-expanded={open}
            className="size-9 rounded-sm text-foreground hover:bg-accent/70"
          >
            <Menu className="size-5 stroke-[1.5]" aria-hidden="true" />
          </Button>
        </SheetTrigger>

        <SheetContent
          side="right"
          showCloseButton={false}
          className="flex w-[86vw] max-w-sm flex-col gap-0 border-border bg-background p-0"
        >
          <SheetHeader className="flex flex-row items-center justify-between gap-4 border-b border-border px-5 py-4">
            <div className="text-start">
              <SheetTitle className="text-base font-semibold tracking-tight">
                {storeName}
              </SheetTitle>
              <SheetDescription className="sr-only">
                قائمة التنقل الرئيسية للمتجر
              </SheetDescription>
            </div>
            <SheetClose asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="إغلاق القائمة"
                className="size-9 rounded-sm text-foreground hover:bg-accent/70"
              >
                <X className="size-5 stroke-[1.5]" aria-hidden="true" />
              </Button>
            </SheetClose>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-5 py-3">
            <MobileMenu items={items} onNavigate={() => setOpen(false)} />
          </div>

          <Separator />

          <div className="px-5 py-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                تواصل معنا
              </Link>
              <Link
                href="/about"
                onClick={() => setOpen(false)}
                className="transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                من نحن
              </Link>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
