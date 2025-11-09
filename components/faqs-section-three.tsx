'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Link from 'next/link'

export default function FAQs() {
    const faqItems = [
        {
            id: 'item-1',
            question: 'Quanto tempo demora para a minha loja fica pronta?',
            answer: 'Normalmente entre 5 à 7 dias úteis, dependendo da complexidade do projeto.',
        },
        {
            id: 'item-2',
            question: 'Já tenho uma loja, mas quero atualizar alguns criativos. Vocês fazem?',
            answer: 'Sim! Você que já possui loja e deseja atualizar banners, identidade visual ou outros elementos. Personalizamos de acordo com sua necessidade',
        },
        {
            id: 'item-3',
            question: 'Minha loja já vem com produtos?',
            answer: 'Sim! Todos os nossos planos incluem à adição de produtos para que sua loja já comece pronta pra vender.',
        },
        {
            id: 'item-4',
            question: 'Como funciona o preenchimento do formulário de criação?',
            answer: "No formulário você vai preencher informações essencias da sua marca, como nome, cores desejadas, ideias para banners e outros detalhes. Se ficar com dúvida em alguma etapa, nosso suporte está disponível de segunda à sexta pra te ajudar!",
        },
        {
            id: 'item-5',
            question: 'Posso adicionar mais produtos depois que a loja estiver pronta?',
            answer: 'Sim! Após a entreg, você terá total acesso ao painel da loja, podendo adicionar, editar ou excluir produtos com facilidade.',
        },
        {
            id: 'item-6',
            question: 'Em qual plataforma minha loja será criada?',
            answer: 'Sua loja será desenvolvida na NuvemShop, uma das maiores plataformas de e-commerce da América Latina. Ela oferece ótima estabilidade, diversas integrações e é ideal para quem quer começar a vender rápido e com segurança.',
        },
        {
            id: 'item-7',
            question: 'Preciso já ter um domínio próprio?',
            answer: 'Você pode usar um domínio próprio da NuvemShop. Comprar um domínio personalizado para fortalecer a sua marca. Caso ainda não tenha, nós podemos te orietar na compra.',
        },
        {
            id: 'item-8',
            question: 'Vocês gerenciam também o Instragram da minha loja?',
            answer: 'Sim! Oferecemos planos de social média focado em lojas de artigos esportivos, esse serviço é à parte da criação de loja, caso queira um gerenciamento no seu Instragram pode fazer um orçamento no nosso suporte via - WhatsApp: (81) 98558-7633.',
        }
    ]

    return (
        <section className="py-16 md:py-24" id='duvidas'>
            <div className="mx-auto max-w-2xl px-6">
                <div className="space-y-12">
                    <h2 className="text-foreground text-center text-4xl font-semibold">Suas perguntas respondidas</h2>

                    <Accordion
                        type="single"
                        collapsible
                        className="-mx-2 sm:mx-0">
                        {faqItems.map((item) => (
                            <div
                                className="group"
                                key={item.id}>
                                <AccordionItem
                                    value={item.id}
                                    className="data-[state=open]:bg-muted peer rounded-xl border-none px-5 py-1 data-[state=open]:border-none md:px-7">
                                    <AccordionTrigger className="cursor-pointer text-base hover:no-underline">{item.question}</AccordionTrigger>
                                    <AccordionContent>
                                        <p className="text-base">{item.answer}</p>
                                    </AccordionContent>
                                </AccordionItem>
                                <hr className="mx-5 -mb-px group-last:hidden peer-data-[state=open]:opacity-0 md:mx-7" />
                            </div>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    )
}
