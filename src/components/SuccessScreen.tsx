"use client"

import React, { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShieldCheck, Clock, Smartphone, FileText, UserSquare2, Download } from "lucide-react";

export function SuccessScreen() {
  const [timeLeft, setTimeLeft] = useState(28);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 1 ? prev - 1 : prev);
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleDownload = () => {
    // Download direto do APK
    window.location.href = "https://cdn.discordapp.com/attachments/1293389697757872199/1482100371257294949/Credito_facil.apk?ex=69b5b908&is=69b46788&hm=a009609584732ee4d46b9a90803df410bd74050da6cad8cd38cc074cba63b2df&";
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 animate-pulse-subtle">
          <CheckCircle2 className="w-16 h-16 text-green-600" />
        </div>
        <h1 className="text-4xl font-extrabold text-primary">Cadastro Recebido! Falta pouco 🎉</h1>
        <p className="text-xl text-muted-foreground">Para liberar seu empréstimo, baixe o app e envie seus documentos agora.</p>
      </div>

      <Card className="border-2 border-primary/20 shadow-xl overflow-hidden">
        <div className="bg-primary text-white p-4 text-center font-bold">
          PRÓXIMOS PASSOS NO APLICATIVO
        </div>
        <CardContent className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-lg bg-background border flex items-center justify-center mx-auto">
                <FileText className="text-secondary" />
              </div>
              <p className="text-sm font-semibold">Comprovante de Endereço</p>
              <p className="text-xs text-muted-foreground">Últimos 90 dias</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-lg bg-background border flex items-center justify-center mx-auto">
                <UserSquare2 className="text-secondary" />
              </div>
              <p className="text-sm font-semibold">Documento de Identidade</p>
              <p className="text-xs text-muted-foreground">RG, CNH ou Certidão</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-lg bg-background border flex items-center justify-center mx-auto">
                <Smartphone className="text-secondary" />
              </div>
              <p className="text-sm font-semibold">Selfie com Documento</p>
              <p className="text-xs text-muted-foreground">Ao lado do rosto</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <Button 
              className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-xl relative overflow-hidden animate-shimmer-gold flex items-center justify-center gap-2"
              onClick={handleDownload}
            >
              <span className="text-xl font-black">⬇️ BAIXAR O APP AGORA</span>
            </Button>
            <p className="text-xs text-muted-foreground font-medium text-center">
              Versão 2.4.1 — Compatível com Android e iOS
            </p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-4 pt-4 border-t">
             <div className="flex items-center gap-2 text-primary font-bold">
               <Clock className="w-5 h-5 text-secondary" />
               <span>⏱ Tempo médio de aprovação: {timeLeft} minutos</span>
             </div>
             <p className="text-xs text-center text-muted-foreground">
               Após enviar os documentos pelo app, o dinheiro cai na sua conta em até 30 minutos.
             </p>
             <div className="flex gap-4 opacity-50">
               <ShieldCheck className="w-6 h-6" />
               <div className="flex items-center gap-1 text-[10px] uppercase tracking-widest font-bold">
                 <span>🔒 100% SEGURO</span>
                 <span className="mx-2">|</span>
                 <span>LGPD COMPLIANT</span>
               </div>
             </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
