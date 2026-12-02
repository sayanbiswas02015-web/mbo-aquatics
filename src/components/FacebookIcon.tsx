import React from "react";

export default function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12.07C22 6.504 17.523 2 12 2S2 6.504 2 12.07c0 5.025 3.657 9.19 8.438 9.944v-7.033H7.898v-2.911h2.54V9.845c0-2.522 1.492-3.916 3.777-3.916 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.776-1.63 1.572v1.896h2.773l-.443 2.911h-2.33v7.033C18.343 21.26 22 17.095 22 12.07Z" />
    </svg>
  );
}
