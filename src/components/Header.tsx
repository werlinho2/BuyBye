"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const getLinkClass = (path: string, isMobile = false) => {
    // If it's the home page, it must match exactly "/"
    // If it's another page, it must match the path
    const isActive = pathname === path;
    
    if (isMobile) {
      return `py-2 border-b-2 transition-colors ${isActive ? 'border-brand text-brand' : 'border-neutral-100 hover:border-brand hover:text-brand'}`;
    }
    
    return `relative pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-brand after:origin-left after:transition-transform transition-colors ${isActive ? 'after:scale-x-100 text-brand' : 'after:scale-x-0 hover:after:scale-x-100 hover:text-brand'}`;
  };

  return (
    <>
      {/* Elemento invisível (spacer) para empurrar o conteúdo pra baixo, evitando que o conteúdo fique escondido atrás do fixed header */}
      <div className="h-16 md:h-24 w-full"></div>
      
      <header className="fixed top-0 left-0 z-[100] w-full bg-white border-b border-neutral-200/50 shadow-sm" style={{ fontFamily: '"Mont", "Montserrat", sans-serif' }}>
        <div className="container mx-auto px-4 md:px-6 h-16 md:h-24 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group transition-transform hover:scale-[1.02]">
          <div className="relative h-8 w-32 md:h-16 md:w-64">
            <Image 
              src="/LOGO_BUYBYE_VERMELHO.png" 
              alt="BuyBye Logo" 
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[18px] font-medium text-neutral-600">
            <Link href="/" className={getLinkClass("/")}>Início</Link>
            <Link href="/como-funciona" className={getLinkClass("/como-funciona")}>Como Funciona</Link>
            <Link href="/produtos" className={getLinkClass("/produtos")}>Produtos</Link>
        </nav>
        
        {/* Desktop Contact Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link 
            href="#contato" 
            className="bg-brand hover:bg-brand-hover text-white px-8 py-3 rounded-full font-bold text-[18px] transition-all shadow-[0_4px_14px_0_rgba(234,13,68,0.39)] hover:shadow-[0_6px_20px_rgba(234,13,68,0.23)] hover:-translate-y-0.5"
          >
            Contato
          </Link>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <button 
          className="md:hidden p-2 text-brand hover:bg-brand/10 rounded-lg transition-colors focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Abrir menu"
        >
          {isMenuOpen ? (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-neutral-200 shadow-xl transition-all duration-300 ease-in-out ${
          isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="container mx-auto px-4 py-6 flex flex-col gap-6">
          <nav className="flex flex-col gap-4 text-base font-medium text-neutral-700" style={{ fontFamily: '"Mont", "Montserrat", sans-serif' }}>
            <Link 
              href="/" 
              className={getLinkClass("/", true)}
              onClick={() => setIsMenuOpen(false)}
            >
              Início
            </Link>
            <Link 
              href="/como-funciona" 
              className={getLinkClass("/como-funciona", true)}
              onClick={() => setIsMenuOpen(false)}
            >
              Como Funciona
            </Link>
            <Link 
              href="/produtos" 
              className={getLinkClass("/produtos", true)}
              onClick={() => setIsMenuOpen(false)}
            >
              Produtos
            </Link>
          </nav>
          <Link 
            href="#contato" 
            className="bg-brand text-center text-white px-8 py-3.5 rounded-full font-bold text-base shadow-[0_4px_14px_0_rgba(234,13,68,0.39)] hover:bg-brand-hover transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Contato
          </Link>
        </div>
      </div>
    </header>
    </>
  );
}
