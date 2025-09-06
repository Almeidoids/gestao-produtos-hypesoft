"use client"

import Link from "next/link";
import { redirect } from "next/navigation";

// Componentes
import { 
    Card,       CardAction, CardContent, 
    CardHeader, CardTitle,  CardDescription,
    CardFooter
        } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Login({}) {
    return (
        <form onSubmit={() => redirect("/")} className="h-screen flex items-center">
            <Card className = "justify-center w-xs md:w-96 mx-auto bg-primary/10 border-primary">
                <CardHeader>
                    <CardTitle className = "text-secondary text-lg">Login</CardTitle>
                    <CardDescription className = "text-text text-md">Faça login em sua conta</CardDescription>
                </CardHeader>

                <CardContent className="grid gap-4">
                        <CardDescription className = "text-text">Coloque seu Email</CardDescription>
                        <Input type="email" placeholder="Email" className = "bg-secondary/30 border-secondary" required />
                        <CardDescription className = "text-text">Coloque sua Senha</CardDescription>
                        <Input type = "password" placeholder = "Senha" className = "bg-secondary/30 border-secondary" required  />
                </CardContent>

                <CardFooter className = "flex justify-around w-full flex-col" >
                    <Button variant = "default" className="bg-action w-1/2 mb-4 hover:bg-action/70 hover:transition-colors " type = "submit">Entrar</Button>
                    <Link href = {"/cadastro"} ><CardAction >Não possuo uma conta</CardAction></Link>
                </CardFooter>
            </Card>
        </form>
    )
}