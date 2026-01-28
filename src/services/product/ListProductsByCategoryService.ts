import prismaClient from "../../prisma/index";

interface ListProductsByCategoryServiceProps {
  category_id: string;
}

class ListProductsByCategoryService {
  async execute({ category_id }: ListProductsByCategoryServiceProps) {
    try {
      const categoryExists = await prismaClient.category.findFirst({
        where: {
          id: category_id,
        },
      });

      if (!categoryExists) {
        throw new Error("Categoria não encontrada");
      }

      const products = await prismaClient.product.findMany({
        where: {
          category_id: category_id,
          disabled: false,
        },
        select: {
          id: true,
          name: true,
          price: true,
          description: true,
          banner: true,
          disabled: true,
          category_id: true,
          category: {
            select: {
              id: true,
              name: true,
            },
          },
          createdAt: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      return products;
    } catch (error) {
      throw new Error("Erro ao buscar produtos da categoria");
    }
  }
}

export { ListProductsByCategoryService };
