import { useState } from "react";

export function ListingTools() {
  const [copied, setCopied] = useState(false);

  return (
    <div className="flex gap-3 text-sm">
      <button type="button" className="font-semibold text-pine" onClick={() => window.print()}>
        Print details
      </button>
      <button
        type="button"
        className="font-semibold text-pine"
        onClick={async () => {
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
        }}
      >
        {copied ? "Link copied" : "Share"}
      </button>
    </div>
  );
}
