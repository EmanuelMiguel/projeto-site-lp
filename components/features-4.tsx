'use client';
import { Brush, Fingerprint, Zap, MonitorSmartphone, ShoppingCart, FileSpreadsheet, } from 'lucide-react'

export default function Features() {
    return (
        <section className="py-12 md:py-20" id='criacao'>
            <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
                <div className="relative z-10 mx-auto max-w-xl space-y-6 text-center md:space-y-12">
                    <h2 className="text-balance text-4xl font-medium lg:text-5xl">Como Funciona a Criação da Sua Loja?</h2>
                    <p>Após a escolha do seu plano, iniciamos um processo estruturado para transformar sua visão em uma loja profissional e pronta para vender. Veja como funciona:</p>
                </div>

                <div className="relative mx-auto grid max-w-4xl divide-x divide-y border *:p-12 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <FileSpreadsheet className="size-5" />
                            <h3 className="text-md font-semibold">Formulário de Criação</h3>
                        </div>
                        <p className="text-sm">Ao iniciar o processo, você recebe um formulário via WhatsApp. Nele, entendemos a fundo o estilo da sua loja. Com base nas suas respostas, criamos a identidade visual, os banners e a arquitetura do site, tudo construído para transmitir confiança, profissionalismo e autoridade no nicho esportivo.</p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Brush className="size-5" />
                            <h3 className="text-md font-semibold">Identidade Visual</h3>
                        </div>
                        <p className="text-sm">Com base na sua visão, damos vida à identidade da sua marca de forma única. Definimos a combinação ideal de cores, tipografia, logotipo e elementos visuais que traduzem os valores da sua loja e criam conexão com o público apaixonado por futebol.</p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Fingerprint className="size-5" />

                            <h3 className="text-md font-semibold">Segurança</h3>
                        </div>
                        <p className="text-sm">Seu site é desenvolvido com as melhores práticas de proteção e tecnologia atualizada. Implementamos certificados SSL, métodos de pagamento seguros e proteção contra fraudes para garantir uma navegação tranquila tanto para você quanto para seus clientes.</p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Zap className="size-5" />

                            <h3 className="text-md font-semibold">Velocidade</h3>
                        </div>
                        <p className="text-sm">Seu site é desenvolvido para carregar em segundos e entregar uma navegação fluida em qualquer dispositivo. Com desempenho otimizado, seus clientes encontram o que procuram sem demora porque, no digital, cada segundo conta. Mais agilidade, mais conversões e uma experiência digna de um verdadeiro time campeão.</p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <MonitorSmartphone className="size-5" />

                            <h3 className="text-md font-semibold">Responsividade</h3>
                        </div>
                        <p className="text-sm">Desenvolvemos sites totalmente responsivos, que se adaptam a qualquer dispositivo celular, tablet ou computador sem perder desempenho ou estética. Assim, seus clientes têm uma experiência impecável em todos os momentos, seja navegando na arquibancada ou no sofá de casa. Design que se ajusta, performance que conquista.</p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <ShoppingCart className="size-5" />

                            <h3 className="text-md font-semibold">Controle de Vendas</h3>
                        </div>
                        <p className="text-sm">Com o painel de controle do seu e-commerce, você acompanha tudo em tempo real — pedidos, clientes e desempenho das vendas. Tenha total controle do seu negócio em uma interface simples e intuitiva, projetada para que você tome decisões rápidas e estratégicas. Mais que um site, é uma ferramenta para fazer seu time de vendas vencer todos os dias.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

