# Gestão de Produtos

Este projeto foi construido como parte de um processo seletivo para a vaga de desennvolvedor de software na Hypesoft.

# Tecnologias utilizadas

- [Next.js] (https://nextjs.org/)
- [React.js] (https://react.dev/)
- [TailwindCSS] (https://tailwindcss.com/)
- [Shadcn/ui] (https://ui.shadcn.com/)
- [Tanstack Query] (https://tanstack.com/query/latest)
- [Recharts] (https://recharts.org/en-US)

O escopo original previa a implementação do backend em C# com .NET 9, utilizando Clean Architecture, CQRS e MongoDB.
> [!WARNING]
> Nota: devido à limitação de tempo dentro do prazo do processo seletivo, o backend não foi implementado.  
No entanto, a arquitetura frontend foi estruturada de forma a permitir integração futura com uma API em C#, e possui simulações de como os métodos seriam tratados no back-end pelo front-end.

## Páginas disponiveis

- Home
- Gerar-Produtos
- Dashboards
- Login
- Cadastro

## Instruções para executar o projeto

Para executar o projeto localmente, é necessário ter o Node.js instalado.  
Dentro da pasta do projeto, execute os seguintes comandos no terminal:

- `npm install` 
- `npm run start` 

Após isso, o projeto estará disponivel pela url (http://localhost:3000).

## Melhorias que podem ser aplicadas no futuro

- Implementação do backend em .NET 9 (C#) com MongoDB e Keycloak;
- Autenticação e autorização completas.