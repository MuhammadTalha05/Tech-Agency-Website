"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { serviceCategories } from "@/lib/services";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  serviceType: string;
  budget: string;
  notes: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  serviceType: "",
  budget: "",
  notes: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const serviceOptions = useMemo(
    () =>
      serviceCategories.flatMap((category) => [
        { label: category.title, value: `Category: ${category.title}` },
        ...category.services.map((service) => ({
          label: service,
          value: `${category.title}: ${service}`,
        })),
      ]),
    [],
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (message && status === "error") setMessage("");
  }

  function validateForm() {
    const nextErrors: FormErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const budgetValue = Number(form.budget);

    if (form.firstName.trim().length < 2) {
      nextErrors.firstName = "First name must be at least 2 characters.";
    }

    if (form.lastName.trim().length < 2) {
      nextErrors.lastName = "Last name must be at least 2 characters.";
    }

    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!form.serviceType) {
      nextErrors.serviceType = "Select the service you are interested in.";
    }

    if (!form.budget.trim() || Number.isNaN(budgetValue) || budgetValue <= 0) {
      nextErrors.budget = "Enter a valid budget greater than 0.";
    }

    if (form.notes.trim().length < 20) {
      nextErrors.notes = "Please add at least 20 characters about your project.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateForm()) {
      setStatus("error");
      setMessage("Please fix the highlighted fields before sending.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(data.message || "Something went wrong.");
      setStatus("success");
      setMessage(data.message || "Your request was sent successfully.");
      setForm(initialState);
      setErrors({});
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your request.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            name="firstName"
            value={form.firstName}
            onChange={(event) => update("firstName", event.target.value)}
            placeholder="Your first name"
            aria-invalid={Boolean(errors.firstName)}
            required
          />
          {errors.firstName ? <p className="text-sm text-sky">{errors.firstName}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            name="lastName"
            value={form.lastName}
            onChange={(event) => update("lastName", event.target.value)}
            placeholder="Your last name"
            aria-invalid={Boolean(errors.lastName)}
            required
          />
          {errors.lastName ? <p className="text-sm text-sky">{errors.lastName}</p> : null}
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
          placeholder="you@company.com"
          aria-invalid={Boolean(errors.email)}
          required
        />
        {errors.email ? <p className="text-sm text-sky">{errors.email}</p> : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label>Service Type</Label>
          <Select value={form.serviceType} onValueChange={(value) => update("serviceType", value)} required>
            <SelectTrigger aria-invalid={Boolean(errors.serviceType)}>
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              {serviceOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.serviceType ? <p className="text-sm text-sky">{errors.serviceType}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="budget">Budget in $</Label>
          <Input
            id="budget"
            name="budget"
            inputMode="decimal"
            type="number"
            min="1"
            value={form.budget}
            onChange={(event) => update("budget", event.target.value)}
            placeholder="Example: 1500"
            aria-invalid={Boolean(errors.budget)}
            required
          />
          {errors.budget ? <p className="text-sm text-sky">{errors.budget}</p> : null}
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="notes">Additional Notes</Label>
        <Textarea
          id="notes"
          name="notes"
          value={form.notes}
          onChange={(event) => update("notes", event.target.value)}
          placeholder="Tell us about your goals, current website, deadline, or anything important."
          aria-invalid={Boolean(errors.notes)}
          required
        />
        {errors.notes ? <p className="text-sm text-sky">{errors.notes}</p> : null}
      </div>

      {message ? (
        <p
          className={
            status === "success"
              ? "rounded-[8px] border border-sky/25 bg-sky/10 p-4 text-sm text-white"
              : "rounded-[8px] border border-electric/40 bg-electric/10 p-4 text-sm text-white"
          }
        >
          {message}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={status === "loading"} className="w-full sm:w-fit">
        {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Send Project Request
      </Button>
    </form>
  );
}
