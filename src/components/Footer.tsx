export default function Footer() {
  return (
    <footer className="w-full bg-[#0F1217] border-t border-[#1E2025] pt-[60px] pb-[40px] px-6 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          <div className="flex flex-col gap-4 max-w-[300px]">
            <a href="#" className="flex items-center gap-3">
              <img src="https://bytesl.com/assets/img/imglogo.svg" alt="ByteSL Logo" className="w-6 h-6" />
              <span className="font-display font-bold text-[#EEF3F9] tracking-[0.08em] text-lg">ByteSL</span>
            </a>
            <p className="font-sans text-[14px] text-[#9AA3B1]">Automação que escala com você.</p>
          </div>

          <div className="flex flex-col gap-3">
            {['Soluções', 'Projetos', 'Processo', 'Contato'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-sans font-normal text-[14px] text-[#9AA3B1] hover:text-[#DBE4F3] transition-colors duration-200 w-fit"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] text-[#9AA3B1] uppercase tracking-wider">SYSTEM STATUS</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#28CA41] animate-[pulseNode_2s_infinite]"></div>
              <span className="font-mono text-[11px] text-[#DBE4F3]">Todos os sistemas operacionais</span>
            </div>
            <a href="mailto:byteslcontato@gmail.com" className="font-mono text-[11px] text-[#9AA3B1] hover:text-[#DBE4F3] transition-colors duration-200">
              byteslcontato@gmail.com
            </a>
          </div>
        </div>

        <div className="w-full border-t border-[#1E2025] pt-[24px] flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-sans font-normal text-[12px] text-[#9AA3B1]">
            © 2026 ByteSL — Todos os direitos reservados.
          </span>
          <span className="font-mono text-[10px] text-[#9AA3B1] tracking-[0.15em] uppercase">
            Automação · IA · RPA
          </span>
        </div>
      </div>
    </footer>
  );
}
