import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Layout } from "@/components/roar/Layout";
import { PageHero } from "@/components/roar/PageHero";
import { Reveal } from "@/components/roar/Reveal";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    emailjs
      .sendForm(
        "service_7kg107r",
        "template_wwmzq7p",
        e.currentTarget,
        "I367pSbS6egnvHpG0"
      )
      .then(
        () => {
          setSubmitting(false);
          toast.success("Message sent! Our team will reach out within 24 hours.");
          (e.target as HTMLFormElement).reset();
        },
        (error) => {
          setSubmitting(false);
          toast.error("Failed to send the message. Please try again or call us directly.");
          console.error("EmailJS Error:", error.text);
        }
      );
  };

  return (
    <Layout>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Talk"
        highlight="Fire Safety."
        subtitle="Talk to a certified safety advisor — no obligation, no pressure."
        height="h-[340px]"
      />

      <section className="bg-background py-20">
        <div className="container-roar grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          {/* Form */}
          <Reveal>
            <form
              onSubmit={onSubmit}
              className="rounded-lg border border-border bg-surface-elevated p-8 md:p-12"
            >
              <h2 className="text-2xl font-semibold text-foreground">Send Us a Message</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We typically respond within 24 hours.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field label="Full Name *" name="name" required />
                <Field label="Company Name" name="company" />
                <Field label="Phone Number *" name="phone" required type="tel" />
                <Field label="Email Address *" name="email" required type="email" />
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-[13px] font-semibold text-foreground">
                    Type of Enquiry
                  </label>
                  <select
                    name="enquiry"
                    defaultValue="New Equipment"
                    className="w-full rounded-sm border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                  >
                    {["New Equipment", "AMC", "Inspection", "Other"].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-[13px] font-semibold text-foreground">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your space and requirements…"
                    className="w-full resize-none rounded-sm border border-border bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-button transition-all hover:scale-[1.01] hover:shadow-red-strong disabled:opacity-60"
              >
                {submitting ? "Sending…" : "Send Message"} <Send className="h-4 w-4" />
              </button>
            </form>
          </Reveal>

          {/* Info column */}
          <Reveal delay={0.15}>
            <div className="space-y-4">
              {[
                { Icon: Phone, label: "Call Us (Sanket Bhatt)", value: "+91 94090 63751" },
                { Icon: Mail, label: "Email", value: "roarfiresales@gmail.com" },
                { Icon: MapPin, label: "Address", value: "D-35 Shree Ganesh Industrial Estate, New VIP Road, Vadodara, Gujarat, India 390019" },
              ].map(({ Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-lg border border-border border-l-[3px] border-l-primary bg-surface-elevated p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold text-foreground">{label}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{value}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Emergency */}
              <div className="rounded-lg bg-primary p-6 text-primary-foreground noise-overlay">
                <p className="font-display text-3xl">24/7 Emergency?</p>
                <p className="mt-3 text-xl font-bold">+91 94090 63751</p>
                <p className="mt-2 text-sm opacity-90">
                  Call us anytime for urgent fire safety support — we respond within minutes.
                </p>
              </div>

              {/* Map */}
              <div className="overflow-hidden rounded-lg border border-border">
                <iframe
                  title="Roar location"
                  src="https://maps.google.com/maps?q=D-35%20Shree%20Ganesh%20Industrial%20Estate,%20New%20VIP%20Road,%20Vadodara,%20Gujarat,%20India%20390019&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="h-[240px] w-full"
                  style={{ filter: "grayscale(100%) contrast(1.1) brightness(0.7)" }}
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

const Field = ({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) => (
  <div>
    <label className="mb-1.5 block text-[13px] font-semibold text-foreground">{label}</label>
    <input
      name={name}
      type={type}
      required={required}
      className="w-full rounded-sm border border-border bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary"
    />
  </div>
);

export default Contact;
