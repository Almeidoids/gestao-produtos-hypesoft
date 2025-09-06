import Products from "@/types/products";

const produtos : Products[] = [
    {
        id: 1,
        name: 'Camiseta',
        price: 29.99,
        description: 'Camiseta de algodão confortável',
        quantity: 100,
        categories: 'roupas',
    },
    {
        id: 2,
        name: 'Calça Jeans',
        price: 79.99,
        description: 'Calça jeans azul escura',
        quantity: 50,
        categories: 'roupas',
    },
    {
        id: 3,
        name: 'Tênis Esportivo',
        price: 149.99,
        description: 'Tênis para corrida e atividades físicas',
        quantity: 30,
        categories: 'Calcados',
    },
    {
        id: 4,
        name: 'Relógio de Pulso',
        price: 199.99,
        description: 'Relógio analógico com design moderno',
        quantity: 20,
        categories: 'acessorios',
    },
    {
        id: 5,
        name: 'Mochila',
        price: 89.99,
        description: 'Mochila resistente para uso diário',
        quantity: 40,
        categories: 'acessorios',
    }
]

export default produtos;