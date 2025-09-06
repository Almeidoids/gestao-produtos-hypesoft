import { z } from "zod";

const formSchema = z.object({
    productName: z.string().min(1, "O nome do produto é obrigatório").max(100, "O nome do produto deve ter no máximo 100 caracteres"),
    productDescription: z.string().min(1, "A descrição do produto é obrigatória").max(500, "A descrição do produto deve ter no máximo 500 caracteres"),
    productPrice: z.number("O preço do produto deve ser um valor numérico").min(0.01, "O preço do produto deve ser maior que 0").refine((val) => /^\d+(\.\d{1,2})?$/.test(val.toString()), "O preço do produto deve ter no máximo duas casas decimais"),
    productQuantity: z.number("A quantidade deve ser um valor numérico").min(1, "A quantidade do produto deve ser maior que 0").int("A quantidade do produto deve ser um número inteiro"),
    productCategory: z.enum([
        "eletronicos", "roupas",     "moveis", 
        "alimentos",   "brinquedos", "esportes", 
        "beleza",      "automotivo", "livros", 
        "jardinagem",  "saude",      "outros"
    ]).nonoptional("A categoria do produto é obrigatória"),
});

export type FormData = z.infer<typeof formSchema>;
export { formSchema };