import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { cn } from '../lib/utils';

function Artifact1() {
  const svgRef = useRef<SVGSVGElement>(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo("circle", 
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, stagger: 0.1, ease: "back.out(1.7)", scrollTrigger: { trigger: svgRef.current, start: "top 70%" }}
      );
      gsap.fromTo("line",
        { strokeDashoffset: 100 },
        { strokeDashoffset: 0, duration: 1, stagger: 0.1, ease: "power2.out", delay: 0.4, scrollTrigger: { trigger: svgRef.current, start: "top 70%" }}
      );
    }, svgRef);
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={svgRef} className="w-full h-full max-h-[300px]" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet">
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse">
          <path d="M 0 0 L 6 3 L 0 6 z" fill="#1E2025" />
        </marker>
      </defs>
      <g stroke="#1E2025" strokeWidth="2" strokeDasharray="100" markerEnd="url(#arrow)">
        <line x1="50" y1="150" x2="140" y2="100" />
        <line x1="50" y1="150" x2="140" y2="200" />
        <line x1="160" y1="100" x2="250" y2="100" />
        <line x1="160" y1="200" x2="250" y2="200" />
        <line x1="160" y1="200" x2="250" y2="100" />
        <line x1="270" y1="100" x2="350" y2="150" />
        <line x1="270" y1="200" x2="350" y2="150" />
      </g>
      <g fill="#C5CEDB">
        <circle cx="50" cy="150" r="10" />
        <circle cx="150" cy="100" r="10" />
        <circle cx="150" cy="200" r="10" />
        <circle cx="260" cy="100" r="10" />
        <circle cx="260" cy="200" r="10" />
        <circle cx="360" cy="150" r="12" fill="#DBE4F3" />
      </g>
    </svg>
  );
}

function Artifact2() {
  const text = `{\n  "automação": {\n    "trigger": "webhook",\n    "payload": "invoice",\n    "action": "processamento"\n  }\n}`;
  const [displayed, setDisplayed] = useState("");
  const [step, setStep] = useState(0);

  useEffect(() => {
    let i = 0;
    const int = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      }
    }, 20);
    return () => clearInterval(int);
  }, []);

  useEffect(() => {
    const int = setInterval(() => {
      setStep(s => (s + 1) % 5);
    }, 800);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="w-full h-full min-h-[250px] flex gap-4">
      <div className="flex-1 bg-[rgba(10,13,18,0.5)] border border-[#1E2025] rounded-md p-4 flex flex-col justify-center">
        <pre className="font-mono text-[12px] text-[#C5CEDB] whitespace-pre-wrap">{displayed}</pre>
      </div>
      <div className="w-12 flex flex-col justify-between items-center py-4 border border-[#1E2025] rounded-md bg-[rgba(10,13,18,0.5)]">
        {[1, 2, 3, 4].map(idx => (
          <div key={idx} className="relative w-4 h-4">
            <div className={cn("absolute inset-0 rounded-full transition-colors duration-300", 
              step >= idx ? "bg-[#28CA41]" : step === idx - 1 ? "bg-[#9AA3B1]" : "bg-[#1E2025]"
            )}></div>
            {step === idx && <div className="absolute inset-0 rounded-full bg-[#28CA41] animate-ping opacity-75"></div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Artifact3() {
  return (
    <div className="w-full h-full min-h-[250px] flex flex-col gap-6 justify-center">
      <div className="relative h-16 w-full overflow-hidden flex items-center">
        <svg className="w-full h-12" preserveAspectRatio="none" viewBox="0 0 100 100">
          <path d="M0,50 L20,50 L25,20 L35,80 L40,50 L60,50 L65,30 L75,70 L80,50 L100,50" fill="none" stroke="#C5CEDB" strokeWidth="1.5" className="animate-[dash_3s_linear_infinite]" strokeDasharray="100" strokeDashoffset="100">
            <animate attributeName="stroke-dashoffset" values="100;0" dur="2s" repeatCount="indefinite" />
          </path>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-[12px] bg-[rgba(10,13,18,0.8)] px-2 py-1 text-[#C5CEDB]">FLUXOS ATIVOS: 247</span>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {["Webhook Listener", "Agente de IA", "Sync CRM"].map(label => (
          <div key={label} className="flex items-center gap-3 px-4 py-2 bg-[rgba(10,13,18,0.5)] border border-[#1E2025] rounded-md">
            <div className="w-1.5 h-1.5 rounded-full bg-[#28CA41] animate-[pulseNode_1.5s_infinite]"></div>
            <span className="font-mono text-[11px] text-[#9AA3B1]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Process() {
  const containerRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Setup timeline for stacking
      // We will animate properties of card 1 and 2 when scrolling over card 2 and 3
      const tl1 = gsap.timeline({ scrollTrigger: { trigger: card2Ref.current, start: "top bottom", end: "top top", scrub: true } });
      tl1.to(card1Ref.current, { scale: 0.92, filter: "blur(16px)", opacity: 0.4, ease: "none" });

      const tl2 = gsap.timeline({ scrollTrigger: { trigger: card3Ref.current, start: "top bottom", end: "top top", scrub: true } });
      tl2.to(card2Ref.current, { scale: 0.92, filter: "blur(16px)", opacity: 0.4, ease: "none" });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="processo" ref={containerRef} className="py-24 bg-[#0A0D12] relative z-10 w-full">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <span className="font-display font-bold text-[10px] text-[#9AA3B1] tracking-[0.2em] uppercase">
          PROCESSO
        </span>
        <h2 className="font-display font-bold text-[32px] md:text-[48px] text-[#DBE4F3] leading-[1.1] mt-4 -tracking-[0.02em]">
          Do mapeamento ao resultado.
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative pb-24 md:pb-48">
        {/* Card 1 */}
        <div ref={card1Ref} className="sticky top-[120px] w-full bg-[#0F1217] border border-[#1E2025] rounded-[24px] p-8 md:p-16 flex flex-col md:flex-row gap-8 mb-[50px] shadow-2xl origin-top">
          <div className="flex-1 flex flex-col gap-6 justify-center">
            <span className="font-mono text-[80px] text-[#1E2025] leading-none mb-[-20px]">01</span>
            <h3 className="font-display font-black text-[32px] md:text-[40px] text-[#DBE4F3] leading-[1.1]">
              Diagnóstico de Processos
            </h3>
            <p className="font-sans text-[16px] md:text-[18px] text-[#9AA3B1] leading-relaxed max-w-[480px]">
              Mapeamos cada etapa da sua operação para identificar gargalos, retrabalhos e oportunidades de automação — sem mexer no que já funciona.
            </p>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <Artifact1 />
          </div>
        </div>

        {/* Card 2 */}
        <div ref={card2Ref} className="sticky top-[140px] w-full bg-[#0F1217] border border-[#1E2025] rounded-[24px] p-8 md:p-16 flex flex-col md:flex-row gap-8 mb-[50px] shadow-2xl origin-top">
          <div className="flex-1 flex flex-col gap-6 justify-center">
            <span className="font-mono text-[80px] text-[#1E2025] leading-none mb-[-20px]">02</span>
            <h3 className="font-display font-black text-[32px] md:text-[40px] text-[#DBE4F3] leading-[1.1]">
              Engenharia de Automação
            </h3>
            <p className="font-sans text-[16px] md:text-[18px] text-[#9AA3B1] leading-relaxed max-w-[480px]">
              Desenvolvemos os fluxos, agentes e integrações com foco em confiabilidade. Cada automação é testada antes de entrar em produção.
            </p>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <Artifact2 />
          </div>
        </div>

        {/* Card 3 */}
        <div ref={card3Ref} className="sticky top-[160px] w-full bg-[#0F1217] border border-[#1E2025] rounded-[24px] p-8 md:p-16 flex flex-col md:flex-row gap-8 shadow-2xl origin-top">
          <div className="flex-1 flex flex-col gap-6 justify-center">
            <span className="font-mono text-[80px] text-[#1E2025] leading-none mb-[-20px]">03</span>
            <h3 className="font-display font-black text-[32px] md:text-[40px] text-[#DBE4F3] leading-[1.1]">
              Escala com Segurança
            </h3>
            <p className="font-sans text-[16px] md:text-[18px] text-[#9AA3B1] leading-relaxed max-w-[480px]">
              Sua operação roda no piloto automático. Você acompanha tudo em dashboards em tempo real — e só intervém quando quiser.
            </p>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <Artifact3 />
          </div>
        </div>
      </div>
    </section>
  );
}
