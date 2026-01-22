# 💸 PicPay Simplificado

Projeto **fullstack** inspirado no PicPay, desenvolvido com foco em **boas práticas de backend**, **arquitetura limpa**, **transações financeiras seguras** e **frontend moderno**. Ideal para demonstrar conhecimentos técnicos em processos seletivos.

---

## 🚀 Visão Geral

O **PicPay Simplificado** permite:

* 👤 Cadastro de usuários comuns e lojistas
* 💰 Depósito de saldo
* 🔁 Transferências entre usuários
* 🔒 Validações de regras de negócio
* 🧾 Registro de transferências
* ⚠️ Tratamento global de erros

Tudo isso seguindo regras reais de mercado, como:

* Lojistas **não podem transferir**
* Transferência exige **saldo suficiente**
* Transferências são **atômicas** (ou tudo acontece ou nada acontece)

---

## 🧠 Arquitetura

O projeto foi pensado para ser **escalável, legível e profissional**.

### Backend

* **Node.js + Express**
* **TypeScript**
* **Prisma ORM**
* **PostgreSQL**
* **Arquitetura em camadas**

  * Controllers
  * Services
  * Repositories
* **Princípios aplicados**:

  * Single Responsibility
  * Separation of Concerns
  * Error Handling centralizado

### Frontend

* **React + Vite**
* **TypeScript**
* **Tailwind CSS**
* **Axios**
* Componentização e UI limpa

---

## 🗂️ Estrutura de Pastas

```bash
picpay-simplificado/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── middlewares/
│   │   ├── utils/
│   │   ├── database/
│   │   └── routes/
│   └── prisma/
│       └── schema.prisma
└── frontend/
    └── src/
        ├── pages/
        ├── components/
        ├── services/
        └── styles/
```

---

## 🔐 Regras de Negócio Implementadas

* ❌ Lojistas não podem realizar transferências
* ❌ Não é possível transferir valor negativo ou zero
* ❌ Não é possível transferir sem saldo
* ✅ Transferência feita dentro de **transação no banco**
* ⚠️ Erros tratados de forma padronizada

---

## ⚠️ Tratamento de Erros

O projeto possui **middleware global de erros**, garantindo:

* HTTP Status corretos
* Mensagens claras para o frontend
* Separação entre erros esperados e erros internos

Exemplo de resposta:

```json
{
  "status": "error",
  "message": "Saldo insuficiente"
}
```

---

## 🧪 Integração com Serviços Externos

* 🔐 Serviço de autorização externa (mockado para desenvolvimento)
* 🔔 Serviço de notificação (não bloqueante)

> Durante o desenvolvimento, o autorizador pode ser mockado para evitar indisponibilidade de APIs externas.

---

## ▶️ Como Rodar o Projeto

### Pré-requisitos

* Node.js 20+
* PostgreSQL
* Git

---

### 🔧 Backend

```bash
cd backend
npm install

# configurar .env
DATABASE_URL=postgresql://usuario:senha@localhost:5432/picpay_db

npx prisma migrate dev
npm run dev
```

---

### 🎨 Frontend

```bash
cd frontend
npm install
npm run dev
```

Acesse:

```
http://localhost:5173
```

---

## 💼 Por que este projeto é relevante?

Este projeto demonstra:

* Domínio de **TypeScript no backend e frontend**
* Uso correto de **ORM e transações**
* Aplicação de **regras de negócio reais**
* Organização de código profissional
* Integração frontend + backend
* Pensamento arquitetural

---

## 👩‍💻 Desenvolvedora

**Letícia Galeotti**
Front-end Developer com experiência em aplicações web modernas e forte base em backend.

* 💼 Frontend Jr – Samel HealthD
* 🎓 Bacharelado em Sistemas de Informação
* 💡 React | TypeScript | Node.js | Prisma | Tailwind CSS

📫 Entre em contato:

* GitHub: [https://github.com/leticiagaleotti28](https://github.com/leticiagaleotti28)
* LinkedIn: (https://www.linkedin.com/in/leticia-galeotti-443413217/)

---

⭐ Se este projeto te chamou atenção, deixe uma estrela no repositório!

