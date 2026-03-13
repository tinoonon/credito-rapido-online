"use client"

import React, { useState } from 'react';
import { LoanSimulator } from "@/components/LoanSimulator";
import { RegistrationForm } from "@/components/RegistrationForm";
import { SuccessScreen } from "@/components/SuccessScreen";
import { InstallAppGuide } from "@/components/InstallAppGuide";
import { Button } from "@/components/ui/button";
import { 
  Zap, 
  ShieldCheck, 
  Clock, 
  Smartphone, 
  CheckCircle2, 
  Users, 
  Headset, 
  Lock
} from "lucide-react";

type ViewState = 'HOME' | 'FORM' | 'INSTALL_GUIDE' | 'SUCCESS';

export default function HomePage() {
  const [view, setView] = useState<ViewState>('HOME');

  const handleStartApplication = () => {
    setView('FORM');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormComplete = () => {
    setView('INSTALL_GUIDE');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-body">
      {/* HEADER */}
      <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-primary/10 h-20">
        <div className="container mx-auto h-full flex items-center justify-between px-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('HOME')}>
            <div className="bg-primary p-2 rounded-xl">
              <Zap className="text-secondary w-6 h-6 fill-secondary" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-primary">Crédito<span className="text-secondary">Rápido</span></span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-primary/80">
            <a href="#como-funciona" className="hover:text-primary transition-colors">Como Funciona</a>
            <a href="#vantagens" className="hover:text-primary transition-colors">Vantagens</a>
            <a href="#seguranca" className="hover:text-primary transition-colors">Segurança</a>
            <a href="#contato" className="hover:text-primary transition-colors">Contato</a>
          </nav>

          <Button 
            className="bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-6"
            onClick={handleStartApplication}
          >
            Simular Agora
          </Button>
        </div>
      </header>

      <main className="flex-grow pt-24 pb-20">
        {view === 'HOME' && (
          <div className="space-y-32">
            {/* HERO SECTION */}
            <section className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-full border border-primary/10 text-primary font-bold text-xs">
                  <span className="animate-pulse flex h-2 w-2 rounded-full bg-secondary"></span>
                  DINHEIRO RÁPIDO E 100% ONLINE
                </div>
                <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] text-primary">
                  Dinheiro na sua conta em até <span className="text-secondary">30 minutos</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0">
                  Empréstimo pessoal rápido, sem burocracia e com aprovação imediata pelo celular.
                </p>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  {[
                    { icon: CheckCircle2, text: "Aprovação Imediata" },
                    { icon: Zap, text: "Cai em 30 min" },
                    { icon: ShieldCheck, text: "100% Seguro" },
                    { icon: Smartphone, text: "Pelo App" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border shadow-sm text-sm font-semibold text-primary/70">
                      <item.icon className="w-4 h-4 text-secondary" />
                      {item.text}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-3xl rounded-full"></div>
                <LoanSimulator onConfirm={handleStartApplication} />
              </div>
            </section>

            {/* COMO FUNCIONA */}
            <section id="como-funciona" className="container mx-auto px-4 space-y-16">
              <div className="text-center space-y-4 max-w-2xl mx-auto">
                <h2 className="text-4xl font-black text-primary">Como Funciona</h2>
                <p className="text-muted-foreground">O caminho mais curto entre você e o seu crédito.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { step: "01", title: "Preencha seus dados", desc: "Simule e preencha o formulário rápido em menos de 2 minutos.", icon: Smartphone },
                  { step: "02", title: "Baixe o app", desc: "Envie seus documentos de forma segura diretamente pelo nosso aplicativo.", icon: Smartphone },
                  { step: "03", title: "Receba o dinheiro", desc: "Após a aprovação, o dinheiro cai na sua conta em até 30 minutos.", icon: Zap },
                ].map((item, i) => (
                  <div key={i} className="relative p-8 bg-white rounded-3xl border shadow-sm group hover:border-primary/20 transition-all">
                    <div className="absolute top-4 right-4 text-6xl font-black text-primary/5 group-hover:text-primary/10 transition-colors">{item.step}</div>
                    <div className="bg-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                      <item.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-4">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* VANTAGENS */}
            <section id="vantagens" className="bg-primary py-32 text-white">
              <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="space-y-8">
                  <h2 className="text-5xl font-black leading-tight">Vantagens de escolher a <br/><span className="text-secondary italic">CréditoRápido</span></h2>
                  <p className="text-white/70 text-lg">Inovamos o mercado de crédito pessoal no Brasil com tecnologia e transparência.</p>
                  <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-black h-16 px-10 rounded-2xl text-xl shadow-2xl shadow-secondary/20" onClick={handleStartApplication}>
                    Simular Agora
                  </Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: "Sem consulta SPC", desc: "Análise flexível para negativados.", icon: Users },
                    { title: "Aprovação Flash", desc: "Sua resposta em poucos minutos.", icon: Clock },
                    { title: "100% Digital", desc: "Resolva tudo pelo celular.", icon: Smartphone },
                    { title: "Suporte 24h", desc: "Atendimento especializado sempre.", icon: Headset },
                  ].map((item, i) => (
                    <div key={i} className="bg-white/5 backdrop-blur border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors cursor-default">
                      <item.icon className="w-10 h-10 text-secondary mb-4" />
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-white/60 text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SEGURANÇA */}
            <section id="seguranca" className="container mx-auto px-4 text-center space-y-12">
              <div className="max-w-xl mx-auto space-y-4">
                 <div className="inline-flex p-3 bg-secondary/10 rounded-2xl">
                   <Lock className="text-secondary w-8 h-8" />
                 </div>
                 <h2 className="text-4xl font-black text-primary">Sua segurança é nossa prioridade</h2>
                 <p className="text-muted-foreground">Utilizamos criptografia de ponta a ponta e seguimos rigorosamente a LGPD.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all">
                 <ShieldCheck className="w-12 h-12" />
                 <div className="font-black text-2xl">SSL CERTIFIED</div>
                 <div className="font-black text-2xl">DATA SECURE</div>
                 <div className="font-black text-2xl">LGPD READY</div>
              </div>
            </section>
          </div>
        )}

        {view === 'FORM' && (
          <div className="container mx-auto px-4 animate-in fade-in slide-in-from-top-4 duration-500">
            <RegistrationForm onComplete={handleFormComplete} onBack={() => setView('HOME')} />
          </div>
        )}

        {view === 'INSTALL_GUIDE' && (
          <div className="container mx-auto px-4">
            <InstallAppGuide onComplete={() => setView('SUCCESS')} onBack={() => setView('FORM')} />
          </div>
        )}

        {view === 'SUCCESS' && (
          <div className="container mx-auto px-4">
            <SuccessScreen />
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer id="contato" className="bg-background border-t border-primary/5 py-20 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-primary p-2 rounded-xl">
                  <Zap className="text-secondary w-6 h-6 fill-secondary" />
                </div>
                <span className="text-2xl font-black tracking-tighter text-primary">Crédito<span className="text-secondary">Rápido</span></span>
              </div>
              <p className="text-muted-foreground max-w-sm">
                A CréditoRápido é uma correspondente bancária digital que facilita o acesso ao crédito pessoal de forma justa e transparente.
              </p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>CNPJ: 12.345.678/0001-99 </p>
                <p>Avenida Paulista, 1000 - Bela Vista, São Paulo - SP</p>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-primary">Links Rápidos</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Início</a></li>
                <li><a href="#como-funciona" className="hover:text-primary">Como Funciona</a></li>
                <li><a href="#vantagens" className="hover:text-primary">Vantagens</a></li>
                <li><a href="#" className="hover:text-primary">Políticas de Privacidade</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-primary">Atendimento</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>0800-000-0000</li>
                <li>contato@creditorapido.com.br</li>
                <li>WhatsApp: (21) 99825-8966</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground font-semibold">
            <p>© 2024 CréditoRápido. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <span>🔒 Site Protegido</span>
              <span>📱 App disponível</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
