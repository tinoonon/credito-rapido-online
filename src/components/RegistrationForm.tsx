"use client"

import React, { useState } from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { maskCPF, maskPhone, maskCEP } from "@/lib/loan-utils";
import { Loader2, ChevronLeft, ChevronRight, Check } from "lucide-react";

const formSchema = z.object({
  // Step 1
  fullName: z.string().min(10, "Nome completo é obrigatório"),
  motherName: z.string().min(10, "Nome da mãe é obrigatório"),
  birthDate: z.string().min(8, "Data de nascimento inválida"),
  cpf: z.string().length(14, "CPF inválido"),
  phone: z.string().min(14, "Telefone inválido"),
  email: z.string().email("Email inválido"),
  // Step 2
  cep: z.string().length(9, "CEP inválido"),
  address: z.string().min(5, "Endereço obrigatório"),
  number: z.string().min(1, "Número obrigatório"),
  complement: z.string().optional(),
  neighborhood: z.string().min(2, "Bairro obrigatório"),
  city: z.string().min(2, "Cidade obrigatória"),
  state: z.string().length(2, "Estado inválido"),
  // Step 3
  income: z.string().min(1, "Renda mensal obrigatória"),
  incomeType: z.string().min(1, "Tipo de renda obrigatório"),
  bank: z.string().min(2, "Banco obrigatório"),
  agency: z.string().min(2, "Agência obrigatória"),
  account: z.string().min(2, "Conta obrigatória"),
});

type FormData = z.infer<typeof formSchema>;

interface RegistrationFormProps {
  onComplete: () => void;
  onBack: () => void;
}

export function RegistrationForm({ onComplete, onBack }: RegistrationFormProps) {
  const [step, setStep] = useState(1);
  const [loadingCEP, setLoadingCEP] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "", motherName: "", birthDate: "", cpf: "", phone: "", email: "",
      cep: "", address: "", number: "", complement: "", neighborhood: "", city: "", state: "",
      income: "", incomeType: "clt", bank: "", agency: "", account: ""
    }
  });

  const nextStep = async () => {
    const fields = step === 1 
      ? ["fullName", "motherName", "birthDate", "cpf", "phone", "email"]
      : ["cep", "address", "number", "neighborhood", "city", "state"];
    
    const isValid = await form.trigger(fields as any);
    if (isValid) setStep(step + 1);
  };

  const prevStep = () => {
    if (step === 1) onBack();
    else setStep(step - 1);
  };

  const onSubmit = (data: FormData) => {
    console.log("Final submission:", data);
    onComplete();
  };

  const handleCEPChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const masked = maskCEP(e.target.value);
    form.setValue("cep", masked);
    
    if (masked.length === 9) {
      setLoadingCEP(true);
      try {
        const cleanCEP = masked.replace(/\D/g, '');
        const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);
        const data = await response.json();
        if (!data.erro) {
          form.setValue("address", data.logradouro);
          form.setValue("neighborhood", data.bairro);
          form.setValue("city", data.localidade);
          form.setValue("state", data.uf);
          form.clearErrors(["address", "neighborhood", "city", "state"]);
        }
      } catch (err) {
        console.error("CEP fetch failed", err);
      } finally {
        setLoadingCEP(false);
      }
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl">
      <CardHeader className="space-y-4">
        <div className="flex justify-between items-center mb-2">
          <div className="flex space-x-2 w-full max-w-xs">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`flex-1 h-2 rounded-full transition-all duration-500 ${step >= s ? 'bg-primary' : 'bg-muted'}`} 
              />
            ))}
          </div>
          <span className="text-xs font-bold text-primary uppercase">Passo {step} de 3</span>
        </div>
        <CardTitle className="text-2xl font-bold">
          {step === 1 && "Dados Pessoais"}
          {step === 2 && "Seu Endereço"}
          {step === 3 && "Informações Financeiras"}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {step === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-full space-y-2">
                <Label>Nome Completo</Label>
                <Input {...form.register("fullName")} placeholder="Seu nome completo" />
                {form.formState.errors.fullName && <p className="text-xs text-destructive">{form.formState.errors.fullName.message}</p>}
              </div>
              <div className="col-span-full space-y-2">
                <Label>Nome da Mãe</Label>
                <Input {...form.register("motherName")} placeholder="Nome completo da sua mãe" />
                {form.formState.errors.motherName && <p className="text-xs text-destructive">{form.formState.errors.motherName.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>Data de Nascimento</Label>
                <Input type="date" {...form.register("birthDate")} />
                {form.formState.errors.birthDate && <p className="text-xs text-destructive">{form.formState.errors.birthDate.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>CPF</Label>
                <Input 
                  {...form.register("cpf")} 
                  onChange={(e) => form.setValue("cpf", maskCPF(e.target.value))} 
                  placeholder="000.000.000-00" 
                />
                {form.formState.errors.cpf && <p className="text-xs text-destructive">{form.formState.errors.cpf.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>Telefone Celular</Label>
                <Input 
                  {...form.register("phone")} 
                  onChange={(e) => form.setValue("phone", maskPhone(e.target.value))} 
                  placeholder="(00) 00000-0000" 
                />
                {form.formState.errors.phone && <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>E-mail</Label>
                <Input type="email" {...form.register("email")} placeholder="seu@email.com" />
                {form.formState.errors.email && <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2 md:col-span-1">
                <Label>CEP</Label>
                <div className="relative">
                  <Input 
                    {...form.register("cep")} 
                    onChange={handleCEPChange} 
                    placeholder="00000-000" 
                    maxLength={9}
                  />
                  {loadingCEP && <Loader2 className="absolute right-3 top-2.5 h-4 w-4 animate-spin text-primary" />}
                </div>
                {form.formState.errors.cep && <p className="text-xs text-destructive">{form.formState.errors.cep.message}</p>}
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Endereço</Label>
                <Input {...form.register("address")} placeholder="Rua, Avenida, etc." />
                {form.formState.errors.address && <p className="text-xs text-destructive">{form.formState.errors.address.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>Número</Label>
                <Input {...form.register("number")} placeholder="123" />
                {form.formState.errors.number && <p className="text-xs text-destructive">{form.formState.errors.number.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>Complemento (Opcional)</Label>
                <Input {...form.register("complement")} placeholder="Apto, Bloco, etc." />
              </div>
              <div className="space-y-2">
                <Label>Bairro</Label>
                <Input {...form.register("neighborhood")} placeholder="Seu bairro" />
                {form.formState.errors.neighborhood && <p className="text-xs text-destructive">{form.formState.errors.neighborhood.message}</p>}
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Cidade</Label>
                <Input {...form.register("city")} placeholder="Sua cidade" />
                {form.formState.errors.city && <p className="text-xs text-destructive">{form.formState.errors.city.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>Estado</Label>
                <Input {...form.register("state")} placeholder="UF" maxLength={2} />
                {form.formState.errors.state && <p className="text-xs text-destructive">{form.formState.errors.state.message}</p>}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Renda Mensal</Label>
                <Input {...form.register("income")} placeholder="R$ 0,00" />
                {form.formState.errors.income && <p className="text-xs text-destructive">{form.formState.errors.income.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>Tipo de Renda</Label>
                <Select onValueChange={(v) => form.setValue("incomeType", v)} defaultValue="clt">
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="clt">CLT (Carteira Assinada)</SelectItem>
                    <SelectItem value="autonomo">Autônomo</SelectItem>
                    <SelectItem value="aposentado">Aposentado / Pensionista</SelectItem>
                    <SelectItem value="outros">Outros</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-full space-y-2">
                <Label>Banco para Recebimento</Label>
                <Input {...form.register("bank")} placeholder="Ex: Nubank, Itaú, BB..." />
              </div>
              <div className="space-y-2">
                <Label>Agência</Label>
                <Input {...form.register("agency")} placeholder="0001" />
              </div>
              <div className="space-y-2">
                <Label>Número da Conta</Label>
                <Input {...form.register("account")} placeholder="12345-6" />
              </div>
            </div>
          )}

          <div className="flex justify-between pt-6 border-t">
            <Button type="button" variant="outline" onClick={prevStep}>
              <ChevronLeft className="mr-2 h-4 w-4" />
              Voltar
            </Button>
            
            {step < 3 ? (
              <Button type="button" onClick={nextStep} className="bg-primary hover:bg-primary/90">
                Continuar
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" className="bg-secondary hover:bg-secondary/90 text-white font-bold px-8">
                FINALIZAR CADASTRO
                <Check className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
