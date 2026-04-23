export default function CTAFinal() {
  return (
    <section className="w-full bg-[#0A0D12] py-[120px] relative z-10 flex flex-col items-center text-center px-6">
      <span className="font-mono text-[11px] text-[#9AA3B1] tracking-[0.2em] uppercase mb-8">
        PRÓXIMO PASSO
      </span>
      <h2 className="flex flex-col mb-6">
        <span className="font-display font-bold text-[40px] md:text-[56px] text-[#9AA3B1] leading-[1.1] -tracking-[0.02em]">Pronto para rodar no</span>
        <span className="font-display font-black text-[40px] md:text-[56px] text-[#DBE4F3] leading-[1.1] -tracking-[0.02em]">piloto automático?</span>
      </h2>
      <p className="font-sans font-normal text-[16px] md:text-[18px] text-[#9AA3B1] max-w-[600px] mb-12">
        Solicite um diagnóstico gratuito. Sem compromisso, sem jargão — só resultado.
      </p>
      
      <button className="bg-[#EEF3F9] text-[#0A0D12] font-display font-bold text-[15px] rounded-[14px] px-[36px] py-[16px] hover:scale-[1.04] shadow-[0px_16px_40px_0px_rgba(219,228,243,0.12)] transition-all duration-[250ms] overflow-hidden relative group mb-8">
        <span className="absolute inset-0 w-full h-full bg-[#C5CEDB] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
        <span className="relative z-10">Solicitar Diagnóstico Gratuito</span>
      </button>

      <a href="mailto:byteslcontato@gmail.com" className="font-mono text-[13px] text-[#9AA3B1] hover:text-[#DBE4F3] hover:underline transition-colors duration-200">
        byteslcontato@gmail.com
      </a>
    </section>
  );
}
