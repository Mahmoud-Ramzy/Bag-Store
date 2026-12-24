"use client";

import * as React from "react";
import { Direction } from "radix-ui";
import type { TextDirection } from "@/types";

/**
 * Thin Client Component wrapper around Radix DirectionProvider so Radix UI
 * portals/menus/sheets inherit RTL/LTR direction while keeping RootLayout
 * a Server Component.
 *
 * Runtime: Client Component.
 */
export function DirectionProvider({
  dir,
  children,
}: {
  dir: TextDirection;
  children: React.ReactNode;
}) {
  return <Direction.DirectionProvider dir={dir}>{children}</Direction.DirectionProvider>;
}
