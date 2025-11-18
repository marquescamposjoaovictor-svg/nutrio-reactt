# NUTRIO — Vite + React + Tailwind (Ready for Vercel)

Este projeto está pronto para deploy na Vercel. Siga as instruções abaixo para publicar em poucos minutos.

## 1) Opção recomendada: Deploy via GitHub (GUI)
1. Crie um repositório no GitHub (ex: `nutrio-react`).
2. No GitHub, arraste e solte os arquivos do projeto (drag & drop) ou use Git (veja opção 2).
3. Acesse https://vercel.com, clique em Add New → Project → Import Git Repository.
4. Escolha o repositório `nutrio-react` e importe. A Vercel normalmente detecta Vite automaticamente.
   - Se necessário, ajuste:
     - Build Command: `npm run build`
     - Output Directory: `dist`
5. Clique em Deploy. Pronto — sua URL estará disponível em poucos segundos.

## 2) Opção alternativa: Deploy via Vercel CLI (local)
1. Instale o Vercel CLI: `npm i -g vercel`
2. No terminal, dentro da pasta do projeto:
   ```bash
   npm install
   npm run build
   vercel login
   vercel --prod
   ```

## 3) Substituir imagens e conteúdo
- Troque `src/assets/app-preview.jpg` por uma imagem real (mesmo nome).
- Atualize textos em `src/components/NutrioLanding.jsx`

## 4) Formulários e env vars
- Para conectar formulário (contato) a um serviço (Formspree, Netlify Forms ou backend próprio), adicione variáveis de ambiente em Project Settings → Environment Variables na Vercel.

## 5) Problemas comuns
- Build falha por dependência: rode `npm install` localmente para testar.
- Erro 404 após deploy: verifique `vercel.json` e `outputDirectory` apontando para `dist`.

Boa sorte! 🚀
