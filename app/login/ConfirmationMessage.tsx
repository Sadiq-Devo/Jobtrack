"use client";

import { useSearchParams } from "next/navigation";

export default function ConfirmationMessage() {
  const searchParams = useSearchParams();
  const confirmed = searchParams.get("confirmed") === "1";
  const hasError = searchParams.get("confirmation") === "error";

  if (confirmed) {
    return (
      <p role="status" className="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-800">
        Your email is confirmed. You can now sign in.
      </p>
    );
  }

  if (hasError) {
    return (
      <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800">
        We couldn&apos;t confirm your email. Please request a new confirmation link.
      </p>
    );
  }

  return null;
}
