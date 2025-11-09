import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function TestimonialSection() {
  const testimonials = [
    {
      name: 'Andrey Rodrigues',
      role: 'Cliente',
      stars: 4,
      avatar: 'https://i.imgur.com/1TeUtGx.jpeg',
      content:
        '"Super recomendo!! Fortaleceu demais na entrega de um site bem elaborado e com desenvolvimento de banners top!! 🔥👏"',
    },
    {
      name: 'Lincefy',
      role: 'Loja',
      stars: 5,
      avatar: 'https://i.imgur.com/YrNBkHZ.jpeg',
      content:
        '"O investimento super vale apena, sem enrolação direto ao ponto suporte que tirou todas minhas dúvidas e sobre o trabalho, é pra ninguém botar defeito. Vou recomendar sempre que tiver oportunidade 🔥🔥🔥"',
    },
    {
      name: 'Jenilson Eletricista',
      role: 'Cliente',
      stars: 5,
      avatar: 'https://i.imgur.com/F24asUS.jpeg',
      content:
        '"Atendimento diferenciado de outros do mercado, tive problema com outra empresa e o Daniel conseguiu resolver tudo no meu site e aínda deu um upgrade nele e ficou 100% profissional. Indico demais 👏🏽👏🏽👏🏽"',
    },
    {
      name: 'Pablo Brandão',
      role: 'Cliente',
      stars: 4,
      avatar: 'https://i.imgur.com/4ifYLVQ.jpeg',
      content:
        '"Fechei uma parceria para uma repaginada no meu negocio no ramo tecnico e me surpreendi cm a qualidade que mimha empresa melhorou, só a agradecer❤️🙌"',
    },
    {
      name: 'DJ Imports',
      role: 'Loja',
      stars: 5,
      avatar: 'https://i.imgur.com/cNvPKBv.jpeg',
      content: 'Ótimo profissional , recomendo demais.',
    },
    {
      name: 'Loja TG Sports',
      role: 'Loja',
      stars: 5,
      avatar: 'https://i.imgur.com/gk3GAPI.jpeg',
      content: '"Muito brabo, Recomendo dmss! Super profissional!🔥"',
    },
  ];

  return (
    <section id="clientes">
      <div className="bg-muted py-24">
        <div className="@container mx-auto w-full max-w-5xl px-6">
          <div className="mb-12">
            <h2 className="text-foreground text-center text-4xl font-semibold">
              O que dizem nossos clientes
            </h2>
            <p className="text-muted-foreground my-4 text-balance text-center text-lg">
              Descubra por que nossos clientes adoram trabalhar conosco. Leia
              seus depoimentos sobre nossa dedicação à excelência, soluções
              inovadoras e atendimento excepcional ao cliente.
            </p>
          </div>
          <div className="@lg:grid-cols-2 @3xl:grid-cols-3 grid gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index}>
                <div className="flex gap-1 mb-2.5">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const stars = testimonial.stars ?? 0;
                    return (
                      <Star
                        key={i}
                        className={cn(
                          'size-4',
                          i < stars
                            ? 'fill-primary stroke-primary'
                            : 'fill-foreground/15 stroke-transparent'
                        )}
                      />
                    );
                  })}
                </div>
                <div className="bg-background ring-foreground/10 rounded-2xl rounded-bl-lg border border-transparent px-4 py-3 ring-1">
                  <p className="text-foreground">{testimonial.content}</p>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <Avatar className="ring-foreground/10 size-6 border border-transparent shadow ring-1">
                    <AvatarImage
                      src={testimonial.avatar}
                      alt={testimonial.name}
                    />
                    <AvatarFallback>
                      {testimonial.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-foreground text-sm font-medium">
                    {testimonial.name}
                  </div>
                  <span
                    aria-hidden
                    className="bg-foreground/25 size-1 rounded-full"
                  ></span>
                  <span className="text-muted-foreground text-sm">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
