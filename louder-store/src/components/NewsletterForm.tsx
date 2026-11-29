"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  if (joined) {
    return (
      <p className="mt-4 border border-chalk/25 px-4 py-3 text-sm text-chalk/80">
        You&rsquo;re on the list. Watch your inbox before the next drop.
      </p>
    );
  }

  return (
    <form
      className="mt-4 flex border-b border-chalk/35 focus-within:border-chalk"
      onSubmit={(e) => {
        e.preventDefault();
        if (email.trim()) setJoined(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        className="h-11 w-full min-w-0 bg-transparent text-sm text-chalk placeholder:text-chalk/40 focus:outline-none"
      />
      <button
        type="submit"
        className="h-11 shrink-0 pl-4 text-sm text-chalk/80 transition-colors hover:text-chalk"
      >
        Join
      </button>
    </form>
  );
}
