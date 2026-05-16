"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { Input } from "@/components/ui/input";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedEmail = email.trim();

    if (!isEmail(trimmedEmail)) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });
      const data = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(data.message || "Unable to subscribe right now.");

      setStatus("success");
      setMessage(data.message || "You are subscribed.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to subscribe right now.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-4">
      <div className="flex gap-2">
        <Input
          aria-label="Newsletter email address"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (message) setMessage("");
          }}
          placeholder="Email address"
          aria-invalid={status === "error"}
          required
        />
        <button
          type="submit"
          aria-label="Subscribe"
          disabled={status === "loading"}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-electric shadow-glow transition hover:scale-105 disabled:pointer-events-none disabled:opacity-70"
        >
          {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </button>
      </div>
      {message ? (
        <p className={status === "success" ? "mt-3 text-sm text-sky" : "mt-3 text-sm text-white/78"}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
