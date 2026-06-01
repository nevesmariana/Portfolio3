# Portfólio Dinâmico | Mariana Neves

## Como Executar o Projeto

### 1. Clonar o Repositório

```bash
git clone https://github.com/nevesmariana/portflio2.git
cd portflio2
```

---

### 2. Configurar o Backend

Acesse a pasta do backend:

```bash
cd Backend
```

Instale as dependências:

```bash
npm install
```

---

### 3. Configurar o Arquivo .env.sample

No arquivo `.env.sample` dentro da pasta `Backend` com a seguinte variável:

```env
DATABASE_URL="sua_url_do_neon"
```
---

### 4. Gerar o Prisma Client

Execute:

```bash
npx prisma generate
```

---

### 5. Sincronizar o Banco de Dados

Caso haja alterações no arquivo `schema.prisma`, execute:

```bash
npx prisma db push
```

Este comando só é necessário quando houver mudanças na estrutura do banco.

---

### 6. Iniciar o Backend

Execute:

```bash
npm start
```

A API ficará disponível em:

```txt
http://localhost:3000
```

---

### 7. Executar o Frontend

Abra a pasta `Frontend/index.html` utilizando a extensão **Live Server** do VS Code.

O projeto será aberto no navegador automaticamente.

---

