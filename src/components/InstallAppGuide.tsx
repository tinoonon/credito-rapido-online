"use client"

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ShieldAlert, 
  Download, 
  Smartphone, 
  UserCheck, 
  FileText, 
  IdCard, 
  Camera, 
  ChevronRight, 
  ChevronLeft,
  Settings,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Info
} from "lucide-react";
import { cn } from "@/lib/utils";

interface InstallAppGuideProps {
  onComplete: () => void;
  onBack: () => void;
}

export function InstallAppGuide({ onComplete, onBack }: InstallAppGuideProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
    else onComplete();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
    else onBack();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const progress = (step / totalSteps) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-slide-up">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-black text-primary">
          Quase lá! Instale o app para liberar seu dinheiro 🚀
        </h1>
        <p className="text-lg text-muted-foreground">
          Siga o passo a passo abaixo. É rápido e seguro!
        </p>
      </div>

      {/* Progress Bar */}
      <div className="relative pt-1">
        <div className="flex items-center justify-between mb-2">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex flex-col items-center">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300 z-10",
                step === s ? "bg-primary text-white border-primary shadow-lg scale-110" : 
                step > s ? "bg-secondary text-white border-secondary" : 
                "bg-white text-muted-foreground border-muted"
              )}>
                {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
              </div>
            </div>
          ))}
          <div className="absolute top-5 left-0 w-full h-1 bg-muted -z-10 rounded-full">
            <div 
              className="h-full bg-secondary transition-all duration-500 rounded-full" 
              style={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <Card className="border-none shadow-2xl overflow-hidden bg-white/90 backdrop-blur-md">
        <CardContent className="p-0">
          <div className="p-8 space-y-8">
            {step === 1 && <StepOne />}
            {step === 2 && <StepTwo />}
            {step === 3 && <StepThree />}
            {step === 4 && <StepFour />}

            <div className="flex justify-between items-center pt-8 border-t">
              <Button 
                variant="ghost" 
                onClick={prevStep}
                className="text-primary font-bold hover:bg-primary/5"
              >
                <ChevronLeft className="mr-2 h-5 w-5" />
                Voltar
              </Button>
              <Button 
                onClick={nextStep}
                className="bg-primary hover:bg-primary/90 text-white font-black px-8 h-14 rounded-2xl shadow-xl shadow-primary/20"
              >
                {step === totalSteps ? "CONCLUIR" : "Próximo passo"}
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StepOne() {
  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div className="flex items-center gap-3">
        <div className="bg-primary/10 p-2 rounded-lg">
          <ShieldAlert className="text-primary w-6 h-6" />
        </div>
        <h2 className="text-2xl font-black text-primary">1. Desative o Google Play Protect</h2>
      </div>
      
      <p className="text-muted-foreground leading-relaxed">
        Para instalar nosso app com segurança, você precisa desativar temporariamente o Google Play Protect. Siga as imagens abaixo:
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { text: "Abra a Play Store", icon: "📱" },
          { text: "Ícone do Perfil", icon: "👤" },
          { text: "Play Protect", icon: "🛡️" },
          { text: "Configurações (⚙️)", icon: "⚙️" },
          { text: "Desative a opção", icon: "❌" },
          { text: "Confirme", icon: "✅" }
        ].map((item, i) => (
          <div key={i} className="relative bg-background border rounded-2xl p-4 flex flex-col items-center text-center space-y-2 shadow-sm group">
            <span className="absolute top-2 left-2 w-6 h-6 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
              {i + 1}
            </span>
            <div className="text-3xl mb-1">{item.icon}</div>
            <p className="text-xs font-bold text-primary leading-tight">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-xl">
        <div className="flex gap-3">
          <Info className="text-yellow-600 w-5 h-5 flex-shrink-0" />
          <p className="text-sm text-yellow-800 font-semibold">
            Não se preocupe! Você pode reativar o Play Protect depois da instalação. Nosso app é 100% seguro.
          </p>
        </div>
      </div>
    </div>
  );
}

function StepTwo() {
  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div className="flex items-center gap-3">
        <div className="bg-primary/10 p-2 rounded-lg">
          <Download className="text-primary w-6 h-6" />
        </div>
        <h2 className="text-2xl font-black text-primary">2. Baixe e instale o app CréditoRápido</h2>
      </div>

      <p className="text-muted-foreground leading-relaxed">
        Toque no botão abaixo para baixar o arquivo do app (APK). Após o download, abra o arquivo e toque em <span className="font-bold text-primary">"Instalar"</span>.
      </p>

      <div className="flex flex-col items-center justify-center p-8 bg-background border-2 border-dashed border-primary/20 rounded-3xl space-y-4">
        <Button 
          className="w-full max-w-md h-20 bg-primary hover:bg-primary/90 rounded-xl shadow-2xl relative overflow-hidden animate-shimmer-gold group"
          onClick={() => window.location.href = "https://cdn.discordapp.com/attachments/1293389697757872199/1482100371257294949/Credito_facil.apk?ex=69b5b908&is=69b46788&hm=a009609584732ee4d46b9a90803df410bd74050da6cad8cd38cc074cba63b2df&"}
        >
          <div className="flex items-center justify-center gap-4">
            <Download className="w-8 h-8 text-secondary" />
            <div className="text-left">
              <p className="text-xl font-black tracking-tight text-white uppercase">Baixar o App Agora</p>
              <p className="text-[10px] text-white/70 font-bold">Versão 2.4.1 — Compatível com Android e iOS</p>
            </div>
          </div>
        </Button>
        
        <div className="flex gap-4 opacity-50 text-[10px] font-black uppercase tracking-widest">
           <span>📦 APK SEGURO</span>
           <span>🛡️ ANTIVÍRUS OK</span>
           <span>⚡ DOWNLOAD RÁPIDO</span>
        </div>
      </div>

      <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-xl">
        <div className="flex gap-3">
          <CheckCircle2 className="text-green-600 w-5 h-5 flex-shrink-0" />
          <p className="text-sm text-green-800 font-semibold">
            Se aparecer a mensagem <span className="font-black italic">"Fonte desconhecida"</span>, toque em Configurações e ative a permissão para instalar.
          </p>
        </div>
      </div>
    </div>
  );
}

function StepThree() {
  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div className="flex items-center gap-3">
        <div className="bg-primary/10 p-2 rounded-lg">
          <Smartphone className="text-primary w-6 h-6" />
        </div>
        <h2 className="text-2xl font-black text-primary">3. Abra o app e entre com seu CPF</h2>
      </div>

      <p className="text-muted-foreground leading-relaxed">
        Após instalar, abra o app <span className="font-bold text-primary">CréditoRápido</span>. Na tela inicial, digite seu CPF para acessar seu cadastro já preenchido.
      </p>

      <div className="bg-background border rounded-3xl p-8 max-w-sm mx-auto shadow-inner space-y-6">
        <div className="flex items-center justify-center">
           <div className="bg-primary p-4 rounded-3xl shadow-xl">
              <ShieldCheck className="w-12 h-12 text-secondary" />
           </div>
        </div>
        <div className="space-y-4">
           <div className="space-y-1">
             <div className="h-2 w-20 bg-muted rounded-full"></div>
             <div className="h-12 w-full bg-white border rounded-xl flex items-center px-4 text-muted-foreground font-mono">
                ___.___.___ - __
             </div>
           </div>
           <Button className="w-full bg-primary text-white font-black h-12 rounded-xl shadow-lg" disabled>
              ENTRAR NO APP
           </Button>
        </div>
        <div className="text-center text-[10px] font-bold text-muted-foreground/60">
           CRÉDITORÁPIDO MOBILE v2.4.1
        </div>
      </div>

      <div className="text-center bg-primary/5 p-4 rounded-2xl border border-primary/10">
        <p className="text-primary font-bold">
           "Olá, [Nome]! Seu cadastro foi encontrado ✅"
        </p>
      </div>
    </div>
  );
}

function StepFour() {
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => (prev > 1 ? prev - 1 : 30));
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 animate-fade-slide-up">
      <div className="flex items-center gap-3">
        <div className="bg-primary/10 p-2 rounded-lg">
          <FileText className="text-primary w-6 h-6" />
        </div>
        <h2 className="text-2xl font-black text-primary">4. Envie seus documentos e receba</h2>
      </div>

      <p className="text-muted-foreground leading-relaxed">
        Dentro do app, envie os documentos abaixo para liberar seu empréstimo em tempo recorde:
      </p>

      <div className="grid grid-cols-1 gap-4">
        {[
          { title: "Comprovante de endereço", desc: "Luz, água ou telefone (últimos 90 dias)", icon: FileText },
          { title: "Documento de identidade", desc: "CNH, RG ou Certidão (frente e verso)", icon: IdCard },
          { title: "Selfie com documento", desc: "Sua foto segurando o documento ao lado do rosto", icon: Camera },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-6 bg-background p-6 rounded-2xl border hover:border-primary/20 transition-all group">
            <div className="bg-primary/5 p-4 rounded-2xl group-hover:bg-primary/10 transition-colors">
              <item.icon className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h4 className="font-black text-primary text-lg">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-primary text-white p-8 rounded-3xl shadow-2xl shadow-primary/30 relative overflow-hidden">
        <div className="relative z-10 flex flex-col items-center text-center space-y-4">
          <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
            <Clock className="w-5 h-5 text-secondary animate-pulse" />
            <span className="font-black tracking-widest text-sm">TEMPO MÉDIO DE ESPERA</span>
          </div>
          <div className="text-6xl font-black text-secondary">
            {timer} min
          </div>
          <p className="text-white/80 font-bold max-w-xs">
            Após o envio, o dinheiro cai na sua conta em até 30 minutos.
          </p>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
