"use client";

import { useState, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { brand, cta, products, segments, services } from "@/content/site";
import SplitReveal from "@/components/ui/SplitReveal";
import { Arrow } from "@/components/ui/CTAButton";

const schema = z.object({
  name: z.string().trim().min(2, "Please tell us your name"),
  email: z.email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,}$/, "Enter a valid phone number")
    .or(z.literal("")),
  company: z.string().trim().optional(),
  segment: z.string().optional(),
  products: z.array(z.string()),
  services: z.array(z.string()),
  message: z.string().trim().min(10, "A few more words, please (10+ characters)"),
});

type FormValues = z.infer<typeof schema>;

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Contact({ defaultService }: { defaultService?: string } = {}) {
  const [sentName, setSentName] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", company: "", segment: "", products: [], services: defaultService ? [defaultService] : [], message: "" },
  });

  const chosen = useWatch({ control, name: "services" });
  const chosenProducts = useWatch({ control, name: "products" });
  const segment = useWatch({ control, name: "segment" });

  const onSubmit = async (data: FormValues) => {
    // TODO: wire to a server action (e.g. Resend email) — UI only for now.
    await new Promise((r) => setTimeout(r, 1400));
    setSentName(data.name.split(" ")[0]);
    reset();
  };

  const toggleService = (title: string) =>
    setValue(
      "services",
      chosen.includes(title) ? chosen.filter((s) => s !== title) : [...chosen, title],
    );

  const toggleProduct = (name: string) =>
    setValue(
      "products",
      chosenProducts.includes(name) ? chosenProducts.filter((p) => p !== name) : [...chosenProducts, name],
    );

  return (
    <section id="contact" className="relative z-10 overflow-hidden bg-ink py-28 md:py-40">
      <div className="pointer-events-none absolute -top-[20vmax] -left-[20vmax] h-[60vmax] w-[60vmax] rounded-full bg-indigo/40 blur-[140px]" />

      <div className="container-x relative grid gap-16 md:grid-cols-12">
        {/* left: info */}
        <div className="md:col-span-5">
          <p className="eyebrow mb-6">Contact</p>
          <SplitReveal as="h2" className="display text-[16vw] md:text-[7vw]">
            {cta.title}
          </SplitReveal>
          <p className="mt-6 max-w-md text-paper/70 md:text-lg">{cta.text}</p>

          <dl className="mt-12 space-y-8">
            {[
              { k: "Phone", v: brand.phone, href: brand.phoneHref },
              { k: "Email", v: brand.email, href: brand.emailHref },
              { k: "Office", v: brand.address.join(", "), href: brand.mapHref },
            ].map((row) => (
              <div key={row.k} className="border-t border-line pt-4">
                <dt className="text-xs font-semibold tracking-[0.25em] text-brand uppercase">{row.k}</dt>
                <dd className="mt-2">
                  <a
                    href={row.href}
                    target={row.k === "Office" ? "_blank" : undefined}
                    rel={row.k === "Office" ? "noreferrer" : undefined}
                    className="group inline-flex items-center gap-2 text-xl transition-colors hover:text-brand md:text-2xl"
                  >
                    {row.v}
                    <Arrow className="opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100" />
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* right: form */}
        <div className="relative md:col-span-7">
          <AnimatePresence mode="wait">
            {sentName ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="flex min-h-[60vh] flex-col items-start justify-center rounded-[28px] border border-line bg-surface p-8 md:p-14"
                role="status"
              >
                <svg viewBox="0 0 52 52" className="h-20 w-20">
                  <motion.circle
                    cx="26" cy="26" r="24" fill="none" stroke="var(--color-brand)" strokeWidth="2"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: EASE }}
                  />
                  <motion.path
                    d="M15 27l7 7 15-16" fill="none" stroke="var(--color-paper)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
                  />
                </svg>
                <h3 className="display mt-8 text-5xl md:text-7xl">Thank you, {sentName}.</h3>
                <p className="mt-4 max-w-md text-paper/70 md:text-lg">
                  Your enquiry is with us. We’ll be in touch within one business day to schedule your free
                  consultation.
                </p>
                <button
                  type="button"
                  onClick={() => setSentName(null)}
                  className="mt-10 border-b border-brand pb-1 text-sm font-semibold tracking-widest uppercase"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={handleSubmit(onSubmit)}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="rounded-[28px] border border-line bg-surface/70 p-6 backdrop-blur md:p-12"
              >
                <div className="grid gap-x-8 gap-y-2 md:grid-cols-2">
                  <Field label="Your name *" error={errors.name?.message} {...register("name")} autoComplete="name" />
                  <Field label="Email *" type="email" error={errors.email?.message} {...register("email")} autoComplete="email" />
                  <Field label="Phone" type="tel" error={errors.phone?.message} {...register("phone")} autoComplete="tel" />
                  <Field label="Company" error={errors.company?.message} {...register("company")} autoComplete="organization" />
                </div>

                <fieldset className="mt-8">
                  <legend className="mb-3 text-xs font-semibold tracking-[0.25em] text-muted uppercase">
                    I am a…
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {segments.map((s) => (
                      <Chip
                        key={s.name}
                        active={segment === s.name}
                        onClick={() => setValue("segment", segment === s.name ? "" : s.name)}
                      >
                        {s.name}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="mt-8">
                  <legend className="mb-3 text-xs font-semibold tracking-[0.25em] text-muted uppercase">
                    Products
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {products.items.map((p) => (
                      <Chip key={p.no} active={chosenProducts.includes(p.name)} onClick={() => toggleProduct(p.name)}>
                        {p.name}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="mt-8">
                  <legend className="mb-3 text-xs font-semibold tracking-[0.25em] text-muted uppercase">
                    I’m interested in
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {services.map((s) => (
                      <Chip key={s.no} active={chosen.includes(s.title)} onClick={() => toggleService(s.title)}>
                        {s.title}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-6">
                  <TextArea label="Tell us about your goals *" error={errors.message?.message} {...register("message")} />
                </div>

                <div className="mt-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                  <p className="text-xs text-muted">We reply within one business day. No spam, ever.</p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-cursor="hide"
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-brand px-8 py-4 text-sm font-semibold tracking-wide uppercase disabled:opacity-70"
                  >
                    <span className="absolute inset-0 translate-y-full rounded-[inherit] bg-paper transition-transform duration-500 ease-expo group-hover:translate-y-0" />
                    <span className="relative transition-colors duration-500 group-hover:text-ink">
                      {isSubmitting ? "Sending…" : "Send enquiry"}
                    </span>
                    {isSubmitting ? (
                      <span className="relative h-4 w-4 animate-spin rounded-full border-2 border-paper/30 border-t-paper group-hover:border-t-ink" />
                    ) : (
                      <Arrow className="relative transition-colors duration-500 group-hover:text-brand" />
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-xs tracking-wide transition-all duration-300 ${
        active
          ? "border-brand bg-brand text-paper"
          : "border-line text-paper/75 hover:border-paper/60 hover:text-paper"
      }`}
    >
      {children}
    </button>
  );
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string };

function Field({ label, error, id, ...props }: FieldProps) {
  const fid = id ?? `f-${props.name}`;
  return (
    <div className="relative pt-5 pb-5">
      <input
        id={fid}
        placeholder=" "
        aria-invalid={!!error}
        aria-describedby={error ? `${fid}-err` : undefined}
        className="peer w-full border-b border-line bg-transparent py-3 text-lg outline-none transition-colors focus:border-brand aria-[invalid=true]:border-brand"
        {...props}
      />
      <label
        htmlFor={fid}
        className="pointer-events-none absolute top-8 left-0 origin-left text-paper/50 transition-all duration-300 peer-focus:top-1 peer-focus:scale-75 peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:scale-75"
      >
        {label}
      </label>
      <FieldError id={`${fid}-err`} message={error} />
    </div>
  );
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string };

function TextArea({ label, error, id, ...props }: TextAreaProps) {
  const fid = id ?? `f-${props.name}`;
  return (
    <div className="relative pt-5 pb-5">
      <textarea
        id={fid}
        rows={4}
        placeholder=" "
        aria-invalid={!!error}
        aria-describedby={error ? `${fid}-err` : undefined}
        className="peer w-full resize-none border-b border-line bg-transparent py-3 text-lg outline-none transition-colors focus:border-brand aria-[invalid=true]:border-brand"
        {...props}
      />
      <label
        htmlFor={fid}
        className="pointer-events-none absolute top-8 left-0 origin-left text-paper/50 transition-all duration-300 peer-focus:top-1 peer-focus:scale-75 peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:scale-75"
      >
        {label}
      </label>
      <FieldError id={`${fid}-err`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute bottom-0 left-0 text-xs text-brand"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
