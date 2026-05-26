# BarberTime - Next.js Frontend 💈

Bem-vindo ao **BarberTime**, uma plataforma moderna de agendamento online para barbearias, desenvolvida com foco total no frontend e voltada para testes de observabilidade no **Dynatrace**.

Este projeto simula uma aplicação real, gerando diversas *User Actions*, latência de rede simulada (timeouts), formulários multi-etapas e erros em tempo de execução para facilitar o monitoramento via Real User Monitoring (RUM).

## 🚀 Tecnologias

- [Next.js (App Router)](https://nextjs.org/)
- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) (Ícones)

## 🛠 Como Rodar o Projeto

1. **Instale as dependências:**
   ```bash
   npm install
   ```
2. **Execute o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
3. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📊 Como o Dynatrace se Beneficia deste Projeto?

O projeto foi construído para gerar massa de dados e eventos úteis no painel do Dynatrace. Abaixo estão os cenários simulados:

### 1. User Actions & Formulários
- **Agendamento Multi-step:** O formulário de `/agendamento` possui 6 etapas. O usuário seleciona cartões, avança as telas e digita dados. Cada clique gera uma ação de usuário que pode ser mapeada no Dynatrace.
- **Transições SPA:** A navegação entre páginas usa o componente `Link` do Next.js, testando a capacidade do RUM de rastrear transições em Single Page Applications.

### 2. Timeouts e Atrasos (Performance)
- **Serviços (`/servicos`):** Simula um atraso randômico entre 2 a 4 segundos durante a montagem da lista de serviços, útil para testar a percepção de performance da aplicação.
- **Confirmação:** Ao finalizar o agendamento, há um loading explícito antes do redirecionamento.

### 3. JavaScript Errors e Exceções
- **Barbeiros (`/barbeiros`):** O método de fetch de barbeiros possui 20% de chance de lançar um timeout artificial (erro de rede mockado), permitindo ao Dynatrace interceptar uma métrica de falha e apresentar um alerta para o usuário na interface.
- **Footer Error Button:** No final da página (Footer), há um botão oculto `[Observability: Trigger Error]`. Ao clicar nele, a aplicação intencionalmente faz um `throw new Error()` que serve para testar as capacidades de captura de exceções do Dynatrace no lado do cliente.

## 🔧 Como Inserir o Agente do Dynatrace

Abra o arquivo `src/app/layout.tsx` e procure pela tag `<head>`. Cole o script do **Dynatrace RUM** ali, conforme o exemplo comentado:

```tsx
<head>
  <script type="text/javascript" src="https://SEU_INQUILINO.dynatrace.com/jstag/..." async></script>
</head>
```

A partir desse momento, todas as interações e exceções serão registradas no seu tenant do Dynatrace.

## ✨ Características do Layout

- Design escuro "Premium" com toques dourados e cinza chumbo.
- Animações fluidas (fade-ins) e skeletons de loading.
- Responsividade total (Mobile First).

> Desenvolvido para facilitar testes avançados de Observabilidade.
