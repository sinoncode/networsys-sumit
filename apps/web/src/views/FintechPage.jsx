import React from "react";
import Link from "next/link";

import {
    ArrowRight,
    ArrowUpRight,
    ChevronRight,
    Check,
    Clock,
    ShieldCheck,
    ShieldAlert,
    Gauge,
    Cloud,
    Banknote,
    Server,
    Bot,
    FileCheck2,
    Database,
    LockKeyhole,
    Activity,
    Building2,
    Cpu,
    Network,
    Landmark,
    FileSearch,
    Fingerprint,
    Scale,
    CircleHelp,
    Zap,
    ChartNoAxesCombined,
    Workflow,
    ScanSearch,
    BadgeCheck,
    IndianRupee,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrustedStrip from "@/components/TrustedStrip";
import SectionHeading from "@/components/SectionHeading";
import IconTile from "@/components/IconTile";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";

import { INDUSTRY_CARDS } from "@/data/site";

const fintech = INDUSTRY_CARDS.find((item) => item.key === "fintech");

/* -------------------------------------------------------------------------- */
/*                                  DATA                                      */
/* -------------------------------------------------------------------------- */

const INDUSTRY_SHIFTS = [
    {
        number: "01",
        icon: Scale,
        title: "Increasing regulatory expectations",
        description:
            "Digital lending, payment services and financial technology platforms face increasingly detailed expectations around technology risk, cybersecurity, governance and operational controls.",
        label: "REGULATORY READINESS",
    },
    {
        number: "02",
        icon: Cpu,
        title: "AI is becoming part of financial products",
        description:
            "Credit scoring, fraud detection, bank statement analysis and collections workflows increasingly depend on AI models that require reliable, affordable and appropriately located compute.",
        label: "AI INFRASTRUCTURE",
    },
];

const CHALLENGES = [
    {
        number: "01",
        icon: Gauge,
        title: "Fraud checks that slow down checkout",
        description:
            "A fraud score is only useful when it arrives quickly. Additional latency in payment flows can affect the customer experience and conversion. Shared cloud GPUs may also produce inconsistent latency under changing traffic.",
        tag: "PERFORMANCE",
    },
    {
        number: "02",
        icon: ShieldAlert,
        title: "Compliance work that nobody owns",
        description:
            "PCI DSS requires ongoing evidence that security controls work. RBI requirements can also involve incident reporting, testing and vendor oversight. For lean teams, maintaining this evidence can become difficult.",
        tag: "COMPLIANCE",
    },
    {
        number: "03",
        icon: Cloud,
        title: "A GPU bill that grows faster than revenue",
        description:
            "An AI model that is inexpensive during a pilot can become a significant operating expense when it starts processing large transaction volumes.",
        tag: "INFRASTRUCTURE",
    },
    {
        number: "04",
        icon: Banknote,
        title: "Partner-bank reviews that delay launches",
        description:
            "Partner banks may request architecture diagrams, penetration test reports, security policies and evidence of remediation before allowing an integration to proceed.",
        tag: "PARTNER ASSURANCE",
    },
];

const COMPLIANCE_ITEMS = [
    {
        icon: Database,
        title: "Data storage and localisation",
        description:
            "Understand where payment and financial data is stored, processed and accessed, including applicable localisation requirements.",
    },
    {
        icon: Activity,
        title: "Incident reporting",
        description:
            "Maintain an incident response process that accounts for applicable CERT-In reporting timelines and relevant RBI reporting obligations.",
    },
    {
        icon: LockKeyhole,
        title: "PCI DSS scope",
        description:
            "Understand the scope of payment environments, including the scripts and components that load on payment pages.",
    },
    {
        icon: FileCheck2,
        title: "Secure development evidence",
        description:
            "Maintain evidence of code scanning, vulnerability assessments, penetration testing and remediation activities.",
    },
    {
        icon: Fingerprint,
        title: "DPDP requirements",
        description:
            "Address consent, purpose limitation, appropriate retention and processes for handling personal data breaches.",
    },
    {
        icon: Network,
        title: "Third-party vendor risk",
        description:
            "Maintain visibility into cloud, KYC, SMS, analytics and other vendors that may form part of your partner's risk assessment.",
    },
];

const SOLUTIONS = [
    {
        icon: Server,
        number: "01",
        name: "NeuralCore",
        category: "AI INFRASTRUCTURE",
        title: "Compute for fraud and risk models.",
        description:
            "We assess what your models actually need and recommend an infrastructure setup that meets your workload and latency requirements.",
        features: [
            "GPU workload assessment",
            "Infrastructure sizing",
            "Cloud versus dedicated compute evaluation",
            "Indian colocation options where appropriate",
        ],
        href: "/neuralcore",
        linkText: "Explore NeuralCore",
    },
    {
        icon: ShieldCheck,
        number: "02",
        name: "Aegis360",
        category: "CYBERSECURITY",
        title: "Security you can demonstrate to partner banks.",
        description:
            "Build a stronger security posture with testing, monitoring and compliance support designed around practical remediation and evidence.",
        features: [
            "StrikeTest penetration testing",
            "VigilSOC security monitoring",
            "ComplyEdge compliance support",
            "Security reporting and remediation",
        ],
        href: "/aegis360",
        linkText: "Explore Aegis360",
    },
    {
        icon: Bot,
        number: "03",
        name: "AppMind",
        category: "AI APP ENGINEERING",
        title: "Lending and payment applications built properly.",
        description:
            "Develop secure web and mobile applications with AI-assisted KYC and document processing, supported by security practices throughout development.",
        features: [
            "Secure web and mobile applications",
            "AI-assisted KYC workflows",
            "Financial document processing",
            "Security scanning during development",
        ],
        href: "/appmind",
        linkText: "Explore AppMind",
    },
];

const AI_USE_CASES = [
    {
        icon: FileSearch,
        number: "01",
        title: "Financial document intelligence",
        description:
            "Read and process bank statements, salary slips and income tax returns to support underwriting workflows.",
        flow: ["Documents", "AI processing", "Review"],
    },
    {
        icon: Bot,
        number: "02",
        title: "Private operational assistants",
        description:
            "Give operations and collections teams an assistant that can answer questions using internal policies and loan documents.",
        flow: ["Internal data", "Private assistant", "Team insights"],
    },
    {
        icon: Scale,
        number: "03",
        title: "Explainable credit decisions",
        description:
            "Build workflows that help teams understand and communicate the factors behind credit-related decisions.",
        flow: ["Risk signals", "Decision context", "Explanation"],
    },
    {
        icon: ChartNoAxesCombined,
        number: "04",
        title: "Continuous compliance evidence",
        description:
            "Move towards collecting and organising compliance evidence continuously instead of preparing everything immediately before an audit.",
        flow: ["Security controls", "Evidence", "Audit readiness"],
    },
];

const FAQS = [
    {
        question:
            "Do we need PCI DSS if a payment gateway handles the cards?",
        answer:
            "Probably, although the scope may be smaller. The pages and scripts that load the gateway's payment form can still be in scope. We help you understand which assessment route applies and how to keep the scope appropriately defined.",
    },
    {
        question: "What does a partner bank usually ask for?",
        answer:
            "Expect requests for a recent VAPT report with findings addressed, an architecture diagram, information about where your data is stored, security policies, an incident response plan and evidence of access controls. Each bank may structure its questionnaire differently, so your evidence should be mapped to its specific requirements.",
    },
    {
        question: "Cloud GPUs or our own hardware for fraud models?",
        answer:
            "If your workload is variable or you are still early, cloud infrastructure may be a better fit. If you are processing steady, high volumes around the clock, dedicated hardware in an Indian colocation facility may be worth evaluating. The right choice depends on your actual workload, latency targets and total cost. Our AI Infra Readiness Audit can help assess these factors.",
    },
    {
        question: "How fast do we have to report a cyber incident?",
        answer:
            "The applicable reporting timeline depends on the incident and the organisation's regulatory obligations. CERT-In directions specify a six-hour reporting requirement for covered incidents. Additional RBI reporting requirements may also apply to regulated entities. Your incident response process should identify the applicable obligations and responsible reporting contacts.",
    },
];

/* -------------------------------------------------------------------------- */
/*                              SMALL COMPONENTS                              */
/* -------------------------------------------------------------------------- */

function Eyebrow({ children, light = false }) {
    return (
        <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.24em] ${
                light
                    ? "border-white/15 bg-white/[0.06] text-white/75"
                    : "border-white/10 bg-white/[0.04] text-mist/70"
            }`}
        >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-ember to-pulse" />
            {children}
        </span>
    );
}

function SectionLabel({ children }) {
    return (
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-pulse">
            {children}
        </span>
    );
}

function PrimaryButton({ href, children }) {
    return (
        <Link
            href={href}
            className="btn-solid inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold"
        >
            {children}
            <ArrowRight size={16} />
        </Link>
    );
}

function SecondaryButton({ href, children }) {
    return (
        <Link
            href={href}
            className="btn-gradient inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold"
        >
            {children}
            <ArrowUpRight size={16} />
        </Link>
    );
}

/* -------------------------------------------------------------------------- */
/*                                   HERO                                     */
/* -------------------------------------------------------------------------- */

function FintechHero() {
    return (
        <section className="section-glow-ink relative flex min-h-[760px] items-center overflow-hidden pb-20 pt-32 sm:min-h-[820px] sm:pt-36 lg:min-h-[850px] lg:pb-24">
            {/* Background effects */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-pulse/10 blur-[130px]" />
                <div className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-ember/10 blur-[130px]" />

                <div
                    className="absolute inset-0 opacity-[0.12]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
                        backgroundSize: "65px 65px",
                        maskImage:
                            "linear-gradient(to bottom, black, transparent 90%)",
                    }}
                />
            </div>

            <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-10">
                {/* Left content */}
                <div className="max-w-2xl">
                    <Reveal>
                        <nav
                            aria-label="Breadcrumb"
                            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-mist/50"
                        >
                            <Link
                                href="/"
                                className="transition hover:text-pulse"
                            >
                                Home
                            </Link>

                            <ChevronRight size={13} />

                            <span>Industries</span>

                            <ChevronRight size={13} />

                            <span className="font-semibold text-pulse">
                                FinTech
                            </span>
                        </nav>
                    </Reveal>

                    <Reveal delay={0.08}>
                        <Eyebrow>
                            <IndianRupee size={13} />
                            Industry · Financial Technology
                        </Eyebrow>
                    </Reveal>

                    <Reveal delay={0.15}>
                        <h1 className="mt-7 font-display text-[clamp(2.7rem,6vw,5.5rem)] font-bold leading-[1.04] tracking-[-0.055em] text-white">
                            Move Fast
                            <br />
                            Without
                            <br />
                            <span className="text-gradient">
                                Breaking Trust.
                            </span>
                        </h1>
                    </Reveal>

                    <Reveal delay={0.23}>
                        <p className="mt-7 max-w-xl text-base leading-8 text-mist/75 sm:text-lg">
                            Every fintech product depends on trust. From
                            partner-bank security reviews and payment
                            requirements to AI infrastructure and secure
                            applications, your technology needs to be ready
                            before the next opportunity arrives.
                        </p>
                    </Reveal>

                    <Reveal
                        delay={0.3}
                        className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                    >
                        <PrimaryButton href="/contact">
                            Talk to a FinTech Specialist
                        </PrimaryButton>

                        <SecondaryButton href="#challenges">
                            Explore the Challenges
                        </SecondaryButton>
                    </Reveal>

                    <Reveal delay={0.38}>
                        <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/10 pt-7">
                            {[
                                "AI Infrastructure",
                                "Cybersecurity",
                                "App Engineering",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-2 text-xs font-medium text-mist/60"
                                >
                                    <Check
                                        size={14}
                                        className="text-pulse"
                                    />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>

                {/* Right visual */}
                <Reveal delay={0.2} className="relative mx-auto w-full max-w-xl">
                    <div className="relative">
                        <div className="absolute inset-0 scale-90 rounded-full bg-pulse/10 blur-[100px]" />

                        <div className="glass-card relative overflow-hidden rounded-[30px] p-3 sm:p-4">
                            <div className="relative aspect-[4/4.2] overflow-hidden rounded-[22px] bg-[#0b1f3a]">
                                {fintech?.image ? (
                                    <img
                                        src={fintech.image}
                                        alt={
                                            fintech.alt ||
                                            "Financial technology infrastructure"
                                        }
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full flex-col items-center justify-center gap-5">
                                        <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8">
                                            <Landmark
                                                size={80}
                                                strokeWidth={1}
                                                className="text-pulse"
                                            />
                                        </div>
                                        <span className="text-sm font-semibold tracking-widest text-white/70">
                                            FINANCIAL TECHNOLOGY
                                        </span>
                                    </div>
                                )}

                                <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/90 via-transparent to-[#05070c]/10" />

                                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-pulse">
                                        Built around trust
                                    </p>

                                    <h2 className="mt-2 max-w-sm font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                                        Infrastructure for the next generation
                                        of fintech.
                                    </h2>
                                </div>
                            </div>
                        </div>

                        {/* Floating feature */}
                        <div className="glass-card absolute -left-2 top-8 flex items-center gap-3 p-3 sm:-left-8 sm:p-4">
                            <div className="icon-tile !h-10 !w-10">
                                <ShieldCheck size={19} />
                            </div>

                            <div>
                                <p className="text-xs font-bold text-white">
                                    Security-first
                                </p>
                                <p className="mt-1 text-[10px] text-mist/55">
                                    Built into every layer
                                </p>
                            </div>
                        </div>

                        <div className="glass-card absolute -bottom-5 right-1 flex items-center gap-3 p-3 sm:-right-5 sm:p-4">
                            <div className="icon-tile !h-10 !w-10">
                                <Cpu size={19} />
                            </div>

                            <div>
                                <p className="text-xs font-bold text-white">
                                    AI-ready
                                </p>
                                <p className="mt-1 text-[10px] text-mist/55">
                                    Compute that scales
                                </p>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/*                              INDUSTRY OVERVIEW                             */
/* -------------------------------------------------------------------------- */

function FintechOverview() {
    return (
        <section className="relative overflow-hidden py-24 sm:py-28 lg:py-32">
            <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-20">
                <Reveal>
                    <SectionLabel>The changing landscape</SectionLabel>

                    <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                        What has changed for{" "}
                        <span className="text-gradient">fintechs?</span>
                    </h2>

                    <p className="mt-6 text-base leading-8 text-mist/70">
                        Fintech companies are operating in an environment
                        where technology, security and regulatory expectations
                        increasingly intersect.
                    </p>

                    <p className="mt-4 text-base leading-8 text-mist/70">
                        At the same time, AI is becoming part of everyday
                        financial products. The infrastructure behind these
                        products needs to be reliable, cost-conscious and
                        appropriate for the workload.
                    </p>
                </Reveal>

                <div className="grid gap-5 sm:grid-cols-2">
                    {INDUSTRY_SHIFTS.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <Reveal
                                key={item.number}
                                delay={index * 0.1}
                                className="h-full"
                            >
                                <article className="glass-card flex h-full flex-col p-6 sm:p-7">
                                    <div className="flex items-center justify-between">
                                        <div className="icon-tile">
                                            <Icon size={22} />
                                        </div>

                                        <span className="font-display text-4xl font-bold text-white/10">
                                            {item.number}
                                        </span>
                                    </div>

                                    <p className="mt-7 text-[10px] font-bold tracking-[0.2em] text-pulse">
                                        {item.label}
                                    </p>

                                    <h3 className="mt-3 font-display text-xl font-bold leading-snug text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-mist/65">
                                        {item.description}
                                    </p>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/*                                  CHALLENGES                                */
/* -------------------------------------------------------------------------- */

function FintechChallenges() {
    return (
        <section
            id="challenges"
            className="section-glow relative scroll-mt-24 overflow-hidden py-24 sm:py-28 lg:py-32"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <SectionHeading
                    eyebrow="Your challenges"
                    title={
                        <>
                            Where fintech teams{" "}
                            <span className="text-gradient">
                                usually get stuck.
                            </span>
                        </>
                    }
                    description="The challenges are not limited to building a financial product. They also involve keeping it fast, secure, affordable and ready for partner reviews."
                />

                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
                    {CHALLENGES.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <Reveal
                                key={item.number}
                                delay={index * 0.07}
                                className="h-full"
                            >
                                <article className="glass-card group flex h-full flex-col p-6 transition duration-300 sm:p-7">
                                    <div className="flex items-start justify-between">
                                        <IconTile icon={Icon} />

                                        <span className="font-display text-3xl font-bold text-white/10">
                                            {item.number}
                                        </span>
                                    </div>

                                    <p className="mt-7 text-[10px] font-bold tracking-[0.2em] text-pulse">
                                        {item.tag}
                                    </p>

                                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-4 flex-1 text-sm leading-7 text-mist/65">
                                        {item.description}
                                    </p>

                                    <div className="mt-7 h-px w-full bg-gradient-to-r from-ember/50 via-pulse/30 to-transparent" />
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/*                            COMPLIANCE SECTION                              */
/* -------------------------------------------------------------------------- */

function FintechCompliance() {
    return (
        <section
            id="compliance"
            className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
        >
            <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-pulse/[0.06] blur-[100px]" />

            <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
                <Reveal>
                    <SectionLabel>Regulatory readiness</SectionLabel>

                    <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                        What regulators and partners will{" "}
                        <span className="text-gradient">actually check.</span>
                    </h2>

                    <p className="mt-6 text-base leading-8 text-mist/70">
                        The specifics depend on your licence, activities and
                        partner requirements. However, several areas commonly
                        appear in fintech security and partner assessments.
                    </p>

                    <div className="glass-card mt-8 rounded-2xl p-6">
                        <div className="flex items-center gap-3">
                            <div className="icon-tile">
                                <FileCheck2 size={20} />
                            </div>

                            <div>
                                <h3 className="font-display text-base font-bold text-white">
                                    Evidence matters
                                </h3>

                                <p className="mt-1 text-xs text-mist/55">
                                    Build, maintain and organise your controls.
                                </p>
                            </div>
                        </div>

                        <p className="mt-5 text-sm leading-7 text-mist/65">
                            A security control is more useful when your team
                            can demonstrate how it works, who owns it and
                            where the supporting evidence is maintained.
                        </p>
                    </div>

                    <p className="mt-5 text-xs leading-6 text-mist/45">
                        Regulatory information is general in nature. Confirm
                        the current requirements applicable to your
                        organisation with your legal or compliance adviser.
                    </p>
                </Reveal>

                <div className="space-y-3">
                    {COMPLIANCE_ITEMS.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <Reveal key={item.title} delay={index * 0.06}>
                                <article className="group flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition duration-300 hover:border-pulse/30 hover:bg-white/[0.045] sm:gap-5 sm:p-6">
                                    <div className="icon-tile !h-11 !w-11 shrink-0">
                                        <Icon size={19} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-display text-base font-bold text-white sm:text-lg">
                                            {item.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-7 text-mist/60">
                                            {item.description}
                                        </p>
                                    </div>

                                    <Check
                                        size={17}
                                        className="mt-1 shrink-0 text-pulse opacity-60 transition group-hover:opacity-100"
                                    />
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/*                                  SOLUTIONS                                 */
/* -------------------------------------------------------------------------- */

function FintechSolutions() {
    return (
        <section
            id="solutions"
            className="section-glow relative overflow-hidden py-24 sm:py-28 lg:py-32"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <SectionHeading
                    eyebrow="How Networsys helps"
                    title={
                        <>
                            Three capabilities.{" "}
                            <span className="text-gradient">
                                One technology partner.
                            </span>
                        </>
                    }
                    description="Bring infrastructure, cybersecurity and application engineering together under a coordinated technology approach."
                />

                <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-3">
                    {SOLUTIONS.map((solution, index) => {
                        const Icon = solution.icon;

                        return (
                            <Reveal
                                key={solution.slug || solution.name}
                                delay={index * 0.09}
                                className="h-full"
                            >
                                <article className="glass-card group flex h-full flex-col overflow-hidden p-7 sm:p-8">
                                    <div className="flex items-center justify-between">
                                        <IconTile icon={Icon} />

                                        <span className="font-display text-4xl font-bold text-white/10">
                                            {solution.number}
                                        </span>
                                    </div>

                                    <p className="mt-7 text-[10px] font-bold tracking-[0.22em] text-pulse">
                                        {solution.category}
                                    </p>

                                    <h3 className="mt-3 font-display text-2xl font-bold text-white">
                                        {solution.name}
                                    </h3>

                                    <h4 className="mt-3 font-display text-lg font-semibold leading-snug text-white/90">
                                        {solution.title}
                                    </h4>

                                    <p className="mt-4 text-sm leading-7 text-mist/65">
                                        {solution.description}
                                    </p>

                                    <div className="mt-7 space-y-3 border-t border-white/10 pt-6">
                                        {solution.features.map((feature) => (
                                            <div
                                                key={feature}
                                                className="flex items-start gap-3 text-sm text-mist/70"
                                            >
                                                <Check
                                                    size={15}
                                                    className="mt-0.5 shrink-0 text-pulse"
                                                />

                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-auto pt-8">
                                        <Link
                                            href={solution.href}
                                            className="inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-pulse"
                                        >
                                            {solution.linkText}

                                            <ArrowUpRight
                                                size={16}
                                                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                                            />
                                        </Link>
                                    </div>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/*                                AI USE CASES                                */
/* -------------------------------------------------------------------------- */

function FintechAIUseCases() {
    return (
        <section
            id="ai-use-cases"
            className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="grid items-end gap-7 lg:grid-cols-[1fr_.7fr]">
                    <Reveal>
                        <SectionLabel>AI in financial technology</SectionLabel>

                        <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                            Where fintechs are putting{" "}
                            <span className="text-gradient">AI to work.</span>
                        </h2>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <p className="text-base leading-8 text-mist/65">
                            AI can support financial workflows beyond
                            chatbots. The real value comes from connecting
                            models to the right data, business processes and
                            appropriate controls.
                        </p>
                    </Reveal>
                </div>

                <div className="mt-14 grid gap-5 sm:grid-cols-2">
                    {AI_USE_CASES.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <Reveal
                                key={item.number}
                                delay={index * 0.07}
                                className="h-full"
                            >
                                <article className="glass-card flex h-full flex-col p-6 sm:p-8">
                                    <div className="flex items-center justify-between">
                                        <IconTile icon={Icon} />

                                        <span className="font-display text-4xl font-bold text-white/10">
                                            {item.number}
                                        </span>
                                    </div>

                                    <h3 className="mt-7 font-display text-xl font-bold text-white sm:text-2xl">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-mist/65">
                                        {item.description}
                                    </p>

                                    {/* Workflow visual */}
                                    <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-white/10 pt-6">
                                        {item.flow.map((step, stepIndex) => (
                                            <React.Fragment key={step}>
                                                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] font-semibold text-mist/75 sm:text-xs">
                                                    {step}
                                                </span>

                                                {stepIndex !==
                                                    item.flow.length - 1 && (
                                                    <ArrowRight
                                                        size={13}
                                                        className="shrink-0 text-pulse"
                                                    />
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </div>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/*                                     FAQ                                    */
/* -------------------------------------------------------------------------- */

function FintechFAQ() {
    return (
        <section
            id="faqs"
            className="section-glow relative overflow-hidden py-24 sm:py-28 lg:py-32"
        >
            <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
                <Reveal>
                    <SectionLabel>Frequently asked questions</SectionLabel>

                    <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Questions fintech teams{" "}
                        <span className="text-gradient">often ask.</span>
                    </h2>

                    <p className="mt-6 text-base leading-8 text-mist/65">
                        A few practical questions about payment security,
                        partner-bank reviews, infrastructure choices and
                        incident response.
                    </p>

                    <div className="glass-card mt-8 flex items-center gap-4 p-5">
                        <div className="icon-tile">
                            <CircleHelp size={21} />
                        </div>

                        <div>
                            <p className="text-sm font-bold text-white">
                                Have another question?
                            </p>

                            <Link
                                href="/contact"
                                className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-pulse hover:text-white"
                            >
                                Talk to our team
                                <ArrowUpRight size={13} />
                            </Link>
                        </div>
                    </div>
                </Reveal>

                <div className="space-y-3">
                    {FAQS.map((faq, index) => (
                        <Reveal key={faq.question} delay={index * 0.06}>
                            <details className="group rounded-2xl border border-white/10 bg-white/[0.025] transition open:border-pulse/30 open:bg-white/[0.045]">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                                    <span className="font-display text-sm font-bold leading-6 text-white sm:text-base">
                                        {faq.question}
                                    </span>

                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-pulse transition duration-300 group-open:rotate-45 group-open:border-pulse/40">
                                        <span className="text-xl leading-none">
                                            +
                                        </span>
                                    </span>
                                </summary>

                                <div className="px-5 pb-6 sm:px-6">
                                    <div className="h-px w-full bg-white/10" />

                                    <p className="pt-5 text-sm leading-7 text-mist/65">
                                        {faq.answer}
                                    </p>
                                </div>
                            </details>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/*                                FINAL CTA                                   */
/* -------------------------------------------------------------------------- */

function FintechCTA() {
    return (
        <section className="relative overflow-hidden py-24 sm:py-28 lg:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <Reveal>
                    <div className="relative overflow-hidden rounded-[28px] border border-white/10 px-6 py-16 text-center sm:px-12 sm:py-20 lg:rounded-[36px]">
                        {/* Background effects */}
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(36rem_20rem_at_50%_120%,rgba(242,107,33,0.2),transparent_60%),radial-gradient(36rem_20rem_at_50%_-20%,rgba(34,211,238,0.16),transparent_60%)]" />

                        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/[0.06]" />
                        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/[0.06]" />

                        <div className="relative z-10 mx-auto max-w-3xl">
                            <Eyebrow>Let's build with confidence</Eyebrow>

                            <h2 className="mt-7 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-6xl">
                                Build your FinTech platform on a{" "}
                                <span className="text-gradient">
                                    stronger foundation.
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-mist/70 sm:text-base">
                                From AI infrastructure and cybersecurity to
                                secure application development, bring your
                                technology requirements together with
                                Networsys.
                            </p>

                            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                                <PrimaryButton href="/contact">
                                    Talk to an Expert
                                </PrimaryButton>

                                <SecondaryButton href="/neuralcore">
                                    Explore Our Solutions
                                </SecondaryButton>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/*                               MAIN PAGE                                    */
/* -------------------------------------------------------------------------- */

export default function FintechPage() {
    return (
        <div className="min-h-screen overflow-x-clip bg-ink text-mist">
            <Seo
                title="Fintech Cybersecurity & AI Infrastructure in India | Networsys"
                description="Explore how Networsys helps fintech companies address AI infrastructure, cybersecurity, PCI DSS readiness, partner-bank reviews and secure financial application development."
                image={fintech?.image}
                siteName="Networsys Technologies"
            />

            <Navbar />

            <main>
                <FintechHero />

                <TrustedStrip />

                <FintechOverview />

                <FintechChallenges />

                <FintechCompliance />

                <FintechSolutions />

                <FintechAIUseCases />

                <FintechFAQ />

                <FintechCTA />
            </main>

            <Footer />
        </div>
    );
}