import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".hero-text", {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out",
        delay: 0.2
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[100dvh] bg-[#0A0D12] overflow-hidden flex items-center">
      <div className="absolute inset-0 pointer-events-none z-0 right-0 left-auto w-full md:w-[70%]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMaxYMid slice">
          <g className="opacity-40" stroke="#1E2025" strokeWidth="1">
            <line x1="40%" y1="20%" x2="60%" y2="40%" />
            <line x1="60%" y1="40%" x2="90%" y2="35%" />
            <line x1="60%" y1="40%" x2="50%" y2="70%" />
            <line x1="50%" y1="70%" x2="80%" y2="85%" />
            <line x1="90%" y1="35%" x2="80%" y2="85%" />
            <line x1="50%" y1="70%" x2="30%" y2="60%" />
            <line x1="90%" y1="35%" x2="110%" y2="50%" />
            <line x1="110%" y1="50%" x2="80%" y2="85%" />
            <line x1="60%" y1="40%" x2="20%" y2="30%" />
            <line x1="40%" y1="20%" x2="20%" y2="30%" />
          </g>
          <g fill="#1E2025" stroke="#C5CEDB" strokeWidth="1">
            <circle cx="40%" cy="20%" r="4" style={{ transformOrigin: '40% 20%' }} className="animate-[pulseNode_3s_ease-in-out_infinite]" />
            <circle cx="60%" cy="40%" r="5" />
            <circle cx="90%" cy="35%" r="4" style={{ transformOrigin: '90% 35%' }} className="animate-[pulseNode_3s_ease-in-out_infinite]" />
            <circle cx="50%" cy="70%" r="6" />
            <circle cx="80%" cy="85%" r="4" style={{ transformOrigin: '80% 85%' }} className="animate-[pulseNode_3s_ease-in-out_infinite]" />
            <circle cx="30%" cy="60%" r="3" />
            <circle cx="110%" cy="50%" r="4" />
            <circle cx="20%" cy="30%" r="3" />
          </g>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pt-20">
        <div className="w-full md:max-w-[55%] flex flex-col gap-6">
          <span className="hero-text font-mono text-[11px] text-[#9AA3B1] tracking-[0.2em] uppercase">
            Automação · IA · RPA
          </span>
          <h1 className="flex flex-col">
            <span className="hero-text font-display font-black text-[48px] md:text-[72px] text-[#DBE4F3] leading-[1.0] -tracking-[0.02em]">Sua operação</span>
            <span className="hero-text font-display font-black text-[48px] md:text-[72px] text-[#DBE4F3] leading-[1.0] -tracking-[0.02em]">no piloto</span>
            <span className="hero-text font-display font-light italic text-[48px] md:text-[72px] text-[#9AA3B1] leading-[1.0] pr-2 -tracking-[0.02em]">automático.</span>
          </h1>
          <p className="hero-text font-sans font-normal text-[18px] text-[#9AA3B1] max-w-[480px]">
            Integramos sistemas, eliminamos retrabalho e entregamos dados confiáveis para escalar com segurança.
          </p>
          <div className="hero-text flex flex-col sm:flex-row gap-4 mt-6 md:mt-10">
            <button className="bg-[#EEF3F9] text-[#0A0D12] font-display font-bold text-[14px] rounded-[14px] px-[24px] py-[14px] hover:scale-[1.03] hover:shadow-[0px_8px_24px_0px_rgba(219,228,243,0.15)] transition-all duration-[250ms] overflow-hidden relative group">
              <span className="absolute inset-0 w-full h-full bg-[#C5CEDB] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
              <span className="relative z-10">Automatize sua operação</span>
            </button>
            <button className="bg-transparent group flex items-center justify-center gap-2 text-[#C5CEDB] font-display font-bold text-[14px] rounded-[14px] border border-[#1E2025] px-[24px] py-[14px] hover:scale-[1.03] hover:border-[#C5CEDB] transition-all duration-[250ms]">
              Ver Projetos <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-[10px] text-[#9AA3B1] tracking-widest">SCROLL</span>
        <div className="w-[1px] h-[32px] bg-[#1E2025] overflow-hidden">
          <div className="w-full bg-[#9AA3B1] animate-[scrollIndicator_2s_infinite]"></div>
        </div>
      </div>
    </section>
  );
}
