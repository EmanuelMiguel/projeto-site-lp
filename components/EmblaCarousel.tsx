// components/EmblaCarousel.tsx
'use client';

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';
// ⬅️ Importe o plugin Autoplay
import Autoplay from 'embla-carousel-autoplay'; 

// Seus dados das imagens: Adicione todas as imagens aqui
const slides = [
  { src: '/foto-frente-lojaNey-web.webp', alt: 'E-commerce interface Light-Orange Memphis Depay' },
  { src: '/enzo-foto-site.webp', alt: 'E-commerce interface Dark Mode Enzo' },
  { src: '/liverpool-salah.webp', alt: 'E-commerce interface Liverpool Salah' },
  // Adicione mais slides (imagens) se desejar
];

export const EmblaCarousel = () => {
  // ⬅️ Defina as opções do plugin Autoplay
  const autoplayOptions = React.useMemo(() => ({
    delay: 4000, // Tempo em milissegundos (4 segundos)
    stopOnInteraction: false, // Para o carrossel se o usuário interagir
    stopOnMouseEnter: false, // Opcional: Para quando o mouse estiver sobre o carrossel
    rootNode: (emblaRoot: HTMLElement) => emblaRoot.parentElement, // Descomente se o carrossel estiver dentro de um container com rotação/skew (como no seu caso)
  }), []);

  // ⬅️ Passe o plugin Autoplay como segundo argumento para useEmblaCarousel
  const [emblaRef] = useEmblaCarousel(
    { 
      loop: true, 
    },
    [Autoplay(autoplayOptions)] // Adiciona o plugin aqui
  );

  return (
    // ... (O restante do seu código de renderização do carrossel permanece o mesmo)
    <div className="overflow-hidden" ref={emblaRef}> 
      <div className="flex touch-pan-y ml-[-1rem]"> 
        {slides.map((slide, index) => (
          <div className="flex-none min-w-0 pl-4 w-full" key={index}>
            <Image
              className="rounded-xl border-4 shadow-xl w-full h-auto"
              src={slide.src}
              alt={slide.alt}
              width={2880}
              height={2074}
              priority
            />
          </div>
        ))}
      </div>
    </div>
  );
};