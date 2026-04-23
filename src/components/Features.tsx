import { useState, useEffect, useRef } from 'react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function Card1Artifact() {
  const [items, setItems] = useState([
    "Webhook Recebido → Processando",
    "Fluxo Orquestrado → 847ms",
    "Integração Concluída → Status: OK",
  ]);

  useEffect(() => {
    const int = setInterval(() => {
      setItems((prev) => {
        const copy = [...prev];
        const last = copy.pop()!;
        copy.unshift(last);
        return copy;
      });
    }, 3000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="relative h-32 w-full flex flex-col justify-center gap-2">
      {items.map((item, idx) => (
        <div
          key={item}
          className="absolute inset-x-0 mx-auto w-full transition-all duration-[500ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] bg-[rgba(197,206,219,0.04)] border border-[#1E2025] rounded-md px-3 py-2 flex items-center"
          style={{
            top: `${idx * 32}px`,
            zIndex: 10 - idx,
            opacity: idx === 0 ? 1 : idx === 1 ? 0.6 : 0.3,
            transform: `scale(${1 - idx * 0.05}) translateY(${idx === 0 ? 0 : 0}px)`,
          }}
        >
          <span className="font-mono text-[11px] text-[#9AA3B1]">{item}</span>
        </div>
      ))}
    </div>
  );
}

function Card2Artifact() {
  const logs = [
    "→ Agente inicializado. Lendo fila de tarefas...",
    "→ 342 registros processados. Erros: 0",
    "→ Relatório gerado. Enviando para dashboard...",
    "→ Ciclo completo. Tempo: 1.2s. Aguardando próximo trigger..."
  ];
  
  const [logIndex, setLogIndex] = useState(0);
  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentFullText = logs[logIndex];
    if (isTyping) {
      if (text.length < currentFullText.length) {
        const timeout = setTimeout(() => {
          setText(currentFullText.slice(0, text.length + 1));
        }, 30);
        return () => clearTimeout(timeout);
      } else {
        setIsTyping(false);
        const timeout = setTimeout(() => {
          setLogIndex((i) => (i + 1) % logs.length);
          setText("");
          setIsTyping(true);
        }, 2000);
        return () => clearTimeout(timeout);
      }
    }
  }, [text, isTyping, logIndex]);

  return (
    <div className="h-32 w-full flex flex-col justify-between">
      <div className="text-[#9AA3B1] font-mono text-[11px] leading-relaxed">
        {text}<span className="inline-block w-2 bg-transparent border-r-2 border-[#C5CEDB] ml-1 animate-[blink_1s_step-end_infinite]">&nbsp;</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-[#28CA41] animate-[pulseNode_2s_infinite]"></div>
        <span className="font-mono text-[10px] text-[#9AA3B1]">AGENTE ATIVO</span>
      </div>
    </div>
  );
}

function Card3Artifact() {
  const steps = [
    { side: "right", msg: "Qual o prazo para instalação?" },
    { side: "left", msg: "Nosso processo padrão leva 5 dias úteis após onboarding. Posso agendar uma reunião?" },
    { side: "right", msg: "Sim, pode ser segunda-feira." },
    { side: "left", msg: "Perfeito. Confirmado para segunda às 10h. ✓" }
  ];

  const [visibleCount, setVisibleCount] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (visibleCount < steps.length && !fading) {
      const timeout = setTimeout(() => {
        setVisibleCount(c => c + 1);
      }, 2000);
      return () => clearTimeout(timeout);
    } else if (visibleCount === steps.length && !fading) {
      const timeout = setTimeout(() => {
        setFading(true);
      }, 3000);
      return () => clearTimeout(timeout);
    } else if (fading) {
      const timeout = setTimeout(() => {
        setVisibleCount(0);
        setFading(false);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [visibleCount, fading]);

  return (
    <div className={cn("h-40 w-full bg-[#0A0D12] border border-[#1E2025] rounded-lg p-3 flex flex-col gap-2 overflow-hidden transition-opacity duration-500", fading ? "opacity-30" : "opacity-100")}>
      {steps.slice(0, visibleCount).map((step, i) => (
        <div key={i} className={cn("max-w-[80%] rounded-md p-2 text-xs font-sans animate-in fade-in slide-in-from-bottom-2", step.side === "right" ? "self-end bg-[#1E2025] text-[#DBE4F3]" : "self-start bg-[rgba(197,206,219,0.08)] border border-[#1E2025] text-[#9AA3B1]")}>
          {step.msg}
        </div>
      ))}
    </div>
  );
}

function useCounter(end: number, duration: number) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTimestamp: number;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return count;
}

function Card4Artifact() {
  const leads = useCounter(148, 2000);
  const qual = useCounter(89, 2000);
  const conv = useCounter(60, 2000);

  const [barsFilled, setBarsFilled] = useState(0);
  useEffect(() => {
    const int = setInterval(() => {
      setBarsFilled(prev => (prev < 7 ? prev + 1 : 7));
    }, 150);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="h-32 w-full flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col gap-1 px-2 py-1 bg-[rgba(197,206,219,0.04)] border border-[#1E2025] rounded-md">
          <span className="font-mono text-[9px] text-[#9AA3B1]">LEADS HOJE</span>
          <span className="font-mono text-[11px] text-[#DBE4F3]">{leads}</span>
        </div>
        <div className="flex flex-col gap-1 px-2 py-1 bg-[rgba(197,206,219,0.04)] border border-[#1E2025] rounded-md">
          <span className="font-mono text-[9px] text-[#9AA3B1]">QUALIFICADOS</span>
          <span className="font-mono text-[11px] text-[#DBE4F3]">{qual}</span>
        </div>
        <div className="flex flex-col gap-1 px-2 py-1 bg-[rgba(197,206,219,0.04)] border border-[#1E2025] rounded-md">
          <span className="font-mono text-[9px] text-[#9AA3B1]">CONV.</span>
          <span className="font-mono text-[11px] text-[#28CA41]">{conv}%</span>
        </div>
      </div>
      
      <div className="flex flex-col mt-4">
        <div className="flex items-end gap-1 h-12 w-full">
          {[20, 40, 30, 60, 50, 80, 100].map((h, i) => (
            <div key={i} className="flex-1 bg-[#C5CEDB] rounded-t-sm transition-all duration-300 ease-out" 
                 style={{ height: i < barsFilled ? `${h}%` : '0%', opacity: 0.3 + (i * 0.1) }} />
          ))}
        </div>
        <span className="font-mono text-[9px] text-[#9AA3B1] mt-2">CAPTAÇÕES — ÚLTIMOS 7 DIAS</span>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="soluções" className="py-24 bg-[#0A0D12] relative z-10 w-full min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="font-display font-bold text-[10px] text-[#9AA3B1] tracking-[0.2em] uppercase">SOLUÇÕES</span>
          <h2 className="font-display font-bold text-[32px] md:text-[48px] text-[#DBE4F3] leading-[1.1] mt-4 -tracking-[0.02em]">
            Quatro módulos. Uma operação completa.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#0F1217] border border-[#1E2025] hover:border-[#C5CEDB] transition-colors duration-300 rounded-[12px] p-6 lg:p-9 flex flex-col">
            <div className="flex-1 mb-10"><Card1Artifact /></div>
            <h3 className="font-display font-bold text-[18px] text-[#DBE4F3] mb-2">Automação Inteligente</h3>
            <p className="font-sans text-[14px] text-[#9AA3B1] leading-relaxed">
              Mapeamento e orquestração de fluxos ponta a ponta — sem retrabalho, sem intervenção manual.
            </p>
          </div>
          
          <div className="bg-[#0F1217] border border-[#1E2025] hover:border-[#C5CEDB] transition-colors duration-300 rounded-[12px] p-6 lg:p-9 flex flex-col">
            <div className="flex-1 mb-10"><Card2Artifact /></div>
            <h3 className="font-display font-bold text-[18px] text-[#DBE4F3] mb-2">Agentes de IA & RPA</h3>
            <p className="font-sans text-[14px] text-[#9AA3B1] leading-relaxed">
              Automação robótica 24/7 com padronização total, redução de erros e visibilidade em tempo real.
            </p>
          </div>

          <div className="bg-[#0F1217] border border-[#1E2025] hover:border-[#C5CEDB] transition-colors duration-300 rounded-[12px] p-6 lg:p-9 flex flex-col">
            <div className="flex-1 mb-10"><Card3Artifact /></div>
            <h3 className="font-display font-bold text-[18px] text-[#DBE4F3] mb-2">Chatbots & Assistentes</h3>
            <p className="font-sans text-[14px] text-[#9AA3B1] leading-relaxed">
              Atendimento humanizado e automatizado operando 24 horas — sem fila, sem espera.
            </p>
          </div>

          <div className="bg-[#0F1217] border border-[#1E2025] hover:border-[#C5CEDB] transition-colors duration-300 rounded-[12px] p-6 lg:p-9 flex flex-col">
            <div className="flex-1 mb-10"><Card4Artifact /></div>
            <h3 className="font-display font-bold text-[18px] text-[#DBE4F3] mb-2">Buscador de Leads</h3>
            <p className="font-sans text-[14px] text-[#9AA3B1] leading-relaxed">
              Captação automatizada com dashboard de visualização e chatbot dedicado à pesquisa de perfis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
