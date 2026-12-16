"use client";

import { Icon } from "@/components/ui/Icons";

export function PrintResume() {
  return (
    <button type="button" className="more" onClick={() => window.print()}>
      Print résumé <Icon name="print" size={16} />
    </button>
  );
}
