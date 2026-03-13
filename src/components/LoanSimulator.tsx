"use client"

import React, { useState, useMemo } from 'react';
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calculateInstallment, formatCurrency } from "@/lib/loan-utils";
import { ArrowRight, Info } from "lucide-react";

interface LoanSimulatorProps {
  onConfirm: (data: { amount: number; installments: number }) => void;
}

const INTEREST_RATE = 0.40; // 40% fixo sobre o valor

export function LoanSimulator({ onConfirm }: LoanSimulatorProps) {
  const [amount, setAmount] = useState(2500);
  const [installments, setInstallments] = useState(6);

  const installmentValue = useMemo(() => {
    return calculateInstallment(amount, INTEREST_RATE, installments);
  }, [amount, installments]);

  const totalToPay = useMemo(() => {
    return amount * (1 + INTEREST_RATE);
  }, [amount]);

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-2xl border-primary/10 overflow-hidden bg-white/80 backdrop-blur-sm">
      <CardHeader className="bg-primary text-white p-6">
        <CardTitle className="text-xl flex items-center gap-2">
          Simule seu Empréstimo
        </CardTitle>
        <p className="text-white/80 text-sm">Escolha o valor e as parcelas ideais para você.</p>
      </CardHeader>
      <CardContent className="p-8 space-y-8">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-700">Quanto você precisa?</span>
            <span className="text-2xl font-bold text-primary">{formatCurrency(amount)}</span>
          </div>
          <Slider
            value={[amount]}
            min={500}
            max={5000}
            step={100}
            onValueChange={(val) => setAmount(val[0])}
            className="py-4"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>R$ 500</span>
            <span>R$ 5.000</span>
          </div>
        </div>

        <div className="space-y-4">
          <span className="font-semibold text-gray-700">Em quantas parcelas?</span>
          <Select value={String(installments)} onValueChange={(val) => setInstallments(Number(val))}>
            <SelectTrigger className="w-full h-12 text-lg">
              <SelectValue placeholder="Selecione as parcelas" />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 6, 12].map((n) => (
                <SelectItem key={n} value={String(n)} className="text-lg">
                  {n}x de {formatCurrency(calculateInstallment(amount, INTEREST_RATE, n))}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="bg-background rounded-xl p-6 space-y-4 border border-primary/5">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Valor solicitado</p>
              <p className="font-bold text-lg">{formatCurrency(amount)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Total de parcelas</p>
              <p className="font-bold text-lg">{installments}x</p>
            </div>
          </div>
          <hr className="border-border" />
          <div className="flex justify-between items-end">
            <div>
              <p className="text-muted-foreground text-sm">Valor de cada parcela</p>
              <p className="text-3xl font-black text-primary">{formatCurrency(installmentValue)}</p>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground text-xs">Total a pagar</p>
              <p className="font-bold text-gray-700">{formatCurrency(totalToPay)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground bg-white p-2 rounded border border-dashed">
            <Info className="w-3 h-3 text-secondary" />
            Taxa fixa de conveniência: 40%. Sujeito a análise de crédito.
          </div>
        </div>

        <Button 
          size="lg" 
          className="w-full h-16 text-lg font-bold group bg-primary hover:bg-primary/90 shadow-lg"
          onClick={() => onConfirm({ amount, installments })}
        >
          QUERO ESSE EMPRÉSTIMO
          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
  );
}
