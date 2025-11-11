// HeroSection.tsx
'use client' // ⬅️ OBRIGATÓRIO: Permite o uso de hooks de estado e efeito do React

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroHeader } from './header';
import { gsap } from 'gsap';
// ⬅️ Importação do novo componente de Carrossel
import { EmblaCarousel } from '@/components/EmblaCarousel';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const transitionVariants = {
  container: {
    visible: {},
  },
  item: {
    hidden: {
      opacity: 0,
      filter: 'blur(12px)',
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: {
        type: 'spring' as const,
        bounce: 0.3,
        duration: 1.5,
      },
    },
  },
};

export default function HeroSection() {
  // 1. Hook de Estado para a Seta
  const [isArrowVisible, setIsArrowVisible] = useState(true);

  // Hook de Efeito para Monitorar o Scroll
  useEffect(() => {
    const handleScroll = () => {
      // Limite de sensibilidade MÁXIMA (1 pixel)
      const scrollThreshold = 1;

      if (typeof window !== 'undefined' && window.scrollY > scrollThreshold) {
        setIsArrowVisible(false); // Esconde a seta
      } else {
        setIsArrowVisible(true); // Mostra a seta
      }
    };

    // Adiciona o listener
    window.addEventListener('scroll', handleScroll);

    // Função de limpeza
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Hook de Efeito para Animação GSAP
  useEffect(() => {
    // Seleciona os elementos com a classe .fade-in
    const elements = gsap.utils.toArray('.fade-in');

    gsap.fromTo(
      elements,
      { opacity: 0, y: 30 }, // estado inicial
      {
        opacity: 1,
        y: 0,
        duration: 1.6,
        ease: 'expo.out',
        stagger: 0.2, // delay entre cada elemento
      }
    );
  }, []);

  // 3. Classes Condicionais para Animação
  const arrowClasses = isArrowVisible
    ? 'opacity-100 translate-y-0' // Estado Visível
    : 'opacity-0 translate-y-4 pointer-events-none'; // Estado Invisível (fade e deslocamento)

  return (
    <>
      <HeroHeader />
      <main>
        <div
          aria-hidden
          className="z-2 absolute inset-0 isolate hidden opacity-50 contain-strict lg:block"
        >
          <div className="w-140 h-320 -translate-y-87.5 absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
          <div className="h-320 absolute left-0 top-0 w-60 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
          <div className="h-320 -translate-y-87.5 absolute left-0 top-0 w-60 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
        </div>

        <section className="bg-muted/50 dark:bg-background overflow-hidden">
          <div className="relative mx-auto max-w-5xl px-6 pt-28 lg:pt-24">
            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <h1 className="fade-in text-4xl font-semibold md:text-5xl lg:text-6xl">
                O Seu Próximo Jogo é Vender: E-commerce Esportivo de Alto
                Desempenho.
              </h1>
              <p className=" fade-in text-muted-foreground mx-auto my-8 max-w-2xl text-xl">
                Transformamos a sua marca em uma loja online profissional,
                desenhada para engajar fãs e disparar as vendas de produtos
                esportivos.
              </p>

              <Button
                className="xl:hover:scale-105 transition-all duration-300 rounded-full shadow-lg shadow-blue-700/50 p-6"
                asChild
                size="lg"
              >
                <Link href="#">
                  <span className="btn-label text-lg sm:text-md flex gap-2 justify-center items-center">
                    Crie Sua Loja Vencedora Agora!
                    <ArrowRight className="animate-arrow size-6" />
                  </span>
                </Link>
              </Button>
            </div>
          </div>

          <div className="mx-auto 2xl:max-w-7xl">
            <div className="perspective-distant pl-8 lg:pl-44">
              <div className="lg:h-176 rotate-x-20 mask-b-from-55% mask-b-to-100% mask-r-from-75% skew-x-12 pl-6 pt-6">
                {/* ⬅️ O CARROSSEL SUBSTITUI AS IMAGENS AQUI */}
                <EmblaCarousel />
              </div>
            </div>
          </div>

          {/* 4. Seta ArrowDown com Classes Dinâmicas de Visibilidade */}
          <div
            className={`
              absolute bottom-8 left-1/2 z-10 
              transform -translate-x-1/2 
              transition-all duration-500 ease-in-out 
              ${isArrowVisible ? 'animate-bounce' : ''}
              ${arrowClasses}
            `}
          >
            <ArrowDown size={38} strokeWidth={1.75} />
          </div>
        </section>
      </main>
    </>
  );
}
