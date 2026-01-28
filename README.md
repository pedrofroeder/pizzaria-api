# 🍕 Pizzaria API

API REST completa para gerenciamento de pizzaria desenvolvida com Node.js, Express e TypeScript.

## 🚀 Tecnologias

- Node.js
- Express
- TypeScript
- Prisma
- PostgreSQL
- JWT
- Zod
- Bcrypt
- Cloudinary
- Multer

## 📋 Funcionalidades

- Autenticação JWT com roles (STAFF/ADMIN)
- CRUD de usuários, categorias e produtos
- Sistema completo de pedidos
- Upload de imagens para produtos
- Validação de dados com Zod

## 📦 Como rodar
```bash
# Instalar dependências
npm install

# Configurar .env
cp .env.example .env
# Edite o .env com suas credenciais

# Rodar migrações
npx prisma migrate dev

# Iniciar servidor
npm run dev
```