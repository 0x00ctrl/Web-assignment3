"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";

type Fields = {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  zip: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const initialFields: Fields = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  zip: "",
};

function validate(fields: Fields): Errors {
  const errors: Errors = {};

  if (!fields.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()))
    errors.email = "That email doesn't look right.";

  if (fields.firstName.trim().length < 2)
    errors.firstName = "Enter your first name.";
  if (fields.lastName.trim().length < 2)
    errors.lastName = "Enter your last name.";
  if (fields.address.trim().length < 4)
    errors.address = "Enter the street and number.";
  if (fields.city.trim().length < 2) errors.city = "Enter a city.";
  if (!/^[A-Za-z0-9 -]{3,10}$/.test(fields.zip.trim()))
    errors.zip = "Enter a valid ZIP or postal code.";

  return errors;
}

export function CheckoutForm() {
  const { lines, subtotal, closeCart, remove } = useCart();
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Errors>({});
  const [placed, setPlaced] = useState(false);
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 6;
  const total = subtotal + shipping;

  if (placed) {
    return (
      <div className="wrap flex min-h-[60vh] max-w-[640px] flex-col justify-center py-20">
        <p className="text-xs text-ink/50">Order placed</p>
        <h1 className="display mt-2 text-[clamp(2.75rem,7vw,4.5rem)]">
          It&rsquo;s on the way.
        </h1>
        <p className="mt-4 text-ink/65">
          This is a demo store, so no payment was taken and nothing will ship.
          In a live store you&rsquo;d get a confirmation email at{" "}
          <span className="text-ink">{fields.email}</span>.
        </p>
        <Link href="/shop" className="btn mt-8 w-fit">
          Back to the shop
        </Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="wrap flex min-h-[55vh] max-w-[640px] flex-col justify-center py-20">
        <h1 className="display text-[clamp(2.75rem,7vw,4.5rem)]">
          Your bag is empty.
        </h1>
        <p className="mt-3 text-ink/60">Add a piece before checking out.</p>
        <Link href="/shop" className="btn mt-8 w-fit">
          Shop all pieces
        </Link>
      </div>
    );
  }

  const setField = (key: keyof Fields) => (value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <div className="wrap pt-8 md:pt-12">
      <div className="flex items-end justify-between border-b border-ink/15 pb-6">
        <h1 className="display text-[clamp(2.75rem,7vw,4.5rem)]">Checkout</h1>
        <Link href="/shop" className="link-underline text-sm text-ink/60">
          Keep shopping
        </Link>
      </div>

      <div className="mt-8 grid gap-12 pb-20 md:grid-cols-12">
        <form
          noValidate
          className="md:col-span-7"
          onSubmit={(e) => {
            e.preventDefault();
            const nextErrors = validate(fields);
            setErrors(nextErrors);
            if (Object.values(nextErrors).some(Boolean)) {
              const first = Object.keys(nextErrors)[0];
              document.getElementById(`field-${first}`)?.focus();
              return;
            }
            setPlaced(true);
            closeCart();
          }}
        >
          <p className="mb-6 border border-ink/20 bg-ink/[0.03] px-4 py-3 text-xs text-ink/60">
            Demo checkout: no payment details are collected and no order is
            processed.
          </p>

          <fieldset>
            <legend className="text-sm font-medium">Contact</legend>
            <div className="mt-3">
              <Field
                id="field-email"
                label="Email"
                type="email"
                autoComplete="email"
                value={fields.email}
                error={errors.email}
                onChange={setField("email")}
              />
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-sm font-medium">Shipping address</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Field
                id="field-firstName"
                label="First name"
                autoComplete="given-name"
                value={fields.firstName}
                error={errors.firstName}
                onChange={setField("firstName")}
              />
              <Field
                id="field-lastName"
                label="Last name"
                autoComplete="family-name"
                value={fields.lastName}
                error={errors.lastName}
                onChange={setField("lastName")}
              />
              <div className="sm:col-span-2">
                <Field
                  id="field-address"
                  label="Address"
                  autoComplete="street-address"
                  value={fields.address}
                  error={errors.address}
                  onChange={setField("address")}
                />
              </div>
              <Field
                id="field-city"
                label="City"
                autoComplete="address-level2"
                value={fields.city}
                error={errors.city}
                onChange={setField("city")}
              />
              <Field
                id="field-zip"
                label="ZIP"
                autoComplete="postal-code"
                value={fields.zip}
                error={errors.zip}
                onChange={setField("zip")}
              />
            </div>
          </fieldset>

          <button type="submit" className="btn btn-block mt-8">
            Place order (${total})
          </button>
          <p className="mt-3 text-xs text-ink/45">
            By placing this demo order you agree to nothing at all.
          </p>
        </form>

        <aside className="md:col-span-5">
          <div className="bg-ink/[0.04] p-5 md:p-6">
            <h2 className="text-sm font-medium">Order summary</h2>
            <ul className="mt-4 divide-y divide-ink/12">
              {lines.map((line) => (
                <li key={`${line.slug}-${line.size}`} className="flex gap-4 py-4">
                  <div className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-ink/5">
                    <Image
                      src={line.product.image}
                      alt={line.product.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 text-sm">
                    <p>{line.product.name}</p>
                    <p className="text-xs text-ink/50">
                      {line.product.color} / {line.size} / Qty {line.qty}
                    </p>
                    <button
                      type="button"
                      onClick={() => remove(line.slug, line.size)}
                      className="mt-1 text-xs text-ink/45 underline underline-offset-4 hover:text-signal"
                    >
                      Remove
                    </button>
                  </div>
                  <p className="text-sm">${line.product.price * line.qty}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-2 border-t border-ink/15 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink/55">Subtotal</dt>
                <dd>${subtotal}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/55">Shipping</dt>
                <dd>{shipping === 0 ? "Free" : `$${shipping}`}</dd>
              </div>
              <div className="flex justify-between border-t border-ink/15 pt-2 font-medium">
                <dt>Total</dt>
                <dd>${total}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs text-ink/55">
        {label}
      </label>
      <input
        id={id}
        name={id.replace("field-", "")}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-11 w-full border bg-transparent px-3 text-sm focus:outline-none ${
          error
            ? "border-signal"
            : "border-ink/25 focus:border-ink"
        }`}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-signal">
          {error}
        </p>
      )}
    </div>
  );
}
