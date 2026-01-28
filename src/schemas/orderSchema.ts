import { z } from "zod";

export const createOrderSchema = z.object({
  body: z.object({
    table: z
      .number({ message: "O número da mesa é obrigatório" })
      .int({ message: "O número da mesa deve ser um número inteiro" })
      .positive({ message: "O número da mesa deve ser um número positivo" }),
    name: z.string().optional(),
  }),
});

export const AddItemSchema = z.object({
  body: z.object({
    order_id: z
      .string({ message: "Order deve ser uma string" })
      .min(1, "A order_id deve ser obrigatória"),
    product_id: z
      .string({ message: "Produto deve ser uma string" })
      .min(1, "A product_id deve ser obrigatória"),
    amount: z
      .number()
      .int("Quantidade deve ser um número inteiro")
      .positive("Quantidade deve ser um número positivo"),
  }),
});

export const removeItemOrderSchema = z.object({
  query: z.object({
    item_id: z
      .string({ message: "ID do item é obrigatório" })
      .min(1, "ID do item inválido"),
  }),
});

export const detailOrderSchema = z.object({
  query: z.object({
    order_id: z
      .string({ message: "ID do pedido é obrigatório" })
      .min(1, "O order_id é obrigatório"),
  }),
});

export const sendOrderSchema = z.object({
  body: z.object({
    order_id: z.string({ message: "ID do pedido precisa ser uma string" }),
    name: z.string({ message: "O nome precisa ser um texto" }),
  }),
});

export const finishOrderSchema = z.object({
  body: z.object({
    order_id: z.string({ message: "ID do pedido é obrigatório" }),
  }),
});

export const deleteOrderSchema = z.object({
  query: z.object({
    order_id: z
      .string({ message: "ID do pedido é obrigatório" })
  }),
});