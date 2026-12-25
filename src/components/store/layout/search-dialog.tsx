"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SearchInput } from "@/components/store/search/search-input";

export interface SearchDialogProps {
  /**
   * Optional hook for future live search submission (Phase 3).
   * When omitted, submitting keeps the dialog open with its placeholder state.
   */
  onSubmitQuery?: (query: string) => void;
}

/**
 * Interactive storefront search modal shell triggered from the header.
 * Provides accessible typing and close interactions with a clear empty/placeholder
 * state — real product search is intentionally deferred to Phase 3.
 *
 * Runtime: Client Component.
 */
export function SearchDialog({ onSubmitQuery }: SearchDialogProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const trimmedQuery = query.trim();

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setQuery("");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="فتح البحث"
          className="size-9 rounded-sm text-foreground hover:bg-accent/70"
        >
          <Search className="size-[1.125rem] stroke-[1.5]" aria-hidden="true" />
        </Button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="top-[12%] max-w-xl translate-y-0 gap-0 rounded-sm border border-border bg-background p-0 shadow-lg ring-0 sm:max-w-xl"
      >
        <DialogHeader className="flex flex-row items-center justify-between gap-4 border-b border-border px-5 py-4">
          <div className="text-start">
            <DialogTitle className="text-base font-semibold">
              البحث في المتجر
            </DialogTitle>
            <DialogDescription className="sr-only">
              ابحث عن المنتجات أو التشكيلات داخل المتجر
            </DialogDescription>
          </div>
          <DialogClose asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="إغلاق البحث"
              className="size-8 rounded-sm text-foreground hover:bg-accent/70"
            >
              <X className="size-4 stroke-[1.5]" aria-hidden="true" />
            </Button>
          </DialogClose>
        </DialogHeader>

        <div className="space-y-5 p-5">
          <SearchInput
            value={query}
            onChange={setQuery}
            onSubmitQuery={onSubmitQuery}
            autoFocus
          />

          <div
            role="status"
            aria-live="polite"
            className="flex min-h-36 flex-col items-center justify-center rounded-sm border border-dashed border-border bg-muted/30 px-6 py-8 text-center"
          >
            <Search
              className="mb-3 size-6 stroke-[1.25] text-muted-foreground/70"
              aria-hidden="true"
            />
            {trimmedQuery.length === 0 ? (
              <>
                <p className="text-sm font-medium text-foreground">
                  ابدأ بكتابة اسم المنتج أو التصنيف
                </p>
                <p className="mt-1.5 max-w-sm text-xs leading-6 text-muted-foreground">
                  واجهة البحث جاهزة للربط مع خدمة البحث عن المنتجات في المرحلة القادمة.
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-foreground">
                  جاري تجهيز البحث عن: &ldquo;{trimmedQuery}&rdquo;
                </p>
                <p className="mt-1.5 max-w-sm text-xs leading-6 text-muted-foreground">
                  لم يتم ربط خدمة البحث الفعلية بالمنتجات بعد.
                </p>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
