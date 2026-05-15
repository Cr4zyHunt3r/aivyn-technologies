"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  AtSign,
  BarChart3,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  Gauge,
  Mail,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Upload,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import type { ComponentType, MouseEvent, SVGProps } from "react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const symbolPath = "/brand/symbol-aivyn.png";
const fullLogoPath = "/brand/logo-aivyn-full.png";
const instagramUsername = "aivyn.technologies";
const instagramAppUrl = `instagram://user?username=${instagramUsername}`;
const instagramWebUrl = `https://www.instagram.com/${instagramUsername}/`;
const officialEmail = "aivyn.technologies@gmail.com";
const officialMailto = `mailto:${officialEmail}`;

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Soluções", href: "#solucoes" },
  { label: "A.E.X.I.S.", href: "#aexis" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

const fadeUp = {
  hidden: { opacity: 1, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const aboutCards: Array<{
  title: string;
  text: string;
  icon: IconComponent;
}> = [
  {
    title: "Camada de inteligência",
    text: "Conectamos dados, contexto e análise para gerar clareza executiva.",
    icon: BrainCircuit,
  },
  {
    title: "Decisão com direção",
    text: "Transformamos informações dispersas em caminhos de ação.",
    icon: Gauge,
  },
  {
    title: "Produtividade estratégica",
    text: "Reduzimos o tempo entre análise, interpretação e decisão.",
    icon: ShieldCheck,
  },
];

const solutions: Array<{
  title: string;
  text: string;
  icon: IconComponent;
}> = [
  {
    title: "Automação Inteligente",
    text: "Rotinas repetitivas se tornam fluxos objetivos, controláveis e mais eficientes.",
    icon: Workflow,
  },
  {
    title: "IA Empresarial",
    text: "Modelos aplicados ao contexto real da empresa, com foco em produtividade e gestão.",
    icon: BrainCircuit,
  },
  {
    title: "Dashboards Executivos",
    text: "Indicadores essenciais organizados em painéis claros para leitura rápida.",
    icon: BarChart3,
  },
  {
    title: "Relatórios Automáticos",
    text: "Análises prontas para apresentação, com linguagem executiva e objetiva.",
    icon: FileText,
  },
  {
    title: "Análise de Dados",
    text: "Planilhas e bases empresariais convertidas em informação acionável.",
    icon: Database,
  },
  {
    title: "Assistentes Inteligentes",
    text: "Assistentes com IA para consultas, análises e apoio operacional.",
    icon: Bot,
  },
];

const decisionLine = [
  {
    title: "Dados",
    text: "Arquivos, planilhas e registros empresariais.",
    icon: Upload,
  },
  {
    title: "Inteligência",
    text: "Organização, contexto e leitura automatizada.",
    icon: Cpu,
  },
  {
    title: "Clareza",
    text: "Explicações, indicadores e visualização executiva.",
    icon: Sparkles,
  },
  {
    title: "Decisão",
    text: "Direção prática para agir com mais segurança.",
    icon: CheckCircle2,
  },
];

const differentials = [
  "Aproveita os dados que sua empresa já possui.",
  "Reduz o tempo entre análise e decisão.",
  "Transforma planilhas em inteligência executiva.",
  "Gera clareza sem substituir sistemas existentes.",
  "Cria relatórios e dashboards com linguagem executiva.",
  "Usa IA para apoiar decisões, não apenas automatizar tarefas.",
];

function handleInstagramClick(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();

  if (typeof window === "undefined") return;

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  let fallbackTriggered = false;

  const openFallback = () => {
    if (fallbackTriggered) return;
    fallbackTriggered = true;
    document.removeEventListener("visibilitychange", handleVisibilityChange);

    if (isMobile) {
      window.location.href = instagramWebUrl;
      return;
    }

    window.open(instagramWebUrl, "_blank", "noopener,noreferrer");
  };

  const handleVisibilityChange = () => {
    if (document.hidden) {
      fallbackTriggered = true;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    }
  };

  document.addEventListener("visibilitychange", handleVisibilityChange);

  try {
    window.location.href = instagramAppUrl;
  } catch {
    openFallback();
    return;
  }

  window.setTimeout(() => {
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    openFallback();
  }, 1200);
}

function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <Image
        src={fullLogoPath}
        alt="AIVYN Technologies"
        fill
        className="object-contain"
        sizes="(max-width: 640px) 156px, 210px"
        priority
        unoptimized
      />
    </div>
  );
}

function BrandSymbol({ className = "" }: { className?: string }) {
  return (
    <Image
      src={symbolPath}
      alt="Símbolo AIVYN"
      width={160}
      height={160}
      className={`object-contain ${className}`}
      priority
      unoptimized
    />
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/88 shadow-[0_14px_38px_rgba(15,23,42,0.045)] backdrop-blur-2xl">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-7 lg:px-8">
        <a href="#inicio" aria-label="AIVYN Technologies" className="shrink-0">
          <BrandSymbol className="h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]" />
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors duration-300 hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className="hidden h-11 items-center justify-center gap-2 rounded-full border border-black/10 bg-[#050505] px-5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(2,6,23,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#111827] sm:inline-flex"
        >
          <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
          Solicitar demonstração
        </a>
      </div>

      <nav className="flex flex-wrap justify-center gap-2 border-t border-slate-200/75 px-5 py-3 text-xs font-medium text-slate-700 sm:px-7 md:hidden">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 shadow-[0_8px_20px_rgba(15,23,42,0.04)] transition-colors duration-300 hover:border-violet-200 hover:text-slate-950"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={
        align === "left"
          ? "mx-auto max-w-3xl lg:mx-0"
          : "mx-auto max-w-4xl text-center"
      }
    >
      {eyebrow ? (
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-violet-600">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance text-3xl font-semibold leading-tight tracking-normal text-slate-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-6 text-pretty text-base leading-8 text-slate-600 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}

function LightCard({
  title,
  text,
  icon: Icon,
}: {
  title: string;
  text: string;
  icon: IconComponent;
}) {
  return (
    <motion.article
      variants={fadeUp}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="group relative min-h-72 overflow-hidden rounded-[8px] border border-slate-200/85 bg-white p-7 shadow-[0_20px_56px_rgba(15,23,42,0.045)] transition-all duration-500 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_26px_72px_rgba(15,23,42,0.075)]"
    >
      <span className="absolute right-6 top-6 h-2.5 w-2.5 rounded-full bg-violet-500" />
      <div className="mb-12 flex h-12 w-12 items-center justify-center rounded-[8px] border border-slate-200/85 bg-slate-50 text-slate-950 transition-colors duration-300 group-hover:border-violet-200 group-hover:bg-violet-50/70">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-semibold tracking-normal text-slate-950">
        {title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-slate-600">{text}</p>
      <div className="absolute inset-x-7 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-300 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.article>
  );
}

function HeroBrandPanel() {
  return (
    <motion.div
      initial={{ opacity: 1, scale: 0.98, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut", delay: 0.08 }}
      className="relative mx-auto flex min-h-[30rem] w-full max-w-[38rem] items-center justify-center rounded-[8px] border border-slate-200/80 bg-white p-8 shadow-[0_28px_90px_rgba(15,23,42,0.09)] sm:min-h-[34rem] sm:p-12"
    >
      <div className="absolute inset-0 rounded-[8px] bg-[linear-gradient(135deg,rgba(248,250,252,0.88),rgba(255,255,255,0.35)_48%,rgba(244,244,245,0.72))]" />

      <div className="relative flex h-[22rem] w-full max-w-[34rem] items-center justify-center sm:h-[25rem]">
        <Image
          src={fullLogoPath}
          alt="AIVYN Technologies"
          fill
          className="object-contain"
          sizes="(max-width: 640px) 320px, 544px"
          priority
          unoptimized
        />
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-[#F8FAFC] px-5 pb-24 pt-52 sm:px-7 sm:pt-36 lg:px-8 lg:pb-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(168,85,247,0.08),transparent_30%),linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_72%,#FFFFFF_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.026)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.026)_1px,transparent_1px)] bg-[size:104px_104px]" />
      <svg
        className="absolute left-1/2 top-28 h-72 w-[56rem] -translate-x-1/2 opacity-35"
        viewBox="0 0 900 260"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M36 172 C 228 88, 382 107, 456 130 C 548 158, 668 152, 864 76"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <circle cx="456" cy="130" r="4" fill="#8B5CF6" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[0.92fr_1.08fr]">
        <motion.div
          initial={{ opacity: 1, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="max-w-3xl text-center lg:text-left"
        >
          <div className="mx-auto mb-8 inline-flex items-center gap-3 rounded-full border border-slate-200/90 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-700 shadow-[0_10px_26px_rgba(15,23,42,0.045)] lg:mx-0">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            Decision Flow
          </div>
          <h1 className="text-balance text-5xl font-semibold leading-[0.98] tracking-normal text-slate-950 sm:text-6xl lg:text-[4.65rem]">
            Inteligência que transforma dados em decisão.
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9 lg:mx-0">
            A AIVYN Technologies cria soluções de inteligência artificial para
            transformar processos, análises e informações empresariais em
            clareza executiva.
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-500 lg:mx-0">
            Entre dados dispersos e decisões inteligentes, existe uma camada de
            inteligência.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#aexis"
              className="inline-flex h-[3.25rem] w-full items-center justify-center gap-2 rounded-full border border-black/10 bg-[#050505] px-7 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(2,6,23,0.17)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#111827] sm:w-auto"
            >
              Conheça o A.E.X.I.S.
              <ArrowRight className="h-4 w-4 text-violet-300" />
            </a>
            <a
              href="#contato"
              className="inline-flex h-[3.25rem] w-full items-center justify-center rounded-full border border-slate-300/85 bg-white px-7 text-sm font-semibold text-slate-950 shadow-[0_10px_26px_rgba(15,23,42,0.045)] transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-200 hover:text-violet-700 sm:w-auto"
            >
              Solicitar demonstração
            </a>
          </div>
        </motion.div>

        <HeroBrandPanel />
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="sobre"
      className="relative scroll-mt-32 overflow-hidden bg-white px-5 py-24 sm:px-7 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Sobre a AIVYN"
          title="Uma camada de inteligência entre dados e decisões."
          subtitle="A AIVYN Technologies nasce para criar uma camada de inteligência entre os dados da empresa e as decisões que movem o negócio. Nosso foco é reduzir ruído, organizar informações e transformar análises complexas em direção clara."
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-5 md:grid-cols-3"
        >
          {aboutCards.map((card) => (
            <LightCard key={card.title} {...card} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section
      id="solucoes"
      className="relative scroll-mt-32 overflow-hidden bg-[#F8FAFC] px-5 py-24 sm:px-7 lg:px-8 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <SectionHeader
          align="left"
          eyebrow="Soluções"
          title="Tecnologia que organiza processos e torna decisões mais claras."
          subtitle="Cada solução AIVYN foi pensada para reduzir ruído operacional, aproximar dados da gestão e transformar inteligência artificial em direção prática."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-5 sm:grid-cols-2"
        >
          {solutions.map((solution, index) => {
            const Icon = solution.icon;

            return (
              <motion.article
                key={solution.title}
                variants={fadeUp}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-[8px] border border-slate-200/85 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.045)] transition-all duration-500 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_24px_64px_rgba(15,23,42,0.07)]"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-slate-200/85 bg-slate-50 text-slate-950">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-300">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-10 text-xl font-semibold tracking-normal text-slate-950">
                  {solution.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {solution.text}
                </p>
                <span className="absolute bottom-6 right-6 h-2 w-2 rounded-full bg-violet-500 opacity-70 transition-transform duration-300 group-hover:scale-125" />
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function MetricCard({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "alert";
}) {
  return (
    <div className="rounded-[8px] border border-slate-200/85 bg-white p-4 shadow-[0_14px_34px_rgba(15,23,42,0.045)]">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p
        className={
          tone === "alert"
            ? "mt-3 text-base font-semibold text-violet-700"
            : "mt-3 text-2xl font-semibold text-slate-950"
        }
      >
        {value}
      </p>
    </div>
  );
}

function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 1, y: 18, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, ease: "easeOut" }}
      className="relative mt-16 overflow-hidden rounded-[8px] border border-slate-200/90 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.105)]"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-300 to-transparent" />
      <div className="grid min-h-[44rem] lg:grid-cols-[17rem_1fr]">
        <aside className="border-b border-slate-200 bg-[#F8FAFC] p-6 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 rounded-[8px] border border-slate-200 bg-white">
              <Image
                src={symbolPath}
                alt=""
                fill
                className="object-contain"
                sizes="44px"
                unoptimized
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">A.E.X.I.S.</p>
              <p className="text-xs text-slate-500">Executive Intelligence</p>
            </div>
          </div>
          <div className="mt-10 space-y-2 text-sm text-slate-600">
            {["Visão executiva", "Indicadores", "Relatórios", "Assistente IA"].map(
              (item, index) => (
                <div
                  key={item}
                  className={
                    index === 0
                      ? "rounded-[8px] border border-violet-200 bg-white px-4 py-3 font-semibold text-slate-950 shadow-[0_14px_35px_rgba(124,58,237,0.08)]"
                      : "rounded-[8px] px-4 py-3 transition-colors duration-300 hover:bg-white hover:text-slate-950"
                  }
                >
                  {item}
                </div>
              ),
            )}
          </div>
        </aside>

        <div className="bg-white p-5 sm:p-7 lg:p-8">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-600">
                Performance empresarial
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-950">
                Dashboard executivo
              </h3>
            </div>
            <div className="flex gap-2">
              <span className="rounded-full border border-slate-200 px-3 py-2 text-xs text-slate-600">
                Tempo real
              </span>
              <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-2 text-xs text-violet-700">
                IA ativa
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard label="Receita analisada" value="R$ 128.450" />
            <MetricCard label="Crescimento" value="+18,7%" />
            <MetricCard label="Eficiência operacional" value="92%" />
            <MetricCard label="Alerta inteligente" value="Custos em elevação" tone="alert" />
          </div>

          <div className="mt-6 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-950">
                  Evolução de receita
                </p>
                <p className="text-xs text-slate-500">Jan - Jun</p>
              </div>
              <div className="relative h-64 overflow-hidden rounded-[8px] border border-slate-200 bg-white p-5">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.045)_1px,transparent_1px)] bg-[size:48px_48px]" />
                <svg
                  viewBox="0 0 520 220"
                  className="relative z-10 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="aexisLine" x1="0" x2="1">
                      <stop offset="0%" stopColor="#111827" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M20 174 C 85 142, 105 160, 156 116 S 247 92, 300 106 S 386 80, 500 42"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M20 174 C 85 142, 105 160, 156 116 S 247 92, 300 106 S 386 80, 500 42"
                    fill="none"
                    stroke="url(#aexisLine)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  {[20, 156, 300, 500].map((cx, index) => (
                    <circle
                      key={cx}
                      cx={cx}
                      cy={[174, 116, 106, 42][index]}
                      r="5"
                      fill="#FFFFFF"
                      stroke={index === 3 ? "#7C3AED" : "#111827"}
                      strokeWidth="2"
                    />
                  ))}
                </svg>
              </div>
            </div>

            <div className="rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-950">
                  Eficiência por área
                </p>
                <BarChart3 className="h-4 w-4 text-violet-600" />
              </div>
              <div className="flex h-64 items-end gap-3 rounded-[8px] border border-slate-200 bg-white p-5">
                {[64, 82, 55, 92, 73, 88].map((height, index) => (
                  <div key={height} className="flex flex-1 flex-col items-center gap-3">
                    <div
                      className="w-full rounded-t-[8px] bg-gradient-to-t from-slate-950 to-violet-500"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-[10px] text-slate-500">
                      {["Ops", "Fin", "Mkt", "Com", "RH", "BI"][index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[8px] border border-violet-200 bg-violet-50 p-5">
              <div className="mb-4 flex items-center gap-2 text-violet-700">
                <MessageSquareText className="h-4 w-4" />
                <p className="text-sm font-semibold">Assistente executivo</p>
              </div>
              <div className="space-y-3 text-sm leading-6">
                <div className="rounded-[8px] bg-white p-4 text-slate-700 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
                  <span className="font-semibold text-slate-950">Usuário:</span>{" "}
                  “Qual foi o principal ponto de atenção?”
                </div>
                <div className="rounded-[8px] border border-violet-100 bg-white p-4 text-slate-700 shadow-[0_10px_30px_rgba(124,58,237,0.08)]">
                  <span className="font-semibold text-violet-700">IA:</span> “O
                  principal ponto de atenção foi o aumento de custos no período,
                  apesar do crescimento da receita.”
                </div>
              </div>
            </div>

            <div className="rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-950">
                  Resumo executivo
                </p>
                <span className="rounded-full border border-violet-200 bg-white px-3 py-1 text-xs text-violet-700">
                  Recomendação
                </span>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                “A análise identificou crescimento consistente no período, com
                destaque para aumento de receita e melhoria nos indicadores
                operacionais. O sistema também detectou elevação nos custos,
                recomendando acompanhamento estratégico.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Aexis() {
  return (
    <section
      id="aexis"
      className="relative scroll-mt-32 overflow-hidden bg-white px-5 py-24 sm:px-7 lg:px-8 lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.1),transparent_28%)]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Produto principal"
          title="A.E.X.I.S."
          subtitle="Artificial Executive Intelligence System"
        />
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.08 }}
          className="mx-auto mt-7 max-w-4xl text-center text-base leading-8 text-slate-600 sm:text-lg"
        >
          Uma plataforma executiva com inteligência artificial capaz de
          transformar planilhas e dados empresariais em dashboards, relatórios,
          análises automáticas e respostas inteligentes.
        </motion.p>
        <DashboardMockup />
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] px-5 py-24 sm:px-7 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Como funciona"
          title="Dados → Inteligência → Clareza → Decisão"
          subtitle="Uma linha simples para transformar informação dispersa em direção executiva."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative mt-16 grid gap-5 md:grid-cols-4"
        >
          <div className="absolute left-0 right-0 top-16 hidden h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent md:block" />
          {decisionLine.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.title}
                variants={fadeUp}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="relative rounded-[8px] border border-slate-200 bg-white p-6 text-center shadow-[0_18px_55px_rgba(15,23,42,0.05)]"
              >
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-950 shadow-[0_14px_38px_rgba(15,23,42,0.08)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mx-auto mb-5 h-2.5 w-2.5 rounded-full bg-violet-500" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {step.text}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function Differentials() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-24 sm:px-7 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <SectionHeader
          align="left"
          eyebrow="Diferenciais"
          title="IA aplicada à decisão, não apenas à automação."
          subtitle="O A.E.X.I.S. foi desenhado para empresas que já têm dados, mas precisam transformar essa base em clareza, ritmo e direção."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="divide-y divide-slate-200 border-y border-slate-200"
        >
          {differentials.map((item, index) => (
            <motion.div
              key={item}
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="group grid gap-5 py-6 sm:grid-cols-[4rem_1fr]"
            >
              <span className="text-sm font-semibold text-slate-400 transition-colors duration-300 group-hover:text-violet-600">
                0{index + 1}
              </span>
              <p className="text-xl font-medium leading-8 text-slate-950">
                {item}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section
      id="contato"
      className="relative isolate scroll-mt-32 overflow-hidden bg-[#F8FAFC] px-5 py-24 sm:px-7 lg:px-8 lg:py-32"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_100%)]" />
      <div className="absolute left-1/2 top-16 h-96 w-96 -translate-x-1/2 opacity-[0.045]">
        <Image
          src={symbolPath}
          alt=""
          fill
          className="object-contain scale-[1.9]"
          sizes="384px"
          unoptimized
        />
      </div>
      <svg
        className="absolute left-1/2 top-1/2 h-[34rem] w-[58rem] -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 920 540"
        fill="none"
        aria-hidden="true"
      >
        <path d="M20 160 C 260 208, 344 246, 460 270" stroke="#CBD5E1" />
        <path d="M900 142 C 686 196, 580 228, 460 270" stroke="#CBD5E1" />
        <path d="M120 430 C 302 356, 370 312, 460 270" stroke="#7C3AED" strokeOpacity="0.38" />
        <path d="M792 430 C 624 354, 548 312, 460 270" stroke="#111827" strokeOpacity="0.18" />
      </svg>

      <motion.div
        initial={{ opacity: 1, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <div className="mx-auto mb-8 h-3 w-3 rounded-full bg-violet-500" />
        <h2 className="text-balance text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
          Transforme dados empresariais em decisões inteligentes.
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-8 text-slate-600">
          A AIVYN cria a camada de inteligência que conecta informação, análise
          e ação.
        </p>
        <div className="mt-10 flex justify-center">
          <a
            href={officialMailto}
            className="inline-flex h-[3.25rem] items-center justify-center gap-2 rounded-full bg-[#050505] px-7 text-sm font-semibold text-white shadow-[0_18px_44px_rgba(2,6,23,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#111827]"
          >
            Solicitar demonstração
            <ArrowRight className="h-4 w-4 text-violet-300" />
          </a>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-600">
          <a
            href={instagramWebUrl}
            onClick={handleInstagramClick}
            aria-label="Abrir Instagram da AIVYN Technologies"
            className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-violet-700"
          >
            <AtSign className="h-4 w-4" />
            Instagram
          </a>
          <a
            href={officialMailto}
            aria-label="Enviar e-mail para AIVYN Technologies"
            className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-violet-700"
          >
            <Mail className="h-4 w-4" />
            E-mail
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-10 sm:px-7 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <BrandLogo className="h-28 w-72 max-w-full" />
          <p className="mt-3 text-sm text-slate-600">
            Inteligência que move decisões.
          </p>
        </div>
        <div className="flex flex-col gap-6 lg:items-end">
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors duration-300 hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <nav
            aria-label="Canais de contato"
            className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600"
          >
            <a
              href={instagramWebUrl}
              onClick={handleInstagramClick}
              aria-label="Abrir Instagram da AIVYN Technologies"
              className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-violet-700"
            >
              <AtSign className="h-4 w-4" />
              Instagram
            </a>
            <a
              href={officialMailto}
              aria-label="Enviar e-mail para AIVYN Technologies"
              className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-violet-700"
            >
              <Mail className="h-4 w-4" />
              E-mail
            </a>
          </nav>
          <p className="text-sm text-slate-500">
            © 2026 AIVYN Technologies. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-slate-950">
      <Header />
      <Hero />
      <About />
      <Solutions />
      <Aexis />
      <HowItWorks />
      <Differentials />
      <FinalCta />
      <Footer />
    </main>
  );
}
