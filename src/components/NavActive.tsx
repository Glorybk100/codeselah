"use client";

import { usePathname } from "next/navigation";
import Nav from "./Nav";

// Reads the current path and feeds it to Nav for the active-link state.
// Isolated so it can sit inside a Suspense boundary (usePathname suspends on
// dynamic-param routes under cacheComponents).
export default function NavActive() {
  return <Nav pathname={usePathname()} />;
}
