"use client";

import { useQuery } from "@tanstack/react-query";
import { 
    BarChart, ResponsiveContainer, CartesianGrid,
    XAxis, YAxis, Tooltip, 
    Legend, Bar,
} from "recharts";

import produtos from "@/util/listProdutos";

// types
import Products from "@/types/products";

// Componentes
import {
    Card, CardContent, CardDescription, 
    CardHeader, CardTitle,
} from "@/components/ui/card";
import Menu from "@/components/layout/menu";

export default function Dashboard ({}) {
    const totalQuantity : number = produtos.reduce((total, produto) => total + produto.quantity, 0);
    const totalPrice : number = produtos.reduce((total, produto) => total + produto.price, 0);
    const noStorage : Products[] = produtos.filter(item => item.quantity <= 20)
    const category : string[] = [
        "eletronicos", "roupas",     "moveis", 
        "alimentos",   "brinquedos", "esportes", 
        "beleza",      "automotivo", "livros", 
        "jardinagem",  "saude",      "outros"
    ]
    
    const { data, error, isLoading } = useQuery({
        queryKey: ['produtos'],
        queryFn: async () => {
          return produtos;
      }})

    const totalCategories = filterCategories(produtos, category);
    
    if (error) return <div>Ocorreu um erro ao carregar os dados.</div>
    return (
        <div>
            <Menu />

            <div>
                <Card className = "m-auto mt-4 w-full sm:w-1/2">
                    
                    <CardHeader>
                        <CardTitle>Quantidade de Produtos</CardTitle>
                    </CardHeader>

                    <CardContent className = "flex gap-4" >
                        <ResponsiveContainer width = "50%" height={300}>
                            <BarChart width= {600} height={300} data={produtos.slice(0, data?.length)}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" className = "hidden" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="quantity" fill="#8884d8" />
                            </BarChart>
                        </ResponsiveContainer>
                        
                        <ResponsiveContainer width = "50%" height = {100} className = "flex self-end" >
                            <BarChart 
                                width={600} 
                                height={300} 
                                data={[{name: 'Total', quantidade: totalQuantity}]}
                                layout = "vertical"    
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type = "number" />
                                <YAxis dataKey="name" type = "category" />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="quantidade" fill="#A14DA0" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>

                    <CardContent>
                        <CardTitle className = "mb-4">Baixos em Estoque</CardTitle>
                        <ResponsiveContainer width="50%" height={300}>
                            <BarChart width={600} height={300} data={noStorage.slice(0, noStorage.length)}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" className = "hidden" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="quantity" fill="red" barSize = {30} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>

                </Card>

                <Card className = "m-auto mt-4 w-full sm:w-1/2">
                    
                    <CardHeader>
                        <CardTitle>Preço dos Produtos</CardTitle>
                    </CardHeader>

                    <CardContent className = "flex gap-4" >
                        <ResponsiveContainer width="50%" height={300}>
                            <BarChart width={600} height={300} data={produtos.slice(0, data?.length)}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" className = "hidden" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="price" fill="#91C4F2" />
                            </BarChart>
                        </ResponsiveContainer>
                        
                        <ResponsiveContainer width="50%" height={100}className = "flex self-end" >
                            <BarChart 
                                width={600} 
                                height={300} 
                                data={[{name: 'Total', preco: totalPrice}]}
                                layout = "vertical"    
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type = "number" />
                                <YAxis dataKey="name" type = "category" />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="preco" fill="#A14DA0" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className = "m-auto mt-4 w-full sm:w-1/2">
                    
                    <CardHeader>
                        <CardTitle>Produtos por categoria</CardTitle>
                    </CardHeader>

                    <CardContent className = "flex gap-4" >
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart width={600} height={300} data={totalCategories.slice(0, totalCategories.length)}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" className = "hidden" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="quantity" fill="#91C4F2" barSize = {100} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

// Fazer uma lista para fazer a quantidade total de todas as categorias
function filterCategories(list : Products[], categories : string[]) {
    const memory = new Map();
    const total : [{name : string, quantity : number}] = [{name: "", quantity: 0}]

    categories.forEach(function (value, index) {
        total[index] = {name: value, quantity: 0};

        for(let i = 0; i < list.length; i++) {
            if (memory.has(`${list[i].id}`)) return;

            if (list[i].categories === value) {
                total[index].quantity += list[i].quantity;
                memory.set(`${list[i].id}`, "");
            }
        }
    })
    console.log(total);

    return total;
}