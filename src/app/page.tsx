"use client"

import { 
  createRef, useEffect, useRef,
  useState,
 } from "react";
import { redirect } from 'next/navigation'
import Link from "next/link";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import produtos from "@/util/listProdutos";

// Estilos
import "bootstrap-icons/font/bootstrap-icons.css";

// Components
import Menu from "@/components/layout/menu";
import { Button } from "@/components/ui/button";
import { 
  Table,     TableBody, TableFooter,
  TableCell, TableHead, TableHeader, 
  TableRow
 } from "@/components/ui/table";
import { Input } from "@/components/ui/input";

// Types
import Products from "@/types/products";

export default function Home() {
  const [searchP, setSearchP] = useState("")
  const liRefTableEE = useRef<HTMLTableCellElement[]>([]); // Por ser uma lista gerada de maneira dinâmica, utilizei useRef como uma lista para guardar cada propriedade.
  const queryClient = useQueryClient();
  
  const { data, error, isLoading } = useQuery({
    queryKey: ['produtos'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return produtos;
  }})

  const deleteMutation = useMutation({
    mutationFn: async ({init, deleteCount} : {init: number, deleteCount : number}) => {
      const confirmExclude = confirm("Tem certeza que deseja excluir? Esta ação não pode ser desfeita.");
      if (!confirmExclude) return produtos;
      produtos.splice(init, deleteCount);
      return produtos;
    },
    onSuccess: (data : Products[]) => {
      queryClient.invalidateQueries({ queryKey: ['produtos'] });
      console.log("Produto excluido");
    }
  });

  const searchUser = useMutation({
    mutationFn: async (searchTerm: string) => {
      if (searchTerm.trim() === "") return produtos;
      const result = produtos.filter(produto => produto.name.toLowerCase().includes(searchTerm.toLowerCase()));
      return result;
    },
    onSuccess: (data : Products[]) => {
      queryClient.invalidateQueries({ queryKey: ['produtos'] });
      console.log("Busca realizada com sucesso:", data);
    }
  })

  useEffect(() => {
    if (produtos.length === 0) return;

      liRefTableEE.current = Array(produtos.length).fill(null).map((_, i) => 
        liRefTableEE.current[i] || createRef<HTMLTableCellElement>()
    )}, [data]);
    
  if (error) return <div>Ocorreu um erro ao carregar os produtos.</div>;

  return (
    <div>
      <Menu />
      
      <div className = "flex flex-col items-center mt-10*2 h-screen gap-6">

        {isLoading && <div className = "rounded-full h-10 w-10 border-2 border-primary border-t-0 animate-spin mt-4" />}

        {(!data && !isLoading ) &&
          <>
            <h3>Parece que ainda não há nenhum produto aqui, adicione um produto</h3>
            <Button 
              asChild
              className = "bg-action w-10*3 mb-4 hover:bg-action/70 hover:transition-colors"
              variant = "default" 
            >
              <Link href="/gerar-produtos">
                Adicionar Produto
              </Link>
            </Button>
          </>
        }
        {data && 
          <Table className = "w-3/4 m-auto bg-primary/10 rounded-xl shadow-lg mt-4 border-collapse table-auto text-sm md:text-base ">
            
            <TableHeader>

              <TableRow className = "bg-primary/70 hover:bg-primary hover:transition-colors">
                <TableHead className = "text-center p-4" colSpan={6}>
                  <div className = "flex justify-between items-center">
                    <Input 
                      type="text" 
                      placeholder="Buscar produto..." 
                      className = "w-1/3 p-2 rounded-lg bg-secondary/30 border border-border focus:outline-none focus:ring-2 focus:ring-action focus:border-transparent focus:bg-secondary/50"
                      value = {searchP}
                      onChange = {(e) => {
                        setSearchP(e.target.value);
                        searchUser.mutate(e.target.value);
                      }}
                    />
                    <h4 className = "text-lg" >Lista de Produtos</h4>

                    <Button 
                      asChild
                      className = "bg-action w-10*3 hover:bg-action/70 hover:transition-colors"
                      variant = "default" 
                    >
                      <Link href="/gerar-produtos">
                        Adicionar Produto
                        <i className = "bi bi-plus-lg" />
                      </Link>
                    </Button>
                  </div>
                </TableHead>
              </TableRow>

              <TableRow className = "bg-primary/70 hover:bg-primary/100 hover:transition-colors">
                <TableHead className = "w-[100px] text-center text-title whitespace-nowrap">ID</TableHead>
                <TableHead className = " text-center text-title whitespace-nowrap">Nome</TableHead>
                <TableHead className = " text-center text-title whitespace-nowrap" >Preço</TableHead>
                <TableHead className = " text-center text-title whitespace-nowrap" >Descrição</TableHead>
                <TableHead className = " text-center text-title whitespace-nowrap" >Quantidade</TableHead>
                <TableHead className = " text-center text-title whitespace-nowrap" />
              </TableRow>
            
            </TableHeader>
            
            <TableBody>
              {data.map((produto, index) => (
                <TableRow 
                  key={produto.id} 
                  className = "hover:bg-primary/20 hover:transition-colors"
                  onMouseEnter={() => {liRefTableEE.current[index].style.display = 'inline-block'}} // Faz os botões de excluir e editar aparecerem
                  onMouseLeave={() => {liRefTableEE.current[index].style.display = 'none'}} // Faz os botões de excluir e editar desaparecerem
                >
                  <TableCell className = "font-medium font-text text-center">{produto.id}</TableCell>
                  <TableCell className = "w-[100px] md:w-auto text-center font-text">{produto.name}</TableCell>
                  <TableCell className = "w-[100px] md:w-auto text-center font-text">R$ {produto.price.toFixed(2).replace('.', ',')}</TableCell>
                  <TableCell className = "w-[100px] md:w-auto text-center font-text">{produto.description}</TableCell>
                  <TableCell className = "w-[100px] md:w-auto text-center font-text" >{produto.quantity}</TableCell>
                  
                  <TableCell 
                    className = "text-center font-text"
                    ref = {e => { liRefTableEE.current[index] = e! }} 
                    style = {{display: "none"}}
                  >
                    <div>
                      <Button
                        variant = "destructive"
                        className = "bg-destructive hover:bg-destructive/70 hover:transition-colors"
                        onClick={() => deleteMutation.mutate({init: index,  deleteCount: 1})}
                      >
                        <i className = "bi bi-trash3-fill" />
                      </Button>

                      <Button
                        variant = "default"
                        className = "bg-action hover:bg-action/70 hover:transition-colors ml-2"
                      >
                        Editar 
                        <i className = "bi bi-pencil-fill" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>

            <TableFooter>
              <TableRow className = "bg-primary/30 hover:bg-primary/40 hover:transition-colors">
                <TableCell className = "font-medium font-text text-end" colSpan={6}>
                  
                  <Button 
                    variant = "destructive"
                    className = "hover:bg-destructive/70 hover:transition-colors"
                    onClick={() => deleteMutation.mutate({init: 0, deleteCount: produtos.length})}
                  >
                    Remover todos
                  </Button>

                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        }
      </div>
      
    </div>
  );
}