import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[rgba(10,13,18,0.92)] backdrop-blur-[20px] border-b border-[#1E2025] text-[#DBE4F3]'
          : 'bg-transparent text-[#9AA3B1] border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[80px] flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img src="https://bytesl.com/assets/img/imglogo.svg" alt="ByteSL Logo" className="w-6 h-6" />
          <span className="font-display font-bold text-[#EEF3F9] tracking-[0.08em] text-lg">ByteSL</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          {['Soluções', 'Projetos', 'Processo', 'Contato'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-display font-semibold text-[12px] tracking-[0.12em] uppercase relative group py-2"
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">{item}</span>
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#C5CEDB] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-250 ease-out"></span>
            </a>
          ))}
        </div>

        <button className="hidden md:block bg-[#EEF3F9] text-[#0A0D12] font-display font-bold text-[12px] rounded-[14px] px-[20px] py-[10px] hover:scale-[1.03] hover:shadow-[0px_8px_24px_0px_rgba(219,228,243,0.15)] transition-all duration-[250ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] overflow-hidden relative group">
          <span className="absolute inset-0 w-full h-full bg-[#C5CEDB] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
          <span className="relative z-10">Solicitar Orçamento</span>
        </button>
      </div>
    </nav>
  );
}
