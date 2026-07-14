"use client";

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Github, Linkedin, ArrowUpRight, ArrowRight, Coffee, BookOpen, HeartPulse, Bot, Package } from 'lucide-react';

type CursorState = { x: number; y: number; hovering: boolean };

const useCursorState = (): CursorState => {
  const [state, setState] = useState<CursorState>({ x: -100, y: -100, hovering: false });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setState({ x: e.clientX, y: e.clientY, hovering: !!target.closest('a, button, input') });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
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
  bg, text, className, children,
}: { bg: string; text: string; className?: string; children: React.ReactNode }) => (
  <motion.section
    className={`snap-start h-screen w-full overflow-hidden flex flex-col ${className ?? ''}`}
    initial={false}
    animate={{ backgroundColor: bg, color: text }}
    transition={{ duration: 1.1, ease: [0.43, 0.13, 0.23, 0.96] }}
  >
    {children}
  </motion.section>
);

const TopBar = ({ left, center, right }: { left: string; center?: string; right: string }) => (
  <div className="grid grid-cols-3 border-b border-current/20 w-full h-[52px] shrink-0">
    <div className="p-3 border-r border-current/20 font-mono text-[10px] uppercase flex items-center">{left}</div>
    <div className="p-3 border-r border-current/20 font-mono text-[10px] uppercase flex items-center justify-center opacity-60">{center ?? ''}</div>
    <div className="p-3 font-mono text-[10px] uppercase flex items-center justify-end opacity-80">{right}</div>
  </div>
);

const CTARow = ({ href, label = "Explore Project" }: { href?: string; label?: string }) =>
  href ? (
    <a
      href={href} target="_blank" rel="noopener noreferrer"
      className="flex items-center justify-between group border-t border-current/20 px-6 md:px-8 h-[52px] shrink-0 hover:bg-black/80 hover:text-white transition-colors duration-300"
    >
      <span className="font-mono text-[11px] uppercase tracking-widest">{label}</span>
      <ArrowUpRight size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
    </a>
  ) : (
    <div className="flex items-center justify-between border-t border-current/20 px-6 md:px-8 h-[52px] shrink-0 opacity-25 cursor-not-allowed">
      <span className="font-mono text-[11px] uppercase tracking-widest">Coming Soon</span>
      <ArrowUpRight size={16} />
    </div>
  );

const DockerFlow = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(0);
  const [c1, setC1] = useState('');
  const [c2, setC2] = useState('');
  const [c3, setC3] = useState('');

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
      i++; setter(text.slice(0, i));
      if (i >= text.length) { clearInterval(t); cb(); }
    }, 28);
    return () => clearInterval(t);
  };

  useEffect(() => {
    if (!started) return;
    if (phase === 0) { const t = setTimeout(() => setPhase(1), 400); return () => clearTimeout(t); }
    if (phase === 1) return type(lines[0], setC1, () => setTimeout(() => setPhase(2), 600));
    if (phase === 2) { const t = setTimeout(() => setPhase(3), 1400); return () => clearTimeout(t); }
    if (phase === 3) return type(lines[1], setC2, () => setTimeout(() => setPhase(4), 500));
    if (phase === 4) { const t = setTimeout(() => setPhase(5), 2000); return () => clearTimeout(t); }
    if (phase === 5) return type(lines[2], setC3, () => setTimeout(() => setPhase(6), 400));
  }, [phase, started]);

  return (
    <div ref={ref} className="h-full bg-[#0D1117] text-[#E6EDF3] p-4 md:p-5 font-mono text-[12px] leading-relaxed overflow-hidden flex flex-col">
      <div className="flex items-center gap-2 mb-3 shrink-0 border-b border-white/10 pb-2">
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="text-[10px] opacity-40 ml-2 tracking-widest">DOCKER — bash (9s demo)</span>
      </div>
      <div className="flex-1 overflow-y-auto space-y-1.5">
        {phase > 0 && <div className="text-white/50 text-[10px]">$ cargo run</div>}
        {phase > 0 && <div className="text-white/60 text-[10px]">{'>>>'} Connecting to /var/run/docker.sock...</div>}
        {phase > 0 && <div className="text-white/70 text-[10px]">{'>>>'} Connected.</div>}

        {phase >= 1 && (
          <div className="flex items-start gap-2">
            <span className="text-white/50 shrink-0 text-[10px]">{'>>>'} </span>
            <div className="flex-1">
              {phase === 1 && !c1 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70" />}
              {c1 && <span className="text-white/90">{c1}</span>}
            </div>
          </div>
        )}

        {phase >= 2 && (
          <div className="flex items-center gap-3">
            <span className="text-white/70 text-[10px]">{'>>>'} Created: <span className="text-white/90">abc123</span> — Running</span>
            <motion.div
              initial={{ scale: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'backOut' }}
            >
              <motion.div
                animate={phase >= 6 ? {
                  scale: [1, 1.15, 1, 0.95, 1],
                  opacity: 1,
                  transition: { duration: 0.6 }
                } : {}}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded border-2 ${phase < 6 ? 'border-white/50 bg-white/10' : 'border-white/30 bg-white/5'}`}
              >
                <Package size={16} className="text-white/80" />
                <span className="text-[9px] font-mono tracking-wider text-white/80">
                  {phase < 6 ? 'RUNNING' : 'STOPPED'}
                </span>
              </motion.div>
            </motion.div>
          </div>
        )}

        {phase >= 3 && (
          <div className="flex items-start gap-2">
            <span className="text-white/50 shrink-0 text-[10px]">{'>>>'} </span>
            <div className="flex-1">
              {phase === 3 && !c2 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70" />}
              {c2 && <span className="text-white/90">{c2}</span>}
            </div>
          </div>
        )}

        {phase >= 4 && (
          <div className={`grid grid-cols-2 gap-x-4 gap-y-0.5 text-[10px] ml-4 ${phase >= 6 ? 'text-white/50' : 'text-white/70'}`}>
            <span>{'>>>'} CPU: <span className="text-white/90">2.34%</span></span>
            <span>{'>>>'} MEM: <span className="text-white/90">64.2 MB / 512 MB</span></span>
            <span>{'>>>'} NET: <span className="text-white/90">1.2 KB / 0.8 KB</span></span>
            <span>{'>>>'} PIDs: <span className="text-white/90">12</span></span>
          </div>
        )}

        {phase >= 5 && (
          <div className="flex items-start gap-2">
            <span className="text-white/50 shrink-0 text-[10px]">{'>>>'} </span>
            <div className="flex-1">
              {phase === 5 && !c3 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70" />}
              {c3 && <span className="text-white/90">{c3}</span>}
            </div>
          </div>
        )}

        {phase >= 6 && (
          <div className="text-white/60 text-[10px]">{'>>>'} Container stopped — exit code 0</div>
        )}
      </div>
    </div>
  );
};

const RustyChainDemo = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(0);
  const [c1, setC1] = useState('');
  const [c2, setC2] = useState('');
  const [c3, setC3] = useState('');
  const [c4, setC4] = useState('');

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  const cmd = 'cargo add rustychain --git https://github.com/JeanVydes/rustychain --branch dev --features "full"';

  const dep = `[dependencies]
rustychain = { git = "...", branch = "dev", features = ["full"] }`;

  const code = `use rustychain::{LLM, LLMProvider};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error + Send + Sync>> {
    let llm = LLM::builder()
        .set_authorization("***")
        .set_model("gemini-2.5-flash")
        .set_provider(LLMProvider::Google)
        .set_system_prompt("You are a helpful assistant.")
        .build()?;

    let response = llm
        .inference("Hello, how are you?")
        .generate()
        .await?;

    println!("{}", response.content.text.unwrap_or_default());

    Ok(())
}`;

  const responseText = `Hello! I'm doing great, thanks for asking.
I'm a helpful AI assistant powered by RustyChain.

I can help you with:
  • Code generation & review
  • Natural language processing
  • Multi-step chain reasoning
  • Tool orchestration & function calls

How can I assist you today?`;

  useEffect(() => {
    if (!started) return;
    if (phase === 0) {
      let i = 0;
      const t = setInterval(() => {
        i++; setC1(cmd.slice(0, i));
        if (i >= cmd.length) { clearInterval(t); setTimeout(() => setPhase(1), 400); }
      }, 16);
      return () => clearInterval(t);
    }
    if (phase === 1) {
      let i = 0;
      const t = setInterval(() => {
        i++; setC2(dep.slice(0, i));
        if (i >= dep.length) { clearInterval(t); setTimeout(() => setPhase(2), 500); }
      }, 14);
      return () => clearInterval(t);
    }
    if (phase === 2) {
      let i = 0;
      const t = setInterval(() => {
        i++; setC3(code.slice(0, i));
        if (i >= code.length) { clearInterval(t); setTimeout(() => setPhase(3), 700); }
      }, 12);
      return () => clearInterval(t);
    }
    if (phase === 3) {
      let i = 0;
      const t = setInterval(() => {
        i++; setC4(responseText.slice(0, i));
        if (i >= responseText.length) clearInterval(t);
      }, 10);
      return () => clearInterval(t);
    }
  }, [phase, started]);

  return (
    <div ref={ref} className="font-mono text-[11px] md:text-[12px] leading-relaxed overflow-y-auto">
      {/* Line 1: cargo add */}
      <div className="mb-1">
        <span className="text-white/50 text-[10px]">$ </span>
        <span className="text-white/60">{c1}</span>
        {phase === 0 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70 ml-0.5 align-middle" />}
      </div>

      {/* Line 2: dependency block */}
      {phase >= 1 && (
        <div className="mb-1">
          <div className="text-white/70 text-[10px]">{'>>>'} Added rustychain v0.1.0 (dev)</div>
          <pre className="text-[10px] text-white/60 leading-relaxed border-l-2 border-white/20 pl-2 mt-0.5">
            <code>{c2}</code>
            {phase === 1 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70 ml-0.5 align-middle" />}
          </pre>
        </div>
      )}

      {/* Line 3: Rust code */}
      {phase >= 2 && (
        <div className="mb-0.5">
          <div className="text-white/70 text-[10px]">{'>>>'} Inference example:</div>
          <pre className="text-[10px] md:text-[11px] text-white/60 leading-relaxed border-l-2 border-white/20 pl-2 mt-0.5">
            <code>{c3}</code>
            {phase === 2 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70 ml-0.5 align-middle" />}
          </pre>
        </div>
      )}

      {/* Line 4: LLM response */}
      {phase >= 3 && (
        <div className="mt-1 border-t border-white/10 pt-1">
          <div className="text-white/70 text-[10px]">{'>>>'} Response:</div>
          <pre className="text-[10px] md:text-[11px] text-white/60 leading-relaxed border-l-2 border-white/20 pl-2 mt-0.5">
            <code>{c4}</code>
            {phase === 3 && c4.length < responseText.length && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70 ml-0.5 align-middle" />}
          </pre>
          {c4.length >= responseText.length && (
            <div className="text-white/40 text-[9px] mt-0.5">{'>>>'} {responseText.length} chars · 1.2s</div>
          )}
        </div>
      )}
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
    { user: 'member', name: 'Jake', text: '!help' },
    { user: 'bot', name: 'Bot', text: 'Available: `!warn`, `!mute`, `!automod`, `!dashboard`, `!purge`' },
    { user: 'member', name: 'Jake', text: '!warn @newbie advertising in #general' },
    { user: 'bot', name: 'Bot', text: '✅ Case #0421 — @newbie warned (advertising). 3/3 strikes → auto-mute.' },
    { user: 'member', name: 'Sara', text: '!dashboard stats' },
    { user: 'bot', name: 'Bot', text: '📊 **24h stats**\nMsgs: 1,247 · Warns: 14 · Mutes: 3\nAutoMod: 4 rules · Active users: 89' },
    { user: 'member', name: 'Jake', text: '!automod enable profanity-filter' },
    { user: 'bot', name: 'Bot', text: "✅ AutoMod enabled. Filtering: profanity, spam, invite links." },
    { user: 'member', name: 'Sara', text: '!mute @spammer 6h' },
    { user: 'bot', name: 'Bot', text: '🔇 @spammer muted (6h). Reason: spam — repeated links.' },
    { user: 'member', name: 'Jake', text: '!dashboard alerts' },
    { user: 'bot', name: 'Bot', text: '🔔 **Active alerts:**\n- Raid detection: OK\n- Rate limit: 12 req/s (ok)\n- Verification: Enabled' },
  ];

  useEffect(() => {
    if (!started || phase === 99) return;
    if (phase === 0) {
      const t = setTimeout(() => setPhase(1), 600);
      return () => clearTimeout(t);
    }
    if (phase > 0 && phase <= chatLines.length) {
      const i = phase - 1;
      const t = setTimeout(() => {
        setMessages(prev => [...prev, `${chatLines[i].user}|${chatLines[i].name}|${chatLines[i].text}`]);
        if (phase >= chatLines.length) setPhase(99);
        else setPhase(phase + 1);
      }, chatLines[i].user === 'bot' ? 1200 : 800);
      return () => clearTimeout(t);
    }
  }, [phase, started]);

  return (
    <div ref={ref} className="h-full bg-[#2B2D31] text-[#DBDEE1] flex flex-col overflow-hidden">
      {/* Discord channel header */}
      <div className="shrink-0 flex items-center gap-1.5 px-3 py-2 border-b border-[#1E1F22] bg-[#313338]">
        <span className="text-[#F2F3F5] font-semibold text-[12px]">⌗</span>
        <span className="text-[#F2F3F5] font-semibold text-[12px]">bot-dashboard</span>
        <span className="text-[#949BA4] text-[10px] ml-auto">36 online</span>
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-2 md:p-3 space-y-1">
        {phase === 0 && (
          <div className="h-full flex items-center justify-center">
            <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-[#DBDEE1]" />
          </div>
        )}
        {messages.map((msg, mi) => {
          const [type, name, ...textParts] = msg.split('|');
          const text = textParts.join('|');
          const isBot = type === 'bot';
          return (
            <motion.div
              key={mi}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex items-start gap-2 px-1 py-1 rounded hover:bg-white/5 transition-colors ${isBot ? 'bg-[#2B2D31]' : ''}`}
            >
              <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-[9px] font-bold uppercase ${isBot ? 'bg-[#5865F2] text-white' : 'bg-[#4E5058] text-[#DBDEE1]'}`}>
                {isBot ? 'B' : name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className={`text-[11px] font-medium ${isBot ? 'text-[#5865F2]' : 'text-white'}`}>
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
          <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-[#DBDEE1] ml-0.5 align-middle" />
        )}
      </div>
      {/* Chat input bar */}
      <div className="shrink-0 px-3 py-2 border-t border-[#1E1F22] bg-[#313338]">
        <div className="flex items-center gap-2 bg-[#383A40] rounded-lg px-3 py-1.5">
          <span className="text-[#949BA4] text-[10px]">Message #bot-dashboard</span>
          <div className="flex-1" />
          <div className="w-4 h-4 rounded-full bg-[#949BA4]/30" />
        </div>
      </div>
    </div>
  );
};

const AyurvedaResults = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(0);
  const [epoch, setEpoch] = useState(0);
  const [loss, setLoss] = useState(0.89);
  const [acc, setAcc] = useState(0.32);
  const [d1, setD1] = useState<number[]>([]);
  const [d2, setD2] = useState<number[]>([]);
  const [out, setOut] = useState<number[]>([0.33, 0.33, 0.34]);

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  // 10 epochs with decaying loss / rising acc
  const epochData = Array.from({ length: 10 }, (_, i) => {
    const p = (i + 1) / 10;
    return {
      loss: Number((0.89 * Math.exp(-3.5 * p) + 0.15 + (Math.random() - 0.5) * 0.02).toFixed(4)),
      acc: Number((0.82 * (1 - Math.exp(-4.5 * p)) + 0.18 + (Math.random() - 0.5) * 0.015).toFixed(4)),
    };
  });

  // Target weights after convergence
  const t1 = [0.87, 0.34, 0.12, 0.56, 0.91, 0.23, 0.78, 0.44, 0.62, 0.31, 0.75, 0.18, 0.53, 0.67, 0.29, 0.84];
  const t2 = [0.56, 0.78, 0.12, 0.93, 0.34, 0.61, 0.45, 0.72];
  const t3 = [0.782, 0.121, 0.097];

  // Phase progression
  useEffect(() => {
    if (!started) return;
    if (phase === 0) { const t = setTimeout(() => setPhase(1), 800); return () => clearTimeout(t); }
  }, [phase, started]);

  // Simultaneous training + weight updates — 10 epochs × 100ms
  useEffect(() => {
    if (!started || phase !== 1 || epoch >= 10) return;
    const t = setTimeout(() => {
      const i = epoch;
      setEpoch(i + 1);
      setLoss(epochData[i].loss);
      setAcc(epochData[i].acc);

      // Weights converge as training progresses
      const p = (i + 1) / 10;
      const ease = 1 - Math.pow(1 - p, 1.8);
      const jitter = 1 - p * 0.7;

      setD1(t1.map(v => Number((v * ease + 0.3 * (1 - ease) + (Math.random() - 0.5) * 0.08 * jitter).toFixed(3))));
      setD2(t2.map(v => Number((v * ease + 0.3 * (1 - ease) + (Math.random() - 0.5) * 0.08 * jitter).toFixed(3))));
      setOut(t3.map((v, vi) => {
        const raw = v * ease + (0.33 + (Math.random() - 0.5) * 0.12) * (1 - ease);
        return Number(Math.max(0.001, raw).toFixed(3));
      }));
    }, 100);
    return () => clearTimeout(t);
  }, [started, phase, epoch]);

  const lr = epoch <= 3 ? '0.010' : epoch <= 7 ? '0.005' : '0.001';

  return (
    <div ref={ref} className="h-full flex flex-col p-3 md:p-4 overflow-hidden font-mono text-[9px] md:text-[10px] leading-[1.4]">
      {/* Architecture diagram — larger */}
      <div className="shrink-0 flex items-center justify-center gap-1 pb-3 border-b border-[#101A14]/10 mb-3">
        {[
          { label: 'INPUT', size: '300', color: '#5B8365' },
          { label: 'DENSE_1', size: '128', color: '#6B8F71' },
          { label: 'DENSE_2', size: '64', color: '#5B8F6B' },
          { label: 'OUTPUT', size: '3', color: '#4B7759' },
        ].map((l, i) => (
          <React.Fragment key={l.label}>
            {i > 0 && <span className="text-[#101A14]/20 text-[11px]">→</span>}
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.12 + 0.3, duration: 0.3, ease: 'backOut' }}
                className="w-12 md:w-16 h-7 md:h-9 rounded border-2 flex items-center justify-center"
                style={{ borderColor: l.color, backgroundColor: phase === 0 ? 'transparent' : `${l.color}20` }}
              >
                <span className="text-[7px] md:text-[8px] font-bold" style={{ color: l.color }}>{l.size}</span>
              </motion.div>
              <span className="text-[6px] md:text-[7px] mt-0.5 opacity-70">{l.label}</span>
            </div>
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1 min-h-0 overflow-hidden">
        {/* Training panel — bigger text */}
        <div className="flex flex-col overflow-hidden border-r border-[#101A14]/10 pr-3">
          <div className="shrink-0 text-[#4B7759] font-bold tracking-wider mb-2 text-[10px]">─── TRAINING ───</div>
          <div className="shrink-0 grid grid-cols-4 text-[8px] uppercase opacity-50 mb-1 pb-1 border-b border-[#101A14]/10">
            <span>Epoch</span><span>Loss</span><span>Acc</span><span>LR</span>
          </div>

          {/* Animated epoch row */}
          {phase >= 1 && (
            <div className="shrink-0 grid grid-cols-4 font-mono text-[11px] py-1.5 border-b border-[#101A14]/10">
              <span className="font-bold text-[#101A14]">{epoch < 10 ? `${epoch + 1}/10` : '10/10 ✓'}</span>
              <span className="text-[#4B7759] font-mono">{loss.toFixed(4)}</span>
              <span className="text-[#5B4F3A]">{(acc * 100).toFixed(1)}%</span>
              <span className="opacity-50">{lr}</span>
            </div>
          )}

          {/* Epoch history scroll */}
          <div className="flex-1 overflow-y-auto space-y-0.5 mt-1 text-[9px]">
            {Array.from({ length: Math.min(epoch, 10) }, (_, i) => {
              const d = epochData[i];
              if (!d) return null;
              const isLatest = i === epoch - 1;
              return (
                <div key={i} className={`grid grid-cols-4 ${isLatest ? 'text-[#101A14] font-bold' : 'opacity-50'}`}>
                  <span>#{i + 1}</span>
                  <span className="text-[#4B7759]">{d.loss.toFixed(4)}</span>
                  <span>{(d.acc * 100).toFixed(1)}%</span>
                  <span className="opacity-60">{i <= 2 ? '0.010' : i <= 6 ? '0.005' : '0.001'}</span>
                </div>
              );
            })}
          </div>

          {/* Progress bars — bigger */}
          {phase >= 1 && epoch > 0 && (
            <div className="shrink-0 space-y-1 mt-2 pt-2 border-t border-[#101A14]/10">
              <div className="flex items-center gap-2">
                <span className="text-[7px] uppercase opacity-50 w-6">loss</span>
                <div className="flex-1 h-2.5 bg-[#101A14]/8 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#4B7759] rounded-full"
                    initial={{ width: '100%' }}
                    animate={{ width: `${Math.max(5, (loss / 0.9) * 100)}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[7px] uppercase opacity-50 w-6">acc</span>
                <div className="flex-1 h-2.5 bg-[#101A14]/8 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#5B4F3A] rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: `${acc * 100}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              </div>
            </div>
          )}

          {epoch >= 10 && (
            <div className="shrink-0 mt-3 text-[11px] text-[#4B7759] font-bold border-t border-[#101A14]/10 pt-2">
              Best: MLP ~55% exact match · 0.73 F1-macro (multi-label)
            </div>
          )}
        </div>

        {/* Forward pass panel — larger */}
        <div className="flex flex-col overflow-hidden">
          <div className="shrink-0 text-[#4B7759] font-bold tracking-wider mb-2 text-[10px]">─── FORWARD PASS ───</div>

          {phase >= 1 && (
            <div className="flex-1 space-y-1.5 overflow-y-auto">
              <div>
                <span className="text-[8px] uppercase opacity-50">DENSE_1 (128) — ReLU</span>
                <div className="text-[9px] font-mono leading-[1.4] opacity-90 bg-[#101A14]/5 rounded p-1.5 mt-0.5">
                  [{d1.slice(0, 6).join(', ')}{d1.length > 6 ? ', ...' : ''}]
                </div>
              </div>
              <div>
                <span className="text-[8px] uppercase opacity-50">DENSE_2 (64) — tanh</span>
                <div className="text-[9px] font-mono leading-[1.4] opacity-90 bg-[#101A14]/5 rounded p-1.5 mt-0.5">
                  [{d2.slice(0, 6).join(', ')}{d2.length > 6 ? ', ...' : ''}]
                </div>
              </div>
              <div className="border-t border-[#101A14]/10 pt-2 mt-2">
                <span className="text-[8px] uppercase opacity-50">OUTPUT (3) — softmax</span>
                <div className="flex items-end justify-center gap-5 mt-2 h-20">
                  {[
                    { label: 'V', value: out[0] ?? 0, color: '#4B7759' },
                    { label: 'P', value: out[1] ?? 0, color: '#5B4F3A' },
                    { label: 'K', value: out[2] ?? 0, color: '#2F4F2F' },
                  ].map(({ label, value, color }) => {
                    const barH = Math.max(10, value * 80);
                    const isPredicted = epoch >= 10 && value >= 0.5;
                    return (
                      <div key={label} className="flex flex-col items-center gap-1">
                        <motion.span
                          animate={isPredicted ? { scale: [1, 1.2, 1], opacity: 1 } : { opacity: 0.7 }}
                          transition={{ repeat: isPredicted ? Infinity : 0, duration: 1.5, repeatDelay: 0.5 }}
                          className="text-[12px] font-bold"
                          style={{ color }}
                        >
                          {label}
                        </motion.span>
                        <motion.div
                          className="w-5 rounded-sm"
                          style={{ backgroundColor: color, height: barH }}
                          animate={{ height: barH }}
                          transition={{ duration: 0.15 }}
                        />
                        <span className="text-[7px] opacity-60">{(value * 100).toFixed(1)}%</span>
                      </div>
                    );
                  })}
                </div>
                {epoch >= 10 && (
                  <div className="text-[9px] text-[#4B7759] font-bold text-center mt-1">
                    ← VATA ({((out[0] ?? 0) * 100).toFixed(1)}%)
                  </div>
                )}
              </div>
            </div>
          )}

          {phase < 1 && (
            <div className="flex-1 flex items-center justify-center opacity-30 text-[9px]">
              Initializing network...
            </div>
          )}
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
  const [c1, setC1] = useState('');
  const [c2, setC2] = useState('');
  const [subs, setSubs] = useState(0);
  const [conns, setConns] = useState<string[]>([]);

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  const cmd = 'cargo add axum tokio serde diesel redis mongodb';
  const msg = 'git clone https://github.com/JeanVydes/subscription-based-api';

  useEffect(() => {
    if (!started) return;
    if (phase === 0) {
      let i = 0;
      const t = setInterval(() => {
        i++; setC1(cmd.slice(0, i));
        if (i >= cmd.length) { clearInterval(t); setTimeout(() => setPhase(1), 300); }
      }, 18);
      return () => clearInterval(t);
    }
    if (phase === 1) {
      let i = 0;
      const t = setInterval(() => {
        i++; setC2(msg.slice(0, i));
        if (i >= msg.length) { clearInterval(t); setTimeout(() => setPhase(2), 500); }
      }, 14);
      return () => clearInterval(t);
    }
    if (phase === 2 && subs < 1847) {
      const t = setTimeout(() => setSubs(prev => Math.min(prev + Math.floor(Math.random() * 7) + 2, 1847)), 80);
      return () => clearTimeout(t);
    }
    if (phase === 2 && subs >= 1847) { const t = setTimeout(() => setPhase(3), 400); return () => clearTimeout(t); }
    if (phase === 3 && conns.length < 12) {
      const t = setTimeout(() => {
        const id = `client_${Math.random().toString(36).substring(2, 7)}`;
        setConns(prev => [...prev, `[${String(conns.length + 1).padStart(2, '0')}:02:1${conns.length}] ${id} → subscribed ✓`]);
      }, 250);
      return () => clearTimeout(t);
    }
  }, [phase, started, subs, conns.length]);

  return (
    <div ref={ref} className="h-full bg-[#0D1117] text-[#E6EDF3] p-4 md:p-5 font-mono text-[12px] leading-relaxed overflow-hidden flex flex-col">
      <div className="flex items-center gap-2 mb-3 shrink-0 border-b border-white/10 pb-2">
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="text-[10px] opacity-40 ml-2 tracking-widest">SUBSCRIPTION API — setup</span>
      </div>
      <div className="flex-1 overflow-y-auto space-y-1.5">
        <div className="text-white/50 text-[10px]">$ {c1}{phase === 0 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70 ml-0.5 align-middle" />}</div>
        {phase >= 1 && <div className="text-white/50 text-[10px]">$ {c2}{phase === 1 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70 ml-0.5 align-middle" />}</div>}
        {phase >= 2 && <div className="text-white/70 text-[10px]">{'>>>'} Cloning into 'subscription-based-api'... done.</div>}
        {phase >= 2 && (
          <div className="border border-white/10 rounded p-2 space-y-1 mt-1">
            <div className="text-white/50 text-[9px] uppercase tracking-wider">─── SUBSCRIPTIONS ───</div>
            <div className="grid grid-cols-2 gap-1 text-[10px]">
              <span className="text-white/60">Users subscribed:</span>
              <span className="text-white/90 text-right tabular-nums">{subs.toLocaleString()}</span>
              <span className="text-white/60">Active connections:</span>
              <span className="text-white/90 text-right tabular-nums">{Math.floor(subs * 0.12)}</span>
              <span className="text-white/60">Revenue:</span>
              <span className="text-white/90 text-right tabular-nums">${(subs * 9.99).toLocaleString()}/mo</span>
            </div>
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div className="h-full bg-white/40 rounded-full" initial={{ width: '0%' }} animate={{ width: `${(subs / 1847) * 100}%` }} transition={{ duration: 0.3 }} />
            </div>
          </div>
        )}
        {phase >= 3 && (
          <div className="border border-white/10 rounded p-2 space-y-0.5 mt-1">
            <div className="text-white/50 text-[9px] uppercase tracking-wider">─── CLIENTS CONNECTING ───</div>
            {conns.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} className="text-[10px] text-white/70">{c}</motion.div>
            ))}
            {conns.length < 12 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70 align-middle" />}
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
  const [c1, setC1] = useState('');
  const [remaining, setRemaining] = useState(100);
  const [reqs, setReqs] = useState<{ ip: string; status: number; rem: number }[]>([]);

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  const cmd = 'cargo add nervio-limiter';

  useEffect(() => {
    if (!started) return;
    if (phase === 0) {
      let i = 0;
      const t = setInterval(() => {
        i++; setC1(cmd.slice(0, i));
        if (i >= cmd.length) { clearInterval(t); setTimeout(() => setPhase(1), 500); }
      }, 20);
      return () => clearInterval(t);
    }
    if (phase === 1 && remaining > 0) {
      const t = setTimeout(() => {
        setRemaining(prev => Math.max(0, prev - Math.floor(Math.random() * 4) - 1));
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
        setReqs(prev => [...prev, {
          ip,
          status: limited ? 429 : 200,
          rem: limited ? 0 : Math.max(0, remaining - 1),
        }]);
      }, 180);
      return () => clearTimeout(t);
    }
  }, [phase, started, remaining, reqs.length]);

  return (
    <div ref={ref} className="h-full bg-[#0D1117] text-[#E6EDF3] p-4 md:p-5 font-mono text-[12px] leading-relaxed overflow-hidden flex flex-col">
      <div className="flex items-center gap-2 mb-3 shrink-0 border-b border-white/10 pb-2">
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="text-[10px] opacity-40 ml-2 tracking-widest">NERVIO LIMITER — rate limit</span>
      </div>
      <div className="flex-1 overflow-y-auto space-y-1.5">
        <div className="text-white/50 text-[10px]">$ {c1}{phase === 0 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70 ml-0.5 align-middle" />}</div>
        {phase >= 1 && <div className="text-white/70 text-[10px]">{'>>>'} Added nervio-limiter v0.1.0</div>}
        {phase >= 1 && (
          <div className="border border-white/10 rounded p-2 space-y-1 mt-1">
            <div className="text-white/50 text-[9px] uppercase tracking-wider">─── RATE LIMIT: api_global ───</div>
            <div className="grid grid-cols-2 gap-1 text-[10px]">
              <span className="text-white/60">Limit:</span>
              <span className="text-white/90 text-right tabular-nums">100 req/min</span>
              <span className="text-white/60">Remaining:</span>
              <span className="text-right tabular-nums" style={{ color: remaining > 20 ? '#E6EDF3' : remaining > 0 ? '#E6EDF3' : '#FF5F56' }}>{remaining}</span>
              <span className="text-white/60">Reset:</span>
              <span className="text-white/90 text-right tabular-nums">{Math.floor(Date.now() / 1000) + 3600}</span>
            </div>
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div className="h-full bg-white/40 rounded-full" initial={{ width: '100%' }} animate={{ width: `${remaining}%` }} transition={{ duration: 0.2 }} />
            </div>
          </div>
        )}
        {phase >= 2 && (
          <div className="border border-white/10 rounded p-2 space-y-0.5 mt-1">
            <div className="text-white/50 text-[9px] uppercase tracking-wider">─── REQUESTS ───</div>
            <div className="space-y-0.5">
              {reqs.map((r, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} className="text-[10px] flex gap-2">
                  <span className="text-white/40">{r.ip}</span>
                  <span className={r.status === 200 ? 'text-white/80' : 'text-[#FF5F56]'}>{r.status}</span>
                  <span className="text-white/40">({r.rem} remaining)</span>
                </motion.div>
              ))}
              {reqs.length < 14 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }} className="inline-block w-[2px] h-[1em] bg-white/70 align-middle" />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const TalentCarousel = () => {
  const [slide, setSlide] = useState(0);
  const images = [
    { src: "/talent_profile.png", caption: "01 // Talent Discovery Interface — RL rank model" },
    { src: "/talent_companyprofile.png", caption: "02 // Org Onboarding Flow — multi-tenant auth" },
    { src: "/talent_buildyourdreamteam.png", caption: "03 // Acquisition Landing — conversion-optimised" },
  ];

  useEffect(() => {
    const t = setInterval(() => setSlide(prev => (prev + 1) % images.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="md:hidden flex flex-col h-full">
      <div className="relative flex-1 overflow-hidden">
        {images.map((img, i) => (
          <div
            key={img.caption}
            className="absolute inset-0 transition-all duration-500"
            style={{ opacity: i === slide ? 1 : 0, transform: `translateX(${(i - slide) * 100}%)` }}
          >
            <img src={img.src} alt={img.caption} className="w-full h-full object-cover grayscale" />
            <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-[#14141E]/60 to-transparent pointer-events-none">
              <span className="font-mono text-[10px] uppercase text-white/90">{img.caption}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Dots */}
      <div className="shrink-0 flex justify-center gap-2 py-2 border-t border-current/20">
        {images.map((_, i) => (
          <button key={i} onClick={() => setSlide(i)} className={`w-1.5 h-1.5 rounded-full transition-all ${i === slide ? 'bg-[#14141E] w-4' : 'bg-[#14141E]/30'}`} />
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

  const cx = String(Math.max(0, Math.round(cursor.x))).padStart(4, '0');
  const cy = String(Math.max(0, Math.round(cursor.y))).padStart(4, '0');

  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } }
  };

  // Fixed row heights — title cell gets the remainder so it can never overflow
  // Layout formula: 52 (topbar) + 52 (CTA) + 2×104 (stats) = 312px fixed
  // Title cell = calc(100vh - 312px - 52px topbar) = flex-1 with overflow-hidden
  const STATS_H = "h-[104px]";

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
          initial="hidden" animate="visible" variants={fadeUp}
          className="grid grid-cols-2 md:grid-cols-4 border-b border-current/20 w-full h-[52px] shrink-0"
        >
          <div className="p-3 border-r border-current/20 font-mono text-[10px] uppercase tracking-widest flex items-center">FIG. 1 // PORTFOLIO</div>
          <div className="p-3 md:border-r border-current/20 font-mono text-[10px] uppercase tracking-widest opacity-40 flex items-center justify-end md:justify-start">+</div>
          <div className="hidden md:flex p-3 border-r border-current/20 font-mono text-[10px] uppercase opacity-40 items-center justify-center">+</div>
          <div className="hidden md:flex p-3 font-mono text-[10px] uppercase items-center justify-end gap-1 tabular-nums">
            <span className="opacity-40">X:</span><span className="w-[4ch] text-right opacity-80">{cx}</span>
            <span className="opacity-40 ml-2">Y:</span><span className="w-[4ch] text-right opacity-80">{cy}</span>
          </div>
        </motion.div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-0 overflow-hidden">
          <div className="hidden md:flex col-span-1 border-r border-current/20 items-center justify-center shrink-0">
            <span className="font-mono text-[10px] opacity-20">+</span>
          </div>
          <div className="col-span-1 md:col-span-10 grid grid-rows-[1fr_auto] border-r border-current/20 min-h-0 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.3 }}
              className="p-8 md:p-16 flex flex-col justify-end border-b border-current/20 overflow-hidden"
            >
              <h1 className="text-[22vw] md:text-[12vw] leading-[0.8] font-bold tracking-tighter uppercase">
                Jean<br />Vides
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.3, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 shrink-0"
            >
              <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-current/20 flex flex-col justify-center">
                <p className="font-sans text-xl md:text-3xl font-light leading-tight">
                  Backend Engineer & Creative Designer.
                </p>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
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
        <AnimatedSection bg="#EDE7DA" text="#1C1710" className="border-t border-current/10">
          <TopBar left="FIG. 2 // 001" center="COFFEE BRAND" right="◌ IN DEV" />
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
            <div className="border-b md:border-b-0 md:border-r border-current/20 p-4 md:p-6 flex flex-col overflow-hidden">
              <div className="relative flex-1 overflow-hidden border border-current/10 min-h-0">
                <span className="absolute top-2 left-2 font-mono text-[10px] text-white mix-blend-difference z-10">+</span>
                <span className="absolute top-2 right-2 font-mono text-[10px] text-white mix-blend-difference z-10">+</span>
                <span className="absolute bottom-2 left-2 font-mono text-[10px] text-white mix-blend-difference z-10">+</span>
                <span className="absolute bottom-2 right-2 font-mono text-[10px] text-white mix-blend-difference z-10">+</span>
                <img src="/coffe_mockup.png" alt="Taminaka Coffee" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                <div className="absolute bottom-4 left-4 bg-[#1C1710]/80 text-[#EDE7DA] font-mono text-[10px] uppercase px-3 py-1.5 backdrop-blur-sm">
                  <Coffee size={10} className="inline mr-1.5 mb-0.5" />IN DEVELOPMENT
                </div>
              </div>
            </div>
            <div className="grid grid-rows-[1fr_auto] overflow-hidden">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.4 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="p-8 md:p-12 flex flex-col justify-center border-b border-current/20 overflow-hidden">
                <p className="font-mono text-[10px] uppercase opacity-50 mb-3 tracking-widest">Taminaka / Coffee</p>
                <h3 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter uppercase leading-[0.85] break-words">Taminaka<br />Coffee</h3>
                <p className="mt-4 font-mono text-xs uppercase opacity-60 leading-relaxed max-w-xs">Specialty Colombian coffee brand. In development.</p>
              </motion.div>
              <div className="shrink-0">
                <div className="grid grid-cols-2">
                  <div className={`p-5 md:p-6 border-r border-current/20 border-b border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}>
                    <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">STATUS</span>
                    <span className="text-lg md:text-2xl font-light leading-tight">In<br />Development</span>
                  </div>
                  <div className={`p-5 md:p-6 border-b border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}>
                    <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">ORIGIN</span>
                    <span className="text-lg md:text-2xl font-light leading-tight">Colombia</span>
                  </div>
                </div>
                <CTARow />
              </div>
            </div>
          </div>
        </AnimatedSection>
      )}


      <AnimatedSection bg="#0D1117" text="#E6EDF3" className="border-t border-current/10">
        <TopBar left="FIG. 3 // 002" center="AI & AGENTS" right="● PURE RUST" />

        <div className="flex-1 grid grid-rows-[1fr_auto] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#30363D] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#30363D] overflow-hidden"
            >
              <h3 className="text-5xl md:text-7xl lg:text-[8vw] font-bold tracking-tighter uppercase leading-[0.82] break-words">
                Rusty<br />Chain
              </h3>
              <p className="mt-5 font-mono text-[10px] uppercase opacity-40 tracking-widest max-w-sm leading-relaxed">
                High-performance, type-safe Rust library for LLM-powered applications, chains, and agents. 14 providers, 25+ built-in tools, native & non-native function calling, custom schemas, streaming — one crate, zero boilerplate.
              </p>
            </motion.div>

            <div className="md:col-span-5 overflow-hidden bg-[#161B22]/80 flex flex-col">
              <div className="flex-1 p-4 md:p-5 font-mono text-[12px] leading-relaxed overflow-hidden">
                <div className="flex items-center gap-2 mb-3 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  <span className="text-[10px] opacity-40 ml-2 tracking-widest">rustychain — cargo add</span>
                </div>
                <RustyChainDemo />
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <div className="grid grid-cols-3">
              <div className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}>
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">TYPE</span>
                <span className="text-base md:text-xl font-light leading-tight">Rust Library</span>
              </div>
              <div className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}>
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">STACK</span>
                <span className="text-base md:text-xl font-light leading-tight">Rust</span>
              </div>
              <div className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}>
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">STATUS</span>
                <span className="text-base md:text-xl font-light leading-tight">Side<br />Project</span>
              </div>
            </div>
            <CTARow href="https://github.com/JeanVydes/rustychain" label="View on GitHub" />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection bg="#B8B8D0" text="#14141E" className="border-t border-current/10">
        <TopBar left="FIG. 3 // 003" center="PRODUCT" right="● ARCHIVED" />

        <div className="flex-1 grid grid-rows-[1fr_auto] overflow-hidden">
          {/* Image carousel (mobile) / triptych (desktop) */}
          <div className="relative flex-1 border-b border-current/20 overflow-hidden min-h-0">
            {/* Mobile carousel */}
            <TalentCarousel />
            {/* Desktop 3-col grid */}
            <div className="hidden md:grid md:grid-cols-3 h-full">
              {[
                { src: "/talent_profile.png", caption: "01 // Talent Discovery Interface — RL rank model" },
                { src: "/talent_companyprofile.png", caption: "02 // Org Onboarding Flow — multi-tenant auth" },
                { src: "/talent_buildyourdreamteam.png", caption: "03 // Acquisition Landing — conversion-optimised" },
              ].map((img, i) => (
                <div key={img.caption} className={`flex flex-col overflow-hidden ${i < 2 ? 'border-r border-current/20' : ''}`}>
                  <div className="flex-1 relative overflow-hidden min-h-0">
                    <img src={img.src} alt={img.caption} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                  </div>
                  <div className="shrink-0 p-3 font-mono text-[10px] uppercase opacity-60 border-t border-current/20">{img.caption}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Title + description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 md:p-10 flex flex-col justify-center border-b border-current/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-40 border border-current/30 px-3 py-1 rounded-sm">v2.0 // Legacy</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-40 px-3 py-1 border border-current/30 rounded-sm">Microservices</span>
            </div>
            <h3 className="text-4xl md:text-6xl lg:text-[7vw] font-bold tracking-tighter uppercase leading-[0.85]">
              Talent<br />Platform
            </h3>
            <p className="mt-4 font-mono text-[11px] uppercase leading-relaxed max-w-xl opacity-70 tracking-wider">
              Multi-lateral, multi-tenant job board orchestration layer — a distributed talent marketplace engineered to arbitrage the top 1% of the global workforce. Built on a Rust-powered microservices mesh deployed across Cloudflare R2 edge infrastructure with PostgreSQL at its core.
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
              <div className={`p-5 md:p-6 border-r border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}>
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">ARCHITECTURE</span>
                <span className="text-lg md:text-xl font-light leading-tight">Distributed<br />Microservices</span>
              </div>
              <div className={`p-5 md:p-6 border-r border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}>
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">STACK</span>
                  <span className="text-lg md:text-xl font-light leading-tight">Rust / Preact<br />R2 · PostgreSQL</span>
              </div>
              <div className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}>
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">STATUS</span>
                <span className="text-lg md:text-xl font-light leading-tight">Archived<br />— Legacy</span>
              </div>
            </div>
            <CTARow label="Case Study ↓" />
          </div>
        </div>
      </AnimatedSection>




      <AnimatedSection bg="#0D1117" text="#E6EDF3" className="border-t border-current/10">
        <TopBar left="FIG. 5 // 006" center="DEVELOPER TOOLING" right="● ACTIVE" />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          {/* Left — terminal with live code */}
          <div className="border-b md:border-b-0 md:border-r border-[#30363D] overflow-hidden">
            <DockerFlow />
          </div>

          {/* Right — title + details */}
          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 md:p-10 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Package size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">Docker SDK</span>
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-[5.5vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Docker<br />Engine API
              </h3>
              <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed opacity-60 max-w-md tracking-wider">
                Rust crate that wraps the Docker Engine API — interact with containers, images, volumes, and networks directly from Rust code. Zero-cost abstractions over the Docker socket protocol.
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
                <div className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}>
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">TYPE</span>
                  <span className="text-lg md:text-xl font-light leading-tight">Rust Crate</span>
                </div>
                <div className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}>
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">VERSION</span>
                  <span className="text-lg md:text-xl font-light leading-tight">v0.1.5</span>
                </div>
              </div>
              <CTARow href="https://github.com/JeanVydes/docker-engine-api-wrapper" label="View on GitHub" />
            </div>
          </div>
        </div>
      </AnimatedSection>


      <AnimatedSection bg="#E6E0D4" text="#1A1714" className="border-t border-current/10">
        <TopBar left="FIG. 6 // 004" center="EDUCATION" right="● ACTIVE" />

        <div className="flex-1 grid grid-rows-[1fr_auto] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-8 p-8 md:p-12 border-b md:border-b-0 md:border-r border-current/20 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <BookOpen size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">Educational Leadership</span>
              </div>
              <h3 className="text-4xl md:text-6xl lg:text-[6.5vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Data<br />Structures<br />Course
              </h3>
              <p className="mt-5 font-mono text-xs uppercase opacity-60 leading-relaxed max-w-sm">
                I designed and personally taught this open course at Universidad del Magdalena — guiding students through algorithms, data structures, and real code. Giving back to the community by making quality CS education accessible to everyone.
              </p>
            </motion.div>

            <div className="md:col-span-4 flex flex-col border-current/20 overflow-hidden">
              <div className="flex-1 p-6 md:p-8 flex flex-col justify-center items-center border-b border-current/20 relative overflow-hidden">
                <span className="absolute text-[18vw] md:text-[10vw] font-bold opacity-[0.05] tracking-tighter leading-none select-none">200</span>
                <span className="font-mono text-[10px] uppercase opacity-50 mb-2 tracking-widest">Students Taught</span>
                <span className="text-4xl md:text-6xl font-light">+200</span>
              </div>
              <div className="p-6 flex flex-col justify-center border-b border-current/20">
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest mb-1">Role</span>
                <span className="font-light text-lg">Instructor & Mentor</span>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <div className="grid grid-cols-2 border-t border-current/20">
              <div className={`p-5 md:p-6 border-r border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}>
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">LANGUAGES</span>
                <span className="text-xl md:text-3xl font-light">Java / Python / C++</span>
              </div>
              <div className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}>
                <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">FORMAT</span>
                <span className="text-xl md:text-3xl font-light">Open Source</span>
              </div>
            </div>
            <CTARow href="https://github.com/JeanVydes/curso-estructura-de-datos" label="View Course on GitHub" />
          </div>
        </div>
      </AnimatedSection>


      <AnimatedSection bg="#C8D4CC" text="#101A14" className="border-t border-current/10">
        <TopBar left="FIG. 7 // 005" center="AI & HEALTHCARE" right="○ ARCHIVED" />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          {/* Left — neural network mockup */}
          <div className="border-b md:border-b-0 md:border-r border-current/20 p-4 md:p-6 flex flex-col overflow-hidden">
            <div className="relative flex-1 overflow-hidden border border-current/10 min-h-0 bg-[#101A14]/5">
              <span className="absolute top-2 left-2 font-mono text-[10px] text-[#101A14] mix-blend-difference z-10">+</span>
              <span className="absolute top-2 right-2 font-mono text-[10px] text-[#101A14] mix-blend-difference z-10">+</span>
              <span className="absolute bottom-2 left-2 font-mono text-[10px] text-[#101A14] mix-blend-difference z-10">+</span>
              <span className="absolute bottom-2 right-2 font-mono text-[10px] text-[#101A14] mix-blend-difference z-10">+</span>
              <AyurvedaResults />
              <div className="absolute bottom-4 left-4 bg-[#101A14]/70 text-[#C8D4CC] font-mono text-[9px] uppercase px-3 py-1.5 backdrop-blur-sm flex items-center gap-2">
                <HeartPulse size={10} />MODEL COMPARISON · 5 MODELS
              </div>
            </div>
          </div>

          {/* Right — data sheet */}
          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 md:p-12 flex flex-col justify-center border-b border-current/20 overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <HeartPulse size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">Healthcare AI</span>
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-[5.5vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Ayurveda<br />Medicine<br />Models
              </h3>
              <p className="mt-5 font-mono text-xs uppercase opacity-60 leading-relaxed max-w-xs">
                Training AI models on Ayurvedic medicine datasets to classify symptoms and recommend treatments.
              </p>
            </motion.div>

            <div className="shrink-0">
              <div className="grid grid-cols-2 border-t border-current/20">
                <div className={`p-5 md:p-6 border-r border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}>
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">DOMAIN</span>
                  <span className="text-lg md:text-2xl font-light leading-tight">Ayurvedic<br />Medicine</span>
                </div>
                <div className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}>
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">BEST EXACT MATCH</span>
                  <span className="text-lg md:text-2xl font-light leading-tight">~55% exact · 0.73 F1<br />MLP multi-label</span>
                </div>
              </div>
              <CTARow href="https://github.com/JeanVydes/ayurveda-ai/blob/main/Ayurveda_Treatment_Type_Prediction_Model.ipynb" label="View Notebook on GitHub" />
            </div>
          </div>
        </div>
      </AnimatedSection>


      <AnimatedSection bg="#0D1117" text="#E6EDF3" className="border-t border-current/10">
        <TopBar left="FIG. 8 // 007" center="API TEMPLATE" right="● ACTIVE" />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="border-b md:border-b-0 md:border-r border-[#30363D] overflow-hidden">
            <SubscriptionAPIDemo />
          </div>

          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 md:p-10 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Package size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">Rust Backend</span>
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-[5.5vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Subscription<br />API Template
              </h3>
              <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed opacity-60 max-w-md tracking-wider">
                Start building your API with this complete template ready for production. Axum, databases, subscriptions, accounts with sessions, OAuth, and LemonSqueezy integration. Don't worry about boring stuff — just create.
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
                <div className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}>
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">STACK</span>
                  <span className="text-lg md:text-xl font-light leading-tight">Rust / Axum<br />Postgres · Redis</span>
                </div>
                <div className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}>
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">FEATURES</span>
                  <span className="text-lg md:text-xl font-light leading-tight">OAuth · Sessions<br />Subscriptions</span>
                </div>
              </div>
              <CTARow href="https://github.com/JeanVydes/subscription-based-api" label="View on GitHub" />
            </div>
          </div>
        </div>
      </AnimatedSection>


      <AnimatedSection bg="#0D1117" text="#E6EDF3" className="border-t border-current/10">
        <TopBar left="FIG. 9 // 008" center="RUST LIBRARY" right="● ACTIVE" />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="border-b md:border-b-0 md:border-r border-[#30363D] overflow-hidden">
            <NervioLimiterDemo />
          </div>

          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 md:p-10 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Package size={13} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">Rate Limiting</span>
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-[5.5vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Nervio<br />Limiter
              </h3>
              <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed opacity-60 max-w-md tracking-wider">
                The agnostic rate limiter for the modern and fast web. Middleware-ready for Actix Web and Axum. In-memory, Redis, or hybrid storage. Bucket-based with per-entity tracking — IP, global, or custom keys.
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
                <div className={`p-5 md:p-6 border-r border-[#30363D] flex flex-col justify-center gap-1 ${STATS_H}`}>
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">TYPE</span>
                  <span className="text-lg md:text-xl font-light leading-tight">Rust Library</span>
                </div>
                <div className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}>
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">STORAGE</span>
                  <span className="text-lg md:text-xl font-light leading-tight">InMemory · Redis<br />Hybrid</span>
                </div>
              </div>
              <CTARow href="https://github.com/JeanVydes/nervio-limiter" label="View on GitHub" />
            </div>
          </div>
        </div>
      </AnimatedSection>


      <AnimatedSection bg="#D6D8E2" text="#14141C" className="border-t border-current/10">
        <TopBar left="FIG. 9 // 009" center="DEVELOPER TOOLING" right="◌ LEGACY" />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="grid grid-rows-[1fr_auto] border-b md:border-b-0 md:border-r border-current/20 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 md:p-12 flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Bot size={14} className="opacity-40" />
                <span className="font-mono text-[10px] uppercase opacity-40 tracking-widest">Discord Automation</span>
              </div>
              <h3 className="text-4xl md:text-6xl lg:text-[6vw] font-bold tracking-tighter uppercase leading-[0.85] break-words">
                Bot &<br />Dashboard
              </h3>
              <p className="mt-5 font-mono text-xs uppercase opacity-60 leading-relaxed max-w-xs">
                Legacy production-proven Discord bot & dashboard template. Adopted by OSS teams, deployed across 2.5K+ servers, powering 100+ bot instances. Built with EJS and Node.js — simple, effective, battle-tested.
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
                <div className={`p-5 md:p-6 border-r border-current/20 flex flex-col justify-center gap-1 ${STATS_H}`}>
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">STARS</span>
                  <span className="text-xl md:text-3xl font-light">~100</span>
                </div>
                <div className={`p-5 md:p-6 flex flex-col justify-center gap-1 ${STATS_H}`}>
                  <span className="font-mono text-[9px] uppercase opacity-50 tracking-widest">ADOPTED BY</span>
                  <span className="text-xl md:text-3xl font-light">OSS<br />Projects</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-rows-[1fr_auto] overflow-hidden">
            <div className="relative overflow-hidden min-h-0 flex flex-col">
              <div className="absolute top-2 left-2 font-mono text-[10px] text-white mix-blend-difference z-10">+</div>
              <div className="absolute top-2 right-2 font-mono text-[10px] text-white mix-blend-difference z-10">+</div>
              <DiscordChatSimulation />
            </div>
            <CTARow href="https://github.com/JeanVydes/dashboard-discord-ejs" label="View on GitHub" />
          </div>
        </div>
      </AnimatedSection>


      <AnimatedSection bg="#111111" text="#F4F4F0" className="border-t border-current/10">
        <div className="grid grid-cols-2 border-b border-white/20 w-full h-[52px] shrink-0">
          <div className="p-3 border-r border-white/20 font-mono text-[10px] uppercase flex items-center">FIG. 10 // CONNECT</div>
          <div className="p-3 font-mono text-[10px] uppercase flex items-center justify-end opacity-50">[ STATUS: OPEN ]</div>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          {/* Left — headline */}
          <div className="p-8 md:p-16 border-b md:border-b-0 md:border-r border-white/20 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 font-mono text-[10px] opacity-20 hidden md:block">+</div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight uppercase mb-8 leading-[0.9]">
              Connect
            </h2>
            <p className="font-mono text-sm uppercase opacity-60 leading-relaxed max-w-sm">
              Reach out for collaborations, research discussions, or just to say hello. Every signal matters.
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

            <div className="grid grid-cols-2 h-[100px] md:h-[120px] shrink-0">
              {[
                { icon: <Github size={20} />, label: "Github", href: "https://github.com/JeanVydes" },
                { icon: <Linkedin size={20} />, label: "LinkedIn", href: "https://www.linkedin.com/in/jeanvydes/" },
              ].map(({ icon, label, href }, i) => (
                <a
                  key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className={`flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-colors group ${i < 1 ? 'border-r border-white/20' : ''}`}
                >
                  <span className="opacity-50 group-hover:opacity-100 group-hover:text-[#ff5a00] transition-all">{icon}</span>
                  <span className="font-mono text-[10px] uppercase opacity-40 group-hover:opacity-100">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 border-t border-white/20 w-full h-[52px] shrink-0">
          <div className="p-3 border-r border-white/20 font-mono text-[10px] uppercase flex items-center opacity-50">© 2026</div>
          <div className="p-3 font-mono text-[10px] uppercase flex items-center justify-end gap-2 opacity-50">
            <span className="w-1.5 h-1.5 bg-[#ff5a00] rounded-full animate-pulse" />CONNECT
          </div>
        </div>
      </AnimatedSection>
    </motion.div>
  );
}
