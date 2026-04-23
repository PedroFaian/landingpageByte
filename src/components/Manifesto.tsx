import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Manifesto() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        ".manifesto-line",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 0.9,
          stagger: 0.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#0F1217] py-[120px] border-y border-[#1E2025] relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 h-full flex flex-col md:flex-row gap-16 md:gap-8">
        
        <div className="w-full md:w-[40%] flex flex-col">
          <span className="font-mono text-[11px] text-[#9AA3B1] tracking-[0.2em] uppercase mb-12">
            FILOSOFIA
          </span>
          <div className="flex flex-col gap-10">
            <div>
              <div className="font-display font-black text-[56px] text-[#DBE4F3] leading-[1]">98%</div>
              <div className="font-sans font-normal text-[13px] text-[#9AA3B1] mt-1">redução de erros operacionais</div>
            </div>
            <div>
              <div className="font-display font-black text-[56px] text-[#DBE4F3] leading-[1]">24/7</div>
              <div className="font-sans font-normal text-[13px] text-[#9AA3B1] mt-1">operação sem interrupção</div>
            </div>
            <div>
              <div className="font-display font-black text-[56px] text-[#DBE4F3] leading-[1]">×3</div>
              <div className="font-sans font-normal text-[13px] text-[#9AA3B1] mt-1">velocidade de escala</div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-[60%] flex flex-col justify-center">
          <div className="flex flex-col gap-2 relative">
            <h3 className="manifesto-line font-display font-bold text-[28px] md:text-[36px] text-[#9AA3B1] leading-[1.2] -tracking-[0.02em] whitespace-nowrap overflow-hidden">
              A maioria dos sistemas foi construída
            </h3>
            <h3 className="manifesto-line font-display font-black italic text-[28px] md:text-[36px] text-[#DBE4F3] leading-[1.2] -tracking-[0.02em] whitespace-nowrap overflow-hidden">
              para ontem.
            </h3>
          </div>
          
          <div className="h-12 w-full"></div>

          <div className="flex flex-col gap-2 relative">
            <h3 className="manifesto-line font-display font-bold text-[28px] md:text-[36px] text-[#9AA3B1] leading-[1.2] -tracking-[0.02em] whitespace-nowrap md:overflow-visible overflow-hidden">
              A ByteSL integra o que você já tem
            </h3>
            <h3 className="manifesto-line font-display font-black text-[28px] md:text-[36px] text-[#DBE4F3] leading-[1.2] -tracking-[0.02em] whitespace-nowrap overflow-hidden">
              e faz escalar agora.
            </h3>
          </div>
        </div>

      </div>
    </section>
  );
}
