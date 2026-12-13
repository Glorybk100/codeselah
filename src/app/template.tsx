"use client";

import { useEffect, useState } from "react";
import MotionExtras from "@/components/motion/MotionExtras";

/** The very first page of a session shouldn't fade in — that would only delay
 *  the content. The soft fade is for moving between pages. */
let landed = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [fade] = useState(() => landed);

  useEffect(() => {
    landed = true;
  }, []);

  return (
    <>
      <div className={fade ? "page-fade" : undefined}>{children}</div>
      <MotionExtras />
    </>
  );
}
