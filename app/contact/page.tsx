"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/landing/Footer";
import SplitText from "@/components/motion/SplitText";
import RetroWindow from "@/components/chaos/RetroWindow";
import ChaosShaderCanvas from "@/components/chaos/ChaosShaderCanvas";
import { CHAOS_EASE } from "@/lib/motion";

type Status = "idle" | "loading" | "success" | "error";

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

type FieldErrors = Partial<Record<Exclude<keyof FormFields, "website">, string>>;

const SUBJECTS = [
  "Web & App Development",
  "E-commerce",
  "SEO & Growth",
  "General Inquiry",
];

const OPEN_TO = [
  {
    label: "Web & App Development",
    desc: "Custom Next.js and React applications tailored to your goals.",
    bg: "bg-[#00FF00]",
  },
  {
    label: "E-commerce",
    desc: "High-converting storefronts and seamless checkout experiences.",
    bg: "bg-[#FF00FF]",
  },
  {
    label: "SEO & Growth",
    desc: "Technical SEO, Core Web Vitals, and search visibility.",
    bg: "bg-[#FFFF00]",
  },
  {
    label: "Partnerships",
    desc: "Long-term engineering and digital growth support.",
    bg: "bg-[#00FFFF]",
  },
];

function inputClass(hasError: boolean, extra = "") {
  return [
    "w-full px-4 py-3.5 bg-white border-[3px] text-[15px] font-bold text-black",
    "placeholder:text-black/35 outline-none transition-all duration-150",
    "rounded-none disabled:opacity-50 disabled:cursor-not-allowed font-sans",
    "focus:shadow-[4px_4px_0_#FF00FF] focus:-translate-x-0.5 focus:-translate-y-0.5",
    hasError ? "border-[#FF5733] bg-[#FF5733]/10" : "border-black",
    extra,
  ]
    .filter(Boolean)
    .join(" ");
}

export default function ContactPage() {
  const [form, setForm] = useState<FormFields>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function validate(): boolean {
    const errors: FieldErrors = {};

    if (!form.name.trim()) {
      errors.name = "Name is required.";
    } else if (form.name.trim().length > 200) {
      errors.name = "Name is too long.";
    }

    if (!form.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Enter a valid email address.";
    }

    if (!form.subject) {
      errors.subject = "Please select a subject.";
    }

    if (!form.message.trim()) {
      errors.message = "Message is required.";
    } else if (form.message.length > 5000) {
      errors.message = "Message must be under 5000 characters.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleChange(field: keyof FormFields, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== "website" && fieldErrors[field as keyof FieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error") setStatus("idle");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  function reset() {
    setForm({ name: "", email: "", subject: "", message: "", website: "" });
    setStatus("idle");
    setErrorMessage("");
    setFieldErrors({});
  }

  const isLoading = status === "loading";

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-black flex flex-col selection:bg-[#FF00FF] selection:text-[#FFFF00]">
      <Navbar />

      <main className="flex-grow pt-24 md:pt-28">
        {/* Hero */}
        <section className="relative border-b-[4px] border-black overflow-x-clip">
          <ChaosShaderCanvas variant="hero" className="absolute inset-0 z-0 opacity-75" />
          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pt-10 pb-12 md:py-16">
            <span className="inline-block px-3.5 py-1.5 bg-[#FF00FF] border-[3px] border-black shadow-[4px_4px_0_#000] font-mono text-xs font-black uppercase tracking-widest mb-6 -rotate-2">
              ★ CONTACT BEPEL
            </span>
            <div className="bg-[#FFFF00] border-[4px] border-black shadow-[10px_10px_0_#000] px-5 py-3 w-fit rotate-1">
              <SplitText
                text="LET'S TALK."
                mode="chars"
                as="h1"
                immediate
                chaosRotate
                className="text-[48px] sm:text-[74px] md:text-[102px] font-display font-black leading-[0.88] tracking-tighter text-black uppercase"
              />
            </div>
          </div>
        </section>

        {/* Main Grid */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Direct Contact */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: CHAOS_EASE }}
              className="lg:col-span-5 flex flex-col gap-6 order-last lg:order-first"
            >
              <RetroWindow
                title="DIRECT_LINES.TXT"
                barColor="bg-[#00FF00]"
                badge="48H REPLY"
                badgeColor="bg-[#FFFF00]"
                bodyBg="bg-white"
                bodyClassName="p-6 flex flex-col gap-5"
              >
                <div>
                  <h2 className="text-2xl md:text-3xl font-display font-black uppercase leading-tight">
                    Let&rsquo;s Build Something Useful.
                  </h2>
                  <p className="text-sm md:text-base font-medium text-black/80 mt-2">
                    Whether you need a custom web app, an e-commerce store, or
                    stronger SEO rankings — I&rsquo;d love to hear about your project.
                  </p>
                </div>

                <div className="border-t-2 border-black pt-4 flex flex-col gap-3">
                  <div>
                    <p className="font-mono text-[11px] font-black uppercase text-black/60">
                      Direct email
                    </p>
                    <Link
                      href="mailto:bepelofficial@gmail.com"
                      className="inline-block mt-1 px-2 py-1 bg-[#FFFF00] border-2 border-black font-mono text-sm font-black hover:bg-[#FF00FF]"
                    >
                      bepelofficial@gmail.com
                    </Link>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-black uppercase text-black/60">
                      Contact number
                    </p>
                    <Link
                      href="tel:+919159644947"
                      className="inline-block mt-1 px-2 py-1 bg-[#00FFFF] border-2 border-black font-mono text-sm font-black hover:bg-[#00FF00]"
                    >
                      91596 44947
                    </Link>
                  </div>
                </div>
              </RetroWindow>

              <div className="flex flex-col gap-3">
                <p className="font-mono text-xs font-black uppercase bg-black text-[#00FF00] px-2.5 py-1 w-fit">
                  OPEN TO
                </p>
                {OPEN_TO.map((item, i) => (
                  <div
                    key={item.label}
                    className={`${item.bg} border-[3px] border-black shadow-[4px_4px_0_#000] p-4`}
                    style={{ transform: i % 2 === 0 ? "rotate(-0.8deg)" : "rotate(0.8deg)" }}
                  >
                    <p className="font-display font-black text-base uppercase text-black">
                      {`${String(i + 1).padStart(2, "0")} // ${item.label}`}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-black/85 mt-1">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Form Window */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: CHAOS_EASE }}
              className="lg:col-span-7 order-first lg:order-last"
            >
              <RetroWindow
                title="SEND_BRIEF.FORM"
                barColor="bg-[#FF00FF]"
                badge="SECURE"
                badgeColor="bg-[#00FF00]"
                bodyBg="bg-white"
                bodyClassName="p-6 sm:p-8"
              >
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.45, ease: CHAOS_EASE }}
                      className="flex flex-col items-start gap-5 py-8"
                    >
                      <div className="px-4 py-2 bg-[#00FF00] border-[3px] border-black shadow-[4px_4px_0_#000] font-mono text-sm font-black uppercase">
                        ✓ MESSAGE RECEIVED
                      </div>
                      <h3 className="text-3xl font-display font-black uppercase">
                        We got your brief!
                      </h3>
                      <p className="text-base font-medium text-black/80 max-w-sm">
                        Thanks for reaching out. I&rsquo;ll get back to you as soon as possible.
                      </p>
                      <button
                        onClick={reset}
                        className="chaos-btn bg-[#FFFF00] text-black px-5 py-2.5 text-xs cursor-pointer"
                      >
                        Send another message →
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      noValidate
                      aria-label="Contact form"
                      className="flex flex-col gap-6"
                    >
                      {/* Honeypot */}
                      <div
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: "-9999px",
                          width: "1px",
                          height: "1px",
                          overflow: "hidden",
                        }}
                      >
                        <label htmlFor="hp-website">Website</label>
                        <input
                          id="hp-website"
                          type="text"
                          name="website"
                          value={form.website}
                          onChange={(e) => handleChange("website", e.target.value)}
                          tabIndex={-1}
                          autoComplete="off"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="contact-name"
                            className="font-mono text-xs font-black uppercase"
                          >
                            Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={form.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            placeholder="Your name"
                            autoComplete="name"
                            aria-required="true"
                            aria-invalid={!!fieldErrors.name}
                            disabled={isLoading}
                            className={inputClass(!!fieldErrors.name)}
                          />
                          {fieldErrors.name && (
                            <p role="alert" className="text-xs font-mono font-bold text-[#FF5733]">
                              {fieldErrors.name}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="contact-email"
                            className="font-mono text-xs font-black uppercase"
                          >
                            Email *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={form.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            placeholder="your@email.com"
                            autoComplete="email"
                            aria-required="true"
                            aria-invalid={!!fieldErrors.email}
                            disabled={isLoading}
                            className={inputClass(!!fieldErrors.email)}
                          />
                          {fieldErrors.email && (
                            <p role="alert" className="text-xs font-mono font-bold text-[#FF5733]">
                              {fieldErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-subject"
                          className="font-mono text-xs font-black uppercase"
                        >
                          Subject *
                        </label>
                        <select
                          id="contact-subject"
                          value={form.subject}
                          onChange={(e) => handleChange("subject", e.target.value)}
                          aria-required="true"
                          aria-invalid={!!fieldErrors.subject}
                          disabled={isLoading}
                          className={inputClass(!!fieldErrors.subject, "cursor-pointer")}
                        >
                          <option value="" disabled>
                            Select a subject
                          </option>
                          {SUBJECTS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.subject && (
                          <p role="alert" className="text-xs font-mono font-bold text-[#FF5733]">
                            {fieldErrors.subject}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="contact-message"
                            className="font-mono text-xs font-black uppercase"
                          >
                            Message *
                          </label>
                          <span className="font-mono text-xs font-bold text-black/60 tabular-nums">
                            {form.message.length}/5000
                          </span>
                        </div>
                        <textarea
                          id="contact-message"
                          value={form.message}
                          onChange={(e) => handleChange("message", e.target.value)}
                          placeholder="What are we building?"
                          rows={5}
                          aria-required="true"
                          aria-invalid={!!fieldErrors.message}
                          disabled={isLoading}
                          className={inputClass(!!fieldErrors.message, "resize-none")}
                        />
                        {fieldErrors.message && (
                          <p role="alert" className="text-xs font-mono font-bold text-[#FF5733]">
                            {fieldErrors.message}
                          </p>
                        )}
                      </div>

                      {status === "error" && errorMessage && (
                        <div
                          role="alert"
                          className="p-3 bg-[#FF5733] text-black border-[3px] border-black font-mono text-xs font-black"
                        >
                          ERROR: {errorMessage}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <button
                          type="submit"
                          disabled={isLoading}
                          aria-busy={isLoading}
                          className="chaos-btn bg-[#00FF00] text-black px-8 py-4 text-xs cursor-pointer hover:bg-[#FFFF00] disabled:opacity-50"
                        >
                          {isLoading ? "Sending…" : "Send Message →"}
                        </button>
                        <span className="font-mono text-xs font-bold uppercase text-black/60">
                          Replies within 48 hours.
                        </span>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </RetroWindow>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
