"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import {
  Github,
  Linkedin,
  ArrowUpRight,
  ArrowRight,
  Coffee,
  BookOpen,
  Bot,
  Package,
  Brain,
  Globe,
} from "lucide-react";

type CursorState = { x: number; y: number; hovering: boolean };

const useCursorState = (): CursorState => {
  const [state, setState] = useState<CursorState>({
    x: -100,
    y: -100,
    hovering: false,
  });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const target = e.target as Element | null;
      setState({
        x: e.clientX,
        y: e.clientY,
        hovering: !!target?.closest?.("a, button, input"),
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return state;
};

const CustomCursor = ({ cursor }: { cursor: CursorState }) => (
  <motion.div
    className="fixed top-0 left-0 pointer-events-none z-[100] mix-blend-difference hidden md:flex items-center justify-center"
    animate={{ x: cursor.x - 8, y: cursor.y - 8 }}
    transition={{ type: "tween", ease: "backOut", duration: 0.12 }}
  >
    <motion.div
      className="w-4 h-4 bg-white rounded-full"
      animate={{ scale: cursor.hovering ? 2.5 : 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    />
  </motion.div>
);

const AnimatedSection = ({
  bg,
  text,
  className,
  children,
}: {
  bg: string;
  text: string;
  className?: string;
  children: React.ReactNode;
}) => (
  <motion.section
    className={`snap-start h-screen w-full overflow-hidden flex flex-col ${className ?? ""}`}
    initial={false}
    animate={{ backgroundColor: bg, color: text }}
    transition={{ duration: 1.1, ease: [0.43, 0.13, 0.23, 0.96] }}
  >
    {children}
  </motion.section>
);

const TopBar = ({
  left,
  center,
  right,
}: {
  left: string;
  center?: string;
  right: string;
}) => (
  <div className="grid grid-cols-3 border-b border-current/20 w-full h-[48px] shrink-0">
    <div className="p-3 border-r border-current/20 font-mono text-[10px] uppercase flex items-center">
      {left}
    </div>
    <div className="p-3 border-r border-current/20 font-mono text-[10px] uppercase flex items-center justify-center opacity-60">
      {center ?? ""}
    </div>
    <div className="p-3 font-mono text-[10px] uppercase flex items-center justify-end opacity-80">
      {right}
    </div>
  </div>
);

const CTARow = ({
  href,
  label = "Explore Project",
  className = "",
}: {
  href?: string;
  label?: string;
  className?: string;
}) =>
  href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-between group border-t border-current/20 px-6 md:px-8 h-[48px] shrink-0 bg-current/5 hover:bg-current/15 transition-colors duration-300 ${className}`}
    >
      <span className="font-mono text-[11px] uppercase tracking-widest">
        {label}
      </span>
      <ArrowUpRight
        size={16}
        className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
      />
    </a>
  ) : (
    <div
      className={`flex items-center justify-between border-t border-current/20 px-6 md:px-8 h-[48px] shrink-0 opacity-25 cursor-not-allowed ${className}`}
    >
      <span className="font-mono text-[11px] uppercase tracking-widest">
        Coming Soon
      </span>
      <ArrowUpRight size={16} />
    </div>
  );

const DockerFlow = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(0);
  const [c1, setC1] = useState("");
  const [c2, setC2] = useState("");
  const [c3, setC3] = useState("");

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  const lines = [
    'client.containers.create_container("my-app", "linux", &opts)',
    'client.containers.get_stats_container("my-app", true, false)',
    'client.containers.stop_container("my-app", 10)',
  ];

  const type = (text: string, setter: (s: string) => void, cb: () => void) => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setter(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(t);
        cb();
      }
    }, 28);
    return () => clearInterval(t);
  };

  useEffect(() => {
    if (!started) return;
    if (phase === 0) {
      const t = setTimeout(() => setPhase(1), 400);
      return () => clearTimeout(t);
    }
    if (phase === 1)
      return type(lines[0], setC1, () => setTimeout(() => setPhase(2), 600));
    if (phase === 2) {
      const t = setTimeout(() => setPhase(3), 1400);
      return () => clearTimeout(t);
    }
    if (phase === 3)
      return type(lines[1], setC2, () => setTimeout(() => setPhase(4), 500));
    if (phase === 4) {
      const t = setTimeout(() => setPhase(5), 2000);
      return () => clearTimeout(t);
    }
    if (phase === 5)
      return type(lines[2], setC3, () => setTimeout(() => setPhase(6), 400));
  }, [phase, started]);

  return (
    <div
      ref={ref}
      className="h-full bg-[#0D1117] text-[#E6EDF3] p-4 md:p-5 font-mono text-[12px] leading-relaxed overflow-hidden flex flex-col"
    >
      <div className="flex items-center gap-2 mb-3 shrink-0 border-b border-white/10 pb-2">
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="text-[10px] opacity-40 ml-2 tracking-widest">
          DOCKER — bash (9s demo)
        </span>
      </div>
      <div className="flex-1 overflow-y-auto space-y-1.5">
        {phase > 0 && (
          <div className="text-white/50 text-[10px]">$ cargo run</div>
        )}
        {phase > 0 && (
          <div className="text-white/60 text-[10px]">
            {">>>"} Connecting to /var/run/docker.sock...
          </div>
        )}
        {phase > 0 && (
          <div className="text-white/70 text-[10px]">{">>>"} Connected.</div>
        )}

        {phase >= 1 && (
          <div className="flex items-start gap-2">
            <span className="text-white/50 shrink-0 text-[10px]">{">>>"} </span>
            <div className="flex-1">
              {phase === 1 && !c1 && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.7 }}
                  className="inline-block w-[2px] h-[1em] bg-white/70"
                />
              )}
              {c1 && <span className="text-white/90">{c1}</span>}
            </div>
          </div>
        )}

        {phase >= 2 && (
          <div className="flex items-center gap-3">
            <span className="text-white/70 text-[10px]">
              {">>>"} Created: <span className="text-white/90">abc123</span> —
              Running
            </span>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "backOut" }}
            >
              <motion.div
                animate={
                  phase >= 6
                    ? {
                        scale: [1, 1.15, 1, 0.95, 1],
                        opacity: 1,
                        transition: { duration: 0.6 },
                      }
                    : {}
                }
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded border-2 ${phase < 6 ? "border-white/50 bg-white/10" : "border-white/30 bg-white/5"}`}
              >
                <Package size={16} className="text-white/80" />
                <span className="text-[9px] font-mono tracking-wider text-white/80">
                  {phase < 6 ? "RUNNING" : "STOPPED"}
                </span>
              </motion.div>
            </motion.div>
          </div>
        )}

        {phase >= 3 && (
          <div className="flex items-start gap-2">
            <span className="text-white/50 shrink-0 text-[10px]">{">>>"} </span>
            <div className="flex-1">
              {phase === 3 && !c2 && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.7 }}
                  className="inline-block w-[2px] h-[1em] bg-white/70"
                />
              )}
              {c2 && <span className="text-white/90">{c2}</span>}
            </div>
          </div>
        )}

        {phase >= 4 && (
          <div
            className={`grid grid-cols-2 gap-x-4 gap-y-0.5 text-[10px] ml-4 ${phase >= 6 ? "text-white/50" : "text-white/70"}`}
          >
            <span>
              {">>>"} CPU: <span className="text-white/90">2.34%</span>
            </span>
            <span>
              {">>>"} MEM:{" "}
              <span className="text-white/90">64.2 MB / 512 MB</span>
            </span>
            <span>
              {">>>"} NET:{" "}
              <span className="text-white/90">1.2 KB / 0.8 KB</span>
            </span>
            <span>
              {">>>"} PIDs: <span className="text-white/90">12</span>
            </span>
          </div>
        )}

        {phase >= 5 && (
          <div className="flex items-start gap-2">
            <span className="text-white/50 shrink-0 text-[10px]">{">>>"} </span>
            <div className="flex-1">
              {phase === 5 && !c3 && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.7 }}
                  className="inline-block w-[2px] h-[1em] bg-white/70"
                />
              )}
              {c3 && <span className="text-white/90">{c3}</span>}
            </div>
          </div>
        )}

        {phase >= 6 && (
          <div className="text-white/60 text-[10px]">
            {">>>"} Container stopped — exit code 0
          </div>
        )}
      </div>
    </div>
  );
};

const DiscordChatSimulation = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(0);
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  const chatLines = [
    { user: "member", name: "Jake", text: "!help" },
    {
      user: "bot",
      name: "Bot",
      text: "Available: `!warn`, `!mute`, `!automod`, `!dashboard`, `!purge`",
    },
    {
      user: "member",
      name: "Jake",
      text: "!warn @newbie advertising in #general",
    },
    {
      user: "bot",
      name: "Bot",
      text: "✅ Case #0421 — @newbie warned (advertising). 3/3 strikes → auto-mute.",
    },
    { user: "member", name: "Sara", text: "!dashboard stats" },
    {
      user: "bot",
      name: "Bot",
      text: "📊 **24h stats**\nMsgs: 1,247 · Warns: 14 · Mutes: 3\nAutoMod: 4 rules · Active users: 89",
    },
    { user: "member", name: "Jake", text: "!automod enable profanity-filter" },
    {
      user: "bot",
      name: "Bot",
      text: "✅ AutoMod enabled. Filtering: profanity, spam, invite links.",
    },
    { user: "member", name: "Sara", text: "!mute @spammer 6h" },
    {
      user: "bot",
      name: "Bot",
      text: "🔇 @spammer muted (6h). Reason: spam — repeated links.",
    },
    { user: "member", name: "Jake", text: "!dashboard alerts" },
    {
      user: "bot",
      name: "Bot",
      text: "🔔 **Active alerts:**\n- Raid detection: OK\n- Rate limit: 12 req/s (ok)\n- Verification: Enabled",
    },
  ];

  useEffect(() => {
    if (!started || phase === 99) return;
    if (phase === 0) {
      const t = setTimeout(() => setPhase(1), 600);
      return () => clearTimeout(t);
    }
    if (phase > 0 && phase <= chatLines.length) {
      const i = phase - 1;
      const t = setTimeout(
        () => {
          setMessages((prev) => [
            ...prev,
            `${chatLines[i].user}|${chatLines[i].name}|${chatLines[i].text}`,
          ]);
          if (phase >= chatLines.length) setPhase(99);
          else setPhase(phase + 1);
        },
        chatLines[i].user === "bot" ? 1200 : 800,
      );
      return () => clearTimeout(t);
    }
  }, [phase, started]);

  return (
    <div
      ref={ref}
      className="h-full bg-[#2B2D31] text-[#DBDEE1] flex flex-col overflow-hidden"
    >
      {/* Discord channel header */}
      <div className="shrink-0 flex items-center gap-1.5 px-3 py-2 border-b border-[#1E1F22] bg-[#313338]">
        <span className="text-[#F2F3F5] font-semibold text-[12px]">⌗</span>
        <span className="text-[#F2F3F5] font-semibold text-[12px]">
          bot-dashboard
        </span>
        <span className="text-[#949BA4] text-[10px] ml-auto">36 online</span>
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-2 md:p-3 space-y-1">
        {phase === 0 && (
          <div className="h-full flex items-center justify-center">
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.7 }}
              className="inline-block w-[2px] h-[1em] bg-[#DBDEE1]"
            />
          </div>
        )}
        {messages.map((msg, mi) => {
          const [type, name, ...textParts] = msg.split("|");
          const text = textParts.join("|");
          const isBot = type === "bot";
          return (
            <motion.div
              key={mi}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex items-start gap-2 px-1 py-1 rounded hover:bg-white/5 transition-colors ${isBot ? "bg-[#2B2D31]" : ""}`}
            >
              <div
                className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-[9px] font-bold uppercase ${isBot ? "bg-[#5865F2] text-white" : "bg-[#4E5058] text-[#DBDEE1]"}`}
              >
                {isBot ? "B" : name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-[11px] font-medium ${isBot ? "text-[#5865F2]" : "text-white"}`}
                  >
                    {name}
                  </span>
                  <span className="text-[8px] text-[#949BA4]">now</span>
                </div>
                <div className="text-[11px] leading-[1.3] text-[#DBDEE1] whitespace-pre-wrap">
                  {isBot ? (
                    <span className="text-[#00A8FC]">{text}</span>
                  ) : (
                    <span className="text-[#DBDEE1]">{text}</span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
        {phase > 0 && phase <= chatLines.length && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.7 }}
            className="inline-block w-[2px] h-[1em] bg-[#DBDEE1] ml-0.5 align-middle"
          />
        )}
      </div>
      {/* Chat input bar */}
      <div className="shrink-0 px-3 py-2 border-t border-[#1E1F22] bg-[#313338]">
        <div className="flex items-center gap-2 bg-[#383A40] rounded-lg px-3 py-1.5">
          <span className="text-[#949BA4] text-[10px]">
            Message #bot-dashboard
          </span>
          <div className="flex-1" />
          <div className="w-4 h-4 rounded-full bg-[#949BA4]/30" />
        </div>
      </div>
    </div>
  );
};

const SubscriptionAPIDemo = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(0);
  const [c1, setC1] = useState("");
  const [c2, setC2] = useState("");
  const [subs, setSubs] = useState(0);
  const [conns, setConns] = useState<string[]>([]);

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  const cmd = "cargo add axum tokio serde diesel redis mongodb";
  const msg = "git clone https://github.com/JeanVydes2/subscription-based-api";

  useEffect(() => {
    if (!started) return;
    if (phase === 0) {
      let i = 0;
      const t = setInterval(() => {
        i++;
        setC1(cmd.slice(0, i));
        if (i >= cmd.length) {
          clearInterval(t);
          setTimeout(() => setPhase(1), 300);
        }
      }, 18);
      return () => clearInterval(t);
    }
    if (phase === 1) {
      let i = 0;
      const t = setInterval(() => {
        i++;
        setC2(msg.slice(0, i));
        if (i >= msg.length) {
          clearInterval(t);
          setTimeout(() => setPhase(2), 500);
        }
      }, 14);
      return () => clearInterval(t);
    }
    if (phase === 2 && subs < 1847) {
      const t = setTimeout(
        () =>
          setSubs((prev) =>
            Math.min(prev + Math.floor(Math.random() * 7) + 2, 1847),
          ),
        80,
      );
      return () => clearTimeout(t);
    }
    if (phase === 2 && subs >= 1847) {
      const t = setTimeout(() => setPhase(3), 400);
      return () => clearTimeout(t);
    }
    if (phase === 3 && conns.length < 12) {
      const t = setTimeout(() => {
        const id = `client_${Math.random().toString(36).substring(2, 7)}`;
        setConns((prev) => [
          ...prev,
          `[${String(conns.length + 1).padStart(2, "0")}:02:1${conns.length}] ${id} → subscribed ✓`,
        ]);
      }, 250);
      return () => clearTimeout(t);
    }
  }, [phase, started, subs, conns.length]);

  return (
    <div
      ref={ref}
      className="h-full bg-[#0D1117] text-[#E6EDF3] p-4 md:p-5 font-mono text-[12px] leading-relaxed overflow-hidden flex flex-col"
    >
      <div className="flex items-center gap-2 mb-3 shrink-0 border-b border-white/10 pb-2">
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="text-[10px] opacity-40 ml-2 tracking-widest">
          SUBSCRIPTION API — setup
        </span>
      </div>
      <div className="flex-1 overflow-y-auto space-y-1.5">
        <div className="text-white/50 text-[10px]">
          $ {c1}
          {phase === 0 && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.7 }}
              className="inline-block w-[2px] h-[1em] bg-white/70 ml-0.5 align-middle"
            />
          )}
        </div>
        {phase >= 1 && (
          <div className="text-white/50 text-[10px]">
            $ {c2}
            {phase === 1 && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.7 }}
                className="inline-block w-[2px] h-[1em] bg-white/70 ml-0.5 align-middle"
              />
            )}
          </div>
        )}
        {phase >= 2 && (
          <div className="text-white/70 text-[10px]">
            {">>>"} Cloning into 'subscription-based-api'... done.
          </div>
        )}
        {phase >= 2 && (
          <div className="border border-white/10 rounded p-2 space-y-1 mt-1">
            <div className="text-white/50 text-[9px] uppercase tracking-wider">
              ─── SUBSCRIPTIONS ───
            </div>
            <div className="grid grid-cols-2 gap-1 text-[10px]">
              <span className="text-white/60">Users subscribed:</span>
              <span className="text-white/90 text-right tabular-nums">
                {subs.toLocaleString()}
              </span>
              <span className="text-white/60">Active connections:</span>
              <span className="text-white/90 text-right tabular-nums">
                {Math.floor(subs * 0.12)}
              </span>
              <span className="text-white/60">Revenue:</span>
              <span className="text-white/90 text-right tabular-nums">
                ${(subs * 9.99).toLocaleString()}/mo
              </span>
            </div>
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white/40 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${(subs / 1847) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}
        {phase >= 3 && (
          <div className="border border-white/10 rounded p-2 space-y-0.5 mt-1">
            <div className="text-white/50 text-[9px] uppercase tracking-wider">
              ─── CLIENTS CONNECTING ───
            </div>
            {conns.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-[10px] text-white/70"
              >
                {c}
              </motion.div>
            ))}
            {conns.length < 12 && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.7 }}
                className="inline-block w-[2px] h-[1em] bg-white/70 align-middle"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const NervioLimiterDemo = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(0);
  const [c1, setC1] = useState("");
  const [remaining, setRemaining] = useState(100);
  const [reqs, setReqs] = useState<
    { ip: string; status: number; rem: number }[]
  >([]);

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  const cmd = "cargo add nervio-limiter";

  useEffect(() => {
    if (!started) return;
    if (phase === 0) {
      let i = 0;
      const t = setInterval(() => {
        i++;
        setC1(cmd.slice(0, i));
        if (i >= cmd.length) {
          clearInterval(t);
          setTimeout(() => setPhase(1), 500);
        }
      }, 20);
      return () => clearInterval(t);
    }
    if (phase === 1 && remaining > 0) {
      const t = setTimeout(() => {
        setRemaining((prev) =>
          Math.max(0, prev - Math.floor(Math.random() * 4) - 1),
        );
      }, 120);
      return () => clearTimeout(t);
    }
    if (phase === 1 && remaining <= 0) {
      const t = setTimeout(() => setPhase(2), 500);
      return () => clearTimeout(t);
    }
    if (phase === 2 && reqs.length < 14) {
      const t = setTimeout(() => {
        const limited = reqs.length >= 10;
        const ip = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
        setReqs((prev) => [
          ...prev,
          {
            ip,
            status: limited ? 429 : 200,
            rem: limited ? 0 : Math.max(0, remaining - 1),
          },
        ]);
      }, 180);
      return () => clearTimeout(t);
    }
  }, [phase, started, remaining, reqs.length]);

  return (
    <div
      ref={ref}
      className="h-full bg-[#0D1117] text-[#E6EDF3] p-4 md:p-5 font-mono text-[12px] leading-relaxed overflow-hidden flex flex-col"
    >
      <div className="flex items-center gap-2 mb-3 shrink-0 border-b border-white/10 pb-2">
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="text-[10px] opacity-40 ml-2 tracking-widest">
          NERVIO LIMITER — rate limit
        </span>
      </div>
      <div className="flex-1 overflow-y-auto space-y-1.5">
        <div className="text-white/50 text-[10px]">
          $ {c1}
          {phase === 0 && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.7 }}
              className="inline-block w-[2px] h-[1em] bg-white/70 ml-0.5 align-middle"
            />
          )}
        </div>
        {phase >= 1 && (
          <div className="text-white/70 text-[10px]">
            {">>>"} Added nervio-limiter v0.1.0
          </div>
        )}
        {phase >= 1 && (
          <div className="border border-white/10 rounded p-2 space-y-1 mt-1">
            <div className="text-white/50 text-[9px] uppercase tracking-wider">
              ─── RATE LIMIT: api_global ───
            </div>
            <div className="grid grid-cols-2 gap-1 text-[10px]">
              <span className="text-white/60">Limit:</span>
              <span className="text-white/90 text-right tabular-nums">
                100 req/min
              </span>
              <span className="text-white/60">Remaining:</span>
              <span
                className="text-right tabular-nums"
                style={{
                  color:
                    remaining > 20
                      ? "#E6EDF3"
                      : remaining > 0
                        ? "#E6EDF3"
                        : "#FF5F56",
                }}
              >
                {remaining}
              </span>
              <span className="text-white/60">Reset:</span>
              <span className="text-white/90 text-right tabular-nums">
                {Math.floor(Date.now() / 1000) + 3600}
              </span>
            </div>
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white/40 rounded-full"
                initial={{ width: "100%" }}
                animate={{ width: `${remaining}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </div>
        )}
        {phase >= 2 && (
          <div className="border border-white/10 rounded p-2 space-y-0.5 mt-1">
            <div className="text-white/50 text-[9px] uppercase tracking-wider">
              ─── REQUESTS ───
            </div>
            <div className="space-y-0.5">
              {reqs.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-[10px] flex gap-2"
                >
                  <span className="text-white/40">{r.ip}</span>
                  <span
                    className={
                      r.status === 200 ? "text-white/80" : "text-[#FF5F56]"
                    }
                  >
                    {r.status}
                  </span>
                  <span className="text-white/40">({r.rem} remaining)</span>
                </motion.div>
              ))}
              {reqs.length < 14 && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.7 }}
                  className="inline-block w-[2px] h-[1em] bg-white/70 align-middle"
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const JepaDemo = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [loss, setLoss] = useState(2.41);
  const [acc, setAcc] = useState(0.12);

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  useEffect(() => {
    if (!started) return;
    const t = setInterval(() => {
      setStep((s) => (s + 1) % 6);
      setLoss((l) => Math.max(0.05, l * (0.82 + Math.random() * 0.06)));
      setAcc((a) => Math.min(0.97, a + 0.08 + Math.random() * 0.04));
    }, 1100);
    return () => clearInterval(t);
  }, [started]);

  const layers = [4, 5, 5, 3];
  const xPositions = [40, 110, 190, 270];
  const nodes: { x: number; y: number; layer: number }[] = [];
  layers.forEach((n, li) => {
    const gap = 140 / (n + 1);
    for (let i = 0; i < n; i++) {
      nodes.push({ x: xPositions[li], y: gap * (i + 1) + 10, layer: li });
    }
  });

  const activeLayer = step % 4;
  const pulseFrom = activeLayer;
  const pulseTo = Math.min(activeLayer + 1, layers.length - 1);

  return (
    <div
      ref={ref}
      className="h-full bg-[#101A14] text-[#C8D4CC] p-4 md:p-5 font-mono text-[11px] leading-relaxed overflow-hidden flex flex-col"
    >
      <div className="flex items-center gap-2 mb-2 shrink-0 border-b border-white/10 pb-2">
        <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
        <span className="text-[10px] opacity-60 tracking-widest">
          JEPA · training loop
        </span>
        <span className="ml-auto text-[9px] opacity-40">step {step + 1}</span>
      </div>
      <div className="flex-1 relative min-h-0">
        <svg viewBox="0 0 310 160" className="w-full h-full">
          {/* edges */}
          {nodes.map((a, i) =>
            nodes
              .filter((b) => b.layer === a.layer + 1)
              .map((b, j) => (
                <motion.line
                  key={`e-${i}-${j}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="rgba(200,212,204,0.18)"
                  strokeWidth={0.8}
                  animate={{
                    stroke:
                      a.layer === activeLayer
                        ? "rgba(39,201,63,0.7)"
                        : "rgba(200,212,204,0.18)",
                  }}
                  transition={{ duration: 0.6 }}
                />
              )),
          )}
          {/* pulses */}
          {nodes
            .filter((n) => n.layer === pulseFrom)
            .map((n, i) => (
              <motion.circle
                key={`p-${i}`}
                cx={n.x}
                cy={n.y}
                r={3}
                fill="#27C93F"
                initial={{ opacity: 0 }}
                animate={
                  started
                    ? {
                        opacity: [0, 1, 0],
                        x: [0, xPositions[pulseTo] - xPositions[pulseFrom]],
                      }
                    : { opacity: 0 }
                }
                transition={{
                  duration: 1.0,
                  repeat: Infinity,
                  delay: i * 0.08,
                }}
              />
            ))}
          {/* nodes */}
          {nodes.map((n, i) => (
            <motion.circle
              key={`n-${i}`}
              cx={n.x}
              cy={n.y}
              r={5}
              fill={n.layer === activeLayer ? "#27C93F" : "#101A14"}
              stroke={
                n.layer === activeLayer ? "#27C93F" : "rgba(200,212,204,0.5)"
              }
              strokeWidth={1.2}
              animate={{ scale: n.layer === activeLayer ? 1.25 : 1 }}
              transition={{ duration: 0.4 }}
            />
          ))}
          {/* labels */}
          {["input", "encoder", "predictor", "decoder"].map((l, i) => (
            <text
              key={l}
              x={xPositions[i]}
              y={152}
              textAnchor="middle"
              fontSize={8}
              fill="rgba(200,212,204,0.5)"
            >
              {l}
            </text>
          ))}
        </svg>
      </div>
      <div className="shrink-0 grid grid-cols-2 gap-2 border-t border-white/10 pt-2 mt-1">
        <div className="flex flex-col">
          <span className="text-[9px] opacity-50 uppercase tracking-widest">
            SIGReg loss
          </span>
          <span className="text-base font-light tabular-nums">
            {loss.toFixed(3)}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] opacity-50 uppercase tracking-widest">
            accuracy
          </span>
          <span className="text-base font-light tabular-nums">
            {(acc * 100).toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
};

const NorteCodeDemo = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  useEffect(() => {
    if (!started) return;
    const cmd = "fix the failing test in src/auth.rs";
    if (phase === 0) {
      let i = 0;
      const t = setInterval(() => {
        i++;
        setTyped(cmd.slice(0, i));
        if (i >= cmd.length) {
          clearInterval(t);
          setTimeout(() => setPhase(1), 700);
        }
      }, 35);
      return () => clearInterval(t);
    }
    if (phase === 1) {
      const t = setTimeout(() => setPhase(2), 1400);
      return () => clearTimeout(t);
    }
    if (phase === 2) {
      const t = setTimeout(() => setPhase(3), 1800);
      return () => clearTimeout(t);
    }
    if (phase === 3) {
      const t = setTimeout(() => setPhase(4), 1600);
      return () => clearTimeout(t);
    }
    if (phase === 4) {
      const t = setTimeout(() => setPhase(0), 2600);
      return () => clearTimeout(t);
    }
  }, [phase, started]);

  return (
    <div
      ref={ref}
      className="h-full bg-[#0D1117] text-[#E6EDF3] p-4 md:p-5 font-mono text-[12px] leading-relaxed overflow-hidden flex flex-col"
    >
      <div className="flex items-center gap-2 mb-2 shrink-0 border-b border-white/10 pb-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
        <span className="text-[10px] opacity-40 ml-2 tracking-widest">
          norte-code · session
        </span>
      </div>
      <div className="flex-1 overflow-y-auto space-y-2">
        <div className="text-[10px] text-white/50">$ {typed}</div>
        {phase >= 1 && (
          <div className="text-[10px] text-white/70">
            › reading src/auth.rs … 42 lines
          </div>
        )}
        {phase >= 1 && (
          <div className="text-[10px] text-white/70">
            › running cargo test -- auth … 1 failed
          </div>
        )}
        {phase >= 2 && (
          <div className="border border-white/10 rounded p-2 space-y-1">
            <div className="text-[9px] text-white/40 uppercase tracking-wider">
              ─── edit: src/auth.rs ───
            </div>
            <div className="text-[10px] text-red-400/80">
              - if token.is_expired() {"{"} return Err(AuthError::Expired);{" "}
              {"}"}
            </div>
            <div className="text-[10px] text-green-400/80">
              + if token.is_expired() {"{"} return Err(AuthError::Expired
              (now)); {"}"}
            </div>
          </div>
        )}
        {phase >= 3 && (
          <div className="text-[10px] text-white/80">
            › applied patch · 1 hunk
          </div>
        )}
        {phase >= 3 && (
          <div className="text-[10px] text-white/70">
            › cargo test -- auth … ok (12 passed)
          </div>
        )}
        {phase >= 4 && (
          <div className="text-[10px] text-[#27C93F]">
            ✓ task complete · 1 file changed
          </div>
        )}
      </div>
    </div>
  );
};

const RaepDemo = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [started, setStarted] = useState(false);
  const [seq, setSeq] = useState(1);

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  useEffect(() => {
    if (!started) return;
    const t = setInterval(() => {
      setSeq((s) => (s % 9) + 1);
    }, 700);
    return () => clearInterval(t);
  }, [started]);

  const frames = [
    "SESSION_ATTACH",
    "USER_INPUT",
    "TURN_STARTED",
    "TOOL_CALL",
    "TOOL_RESULT",
    "MESSAGE_DELTA",
    "TURN_COMPLETED",
    "SESSION_CONFIGURE",
    "SESSION_DETACH",
  ];

  return (
    <div
      ref={ref}
      className="h-full bg-[#0D1117] text-[#E6EDF3] p-4 md:p-5 font-mono text-[11px] leading-relaxed overflow-hidden flex flex-col"
    >
      <div className="flex items-center gap-2 mb-2 shrink-0 border-b border-white/10 pb-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
        <span className="text-[10px] opacity-40 ml-2 tracking-widest">
          RAEP · envelope stream
        </span>
      </div>
      <div className="flex-1 overflow-y-auto space-y-1">
        {frames.map((f, i) => {
          const n = i + 1;
          const active = n === seq;
          const done = n < seq;
          return (
            <motion.div
              key={f}
              animate={{
                opacity: done || active ? 1 : 0.3,
                x: active ? 4 : 0,
              }}
              transition={{ duration: 0.3 }}
              className={`flex items-center gap-2 text-[10px] ${
                active
                  ? "text-[#27C93F]"
                  : done
                    ? "text-white/60"
                    : "text-white/30"
              }`}
            >
              <span className="tabular-nums w-6">#{n}</span>
              <span>{f}</span>
              {active && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.7 }}
                  className="ml-auto text-[9px]"
                >
                  ● live
                </motion.span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const TalentCarousel = () => {
  const [slide, setSlide] = useState(0);
  const images = [
    {
      src: "/talent_profile.png",
      caption: "01 // Talent Discovery Interface — RL rank model",
    },
    {
      src: "/talent_companyprofile.png",
      caption: "02 // Org Onboarding Flow — multi-tenant auth",
    },
    {
      src: "/talent_buildyourdreamteam.png",
      caption: "03 // Acquisition Landing — conversion-optimised",
    },
  ];

  useEffect(() => {
    const t = setInterval(
      () => setSlide((prev) => (prev + 1) % images.length),
      3000,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <div className="md:hidden flex flex-col h-full">
      <div className="relative flex-1 overflow-hidden">
        {images.map((img, i) => (
          <div
            key={img.caption}
            className="absolute inset-0 transition-all duration-500"
            style={{
              opacity: i === slide ? 1 : 0,
              transform: `translateX(${(i - slide) * 100}%)`,
            }}
          >
            <img
              src={img.src}
              alt={img.caption}
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-[#14141E]/60 to-transparent pointer-events-none">
              <span className="font-mono text-[10px] uppercase text-white/90">
                {img.caption}
              </span>
            </div>
          </div>
        ))}
      </div>
      {/* Dots */}
      <div className="shrink-0 flex justify-center gap-2 py-2 border-t border-current/20">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setSlide(i)}
            className={`w-1.5 h-1.5 rounded-full transition-all ${i === slide ? "bg-[#14141E] w-4" : "bg-[#14141E]/30"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default function Portfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursor = useCursorState();
  const { scrollYProgress } = useScroll({ container: containerRef });
  const outerBg = useTransform(scrollYProgress, [0, 1], ["#F7F7F5", "#0D0D0D"]);

  const cx = String(Math.max(0, Math.round(cursor.x))).padStart(4, "0");
  const cy = String(Math.max(0, Math.round(cursor.y))).padStart(4, "0");

  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  // Fixed row heights — title cell gets the remainder so it can never overflow
  // Layout formula: 52 (topbar) + 52 (CTA) + 2×104 (stats) = 312px fixed
  // Title cell = calc(100vh - 312px - 52px topbar) = flex-1 with overflow-hidden
  const STATS_H = "h-[88px]";

  return (
    <motion.div
      ref={containerRef}
      style={{ backgroundColor: outerBg }}
      className="relative w-full h-screen overflow-y-scroll snap-y snap-mandatory cursor-none border-x border-black/10 max-w-[1920px] mx-auto"
    >
      <CustomCursor cursor={cursor} />

      <AnimatedSection bg="#F7F7F5" text="#111111">
        {/* Top metadata bar with live cursor coords */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="grid grid-cols-2 md:grid-cols-4 border-b border-current/20 w-full h-[48px] shrink-0"
        >
          <div className="p-3 border-r border-current/20 font-mono text-[10px] uppercase tracking-widest flex items-center">
            FIG. 1 // PORTFOLIO
          </div>
          <div className="p-3 md:border-r border-current/20 font-mono text-[10px] uppercase tracking-widest opacity-40 flex items-center justify-end md:justify-start">
            +
          </div>
          <div className="hidden md:flex p-3 border-r border-current/20 font-mono text-[10px] uppercase opacity-40 items-center justify-center">
            +
          </div>
          <div className="hidden md:flex p-3 font-mono text-[10px] uppercase items-center justify-end gap-1 tabular-nums">
            <span className="opacity-40">X:</span>
            <span className="w-[4ch] text-right opacity-80">{cx}</span>
            <span className="opacity-40 ml-2">Y:</span>
            <span className="w-[4ch] text-right opacity-80">{cy}</span>
          </div>
        </motion.div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-0 overflow-hidden">
          <div className="hidden md:flex col-span-1 border-r border-current/20 items-center justify-center shrink-0">
            <span className="font-mono text-[10px] opacity-20">+</span>
          </div>
          <div className="col-span-1 md:col-span-10 grid grid-rows-[1fr_auto] border-r border-current/20 min-h-0 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.3 }}
              className="p-8 md:p-16 flex flex-col justify-end border-b border-current/20 overflow-hidden"
            >
              <h1 className="text-[22vw] md:text-[12vw] leading-[0.8] font-bold tracking-tighter uppercase">
                Jean
                <br />
                Vides
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.3, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 shrink-0"
            >
              <div className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-current/20 flex flex-col justify-center">
                <p className="font-sans text-xl md:text-3xl font-light leading-tight">
                  Systems Engineer & ML Researcher.
                </p>
              </div>
              <div className="p-6 md:p-10 flex flex-col justify-center">
                <p className="font-mono text-sm md:text-base uppercase opacity-70 leading-relaxed">
                  Designing and Engineering Products for People.
                </p>
              </div>
            </motion.div>
          </div>
          <div className="hidden md:flex col-span-1 items-center justify-center">
            <span className="font-mono text-[10px] opacity-20">+</span>
          </div>
        </div>
      </AnimatedSection>

      {false && (
        <AnimatedSection
          bg="#EDE7DA"
          text="#1C1710"
          className="border-t border-current/10"
        >
          <TopBar left="FIG. 2 // 001" center="COFFEE BRAND" right="◌ IN DEV" />
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
            <div className="border-b md:border-b-0 md:border-r border-current/20 p-4 md:p-6 flex flex-col overflow-hidden">
              <div className="relative flex-1 overflow-hidden border border-current/10 min-h-0">
                <span className="absolute top-2 left-2 font-mono text-[10px] text-white mix-blend-difference z-10">
                  +
                </span>
                <span className="absolute top-2 right-2 font-mono text-[10px] text-white mix-blend-difference z-10">
                  +
                </span>
                <span className="absolute bottom-2 left-2 font-mono text-[10px] text-white mix-blend-difference z-10">
                  +
                </span>
                <span className="absolute bottom-2 right-2 font-mono text-[10px] text-white mix-blend-difference z-10">
                  +
                </span>
                <img
                  src="/coffe_mockup.png"
                  alt="Taminaka Coffee"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute bottom-4 left-4 bg-[#1C1710]/80 text-[#EDE7DA] font-mono text-[10px] uppercase px-3 py-1.5 backdrop-blur-sm">
                  <Coffee size={10} className="inline mr-1.5 mb-0.5" />
                  IN DEVELOPMENT
                </div>
              </div>
            </div>
            <div className="grid grid-rows-[1fr_auto] overflow-hidden">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 md:p-10 flex flex-col justify-center border-b border-current/20 overflow-hidden"
              >
                <p className="font-mono text-[10px] uppercase opacity-50 mb-3 tracking-widest">
                  Taminaka / Coffee
                </p>
                <h3 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter uppercase leading-[0.85] break-words">
                  Taminaka
                  <br />
                  Coffee
                </h3>
                <p className="mt-4 font-mono text-xs uppercase opacity-60 leading-relaxed max-w-xs">
                  Specialty Colombian coffee brand. In development.
                </p>
              </motion.div>
              <div className="shrink-0">
                <div className="grid grid-cols-2">
                  <div
                    className={`p-5 md:p-6 border-r border-current/20 border-b border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}
                  >
                    <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                      STATUS
                    </span>
                    <span className="text-lg md:text-2xl font-light leading-tight">
                      In
                      <br />
                      Development
                    </span>
                  </div>
                  <div
                    className={`p-5 md:p-6 border-b border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}
                  >
                    <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                      ORIGIN
                    </span>
                    <span className="text-lg md:text-2xl font-light leading-tight">
                      Colombia
                    </span>
                  </div>
                </div>
                <CTARow />
              </div>
            </div>
          </div>
        </AnimatedSection>
      )}

      <AnimatedSection
        bg="#0D1117"
        text="#E6EDF3"
        className="border-t border-current/10"
      >
        <TopBar
          left="FIG. 3 // 002"
          center="AI INFRASTRUCTURE"
          right="● ACTIVE"
        />

        <div className="flex-1 grid grid-rows-[1fr_auto] overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 md:p-10 flex flex-col justify-center overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-4">
              <Package size={13} className="opacity-40" />
              <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">
                Rust · AI Agents
              </span>
            </div>
            <h3 className="text-4xl md:text-6xl lg:text-[7vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
              Norte
            </h3>
            <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed opacity-60 max-w-md tracking-wider">
              Provider-agnostic infrastructure for AI agents in Rust. One core,
              three first-class provider SDKs (OpenAI, Anthropic, Gemini), and a
              streaming, durable engine. Governed tool calls, auditable turns,
              no vendor lock-in.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 font-mono text-[9px] uppercase tracking-widest opacity-40">
              <span>—— cargo add norte</span>
              <span>OpenAI · Anthropic · Gemini</span>
              <span>Streaming · Durable</span>
            </div>
          </motion.div>

          <div className="shrink-0">
            <div className="grid grid-cols-3 border-t border-[#30363D]">
              <div
                className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}
              >
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                  TYPE
                </span>
                <span className="text-base md:text-xl font-light leading-tight">
                  Rust Library
                </span>
              </div>
              <div
                className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}
              >
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                  STACK
                </span>
                <span className="text-base md:text-xl font-light leading-tight">
                  Rust
                </span>
              </div>
              <div
                className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}
              >
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                  STATUS
                </span>
                <span className="text-base md:text-xl font-light leading-tight">
                  Active
                </span>
              </div>
            </div>
            <CTARow
              href="https://github.com/JeanVydes/Norte"
              label="View on GitHub"
            />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        bg="#0D1117"
        text="#E6EDF3"
        className="border-t border-current/10"
      >
        <TopBar
          left="FIG. 4 // 003"
          center="DEVELOPER TOOLING"
          right="● ACTIVE"
        />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="border-b md:border-b-0 md:border-r border-[#30363D] overflow-hidden">
            <NorteCodeDemo />
          </div>
          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 md:p-10 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Package size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">
                  Rust · Terminal Agent
                </span>
              </div>
              <h3 className="text-4xl md:text-6xl lg:text-[7vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Norte
                <br />
                Code
              </h3>
              <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed opacity-60 max-w-md tracking-wider">
                Terminal-based agentic coding tool in Rust. RAEP server, durable
                sessions, approvals, budgets, sandbox, plugins. The client
                connects to the server and runs the harness remotely.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 font-mono text-[9px] uppercase tracking-widest opacity-40">
                <span>—— norte-code service start</span>
                <span>Approvals · Budgets · Sandbox</span>
              </div>
            </motion.div>

            <div className="shrink-0">
              <div className="grid grid-cols-3 border-t border-[#30363D]">
                <div
                  className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    TYPE
                  </span>
                  <span className="text-base md:text-xl font-light leading-tight">
                    Rust CLI
                  </span>
                </div>
                <div
                  className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    STACK
                  </span>
                  <span className="text-base md:text-xl font-light leading-tight">
                    Rust
                  </span>
                </div>
                <div
                  className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    STATUS
                  </span>
                  <span className="text-base md:text-xl font-light leading-tight">
                    Active
                  </span>
                </div>
              </div>
              <CTARow
                href="https://github.com/JeanVydes/NorteCode"
                label="View on GitHub"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        bg="#0D1117"
        text="#E6EDF3"
        className="border-t border-current/10"
      >
        <TopBar left="FIG. 5 // 004" center="PROTOCOL" right="● ACTIVE" />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="border-b md:border-b-0 md:border-r border-[#30363D] overflow-hidden">
            <RaepDemo />
          </div>
          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 md:p-10 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Package size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">
                  Rust · Protocol
                </span>
              </div>
              <h3 className="text-4xl md:text-6xl lg:text-[7vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                RAEP
              </h3>
              <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed opacity-60 max-w-md tracking-wider">
                Vendor-neutral, event-driven protocol for remote agent
                execution. One JSON envelope over WebSocket or SSE, strictly
                increasing seq, resumable delivery. No vendor names on the wire.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 font-mono text-[9px] uppercase tracking-widest opacity-40">
                <span>—— wss / SSE transport</span>
                <span>Resume · Replay · Jobs</span>
              </div>
            </motion.div>

            <div className="shrink-0">
              <div className="grid grid-cols-3 border-t border-[#30363D]">
                <div
                  className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    TYPE
                  </span>
                  <span className="text-base md:text-xl font-light leading-tight">
                    Protocol
                  </span>
                </div>
                <div
                  className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    WIRE
                  </span>
                  <span className="text-base md:text-xl font-light leading-tight">
                    v1.0
                  </span>
                </div>
                <div
                  className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    STATUS
                  </span>
                  <span className="text-base md:text-xl font-light leading-tight">
                    Draft
                  </span>
                </div>
              </div>
              <CTARow
                href="https://github.com/JeanVydes/RAEP"
                label="View on GitHub"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        bg="#B8B8D0"
        text="#14141E"
        className="border-t border-current/10"
      >
        <TopBar left="FIG. 3 // 003" center="PRODUCT" right="● ARCHIVED" />

        <div className="flex-1 grid grid-rows-[1fr_auto] overflow-hidden">
          {/* Image carousel (mobile) / triptych (desktop) */}
          <div className="relative flex-1 border-b border-current/20 overflow-hidden min-h-0">
            {/* Mobile carousel */}
            <TalentCarousel />
            {/* Desktop 3-col grid */}
            <div className="hidden md:grid md:grid-cols-3 h-full">
              {[
                {
                  src: "/talent_profile.png",
                  caption: "01 // Talent Discovery Interface — RL rank model",
                },
                {
                  src: "/talent_companyprofile.png",
                  caption: "02 // Org Onboarding Flow — multi-tenant auth",
                },
                {
                  src: "/talent_buildyourdreamteam.png",
                  caption: "03 // Acquisition Landing — conversion-optimised",
                },
              ].map((img, i) => (
                <div
                  key={img.caption}
                  className={`flex flex-col overflow-hidden ${i < 2 ? "border-r border-current/20" : ""}`}
                >
                  <div className="flex-1 relative overflow-hidden min-h-0">
                    <img
                      src={img.src}
                      alt={img.caption}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  <div className="shrink-0 p-3 font-mono text-[10px] uppercase opacity-60 border-t border-current/20">
                    {img.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Title + description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 md:p-10 flex flex-col justify-center border-b border-current/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-40 border border-current/30 px-3 py-1 rounded-sm">
                v2.0 // Legacy
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-40 px-3 py-1 border border-current/30 rounded-sm">
                Microservices
              </span>
            </div>
            <h3 className="text-4xl md:text-6xl lg:text-[7vw] font-bold tracking-tighter uppercase leading-[0.85]">
              Talent
              <br />
              Platform
            </h3>
            <p className="mt-4 font-mono text-[11px] uppercase leading-relaxed max-w-xl opacity-70 tracking-wider">
              Multi-lateral, multi-tenant job board orchestration layer — a
              distributed talent marketplace engineered to arbitrage the top 1%
              of the global workforce. Built on a Rust-powered microservices
              mesh deployed across Cloudflare R2 edge infrastructure with
              PostgreSQL at its core.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[10px] uppercase tracking-widest opacity-70">
              <span>—— 3 service mesh nodes</span>
              <span>R2 edge caching</span>
              <span>Preact SPA shell</span>
              <span>Event-driven matching</span>
            </div>
          </motion.div>

          {/* Stats + CTA */}
          <div className="shrink-0">
            <div className="grid grid-cols-3 border-t border-current/20">
              <div
                className={`p-5 md:p-6 border-r border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}
              >
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                  ARCHITECTURE
                </span>
                <span className="text-lg md:text-xl font-light leading-tight">
                  Distributed
                  <br />
                  Microservices
                </span>
              </div>
              <div
                className={`p-5 md:p-6 border-r border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}
              >
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                  STACK
                </span>
                <span className="text-lg md:text-xl font-light leading-tight">
                  Rust / Preact
                  <br />
                  R2 · PostgreSQL
                </span>
              </div>
              <div
                className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}
              >
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                  STATUS
                </span>
                <span className="text-lg md:text-xl font-light leading-tight">
                  Archived
                  <br />— Legacy
                </span>
              </div>
            </div>
            <CTARow label="Case Study ↓" />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        bg="#0D1117"
        text="#E6EDF3"
        className="border-t border-current/10"
      >
        <TopBar
          left="FIG. 5 // 006"
          center="DEVELOPER TOOLING"
          right="● ACTIVE"
        />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          {/* Left — terminal with live code */}
          <div className="border-b md:border-b-0 md:border-r border-[#30363D] overflow-hidden">
            <DockerFlow />
          </div>

          {/* Right — title + details */}
          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 md:p-10 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Package size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">
                  Docker SDK
                </span>
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-[5.5vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Docker
                <br />
                Engine API
              </h3>
              <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed opacity-60 max-w-md tracking-wider">
                Rust crate that wraps the Docker Engine API — interact with
                containers, images, volumes, and networks directly from Rust
                code. Zero-cost abstractions over the Docker socket protocol.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 font-mono text-[9px] uppercase tracking-widest opacity-40">
                <span>—— cargo add docker_engine_api</span>
                <span>0.1.5</span>
                <span>Unix socket</span>
                <span>Async-ready</span>
              </div>
            </motion.div>

            <div className="shrink-0">
              <div className="grid grid-cols-2 border-t border-[#30363D]">
                <div
                  className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    TYPE
                  </span>
                  <span className="text-lg md:text-xl font-light leading-tight">
                    Rust Crate
                  </span>
                </div>
                <div
                  className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    VERSION
                  </span>
                  <span className="text-lg md:text-xl font-light leading-tight">
                    v0.1.5
                  </span>
                </div>
              </div>
              <CTARow
                href="https://github.com/JeanVydes2/docker-engine-api-wrapper"
                label="View on GitHub"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        bg="#E6E0D4"
        text="#1A1714"
        className="border-t border-current/10"
      >
        <TopBar left="FIG. 6 // 004" center="EDUCATION" right="● ACTIVE" />

        <div className="flex-1 grid grid-rows-[1fr_auto] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-8 p-6 md:p-10 border-b md:border-b-0 md:border-r border-current/20 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <BookOpen size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">
                  Educational Leadership
                </span>
              </div>
              <h3 className="text-4xl md:text-6xl lg:text-[6.5vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Data
                <br />
                Structures
                <br />
                Course
              </h3>
              <p className="mt-5 font-mono text-xs uppercase opacity-60 leading-relaxed max-w-sm">
                I designed and personally taught this open course at Universidad
                del Magdalena — guiding undergraduate Data Science and Systems
                Engineering students through algorithms, data structures, and
                real code. Giving back to the community by making quality CS
                education accessible to everyone.
              </p>
            </motion.div>

            <div className="md:col-span-4 flex flex-col border-current/20 overflow-hidden">
              <div className="flex-1 p-6 md:p-8 flex flex-col justify-center items-center border-b border-current/20 relative overflow-hidden">
                <span className="absolute text-[18vw] md:text-[10vw] font-bold opacity-[0.05] tracking-tighter leading-none select-none">
                  300
                </span>
                <span className="font-mono text-[10px] uppercase opacity-50 mb-2 tracking-widest">
                  Students Taught
                </span>
                <span className="text-4xl md:text-6xl font-light">+300</span>
              </div>
              <div className="p-6 flex flex-col justify-center border-b border-current/20">
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest mb-1">
                  Role
                </span>
                <span className="font-light text-lg">Instructor & Mentor</span>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <div className="grid grid-cols-2 border-t border-current/20">
              <div
                className={`p-5 md:p-6 border-r border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}
              >
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                  LANGUAGES
                </span>
                <span className="text-xl md:text-3xl font-light">
                  Java / Python / C++ / C#
                </span>
              </div>
              <div
                className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}
              >
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                  FORMAT
                </span>
                <span className="text-xl md:text-3xl font-light">
                  Open Source
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2">
              <CTARow
                href="https://github.com/JeanVydes2/curso-estructura-de-datos"
                label="View Course on GitHub"
              />
              <CTARow
                href="https://github.com/JeanVydes2/curso-estructura-de-datos-ciencia-de-datos"
                label="Data Science Variant"
                className="border-l border-current/20"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        bg="#C8D4CC"
        text="#101A14"
        className="border-t border-current/10"
      >
        <TopBar left="FIG. 7 // 005" center="AI RESEARCH" right="◌ IN DEV" />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          {/* Left — architecture mockup */}
          <div className="border-b md:border-b-0 md:border-r border-current/20 p-4 md:p-6 flex flex-col overflow-hidden">
            <div className="relative flex-1 overflow-hidden border border-current/10 min-h-0">
              <JepaDemo />
            </div>
          </div>

          {/* Right — data sheet */}
          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 md:p-10 flex flex-col justify-center border-b border-current/20 overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Brain size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">
                  Self-Supervised LM
                </span>
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-[5.5vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Semantic
                <br />
                Hybrid
                <br />
                JEPA
              </h3>
              <p className="mt-5 font-mono text-xs uppercase opacity-60 leading-relaxed max-w-xs">
                Hybrid self-supervised language architecture unifying JEPA
                latent planning with prompt-conditioned autoregressive decoding.
                SIGReg regularization, multi-token prediction, dynamic semantic
                block segmentation.
              </p>
            </motion.div>

            <div className="shrink-0">
              <div className="grid grid-cols-2 border-t border-current/20">
                <div
                  className={`p-5 md:p-6 border-r border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    DOMAIN
                  </span>
                  <span className="text-lg md:text-2xl font-light leading-tight">
                    Self-Supervised
                    <br />
                    Language Model
                  </span>
                </div>
                <div
                  className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    PROFILES
                  </span>
                  <span className="text-lg md:text-2xl font-light leading-tight">
                    up to 204M
                    <br />
                    parameters
                  </span>
                </div>
              </div>
              <CTARow
                href="https://github.com/JeanVydes/SemanticHybridJepa"
                label="View on GitHub"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        bg="#0D1117"
        text="#E6EDF3"
        className="border-t border-current/10"
      >
        <TopBar left="FIG. 8 // 007" center="API TEMPLATE" right="● ACTIVE" />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="border-b md:border-b-0 md:border-r border-[#30363D] overflow-hidden">
            <SubscriptionAPIDemo />
          </div>

          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 md:p-10 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Package size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">
                  Rust Backend
                </span>
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-[5.5vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Subscription
                <br />
                API Template
              </h3>
              <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed opacity-60 max-w-md tracking-wider">
                Start building your API with this complete template ready for
                production. Axum, databases, subscriptions, accounts with
                sessions, OAuth, and LemonSqueezy integration. Don't worry about
                boring stuff — just create.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 font-mono text-[9px] uppercase tracking-widest opacity-40">
                <span>—— cargo add</span>
                <span>Axum · Diesel · Redis</span>
                <span>Postgres · MongoDB</span>
                <span>LemonSqueezy</span>
              </div>
            </motion.div>

            <div className="shrink-0">
              <div className="grid grid-cols-2 border-t border-[#30363D]">
                <div
                  className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    STACK
                  </span>
                  <span className="text-lg md:text-xl font-light leading-tight">
                    Rust / Axum
                    <br />
                    Postgres · Redis
                  </span>
                </div>
                <div
                  className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    FEATURES
                  </span>
                  <span className="text-lg md:text-xl font-light leading-tight">
                    OAuth · Sessions
                    <br />
                    Subscriptions
                  </span>
                </div>
              </div>
              <CTARow
                href="https://github.com/JeanVydes2/subscription-based-api"
                label="View on GitHub"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        bg="#0D1117"
        text="#E6EDF3"
        className="border-t border-current/10"
      >
        <TopBar left="FIG. 9 // 008" center="RUST LIBRARY" right="● ACTIVE" />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="border-b md:border-b-0 md:border-r border-[#30363D] overflow-hidden">
            <NervioLimiterDemo />
          </div>

          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 md:p-10 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Package size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">
                  Rate Limiting
                </span>
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-[5.5vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Nervio
                <br />
                Limiter
              </h3>
              <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed opacity-60 max-w-md tracking-wider">
                The agnostic rate limiter for the modern and fast web.
                Middleware-ready for Actix Web and Axum. In-memory, Redis, or
                hybrid storage. Bucket-based with per-entity tracking — IP,
                global, or custom keys.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 font-mono text-[9px] uppercase tracking-widest opacity-40">
                <span>—— cargo add nervio-limiter</span>
                <span>Actix · Axum</span>
                <span>InMemory · Redis</span>
                <span>Bucket config</span>
              </div>
            </motion.div>

            <div className="shrink-0">
              <div className="grid grid-cols-2 border-t border-[#30363D]">
                <div
                  className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    TYPE
                  </span>
                  <span className="text-lg md:text-xl font-light leading-tight">
                    Rust Library
                  </span>
                </div>
                <div
                  className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    STORAGE
                  </span>
                  <span className="text-lg md:text-xl font-light leading-tight">
                    InMemory · Redis
                    <br />
                    Hybrid
                  </span>
                </div>
              </div>
              <CTARow
                href="https://github.com/JeanVydes2/nervio-limiter"
                label="View on GitHub"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        bg="#D6D8E2"
        text="#14141C"
        className="border-t border-current/10"
      >
        <TopBar
          left="FIG. 9 // 009"
          center="DEVELOPER TOOLING"
          right="◌ LEGACY"
        />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="grid grid-rows-[1fr_auto] border-b md:border-b-0 md:border-r border-current/20 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 md:p-10 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Bot size={14} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">
                  Discord Automation
                </span>
              </div>
              <h3 className="text-4xl md:text-6xl lg:text-[6vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Bot &<br />
                Dashboard
              </h3>
              <p className="mt-5 font-mono text-xs uppercase opacity-60 leading-relaxed max-w-xs">
                Legacy production-proven Discord bot & dashboard template.
                Adopted by OSS teams, deployed across 2.5K+ servers, powering
                100+ bot instances. Built with EJS and Node.js — simple,
                effective, battle-tested.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 font-mono text-[9px] uppercase tracking-widest opacity-40">
                <span>—— ~100 stars</span>
                <span>2.5K+ server deployments</span>
                <span>100+ bot instances</span>
                <span>EJS / Node.js</span>
                <span>Legacy</span>
              </div>
            </motion.div>

            <div className="shrink-0">
              <div className="grid grid-cols-2 border-t border-current/20">
                <div
                  className={`p-5 md:p-6 border-r border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    STARS
                  </span>
                  <span className="text-xl md:text-3xl font-light">~100</span>
                </div>
                <div
                  className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}
                >
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">
                    ADOPTED BY
                  </span>
                  <span className="text-xl md:text-3xl font-light">
                    OSS
                    <br />
                    Projects
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <div className="relative overflow-hidden min-h-0 flex flex-col">
              <div className="absolute top-2 left-2 font-mono text-[10px] text-white mix-blend-difference z-10">
                +
              </div>
              <div className="absolute top-2 right-2 font-mono text-[10px] text-white mix-blend-difference z-10">
                +
              </div>
              <DiscordChatSimulation />
            </div>
            <CTARow
              href="https://github.com/JeanVydes2/dashboard-discord-ejs"
              label="View on GitHub"
            />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        bg="#111111"
        text="#F4F4F0"
        className="border-t border-current/10"
      >
        <div className="grid grid-cols-2 border-b border-white/20 w-full h-[48px] shrink-0">
          <div className="p-3 border-r border-white/20 font-mono text-[10px] uppercase flex items-center">
            FIG. 10 // CONNECT
          </div>
          <div className="p-3 font-mono text-[10px] uppercase flex items-center justify-end opacity-50">
            [ STATUS: OPEN ]
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          {/* Left — headline */}
          <div className="p-8 md:p-16 border-b md:border-b-0 md:border-r border-white/20 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 font-mono text-[10px] opacity-20 hidden md:block">
              +
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight uppercase mb-8 leading-[0.9]">
              Connect
            </h2>
            <p className="font-mono text-sm uppercase opacity-60 leading-relaxed max-w-sm">
              Reach out for collaborations, research discussions, or just to say
              hello. Every signal matters.
            </p>
          </div>

          {/* Right — mailto + social */}
          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <div className="p-8 md:p-16 border-b border-white/20 flex flex-col justify-center overflow-hidden">
              <a
                href="mailto:contact@jeanvides.com"
                className="w-full flex items-center justify-between bg-[#ff5a00] text-white p-6 md:p-8 font-mono text-sm uppercase tracking-widest hover:bg-[#e04f00] transition-colors hover:scale-[1.015] active:scale-[0.985] duration-200"
              >
                <span>contact@jeanvides.com</span>
                <ArrowRight size={20} />
              </a>
            </div>

            <div className="grid grid-cols-3 h-[100px] md:h-[120px] shrink-0">
              {[
                {
                  icon: <Github size={20} />,
                  label: "Github",
                  href: "https://github.com/JeanVydes",
                },
                {
                  icon: <Linkedin size={20} />,
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/jeanvydes/",
                },
                {
                  icon: <Globe size={20} />,
                  label: "Research",
                  href: "https://research.vyde.dev/",
                },
              ].map(({ icon, label, href }, i) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-colors group ${i < 2 ? "border-r border-white/20" : ""}`}
                >
                  <span className="opacity-50 group-hover:opacity-100 group-hover:text-[#ff5a00] transition-all">
                    {icon}
                  </span>
                  <span className="font-mono text-[10px] uppercase opacity-40 group-hover:opacity-100">
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 border-t border-white/20 w-full h-[48px] shrink-0">
          <div className="p-3 border-r border-white/20 font-mono text-[10px] uppercase flex items-center opacity-50">
            © 2026
          </div>
          <div className="p-3 font-mono text-[10px] uppercase flex items-center justify-end gap-2 opacity-50">
            <span className="w-1.5 h-1.5 bg-[#ff5a00] rounded-full animate-pulse" />
            CONNECT
          </div>
        </div>
      </AnimatedSection>
    </motion.div>
  );
}
