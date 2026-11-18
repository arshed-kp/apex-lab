import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";

const ASSURANCES = [
  { icon: "verified_user", label: "ISO 9001", hint: "Quality system" },
  { icon: "science", label: "GMP CERTIFIED", hint: "Pharma-grade facility" },
  { icon: "fact_check", label: "INFORMED-SPORT", hint: "Batch tested" },
];

const FAQS = [
  {
    q: "How fast is express delivery?",
    a: "Metro orders placed before 4 PM ship same day and typically arrive within 24-48 hours. Non-metro pin codes receive delivery within 3-5 business days. Every order above ₹1,499 ships free.",
  },
  {
    q: "Are your batches third-party tested?",
    a: "Yes. Every production batch is screened for heavy metals, microbials, and banned substances by an Informed-Sport accredited laboratory. Batch certificates are published under Lab Reports in your profile.",
  },
  {
    q: "Can I return an opened tub?",
    a: "Unopened products can be returned within 14 days of delivery for a full refund. Opened products are covered by our 30-day quality guarantee if you experience a manufacturing defect.",
  },
  {
    q: "Which voucher codes are active?",
    a: "APEX25 unlocks 25% off your first stack and stacks with free express shipping on orders above ₹1,499. One voucher per order.",
  },
  {
    q: "Do you ship internationally?",
    a: "We currently ship across India. International dispatch is available for select APAC markets through our partner courier network - contact the athlete desk for a quote.",
  },
];

const SECTIONS = [
  {
    id: "lab-tests",
    icon: "science",
    title: "Informed-Sport & Lab Tests",
    body: "Every APEX LABS batch is manufactured in an ISO 9001 and GMP-certified facility and screened by an Informed-Sport accredited laboratory. We test for heavy metals, microbial contamination, and over 250 WADA-prohibited substances. Batch certificates are linked to the QR code on every tub and stored in your profile under Lab Reports.",
  },
  {
    id: "shipping",
    icon: "local_shipping",
    title: "Shipping & Logistics",
    body: "Orders above ₹1,499 ship free via express courier. Metro orders placed before 4 PM are dispatched the same day and arrive within 24-48 hours. Non-metro deliveries take 3-5 business days. You will receive live tracking by SMS and email the moment your parcel leaves the facility.",
  },
  {
    id: "returns",
    icon: "assignment_return",
    title: "Returns & Refunds",
    body: "Unopened products can be returned within 14 days of delivery for a full refund. Opened products are protected by a 30-day quality guarantee covering manufacturing defects. Refunds are processed to the original payment method within 5-7 business days of inspection.",
  },
  {
    id: "privacy",
    icon: "shield",
    title: "Privacy & Terms",
    body: "We collect only the data required to fulfil your order and personalise your athlete profile. We never sell personal information. Payment data is tokenised by our PCI-DSS compliant gateway and never stored on APEX LABS servers. You can request export or deletion of your data at any time from Personal Details.",
  },
];

export default function SupportPage() {
  return (
    <>
      <Header title="Support" showBack />
      <main className="flex flex-col relative w-full pt-16 pb-safe bg-surface min-h-screen">
        <div className="flex flex-col w-full px-margin-mobile pt-4 pb-32 gap-4 lg:max-w-4xl lg:mx-auto lg:grid lg:grid-cols-2 lg:items-start">
          <section className="relative rounded-xl bg-surface-container-low p-4 shadow-lg overflow-hidden lg:col-span-2">
            <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-primary-fixed/10 blur-2xl pointer-events-none"></div>
            <span className="font-label-caps text-label-caps uppercase text-primary-fixed tracking-widest">
              ATHLETE DESK
            </span>
            <h1 className="font-headline-md text-headline-md uppercase text-primary mt-1">
              HELP & SUPPORT
            </h1>
            <p className="font-body-sm text-[13px] text-on-surface-variant mt-2">
              Real humans, zero bots. Our performance team is online 24/7 for
              orders, protocols, and batch questions.
            </p>
            <div className="flex gap-2 mt-3">
              <a
                href="/profile"
                className="flex-1 h-10 bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps rounded-lg flex items-center justify-center uppercase font-bold active:scale-[0.98] transition-transform"
              >
                TRACK ORDER
              </a>
              <a
                href="#faq"
                className="flex-1 h-10 bg-surface-container-high text-primary-fixed font-label-caps text-label-caps rounded-lg flex items-center justify-center uppercase font-bold hover:bg-surface-bright transition-colors"
              >
                QUICK FAQ
              </a>
            </div>
          </section>

          <div className="grid grid-cols-3 gap-2 lg:col-span-2">
            {ASSURANCES.map((a) => (
              <div
                key={a.label}
                className="bg-surface-container rounded-xl p-3 flex flex-col items-center text-center gap-1"
              >
                <span className="material-symbols-outlined text-primary-fixed text-[22px]">
                  {a.icon}
                </span>
                <span className="font-label-caps text-[9px] uppercase text-on-surface tracking-wide">
                  {a.label}
                </span>
                <span className="font-body-sm text-[9px] text-outline leading-tight">
                  {a.hint}
                </span>
              </div>
            ))}
          </div>

          {SECTIONS.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-20 rounded-xl bg-surface-container p-4 shadow-lg"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary-fixed text-[20px]">
                  {s.icon}
                </span>
                <h2 className="font-headline-sm text-[14px] uppercase text-primary">
                  {s.title}
                </h2>
              </div>
              <p className="font-body-sm text-[13px] text-on-surface-variant leading-relaxed">
                {s.body}
              </p>
            </section>
          ))}

          <section id="faq" className="scroll-mt-20 flex flex-col gap-2 lg:col-span-2">
            <div className="flex items-center gap-2 mt-2">
              <span className="material-symbols-outlined text-primary-fixed text-[20px]">
                help
              </span>
              <h2 className="font-headline-sm text-[14px] uppercase text-primary">
                Help Center & FAQs
              </h2>
            </div>
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl bg-surface-container p-3.5 shadow-lg"
              >
                <summary className="flex items-center justify-between gap-3 cursor-pointer list-none">
                  <span className="font-body-sm text-[13px] text-on-surface font-medium">
                    {f.q}
                  </span>
                  <span className="material-symbols-outlined text-outline text-[20px] group-open:rotate-45 transition-transform">
                    add
                  </span>
                </summary>
                <p className="font-body-sm text-[12px] text-on-surface-variant leading-relaxed mt-2">
                  {f.a}
                </p>
              </details>
            ))}
          </section>

          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-3 border border-outline-variant/20 lg:col-span-2">
            <span className="material-symbols-outlined text-primary-fixed text-[22px]">
              mail
            </span>
            <div className="min-w-0">
              <p className="font-label-caps text-[10px] uppercase text-primary tracking-wide">
                EMAIL THE DESK
              </p>
              <p className="font-body-sm text-[12px] text-on-surface-variant truncate">
                support@apexlabs.in
              </p>
            </div>
          </div>
        </div>
      </main>
      <BottomNav active="profile" />
    </>
  );
}
