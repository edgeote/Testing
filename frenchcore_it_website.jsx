import { motion } from "framer-motion";
import { Shield, Cloud, Headphones, Database, LineChart, MonitorSmartphone, CheckCircle2, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Managed IT Services",
    description:
      "Proactive monitoring, patch management, endpoint administration, and dependable day-to-day IT support.",
    icon: MonitorSmartphone,
  },
  {
    title: "Cybersecurity",
    description:
      "Layered protection with endpoint security, access hardening, recovery planning, and security-focused operations.",
    icon: Shield,
  },
  {
    title: "Cloud & Microsoft 365",
    description:
      "Cloud administration, migrations, identity management, licensing support, and collaboration platform guidance.",
    icon: Cloud,
  },
  {
    title: "Help Desk Support",
    description:
      "Responsive user support for issues, onboarding, software troubleshooting, and business technology needs.",
    icon: Headphones,
  },
  {
    title: "Backup & Recovery",
    description:
      "Business continuity planning, backup oversight, disaster recovery preparation, and restoration readiness.",
    icon: Database,
  },
  {
    title: "vCIO & Strategy",
    description:
      "Long-term IT planning, budgeting insight, lifecycle strategy, and guidance aligned to business goals.",
    icon: LineChart,
  },
];

const benefits = [
  "Local, dependable support",
  "Straightforward communication",
  "Built for rural and small-town businesses",
  "Practical protection and maintenance",
];

const metrics = [
  { value: "24/7", label: "Monitoring visibility" },
  { value: "Fast", label: "Remote response" },
  { value: "Layered", label: "Security approach" },
  { value: "Stable", label: "Operational focus" },
];

export default function FrenchCoreITWebsite() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.14),transparent_25%),radial-gradient(circle_at_left,rgba(59,130,246,0.12),transparent_28%),linear-gradient(to_bottom_right,#1c1917,#292524,#44403c)]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <header className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold tracking-tight text-white">
                FrenchCore <span className="text-amber-400">IT</span>
              </div>
              <div className="text-sm text-stone-400">Local IT • Security • Support</div>
            </div>

            <nav className="hidden items-center gap-8 text-sm text-stone-300 md:flex">
              <a href="#services" className="transition hover:text-white">Services</a>
              <a href="#about" className="transition hover:text-white">About</a>
              <a href="#why" className="transition hover:text-white">Why Us</a>
              <a href="#contact" className="transition hover:text-white">Contact</a>
            </nav>
          </header>

          <div className="grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-5 inline-flex items-center rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-1.5 text-sm text-amber-300 backdrop-blur">
                Dependable IT support for local businesses and growing communities
              </div>

              <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
                Dependable IT support for rural businesses, offices, and local organizations.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300">
                FrenchCore IT helps small businesses, local offices, and community organizations stay connected, protected, and productive with practical IT support they can count on.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-2xl bg-amber-400 px-6 py-3 font-medium text-stone-950 shadow-lg shadow-amber-500/20 transition hover:-translate-y-0.5"
                >
                  Request a Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
                <a
                  href="#services"
                  className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
                >
                  View Services
                </a>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {benefits.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-stone-200"
                  >
                    <CheckCircle2 className="h-4 w-4 text-amber-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-stone-900/70 p-6"
                  >
                    <div className="text-3xl font-semibold text-white">{metric.value}</div>
                    <div className="mt-2 text-sm text-stone-400">{metric.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/10 p-6">
                <div className="text-sm uppercase tracking-[0.2em] text-amber-300">What we believe</div>
                <div className="mt-3 text-2xl font-semibold text-white">Keep it running. Keep it protected.</div>
                <p className="mt-3 text-sm leading-7 text-stone-200">
                  We provide honest support, dependable protection, and practical technology guidance for businesses that need IT done right without the runaround.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-amber-400">Services</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            IT services built for dependable day-to-day operations.
          </h2>
          <p className="mt-4 text-lg text-stone-400">
            From managed support to cybersecurity and cloud help, FrenchCore IT delivers practical solutions that help local businesses stay up and running.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-amber-400/30 hover:bg-white/[0.07]"
              >
                <div className="inline-flex rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3">
                  <Icon className="h-6 w-6 text-amber-300" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 leading-7 text-stone-400">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section id="about" className="border-y border-white/10 bg-white/5">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-amber-400">About FrenchCore IT</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              A trusted IT partner for local businesses.
            </h2>
            <p className="mt-6 text-lg leading-8 text-stone-300">
              FrenchCore IT is built around dependable support, practical cybersecurity, and honest service for the kinds of businesses that keep local communities moving. We focus on reducing downtime, simplifying technology, and being a reliable partner when it matters most.
            </p>
            <p className="mt-6 text-lg leading-8 text-stone-400">
              Our approach emphasizes responsive support, clear communication, preventative maintenance, and practical solutions that fit the real needs of smaller teams and rural operations.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              {
                title: "Dependable day-to-day support",
                desc: "Reliable help with devices, users, software, and technology issues that affect daily operations.",
              },
              {
                title: "Protection without the complexity",
                desc: "Practical cybersecurity measures that help protect your business without making technology harder to use.",
              },
              {
                title: "Service built around your business",
                desc: "Technology recommendations that make sense for your budget, your team, and the way your business actually operates.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[1.75rem] border border-white/10 bg-stone-900/80 p-6"
              >
                <div className="text-lg font-semibold text-white">{item.title}</div>
                <p className="mt-2 text-stone-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-amber-400">Why local businesses choose us</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Technology support that feels personal, reliable, and professional.
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Local support with a real relationship",
                desc: "We believe in being a dependable technology partner, not just a vendor you only hear from when something breaks.",
              },
              {
                title: "Practical protection",
                desc: "We build security into everyday support so your business is better protected without adding unnecessary complexity.",
              },
              {
                title: "Straight answers",
                desc: "You get clear explanations, honest recommendations, and support that respects your time and your business.",
              },
              {
                title: "Built for growing communities",
                desc: "Whether you are a small office, a local service company, or a growing rural business, our support is built to grow with you.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                <div className="text-lg font-semibold text-white">{item.title}</div>
                <p className="mt-2 text-stone-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 bg-gradient-to-b from-stone-900 to-stone-950">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-amber-400">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Ready for dependable local IT support?
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-300">
                Let’s talk about your business, the technology problems you are dealing with, and how FrenchCore IT can help keep your systems reliable, secure, and easier to manage.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-stone-950/70 p-6">
              <div className="space-y-4 text-stone-300">
                <div>
                  <div className="text-sm text-stone-500">Company</div>
                  <div className="text-lg font-medium text-white">FrenchCore IT</div>
                </div>
                <div>
                  <div className="text-sm text-stone-500">Email</div>
                  <div>hello@frenchcoreit.com</div>
                </div>
                <div>
                  <div className="text-sm text-stone-500">Phone</div>
                  <div>(555) 010-2026</div>
                </div>
                <div>
                  <div className="text-sm text-stone-500">Availability</div>
                  <div>Serving businesses by appointment and consultation</div>
                </div>
              </div>

              <a
                href="mailto:hello@frenchcoreit.com"
                className="mt-6 inline-flex items-center rounded-2xl bg-amber-400 px-5 py-3 font-medium text-stone-950 transition hover:-translate-y-0.5"
              >
                Email FrenchCore IT
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
