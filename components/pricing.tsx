import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section className="py-16 md:py-32" id='planos'>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl space-y-6 text-center">
          <h1 className="text-center text-4xl font-semibold lg:text-5xl">
            Escolha o plano certo para o seu crescimento
          </h1>
          <p>Escolha o plano ideal para o seu negócio</p>
        </div>

        <div className="mt-8 grid gap-6 [--color-card:var(--color-muted)] *:border-none *:shadow-none md:mt-20 md:grid-cols-3 dark:[--color-muted:var(--color-zinc-900)]">
          <Card className="bg-muted flex flex-col xl:hover:scale-105 transition-all duration-300">
            <CardHeader>
              <CardTitle className="font-semibold text-3xl lg:text-4xl text-center">
                Plano Start
              </CardTitle>
              <span className="my-3 block text-4xl font-semibold text-center">
                R$102<span className="text-sm font-light text-gray-400"> /12x vezes</span>
              </span>
              <CardDescription className="text-md text-center">
                ou R$997,00 à vista
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <hr className="border-dashed" />

              <ul className="list-outside space-y-3 text-sm">
                {[
                  'Criação Logotipo',
                  'Criação de 2 Banners (desktop)',
                  'Criação de 2 banners (mobile)',
                  'Adição de Aproximadamente 2 mil produtos',
                  'Capas de escudo dos times ou jogadores',
                  'Configuração do Layout',
                  'Configuração do Cabeçalho',
                  'Configuração do Rodapé',
                  'Criação de Páginas de Política de Privacidade',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Check className="size-4" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="mt-auto">
              <Button asChild variant="outline" className="w-full">
                <Link href="">Quero começar!</Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="flex flex-col relative xl:hover:scale-105 transition-all duration-300">
            <span className="bg-linear-to-br/increasing absolute inset-x-0 -top-3 mx-auto flex h-6 w-fit items-center rounded-full from-purple-400 to-amber-300 px-3 py-1 text-xs font-medium text-amber-950 ring-1 ring-inset ring-white/20 ring-offset-1 ring-offset-gray-950/5">
              Popular
            </span>

            <CardHeader>
              <CardTitle className="font-semibold text-3xl lg:text-4xl text-center">
                Plano Essencial
              </CardTitle>
              <span className="my-3 block text-4xl font-semibold text-center">
                R$154<span className="text-sm font-light text-gray-400"> /12x vezes</span>
              </span>
              <CardDescription className="text-md text-center">
                ou R$1.497,00 à vista
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <hr className="border-dashed" />
              <ul className="list-outside space-y-3 text-sm">
                {[
                  'Criação de LogoTipo + Favicon',
                  'Indetidade Visual Completa',
                  'Criação de 4 Banners (desktop)',
                  'Criação de 4 banners (mobile)',
                  'Criação de 6 artes para instagram',
                  'Criação de 6 capas de Categorias',
                  'Adição de Aproximadamente 4 mil produtos',
                  'Adição de Kit de Treino Inverno',
                  'Adição de Manga Longa',
                  'Adição de Chuteiras',
                  'Domínio Grátis por 1 ano',
                  'Configuração do Domínio',
                  'Configuração de Layout',
                  'Configuração do Cabeçalho',
                  'Configuração do Rodapé',
                  'Criação de Páginas de Política de Privacidade',
                  'Criação de Campo de Personalização',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Check className="size-4" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="mt-auto">
              <Button asChild className="w-full">
                <Link href="">Destravar o Essencial!</Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="bg-muted flex flex-col xl:hover:scale-105 transition-all duration-300">
            <CardHeader>
              <CardTitle className="font-semibold text-3xl lg:text-4xl text-center">
                Plano Escalável
              </CardTitle>
              <span className="my-3 block text-4xl font-semibold text-center">
                R$205<span className="text-sm font-light text-gray-400"> /12x vezes</span>
              </span>
              <CardDescription className="text-md text-center">
                ou R$1.997,00 à vista
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <hr className="border-dashed" />

              <ul className="list-outside space-y-3 text-sm">
                {[
                  'Criação de LogoTipo + Favicon',
                  'Indetidade Visual Completa',
                  'Criação de 4 Banners (desktop)',
                  'Criação de 4 banners (mobile)',
                  'Criação de 6 artes para instagram',
                  'Criação de 6 capas de Categorias',
                  'Adição de Aproximadamente 4 mil produtos',
                  'Adição de Kit de Treino Inverno',
                  'Adição de Manga Longa',
                  'Adição de Chuteiras',
                  'Domínio Grátis por 1 ano',
                  ' Configuração do Domínio',
                  'Configuração do Layout',
                  'Capas de escudo dos times ou jogadores',
                  ' Contato de 3 Fornecedores esportivos',
                  'Configuração do Cabeçalho',
                  'Configuração do Rodapé',
                  'Criação de Páginas de Política de Privacidade',
                  'Criação de Campo de Personalização',
                  'Criação e Organização de Menus de Categorias',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Check className="size-4" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="mt-auto">
              <Button asChild variant="outline" className="w-full">
                <Link href="">Dominar o Mercado!</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
