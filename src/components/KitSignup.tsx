"use client";

import { useState } from "react";
import { kit } from "@/lib/site";

type State = "idle" | "sending" | "done" | "error";

export default function KitSignup({ button = "Send me the flashcards", compact = false }: { button?: string; compact?: boolean }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch(kit.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.status === "success" || data.status === "quarantined" || !data.status)) {
        setState("done");
        return;
      }
      setState("error");
    } catch {
      // If the request is blocked, send the form the normal way in a new tab.
      form.target = "_blank";
      form.submit();
      setState("done");
    }
  }

  if (state === "done") {
    return (
      <p className="kit-done" role="status">
        <strong>Check your email now.</strong> Click the button in it and the download starts. If you don&apos;t see it in a
        few minutes, look in Promotions or Spam.
      </p>
    );
  }

  return (
    <form action={kit.action} method="post" onSubmit={onSubmit} className={compact ? "kit-form compact" : "kit-form"}>
      <label htmlFor={compact ? "kit-email-c" : "kit-email"} className="sr-only">Email address</label>
      <input
        id={compact ? "kit-email-c" : "kit-email"}
        name="email_address"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        aria-label="Email address"
      />
      <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
        {state === "sending" ? "Sending..." : button}
      </button>
      {state === "error" && (
        <p className="kit-err" role="alert">
          That didn&apos;t work. Check the email address and try again, or{" "}
          <a href={kit.gumroad}>get the flashcards on Gumroad</a>.
        </p>
      )}
      <p className="kit-fine">
        Free. You&apos;ll also get an occasional email with AZ-104 tips. Unsubscribe any time.{" "}
        <a href="/privacy#email-list">Privacy</a>.
      </p>
    </form>
  );
}
