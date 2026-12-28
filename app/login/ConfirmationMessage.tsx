"use client";

import { useSearchParams } from "next/navigation";

export default function ConfirmationMessage() {
  const searchParams = useSearchParams();
  const hasError = searchParams.get("confirmation") === "error";

  if (!hasError) return null;

  return (
    <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800">
      We couldn&apos;t confirm your email. Please request a new confirmation link.
    </p>
  );
}
