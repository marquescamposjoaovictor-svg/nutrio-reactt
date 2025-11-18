import React from "react";
import { motion } from "framer-motion";

export default function NutrioLanding() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 antialiased">
      <header className="bg-white/60 backdrop-blur-sm sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-400 to-emerald-600 shadow-md flex items-center justify-center text-white font-bold">N</div>
            <div>
              <h1 className="text-lg font-semibold">NUTRIO</h1>
              <p className="text-xs text-slate-500 -mt-1">Nutrição que aprende com você</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            <a className="hover:underline" href="#features">Recursos</a>
            <a className="hover:underline" href="#plans">Planos</a>
            <a className="hover:underline" href="#team">Equipe</a>
            <a className="hover:underline" href="#contact">Contato</a>
            <a className="ml-4 px-4 py-2 rounded-md bg-emerald-600 text-white font-medium shadow-sm" href="#signup">Comece grátis</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-extrabold leading-tight">
              Nutrição inteligente que entende sua rotina — e evolui com você.
            </motion.h2>
            <p className="mt-6 text-lg text-slate-600">
              NUTRIO usa IA para criar planos alimentares personalizados, adaptar receitas ao que você tem em casa e ajustar metas com base em sono, treino e exames — tudo automaticamente.
            </p>

            <div className="mt-8 flex gap-4">
              <a href="#signup" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 text-white font-semibold shadow hover:brightness-105">Comece grátis</a>
              <a href="#features" className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-200 text-slate-700">Ver recursos</a>
            </div>

            <div className="mt-6 text-sm text-slate-500">Usado por pessoas reais para perder peso, ganhar massa e manter saúde ao longo do tempo.</div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-sm text-slate-700">
              <div className="p-3 rounded-lg bg-white border border-slate-100 shadow-sm">Planos personalizados</div>
              <div className="p-3 rounded-lg bg-white border border-slate-100 shadow-sm">Reconhecimento por foto</div>
              <div className="p-3 rounded-lg bg-white border border-slate-100 shadow-sm">Ajuste em tempo real</div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl bg-gradient-to-b from-white to-slate-50 p-6 shadow-xl border border-slate-100">
              <img
                alt="app preview"
                src="/src/assets/app-preview.jpg"
                className="w-full rounded-lg object-cover shadow-inner"
              />
            </div>

            <div className="absolute -bottom-6 left-6 grid grid-cols-3 gap-3">
              <div className="w-40 p-3 rounded-lg bg-white shadow border border-slate-100">
                <div className="text-xs text-slate-400">Sessões</div>
                <div className="text-xl font-semibold">+10k</div>
              </div>
              <div className="w-40 p-3 rounded-lg bg-white shadow border border-slate-100">
                <div className="text-xs text-slate-400">Avaliação média</div>
                <div className="text-xl font-semibold">4.7</div>
              </div>
              <div className="w-40 p-3 rounded-lg bg-white shadow border border-slate-100">
                <div className="text-xs text-slate-400">Usuários ativos</div>
                <div className="text-xl font-semibold">8k</div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="bg-white">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <h3 className="text-2xl font-bold">O que a NUTRIO faz</h3>
            <p className="mt-2 text-slate-600">Tudo que você precisa para comer melhor — sem complicação.</p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl border border-slate-100 bg-slate-50 shadow-sm">
                <h4 className="font-semibold">Plano personalizável por IA</h4>
                <p className="mt-2 text-sm text-slate-600">Metas e refeições moldadas ao seu metabolismo, rotina e exames.</p>
              </div>

              <div className="p-6 rounded-2xl border border-slate-100 bg-slate-50 shadow-sm">
                <h4 className="font-semibold">Reconhecimento por foto</h4>
                <p className="mt-2 text-sm text-slate-600">Tire foto do prato e receba a estimativa de porções e macros automaticamente.</p>
              </div>

              <div className="p-6 rounded-2xl border border-slate-100 bg-slate-50 shadow-sm">
                <h4 className="font-semibold">Lista de compras inteligente</h4>
                <p className="mt-2 text-sm text-slate-600">Receitas e substituições que cabem no seu orçamento e tempo.</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-white border border-slate-100 shadow-sm">
                <h5 className="font-semibold">Integração com exames</h5>
                <p className="mt-2 text-sm text-slate-600">Importe resultados laboratoriais para ajustar metas médicas (ex.: glicemia, colesterol).</p>
              </div>

              <div className="p-6 rounded-xl bg-white border border-slate-100 shadow-sm">
                <h5 className="font-semibold">Acompanhamento contínuo</h5>
                <p className="mt-2 text-sm text-slate-600">A IA ajusta o plano conforme seu sono, exercício e feedback diário.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="plans" className="max-w-6xl mx-auto px-6 py-16">
          <h3 className="text-2xl font-bold">Planos</h3>
          <p className="mt-2 text-slate-600">Escolha um plano que se encaixa na sua jornada.</p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="text-xs text-slate-400">Básico</div>
              <div className="mt-2 text-3xl font-extrabold">Grátis</div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>Plano semanal gerado pela IA</li>
                <li>Lista de compras</li>
                <li>Registro manual de refeições</li>
              </ul>
              <a className="mt-6 inline-block px-4 py-2 rounded-md border border-emerald-600 text-emerald-600 font-medium" href="#signup">Começar</a>
            </div>

            <div className="p-6 rounded-2xl border border-emerald-600 bg-emerald-50 shadow-md">
              <div className="text-xs text-slate-400">Pro</div>
              <div className="mt-2 text-3xl font-extrabold">R$39,90<span className="text-sm font-medium">/mês</span></div>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li>Reconhecimento por foto</li>
                <li>Substituições inteligentes</li>
                <li>Relatórios e exportação</li>
              </ul>
              <a className="mt-6 inline-block px-4 py-2 rounded-md bg-emerald-600 text-white font-medium" href="#signup">Assinar</a>
            </div>

            <div className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="text-xs text-slate-400">Premium</div>
              <div className="mt-2 text-3xl font-extrabold">R$99<span className="text-sm font-medium">/mês</span></div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>Nutricionista + IA</li>
                <li>Acompanhamento mensal</li>
                <li>Consultas e ajustes</li>
              </ul>
              <a className="mt-6 inline-block px-4 py-2 rounded-md border border-slate-200 text-slate-700 font-medium" href="#contact">Fale conosco</a>
            </div>
          </div>
        </section>

        <section id="signup" className="max-w-6xl mx-auto px-6 py-16">
          <div className="rounded-2xl p-8 bg-gradient-to-r from-emerald-600 to-green-400 text-white shadow-lg">
            <div className="md:flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold">Pronto para transformar sua relação com a comida?</h3>
                <p className="mt-1 text-white/90">Crie sua conta e experimente 7 dias grátis do plano Pro.</p>
              </div>
              <div className="mt-6 md:mt-0">
                <a href="#" className="inline-block px-6 py-3 rounded-full bg-white text-emerald-600 font-semibold">Criar conta</a>
              </div>
            </div>
          </div>
        </section>

        <section id="team" className="bg-white/40">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <h3 className="text-2xl font-bold">Equipe</h3>
            <p className="mt-2 text-slate-600">Pequena equipe multidisciplinar: nutrição, dados e produto.</p>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: 'Mariana Silva', role: 'Nutricionista' },
                { name: 'Rafael Costa', role: 'CTO' },
                { name: 'Lucia Pereira', role: 'Product' },
                { name: 'Guilherme N.', role: 'Growth' },
              ].map((p) => (
                <div key={p.name} className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm text-center">
                  <div className="mx-auto w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center text-xl font-semibold">{p.name.split(' ').map(n => n[0]).slice(0,2).join('')}</div>
                  <div className="mt-4 font-medium">{p.name}</div>
                  <div className="text-sm text-slate-500">{p.role}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div>
              <h4 className="text-xl font-bold">Fale conosco</h4>
              <p className="mt-2 text-slate-600">Dúvidas comerciais, parcerias ou imprensa? Envie uma mensagem.</p>

              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div>Email: ola@nutrio.ai</div>
                <div>Local: Castro - Paraná, BR</div>
                <div>Telefone: +55 42998545861 </div>
              </div>
            </div>

            <form className="p-6 rounded-xl bg-white border border-slate-100 shadow-sm">
              <label className="block text-sm font-medium text-slate-700">Seu nome</label>
              <input className="mt-2 block w-full rounded-md border border-slate-200 px-3 py-2" placeholder="Nome completo" />

              <label className="block text-sm font-medium text-slate-700 mt-4">Email</label>
              <input className="mt-2 block w-full rounded-md border border-slate-200 px-3 py-2" placeholder="voce@exemplo.com" />

              <label className="block text-sm font-medium text-slate-700 mt-4">Mensagem</label>
              <textarea className="mt-2 block w-full rounded-md border border-slate-200 px-3 py-2" rows={4} placeholder="Como podemos ajudar?"></textarea>

              <div className="mt-4 flex justify-end">
                <button className="px-4 py-2 rounded-md bg-emerald-600 text-white font-medium">Enviar</button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="mt-12 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-slate-600">© {new Date().getFullYear()} NUTRIO — Nutrição Inteligente</div>
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <a className="hover:underline" href="#">Privacidade</a>
            <a className="hover:underline" href="#">Termos</a>
            <a className="hover:underline" href="#">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
