
import logo from "./assets/logo.png";

const whatsapp = "https://wa.me/5511987501131";
const diagnostico = `${whatsapp}?text=${encodeURIComponent(
  "Olá! Gostaria de solicitar um diagnóstico gratuito de TI para minha empresa."
)}`;

const servicos = [
  {
    numero: "01",
    titulo: "Gestão de Microsoft 365",
    descricao: "Administração contínua, implantação e migração para um ambiente de trabalho seguro e produtivo.",
    itens: [
      "Exchange Online, Teams e SharePoint",
      "Usuários, acessos e segurança",
      "Suporte e administração contínua",
    ],
  },
  {
    numero: "02",
    titulo: "Gestão de Microsoft Azure",
    descricao: "Infraestrutura em nuvem planejada para as necessidades da sua empresa, com foco em disponibilidade e controle de custos.",
    itens: [
      "Servidores virtuais, redes e armazenamento",
      "Monitoramento, segurança e backup",
      "Administração e otimização de custos",
    ],
  },
  {
    numero: "03",
    titulo: "Licenciamento Microsoft",
    descricao: "Escolha e gerenciamento das licenças Microsoft adequadas ao seu negócio, evitando gastos desnecessários.",
    itens: [
      "Consultoria para escolha de planos",
      "Fornecimento e renovação de licenças",
      "Acompanhamento e gestão de assinaturas",
    ],
  },
];

const segmentos = [
  "Escritórios de contabilidade",
  "Escritórios de advocacia",
  "Arquitetura e engenharia",
  "Comércios e pequenas empresas",
];

const etapas = [
  {
    numero: "01",
    titulo: "Diagnóstico",
    descricao: "Entendemos a estrutura, as dificuldades e as necessidades da sua empresa.",
  },
  {
    numero: "02",
    titulo: "Proposta",
    descricao: "Apresentamos soluções adequadas ao seu ambiente e orçamento.",
  },
  {
    numero: "03",
    titulo: "Implementação",
    descricao: "Configuramos e organizamos os recursos tecnológicos necessários.",
  },
  {
    numero: "04",
    titulo: "Acompanhamento",
    descricao: "Oferecemos suporte e gestão contínua conforme o serviço contratado.",
  },
];

function BotaoWhatsApp({ children, secundario = false }) {
  return (
    <a
      href={diagnostico}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-xl px-7 py-4 font-bold transition ${
        secundario
          ? "bg-white text-[#061B44] hover:bg-slate-100"
          : "bg-lime-400 text-[#061B44] hover:bg-lime-300"
      }`}
    >
      {children}
      <span className="ml-2" aria-hidden="true">↗</span>
    </a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">

      {/* MENU */}

      <header className="bg-[#04152F] text-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <a href="#inicio" aria-label="NDZ Tecnologia - Início">
            <img
              src={logo}
              alt="NDZ Tecnologia"
              className="w-32 sm:w-40"
            />
          </a>

          <div className="hidden items-center gap-7 text-sm font-medium md:flex">
            <a href="#servicos" className="hover:text-lime-400">
              Serviços
            </a>
            <a href="#segmentos" className="hover:text-lime-400">
              Quem atendemos
            </a>
            <a href="#sobre" className="hover:text-lime-400">
              Sobre
            </a>
            <a href="#contato" className="hover:text-lime-400">
              Contato
            </a>
          </div>

          <a
            href={diagnostico}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-lime-400 px-4 py-3 text-center text-xs font-semibold text-lime-400 transition hover:bg-lime-400 hover:text-[#04152F] sm:text-sm"
          >
            Fale conosco
          </a>
        </nav>
      </header>

      <main>

        {/* INÍCIO */}

        <section
          id="inicio"
          className="relative overflow-hidden bg-[#04152F] px-6 py-20 text-white md:py-28"
        >
          <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-700/20 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-24 h-64 w-64 rounded-full bg-lime-400/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-6 text-sm font-bold uppercase tracking-widest text-lime-400">
                Soluções Microsoft para empresas
              </p>

              <h1 className="mb-7 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Microsoft 365, Azure
                <span className="block text-lime-400">
                  e Licenciamento.
                </span>
              </h1>

              <p className="mb-9 max-w-xl text-lg leading-relaxed text-slate-300">
                Gerenciamos seus ambientes Microsoft para que sua empresa trabalhe com mais segurança, produtividade e controle de custos.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <BotaoWhatsApp>
                  Solicitar diagnóstico gratuito
                </BotaoWhatsApp>

                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center rounded-xl border border-white/30 px-7 py-4 font-semibold transition hover:bg-white/10"
                >
                  Conhecer serviços
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-2xl backdrop-blur-sm sm:p-10">
              <p className="mb-7 text-sm font-bold uppercase tracking-widest text-lime-400">
                Tecnologia a favor do seu negócio
              </p>

              {[
                "Produtividade e colaboração",
                "Segurança e proteção de dados",
                "Infraestrutura em nuvem",
                "Controle de custos e licenças",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 border-b border-white/10 py-5 last:border-b-0"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-400/15 font-bold text-lime-400">
                    ✓
                  </span>

                  <span className="text-lg font-medium text-slate-100">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVIÇOS */}

        <section id="servicos" className="bg-slate-50 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-center text-sm font-bold uppercase tracking-widest text-blue-700">
              Nossas soluções
            </p>

            <h2 className="mb-5 text-center text-3xl font-extrabold text-[#061B44] md:text-4xl">
              Nossas especialidades
            </h2>

            <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-slate-600">
              Consultoria, implantação e gestão contínua de soluções Microsoft para pequenas e médias empresas.
            </p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {servicos.map((servico) => (
                <article
                  key={servico.numero}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="mb-6 block text-sm font-extrabold text-lime-600">
                    {servico.numero}
                  </span>

                  <h3 className="mb-3 text-xl font-bold text-[#061B44]">
                    {servico.titulo}
                  </h3>

                  <p className="leading-relaxed text-slate-600">
                    {servico.descricao}
                  </p>

                  <ul className="my-6 space-y-3 text-sm text-slate-700">
                    {servico.itens.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="font-bold text-lime-700"
                        >
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <a
                    className="inline-flex font-semibold text-[#061B44] underline decoration-lime-500 underline-offset-4 hover:text-blue-700"
                    href={`${whatsapp}?text=${encodeURIComponent(
                      `Olá! Gostaria de saber mais sobre ${servico.titulo} para minha empresa.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Solicitar informações ↗
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SEGMENTOS */}

        <section id="segmentos" className="px-6 py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
                Quem atendemos
              </p>

              <h2 className="mb-6 text-3xl font-extrabold text-[#061B44] md:text-4xl">
                Soluções para pequenas e médias empresas.
              </h2>

              <p className="text-lg leading-relaxed text-slate-600">
                Atendemos empresas que precisam organizar seus ambientes Microsoft, proteger informações e contar com apoio técnico especializado.
              </p>
            </div>

            <div className="grid gap-4">
              {segmentos.map((segmento) => (
                <div
                  key={segmento}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 p-5"
                >
                  <span className="font-bold text-lime-600">✓</span>

                  <span className="font-semibold text-[#061B44]">
                    {segmento}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DIFERENCIAIS */}

        <section className="bg-[#061B44] px-6 py-20 text-white">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-12 text-center text-3xl font-extrabold md:text-4xl">
              Por que escolher a NDZ?
            </h2>

            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  titulo: "Atendimento próximo",
                  descricao:
                    "Comunicação clara e atenção às necessidades reais da sua empresa.",
                },
                {
                  titulo: "Soluções sob medida",
                  descricao:
                    "Recomendações compatíveis com sua estrutura, prioridades e orçamento.",
                },
                {
                  titulo: "Visão preventiva",
                  descricao:
                    "Organização e boas práticas para reduzir riscos e evitar problemas recorrentes.",
                },
              ].map((item) => (
                <div
                  key={item.titulo}
                  className="border-t-2 border-lime-400 pt-7"
                >
                  <h3 className="mb-4 text-xl font-bold">
                    {item.titulo}
                  </h3>

                  <p className="leading-relaxed text-slate-300">
                    {item.descricao}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESSO */}

        <section className="bg-slate-50 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-5 text-center text-3xl font-extrabold text-[#061B44] md:text-4xl">
              Como trabalhamos
            </h2>

            <p className="mb-12 text-center text-slate-600">
              Um processo simples, do primeiro contato ao acompanhamento.
            </p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {etapas.map((etapa) => (
                <div
                  key={etapa.numero}
                  className="rounded-2xl bg-white p-7 shadow-sm"
                >
                  <span className="mb-5 block text-3xl font-extrabold text-lime-600">
                    {etapa.numero}
                  </span>

                  <h3 className="mb-3 text-xl font-bold text-[#061B44]">
                    {etapa.titulo}
                  </h3>

                  <p className="leading-relaxed text-slate-600">
                    {etapa.descricao}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE */}

        <section id="sobre" className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
              Sobre nós
            </p>

            <h2 className="mb-6 text-3xl font-extrabold text-[#061B44] md:text-4xl">
              NDZ Tecnologia
            </h2>

            <p className="mb-6 text-xl font-semibold text-[#061B44]">
              Negócios. Digitalização. Zelo.
            </p>

            <p className="text-lg leading-relaxed text-slate-600">
              A NDZ Tecnologia é especializada em soluções Microsoft e gestão de TI. Ajudamos empresas a implantar, administrar e modernizar seus ambientes tecnológicos, com foco em segurança, produtividade e continuidade dos negócios.
            </p>

            <p className="mt-6 text-base leading-relaxed text-slate-500">
              Atendimento remoto em todo o Brasil e presencial na Região Metropolitana de São Paulo, mediante agendamento.
            </p>
          </div>
        </section>

        {/* CONTATO */}

        <section
          id="contato"
          className="bg-[#04152F] px-6 py-20 text-white"
        >
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 font-bold uppercase tracking-widest text-lime-400">
              Vamos conversar?
            </p>

            <h2 className="mb-6 text-3xl font-extrabold md:text-5xl">
              Sua empresa precisa de uma TI mais organizada?
            </h2>

            <p className="mx-auto mb-9 max-w-2xl text-lg leading-relaxed text-slate-300">
              Conte o que sua empresa precisa e descubra como
              a NDZ Tecnologia pode ajudar.
            </p>

            <div className="mx-auto mb-8 grid max-w-3xl gap-3 text-left">
              {[
                {
                  titulo: "Área de atendimento",
                  texto: "Atendimento remoto em todo o Brasil e presencial na Região Metropolitana de São Paulo, mediante agendamento.",
                  icone: "local",
                },
                {
                  titulo: "Contato",
                  texto: "(11) 98750-1131",
                  href: whatsapp,
                  icone: "telefone",
                },
                {
                  titulo: "E-mail",
                  texto: "contato@ndztecnologia.com.br",
                  href: "mailto:contato@ndztecnologia.com.br",
                  icone: "email",
                },
              ].map((item) => (
                <div
                  key={item.titulo}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime-400 text-[#04152F]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {item.icone === "local" ? (
                        <>
                          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </>
                      ) : item.icone === "telefone" ? (
                        <path d="M5 3h4l2 5-3 2c1.5 3 3 4.5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z" />
                      ) : (
                        <>
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <path d="m3 7 9 6 9-6" />
                        </>
                      )}
                    </svg>
                  </span>

                  <div className="min-w-0">
                    <h3 className="mb-1 font-semibold text-white">
                      {item.titulo}
                    </h3>

                    {item.href ? (
                      <a
                        className="break-words text-slate-200 hover:underline"
                        href={item.href}
                      >
                        {item.texto}
                      </a>
                    ) : (
                      <p className="text-slate-200">
                        {item.texto}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <BotaoWhatsApp>
              Solicitar diagnóstico gratuito
            </BotaoWhatsApp>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}

      <footer className="bg-[#020D20] px-6 py-8 text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm md:flex-row">

          <p>
            © {new Date().getFullYear()} NDZ Tecnologia.
            Todos os direitos reservados.
          </p>

          <div className="flex gap-5">
            <a
              href="https://www.linkedin.com/company/ndztecnologia/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              LinkedIn
            </a>

            <a
              href="https://www.instagram.com/ndztecnologia/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Instagram
            </a>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
