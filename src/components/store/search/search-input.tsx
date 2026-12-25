"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmitQuery?: (query: string) => void;
  placeholder?: string;
  label?: string;
  autoFocus?: boolean;
  className?: string;
}

/**
 * Controlled, accessible storefront search input.
 * Decoupled from backend search so it can plug directly into Phase 3 search
 * routes or debounced preview services later.
 *
 * Runtime: Client Component.
 */
export function SearchInput({
  value,
  onChange,
  onSubmitQuery,
  placeholder = "ابحث عن شنطة أو إكسسوار...",
  label = "البحث في المتجر",
  autoFocus = false,
  className,
}: SearchInputProps) {
  const inputId = React.useId();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmitQuery?.(value.trim());
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn("relative flex w-full items-center", className)}
    >
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <Search
        className="pointer-events-none absolute start-3.5 size-4 stroke-[1.5] text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        id={inputId}
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="h-11 rounded-sm border-border bg-background ps-10 pe-10 text-sm shadow-none placeholder:text-muted-foreground/80 focus-visible:border-foreground focus-visible:ring-0"
      />
      {value.length > 0 && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="مسح نص البحث"
          onClick={() => onChange("")}
          className="absolute end-1.5 size-8 rounded-sm text-muted-foreground hover:bg-transparent hover:text-foreground"
        >
          <X className="size-4 stroke-[1.5]" aria-hidden="true" />
        </Button>
      )}
    </form>
  );
}
