"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Types
import { formSchema, FormData } from "@/types/form";

// Componentes
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import Menu from "@/components/layout/menu";
import SelectCategories from "@/components/layout/selectCategories";

import produtos from "@/util/listProdutos";
import Products from "@/types/products";

export default function GenerateProducts({}) {
    const { register, control, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema)
    })
    const queryClient = useQueryClient();
    
    const mutation = useMutation({
        mutationFn: async (data: FormData) => {
            // Simulando uma chamada de API para criar um novo produto
            const newProduct: Products = {
                id: produtos.length + 1,
                name: data.productName,
                price: data.productPrice,
                description: data.productDescription,
                quantity: data.productQuantity || 0,
                categories: data.productCategory
            };
            produtos.push(newProduct); // Adiciona o novo produto à lista simulada
            return [newProduct]; // Retorna o novo produto em um array para simular a resposta da API
        },
        onSuccess: (data : Products[]) => {
            queryClient.invalidateQueries({ queryKey: ["produtos"] });
            console.log("Produto gerado com sucesso:", data);
        }
    })

    const onSubmit = (data: FormData) => {
        mutation.mutate(data);
    }

    return (
        <div className = "flex flex-col items-center mt-100px h-screen gap-6 pl-4 w-full" >

            <Menu />

            <form className = "pt-4 w-1/2 grid gap-4" onSubmit = {handleSubmit(onSubmit)} >
                <Label htmlFor="productName" className = "font-text text-md">Nome do Produto:</Label>
                <Input 
                    type="text" 
                    placeholder="Nome do Produto" 
                    className = "bg-secondary/30 border-secondary" 
                    {...register("productName")} 
                />
                {errors.productName && <span className = "text-destructive font-text text-sm">{errors.productName.message}</span>}

                <Label htmlFor="productDescription" className = "font-text text-md">Descrição do Produto:</Label>
                <Textarea
                    placeholder="Descrição do Produto" 
                    className = "bg-secondary/30 border-secondary w-full p-2 rounded-md" 
                    {...register("productDescription")}
                />
                {errors.productDescription && <span className = "text-destructive font-text text-sm">{errors.productDescription.message}</span>}

                <Label htmlFor="productPrice" className = "font-text text-md">Preço do Produto:</Label>
                <Input 
                    type = "number" 
                    placeholder = "Preço do Produto" 
                    className = "bg-secondary/30 border-secondary" 
                    {...register ("productPrice", {
                        required: "Preço do produto é obrigatório",
                        valueAsNumber: true,
                    })}
                />
                {errors.productPrice && <span className = "text-destructive font-text text-sm">{errors.productPrice.message}</span>}

                <Label htmlFor="productQuantity" className = "font-text text-md">Quantidade do Produto:</Label>
                <Input 
                    type = "number" 
                    placeholder = "Quantidade do Produto" 
                    className = "bg-secondary/30 border-secondary"
                    {...register ("productQuantity", {
                        valueAsNumber: true,
                    })}
                />
                {errors.productQuantity && <span className = "text-destructive font-text text-sm">{errors.productQuantity.message}</span>}

                <Label htmlFor="productCategory" className = "font-text text-md">Categoria do Produto:</Label>
                <SelectCategories control = {control} />
                {errors.productCategory && <span className = "text-destructive font-text text-sm">{errors.productCategory.message}</span>}
                
                <div className = "flex justify-end gap-4">
                    <Button variant = "destructive" className="bg-destructive w-1/4 mt-6 ml-4 hover:bg-destructive/70 hover:transition-colors " type = "reset">Limpar</Button>
                    <Button variant = "default" className="bg-action w-1/4 my-6 hover:bg-action/70 hover:transition-colors " type = "submit">Gerar Produto</Button>
                </div>
            </form>
        </div>
    )
}