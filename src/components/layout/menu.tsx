"use client"

import Link from "next/link"
import { useState, useRef, SetStateAction } from "react";

// Componentes
import { 
    Sidebar,           SidebarContent,    SidebarGroup,
    SidebarMenu,       SidebarMenuItem,   SidebarHeader,
    SidebarMenuButton, SidebarGroupLabel, SidebarGroupContent,
    SidebarProvider,   SidebarFooter
 } from "../ui/sidebar"

// Icones
import "bootstrap-icons/font/bootstrap-icons.css"

export default function Menu({}) {

    const [isSbOpen, setIsSbOpen] = useState<boolean>(false) // Estado do sidebar
    const refIcon = useRef<HTMLElement | null>(null);

    const items = [
        {    
            title: "Produtos",
            icon: <i className = "bi bi-bag" />,
            url: "/",
        },
        {
            title: "Dashbboards",
            icon: <i className = "bi bi-bar-chart-line" />,
            url: "/dashboard",
        }
]

    return (
        <>
            <nav className = "fixed top-0 left-0 h-screen z-50">
                <SidebarProvider  open = {isSbOpen}>
                    
                    <Sidebar collapsible = "icon" className = "overflow-x-hidden " >

                        <SidebarHeader className = "text-text font-bold text-nowrap overflow-hidden" >
                            {isSbOpen && "Gestão de Produtos" }
                        </SidebarHeader>
                        
                        <SidebarContent>
                            <SidebarGroup>
                                <SidebarGroupLabel className = "text-secondary font-bold text-sm">Menu</SidebarGroupLabel>
                                
                                <SidebarGroupContent>
                                    <SidebarMenu>
                                        {items.map((item, index) => (
                                            <SidebarMenuItem key={index}>
                                                
                                                <SidebarMenuButton asChild className = "hover:bg-primary/30 hover:transition-colors hover:text-action">
                                                    <Link href = {item.url}>
                                                        {item.icon} 
                                                        <span>{item.title}</span>
                                                    </Link>
                                                </SidebarMenuButton>
                                            
                                            </SidebarMenuItem>
                                        ))}
                                    </SidebarMenu>
                                </SidebarGroupContent>

                            </SidebarGroup>
                        </SidebarContent>

                        <SidebarFooter>
                            
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton asChild className = " hover:bg-primary/30 hover:transition-colors hover:text-action" >
                                        <Link href = "#" onClick = {() => {
                                            openSidebar(setIsSbOpen, isSbOpen, refIcon.current!);
                                        }}>
                                            <i className = "bi bi-box-arrow-right" ref = { refIcon } />
                                            <span>Fechar Menu</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>

                        </SidebarFooter>

                    </Sidebar>
                </SidebarProvider>
            </nav>

            <nav className = "fixed sm:hidden bottom-0 w-full h-50px bg-primary z-50">
                <ul className = "list-none flex justify-between">
                    {items.map(item => (
                        <li key = {item.title} className = "w-1/2 p-4 focus:bg-primary/70 focus:transition-color text-center">
                            <Link href = {item.url}>
                                {item.icon}
                            </Link>
                        </li>
                    ))}
                </ul>

            </nav>
        </>
    )
}

// Abre e fecha o Sidebar
function openSidebar(setIsSbOpen : (value : SetStateAction<boolean>) => void, isSbOpen : boolean, refIcon : HTMLElement) {
    setIsSbOpen(!isSbOpen);

    if (isSbOpen) refIcon.style.rotate = "180deg"
    else refIcon.style.rotate = "0deg"
}