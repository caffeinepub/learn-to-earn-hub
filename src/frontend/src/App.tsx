import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Heart,
  MessageCircle,
  Phone,
  Play,
  Shield,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { type Variants, motion } from "motion/react";
import { useState } from "react";

const WHATSAPP_NUMBER = "919999999999";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Rajesh! I want to join the 10-Day Live Class for \u20b9999. Please share details.",
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

function WhatsAppBtn({
  children,
  className = "",
  ocid,
}: {
  children: React.ReactNode;
  className?: string;
  ocid?: string;
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid={ocid}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-bold text-white transition-all duration-200 hover:opacity-90 active:scale-95 ${className}`}
      style={{
        background:
          "linear-gradient(135deg, oklch(0.62 0.2 145), oklch(0.52 0.22 155))",
        boxShadow: "0 4px 20px oklch(0.62 0.2 145 / 0.45)",
      }}
    >
      {children}
    </a>
  );
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
};

export default function App() {
  const [openFaq, setOpenFaq] = useState<string | undefined>(undefined);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans">
      {/* ── Floating WhatsApp Button ────────────────────────── */}
      <div className="fixed bottom-6 right-4 z-50">
        <span
          className="absolute inset-0 rounded-full animate-pulse-ring"
          style={{ background: "oklch(0.62 0.2 145 / 0.4)" }}
        />
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="whatsapp.button"
          className="relative flex items-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-white transition-transform hover:scale-105 active:scale-95"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.62 0.2 145), oklch(0.52 0.22 155))",
            boxShadow: "0 4px 20px oklch(0.62 0.2 145 / 0.5)",
          }}
        >
          <MessageCircle className="h-5 w-5 fill-white" />
          <span className="hidden sm:inline">Join on WhatsApp</span>
        </a>
      </div>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <header
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.16 0.04 265) 0%, oklch(0.21 0.06 270) 50%, oklch(0.26 0.1 200) 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full opacity-20 blur-3xl"
          style={{ background: "oklch(0.62 0.2 145)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full opacity-15 blur-3xl"
          style={{ background: "oklch(0.78 0.17 75)" }}
        />

        <nav className="relative mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-lg font-display text-xs font-black text-white"
              style={{ background: "oklch(0.62 0.2 145)" }}
            >
              L2E
            </div>
            <span className="font-display text-sm font-bold text-white sm:text-base">
              Learn to Earn Hub
            </span>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="nav.link"
            className="rounded-full px-4 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 sm:text-sm"
            style={{ background: "oklch(0.62 0.2 145)" }}
          >
            Enroll Now
          </a>
        </nav>

        <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center gap-5"
          >
            <motion.div variants={fadeUp}>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest"
                style={{
                  background: "oklch(0.82 0.18 75 / 0.15)",
                  color: "oklch(0.88 0.16 75)",
                  border: "1px solid oklch(0.82 0.18 75 / 0.3)",
                }}
              >
                <Flame className="h-3 w-3" />
                Limited Seats — Only \u20b9999
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-display font-black leading-tight tracking-tight text-white"
              style={{ fontSize: "clamp(2rem, 8vw, 3.75rem)" }}
            >
              Transform Your Life
              <br />
              <span style={{ color: "oklch(0.82 0.2 145)" }}>
                in Just 10 Days
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: "oklch(0.78 0.03 265)" }}
            >
              Join <strong className="text-white">Rajesh Biswas&apos;s</strong>{" "}
              live online masterclass and learn real skills to earn money from
              home — even if you have zero experience.
            </motion.p>

            <motion.div variants={fadeUp}>
              <div
                className="rounded-2xl px-7 py-4 text-center"
                style={{
                  background: "oklch(0.82 0.18 75 / 0.1)",
                  border: "2px solid oklch(0.82 0.18 75 / 0.4)",
                }}
              >
                <p
                  className="text-xs font-medium"
                  style={{ color: "oklch(0.72 0.03 265)" }}
                >
                  10-Day Live Class
                </p>
                <div className="flex items-baseline justify-center gap-2">
                  <span
                    className="font-display text-5xl font-black"
                    style={{ color: "oklch(0.88 0.18 75)" }}
                  >
                    \u20b9999
                  </span>
                  <span
                    className="text-lg line-through"
                    style={{ color: "oklch(0.5 0.03 265)" }}
                  >
                    \u20b94,999
                  </span>
                </div>
                <p
                  className="text-xs font-semibold"
                  style={{ color: "oklch(0.72 0.19 145)" }}
                >
                  80% OFF — Limited Time!
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex flex-col items-center gap-2"
            >
              <WhatsAppBtn
                className="px-8 py-4 text-base sm:text-lg"
                ocid="hero.primary_button"
              >
                <MessageCircle className="h-5 w-5 fill-white" />
                Join Now on WhatsApp
              </WhatsAppBtn>
              <p className="text-xs" style={{ color: "oklch(0.52 0.03 265)" }}>
                Click to connect instantly \u2022 No app download needed
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-4 text-sm"
              style={{ color: "oklch(0.72 0.03 265)" }}
            >
              <span className="flex items-center gap-1.5">
                <Users
                  className="h-4 w-4"
                  style={{ color: "oklch(0.72 0.19 145)" }}
                />
                500+ Students Enrolled
              </span>
              <span className="flex items-center gap-1.5">
                <Star
                  className="h-4 w-4 fill-current"
                  style={{ color: "oklch(0.82 0.18 75)" }}
                />
                4.9 / 5 Rating
              </span>
              <span className="flex items-center gap-1.5">
                <Shield
                  className="h-4 w-4"
                  style={{ color: "oklch(0.72 0.19 145)" }}
                />
                Money-Back Guarantee
              </span>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            aria-hidden="true"
            role="presentation"
            viewBox="0 0 1440 60"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full block"
          >
            <path
              d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 40L0 60Z"
              fill="oklch(0.98 0.005 90)"
            />
          </svg>
        </div>
      </header>

      {/* ── PAIN POINTS ──────────────────────────────────────── */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.p
              variants={fadeUp}
              className="mb-2 text-sm font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.62 0.2 145)" }}
            >
              Is This You?
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mb-10 font-display font-black text-foreground"
              style={{ fontSize: "clamp(1.6rem, 5vw, 2.5rem)" }}
            >
              You&apos;re in the Right Place
            </motion.h2>

            <motion.div
              variants={staggerContainer}
              className="grid gap-5 sm:grid-cols-3"
            >
              {[
                {
                  emoji: "\uD83D\uDE14",
                  title: "No Job?",
                  desc: "Sending hundreds of applications but getting no response? You need a skill that pays — even without a formal job.",
                },
                {
                  emoji: "\uD83D\uDCDA",
                  title: "Struggling Student?",
                  desc: "College fees piling up? Learn real digital skills and start earning \u20b920,000\u2013\u20b950,000/month part-time from your phone.",
                },
                {
                  emoji: "\uD83D\uDCB8",
                  title: "Want Extra Income?",
                  desc: "9-to-5 not enough? Build a second income stream you can run from your laptop or mobile — anytime, anywhere.",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="rounded-2xl p-6 text-left"
                  style={{
                    background: "oklch(1 0 0)",
                    border: "2px solid oklch(0.93 0.01 90)",
                    boxShadow: "0 2px 20px oklch(0.15 0.03 265 / 0.06)",
                  }}
                >
                  <div className="mb-4 text-4xl">{item.emoji}</div>
                  <h3 className="mb-2 font-display text-xl font-black text-foreground">
                    {item.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "oklch(0.45 0.03 265)" }}
                  >
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── WHAT YOU'LL GET ───────────────────────────────────── */}
      <section
        className="px-4 py-16"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.16 0.04 265) 0%, oklch(0.21 0.07 265) 100%)",
        }}
      >
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeUp}
              className="mb-2 text-center text-sm font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.72 0.19 145)" }}
            >
              What You Get
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mb-2 text-center font-display font-black text-white"
              style={{ fontSize: "clamp(1.6rem, 5vw, 2.5rem)" }}
            >
              10 Days That Will Change{" "}
              <span style={{ color: "oklch(0.88 0.18 75)" }}>Everything</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mb-10 text-center text-sm"
              style={{ color: "oklch(0.62 0.03 265)" }}
            >
              Every session is live, practical, and designed for complete
              beginners
            </motion.p>

            <motion.div
              variants={staggerContainer}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {[
                {
                  Icon: Play,
                  title: "10 Live Interactive Sessions",
                  desc: "Daily live classes you can join from your phone",
                },
                {
                  Icon: TrendingUp,
                  title: "Work-From-Home Skills",
                  desc: "Freelancing, digital marketing, content creation & more",
                },
                {
                  Icon: Users,
                  title: "Mentorship from Rajesh",
                  desc: "Direct guidance and Q&A with Rajesh Biswas himself",
                },
                {
                  Icon: Award,
                  title: "Certificate of Completion",
                  desc: "Shareable certificate to boost your professional profile",
                },
                {
                  Icon: Heart,
                  title: "Lifetime Community Access",
                  desc: "Private WhatsApp group for ongoing support & networking",
                },
                {
                  Icon: Zap,
                  title: "Earn While You Learn",
                  desc: "Start making money from Day 5 with practical assignments",
                },
              ].map(({ Icon, title, desc }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="flex gap-4 rounded-xl p-5"
                  style={{
                    background: "oklch(1 0 0 / 0.06)",
                    border: "1px solid oklch(1 0 0 / 0.1)",
                  }}
                >
                  <div
                    className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: "oklch(0.62 0.2 145 / 0.2)" }}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: "oklch(0.78 0.19 145)" }}
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white">
                      {title}
                    </h3>
                    <p
                      className="mt-0.5 text-sm"
                      style={{ color: "oklch(0.62 0.03 265)" }}
                    >
                      {desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FOUNDER ──────────────────────────────────────────── */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeUp}
              className="mb-2 text-center text-sm font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.62 0.2 145)" }}
            >
              Your Mentor
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mb-10 text-center font-display font-black text-foreground"
              style={{ fontSize: "clamp(1.6rem, 5vw, 2.5rem)" }}
            >
              Meet Rajesh Biswas
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="flex flex-col items-center gap-8 rounded-3xl p-8 md:flex-row md:gap-12"
              style={{
                background: "oklch(1 0 0)",
                border: "2px solid oklch(0.93 0.01 90)",
                boxShadow: "0 8px 40px oklch(0.15 0.03 265 / 0.08)",
              }}
            >
              <div className="relative shrink-0">
                <div
                  className="absolute inset-0 rounded-2xl opacity-40 blur-xl"
                  style={{ background: "oklch(0.62 0.2 145)" }}
                />
                <img
                  src="/assets/generated/founder-rajesh.dim_400x400.jpg"
                  alt="Rajesh Biswas — Founder of Learn to Earn Hub"
                  className="relative h-52 w-52 rounded-2xl object-cover shadow-xl md:h-64 md:w-64"
                  style={{ border: "4px solid oklch(0.62 0.2 145)" }}
                />
                <div
                  className="absolute -bottom-3 -right-3 rounded-xl px-3 py-1.5 text-xs font-black text-white shadow"
                  style={{ background: "oklch(0.62 0.2 145)" }}
                >
                  5+ Years Experience
                </div>
              </div>

              <div className="text-center md:text-left">
                <h3 className="font-display text-2xl font-black text-foreground md:text-3xl">
                  Rajesh Biswas
                </h3>
                <p
                  className="mt-1 font-semibold"
                  style={{ color: "oklch(0.5 0.18 145)" }}
                >
                  Founder & Lead Mentor, Learn to Earn Hub
                </p>

                <div className="mt-4 flex flex-wrap justify-center gap-3 md:justify-start">
                  {[
                    { Icon: TrendingUp, label: "\u20b91 Lakh+/Month" },
                    { Icon: Clock, label: "5+ Years WFH" },
                    { Icon: Users, label: "500+ Students" },
                  ].map(({ Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold"
                      style={{
                        background: "oklch(0.62 0.2 145 / 0.1)",
                        color: "oklch(0.42 0.15 145)",
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {label}
                    </div>
                  ))}
                </div>

                <p
                  className="mt-4 leading-relaxed"
                  style={{ color: "oklch(0.42 0.03 265)" }}
                >
                  I started from scratch — no fancy degree, no connections, just
                  a laptop and the determination to build a better life from
                  home. Today I earn over \u20b91 lakh every month working from
                  the comfort of my home, and I&apos;ve helped hundreds of
                  students do the same. This 10-day program is everything I wish
                  I had when I started.
                </p>

                <blockquote
                  className="mt-4 rounded-xl p-4 italic"
                  style={{
                    background: "oklch(0.62 0.2 145 / 0.08)",
                    borderLeft: "4px solid oklch(0.62 0.2 145)",
                    color: "oklch(0.35 0.05 265)",
                  }}
                >
                  \u201cIf I can do it, so can you. All you need is the right
                  guidance and the willingness to take action.\u201d
                </blockquote>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────── */}
      <section
        className="px-4 py-16"
        style={{ background: "oklch(0.95 0.015 145)" }}
      >
        <div className="mx-auto max-w-2xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.p
              variants={fadeUp}
              className="mb-2 text-sm font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.42 0.15 145)" }}
            >
              Special Launch Price
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mb-8 font-display font-black text-foreground"
              style={{ fontSize: "clamp(1.6rem, 5vw, 2.5rem)" }}
            >
              Start Today for Just \u20b9999
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="overflow-hidden rounded-3xl p-1"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.2 145), oklch(0.78 0.17 75))",
              }}
            >
              <div className="rounded-[20px] bg-white p-8">
                <div
                  className="mb-6 inline-block rounded-2xl px-8 py-4"
                  style={{ background: "oklch(0.62 0.2 145 / 0.08)" }}
                >
                  <div className="flex items-baseline justify-center gap-3">
                    <span
                      className="font-display text-5xl font-black"
                      style={{ color: "oklch(0.42 0.2 145)" }}
                    >
                      \u20b9999
                    </span>
                    <span
                      className="text-xl font-semibold line-through"
                      style={{ color: "oklch(0.68 0.03 265)" }}
                    >
                      \u20b94,999
                    </span>
                  </div>
                  <Badge
                    className="mt-2 font-bold text-white"
                    style={{ background: "oklch(0.62 0.2 145)" }}
                  >
                    SAVE \u20b94,000 \u2014 80% OFF
                  </Badge>
                </div>

                <ul className="mb-8 space-y-3 text-left">
                  {[
                    "10 Live Online Sessions (2 hours each)",
                    "Personalized Mentorship from Rajesh Biswas",
                    "Step-by-step Work From Home Blueprint",
                    "Certificate of Completion",
                    "Lifetime Private Community Access",
                    "Bonus: Top 10 Platforms to Start Earning Today",
                    "100% Money-Back Guarantee (no questions asked)",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0"
                        style={{ color: "oklch(0.62 0.2 145)" }}
                      />
                      <span
                        className="text-sm font-medium"
                        style={{ color: "oklch(0.3 0.03 265)" }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <WhatsAppBtn
                  className="w-full py-4 text-base sm:text-lg"
                  ocid="pricing.primary_button"
                >
                  <MessageCircle className="h-5 w-5 fill-white" />
                  Enroll Now \u2014 Only \u20b9999
                </WhatsAppBtn>

                <p
                  className="mt-3 text-xs"
                  style={{ color: "oklch(0.55 0.03 265)" }}
                >
                  \uD83D\uDD12 100% Secure \u2022 WhatsApp-based enrollment
                  \u2022 Instant confirmation
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="bg-background px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeUp}
              className="mb-2 text-center text-sm font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.62 0.2 145)" }}
            >
              Student Success Stories
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mb-8 text-center font-display font-black text-foreground"
              style={{ fontSize: "clamp(1.5rem, 4vw, 2.2rem)" }}
            >
              Real People. Real Results.
            </motion.h2>

            <motion.div
              variants={staggerContainer}
              className="grid gap-5 sm:grid-cols-3"
            >
              {[
                {
                  name: "Priya Sharma",
                  location: "Delhi",
                  text: "I was struggling to pay my college fees. After Rajesh\u2019s class, I started freelancing and made \u20b918,000 in my first month!",
                  rating: 5,
                  earning: "\u20b918k first month",
                },
                {
                  name: "Arjun Mehta",
                  location: "Mumbai",
                  text: "Lost my job and had no idea what to do next. This program changed my life. Now I earn more than my old salary \u2014 from home!",
                  rating: 5,
                  earning: "\u20b945k/month now",
                },
                {
                  name: "Sunita Devi",
                  location: "Jaipur",
                  text: "As a housewife, I never thought I could earn. Rajesh made it so simple. I made my first \u20b95,000 within a week of completing the course!",
                  rating: 5,
                  earning: "\u20b95k in first week",
                },
              ].map((t) => (
                <motion.div
                  key={t.name}
                  variants={fadeUp}
                  className="rounded-2xl p-5"
                  style={{
                    background: "oklch(1 0 0)",
                    border: "2px solid oklch(0.93 0.01 90)",
                    boxShadow: "0 2px 20px oklch(0.15 0.03 265 / 0.06)",
                  }}
                >
                  <div className="mb-3 flex gap-0.5">
                    {["s1", "s2", "s3", "s4", "s5"]
                      .slice(0, t.rating)
                      .map((sk) => (
                        <Star
                          key={sk}
                          className="h-4 w-4 fill-current"
                          style={{ color: "oklch(0.78 0.17 75)" }}
                        />
                      ))}
                  </div>
                  <p
                    className="mb-4 text-sm italic leading-relaxed"
                    style={{ color: "oklch(0.4 0.03 265)" }}
                  >
                    \u201c{t.text}\u201d
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {t.name}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "oklch(0.58 0.03 265)" }}
                      >
                        {t.location}
                      </p>
                    </div>
                    <span
                      className="rounded-full px-2.5 py-1 text-xs font-black"
                      style={{
                        background: "oklch(0.62 0.2 145 / 0.12)",
                        color: "oklch(0.42 0.18 145)",
                      }}
                    >
                      {t.earning}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section
        className="px-4 py-16"
        style={{ background: "oklch(0.97 0.005 90)" }}
      >
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeUp}
              className="mb-2 text-center text-sm font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.62 0.2 145)" }}
            >
              FAQ
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mb-8 text-center font-display font-black text-foreground"
              style={{ fontSize: "clamp(1.6rem, 5vw, 2.5rem)" }}
            >
              Got Questions? We&apos;ve Got Answers
            </motion.h2>

            <motion.div variants={fadeUp}>
              <Accordion
                type="single"
                collapsible
                value={openFaq}
                onValueChange={setOpenFaq}
                className="space-y-3"
              >
                {[
                  {
                    q: "Do I need any prior experience or a computer?",
                    a: "No experience needed at all! You can attend all sessions from your smartphone. We start from absolute zero and guide you step by step.",
                  },
                  {
                    q: "What kind of income can I realistically expect?",
                    a: "Students who apply the methods consistently earn anywhere from \u20b910,000 to \u20b91,00,000+ per month within 2\u20133 months. Results depend on your effort and consistency.",
                  },
                  {
                    q: "When are the live sessions held? What if I miss one?",
                    a: "Sessions are held every evening (6\u20138 PM IST) for 10 consecutive days. Every session is recorded and shared with participants, so you won\u2019t miss anything.",
                  },
                  {
                    q: "How do I pay the \u20b9999 fee?",
                    a: "After you message on WhatsApp, Rajesh\u2019s team will share a UPI payment link (Google Pay, PhonePe, Paytm all accepted). Enrollment is confirmed once payment is received.",
                  },
                  {
                    q: "Is there a refund policy?",
                    a: "Yes! If you attend all 10 sessions and feel you didn\u2019t receive value, we offer a 100% no-questions-asked refund within 7 days of course completion.",
                  },
                ].map((item, faqIdx) => (
                  <AccordionItem
                    key={item.q}
                    value={`faq-${faqIdx}`}
                    className="rounded-xl border-0 bg-white px-5 shadow-sm"
                    style={{ border: "2px solid oklch(0.93 0.01 90)" }}
                  >
                    <AccordionTrigger
                      className="py-4 text-left font-display font-bold text-foreground hover:no-underline"
                      style={{ fontSize: "0.95rem" }}
                    >
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent
                      className="pb-4 text-sm leading-relaxed"
                      style={{ color: "oklch(0.42 0.03 265)" }}
                    >
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden px-4 py-20 text-center"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.16 0.04 265) 0%, oklch(0.24 0.08 195) 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute -top-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{ background: "oklch(0.62 0.2 145)" }}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="relative mx-auto max-w-2xl"
        >
          <motion.div
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold"
            style={{
              background: "oklch(0.82 0.18 75 / 0.15)",
              color: "oklch(0.88 0.16 75)",
              border: "1px solid oklch(0.82 0.18 75 / 0.3)",
            }}
          >
            <Flame className="h-4 w-4" />
            Seats are Filling Fast \u2014 Don\u2019t Miss Out!
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mb-4 font-display font-black text-white"
            style={{ fontSize: "clamp(1.8rem, 6vw, 3rem)" }}
          >
            Your Better Future Starts{" "}
            <span style={{ color: "oklch(0.82 0.2 145)" }}>Today</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mb-8 text-base leading-relaxed"
            style={{ color: "oklch(0.72 0.03 265)" }}
          >
            Join 500+ students who took the leap. In just 10 days, you could
            have the skills and the roadmap to start earning from home. The only
            thing standing between you and financial freedom is one WhatsApp
            message.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center gap-3"
          >
            <WhatsAppBtn
              className="px-10 py-5 text-lg font-black"
              ocid="footer.primary_button"
            >
              <MessageCircle className="h-6 w-6 fill-white" />
              Message Rajesh on WhatsApp
            </WhatsAppBtn>
            <p className="text-sm" style={{ color: "oklch(0.52 0.03 265)" }}>
              Available 9 AM \u2013 9 PM IST \u2022 Responds within 30 minutes
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm"
            style={{ color: "oklch(0.55 0.03 265)" }}
          >
            {[
              "Only \u20b9999 \u2014 One-time fee",
              "100% Money-back guarantee",
              "Live sessions, not recorded videos",
            ].map((text) => (
              <span key={text} className="flex items-center gap-1.5">
                <CheckCircle2
                  className="h-4 w-4 shrink-0"
                  style={{ color: "oklch(0.72 0.19 145)" }}
                />
                {text}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer
        className="px-4 py-8 text-center text-sm"
        style={{
          background: "oklch(0.12 0.03 265)",
          color: "oklch(0.5 0.03 265)",
        }}
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg font-display text-xs font-black text-white"
              style={{ background: "oklch(0.62 0.2 145)" }}
            >
              L2E
            </div>
            <span className="font-bold text-white">Learn to Earn Hub</span>
          </div>
          <p className="mb-2">
            Empowering students &amp; job seekers to earn from home since 2019
          </p>
          <p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-80"
              style={{ color: "oklch(0.72 0.19 145)" }}
            >
              <Phone className="mr-1 inline h-3 w-3" />
              Contact on WhatsApp
            </a>
          </p>
          <div
            className="mt-6 border-t pt-6 text-xs"
            style={{ borderColor: "oklch(0.22 0.03 265)" }}
          >
            \u00a9 {new Date().getFullYear()} Learn to Earn Hub. Built with{" "}
            <Heart
              className="inline h-3 w-3 fill-current"
              style={{ color: "oklch(0.62 0.2 145)" }}
            />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-80"
              style={{ color: "oklch(0.62 0.03 265)" }}
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
