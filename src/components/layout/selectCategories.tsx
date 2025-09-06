"use client";

import { Controller, Control } from "react-hook-form";
import { FormData } from "@/types/form";

//Componentes
import { 
    Select,     SelectTrigger, SelectContent, 
    SelectItem, SelectValue
} from "@/components/ui/select";

export default function SelectCategories({control}: {control: Control<FormData>}) {
    return (
        <Controller 
            name = "productCategory"
            control = {control}
            rules = {{ required: "Categoria do produto é obrigatória" }}
            render = {({ field }) => (
                <Select 
                    onValueChange = {field.onChange} value = {field.value}
                >
                    <SelectTrigger className = "bg-secondary/30 border-secondary w-full">
                        <SelectValue placeholder = "Selecione a Categoria do Produto" />
                    </SelectTrigger>
                    <SelectContent className = "bg-secondary-foreground border-secondary">
                        <SelectItem value = "eletronicos">Eletrônicos</SelectItem>
                        <SelectItem value = "roupas">Roupas</SelectItem>
                        <SelectItem value = "moveis">Móveis</SelectItem>
                        <SelectItem value = "alimentos">Alimentos</SelectItem>
                        <SelectItem value = "brinquedos">Brinquedos</SelectItem>
                        <SelectItem value = "esportes">Esportes</SelectItem>
                        <SelectItem value = "beleza">Beleza</SelectItem>
                        <SelectItem value = "automotivo">Automotivo</SelectItem>
                        <SelectItem value = "livros">Livros</SelectItem>
                        <SelectItem value = "jardinagem">Jardinagem</SelectItem>
                        <SelectItem value = "saude">Saúde</SelectItem>
                        <SelectItem value = "outros">Outros</SelectItem>
                    </SelectContent>
                </Select>
            )}
        />
    )
}