# O Aumento · Jogo e painel administrativo

**Versão 7** · O Jogo da Negociação · 29 de dezembro de 2026  
Revisão publicada `7005e9d4c08b9a774b7a9765ee7cc8afad55a9f9`

[Jogar](https://o-aumento-negociacao.urbanshrimp64.chatgpt.site) · [Abrir o painel restrito](https://o-aumento-negociacao.urbanshrimp64.chatgpt.site/painel)

## O que está nesta versão

O pacote preserva os 143 arquivos da revisão publicada, incluindo os recursos visuais, as fontes, a configuração do projeto, as versões das dependências e os testes. Este guia acompanha o código. Os dados de produção, as credenciais e o histórico do Git ficam fora da cópia.

O jogo permite distribuir 10 horas de preparação, participar de quatro rodadas de conversa e decidir como fechar a negociação. As alternativas são embaralhadas por partida. A nota geral soma preparação (60), execução (25) e decisão (15). As sete notas individuais permitem identificar o que ficou de fora. É possível obter 100 pontos e R$ 205 mil sem atingir 10 em todos os elementos.

No relatório, o quadro **Seu caso específico** abre um checklist de 35 itens. O jogador pode baixar o relatório de quatro páginas e o checklist de duas páginas em arquivos PDF separados. As marcações do checklist ficam no dispositivo e na cópia que o jogador decidir salvar.

## O painel e o acesso exclusivo

Acesse `/painel` com a conta autorizada. A página e a API `/api/painel` verificam a identidade no servidor. A conta precisa ter identificador autenticado e o e-mail configurado no segredo `PAINEL_ADMIN`. Receber uma cópia do código não dá acesso ao painel original.

O painel mostra partidas iniciadas e concluídas, abertura do checklist, atenção ao prazo, antecipação da reunião e nota média. Cada partida pode ser expandida para consultar as escolhas. O botão **Exportar CSV** percorre todas as páginas do banco. A contagem é por partida. Uma pessoa pode jogar várias vezes. O indicador do checklist mede a abertura, sem registrar as marcações ou o download.

Ao escolher **Jogar sem registrar**, a partida fica fora do estudo. Para as demais partidas, o servidor valida os dados e calcula o resultado antes de gravar. A tabela usa uma chave aleatória por partida e não contém campos de nome, e-mail, IP ou identificador de conta.

## Como executar uma cópia local

Extraia o ZIP e abra um terminal na pasta `O-Aumento-v7`. Use Node.js 24 e npm. O projeto inclui rotas de servidor e um banco D1. Abrir apenas `jogo.html` não inicializa o sistema.

### 1. Instalar e compilar

```sh
npm run install:ci
node scripts/sincronizar.mjs
npm run build
```

### 2. Criar o banco local vazio

Execute a migração uma vez em cada banco local novo. O comando abaixo usa o arquivo de configuração gerado na compilação.

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_furry_imperial_guard.sql
```

### 3. Testar o painel em desenvolvimento

Para testar no seu computador com o perfil portátil, crie na raiz do projeto um arquivo `.dev.vars` com a linha abaixo. O endereço é fictício e corresponde à conta simulada pelo servidor local.

```dotenv
PAINEL_ADMIN=seedy@sites.test
```

```sh
npm run dev
```

Abra o endereço local exibido no terminal. Jogue uma partida com o registro ativo. No mesmo endereço, acesse `/painel` para entrar pelo fluxo local de teste. A simulação de login se aplica ao servidor de desenvolvimento em loopback. O comando `npm start` executa a compilação local sem simular o login.

### 4. Rodar os testes

```sh
node teste.cjs
node teste-estudo.mjs
node teste-ordem.cjs
node teste-pdf.cjs
node teste-checklist.cjs
node teste-painel.mjs
```

Os testes usam cenários fictícios. O teste do painel verifica o acesso à API, o descarte de campos indevidos, a contagem sem duplicatas e a leitura das partidas com uma identidade de teste.

## Para instalar em outro ambiente

1. A configuração em `.openai/hosting.json` identifica o site de origem. Para uma implantação independente, vincule o código ao novo projeto e configure um banco D1 próprio com o nome de vínculo `DB`.
2. Aplique a migração em `drizzle/` no banco novo. Ela cria a tabela e o índice sem copiar partidas.
3. Configure `PAINEL_ADMIN` como segredo no servidor, com o e-mail da conta que terá acesso. Mantenha esse valor fora de `public/` e do repositório. O endereço de teste serve exclusivamente ao ambiente local.
4. A versão publicada usa a identidade autenticada fornecida pelo ChatGPT Sites. Em outra plataforma, adapte `lib/acesso.ts` e o redirecionamento em `app/painel/route.ts` à autenticação confiável do servidor. Os cabeçalhos de identidade precisam vir da infraestrutura autenticada. Descarte valores de identidade fornecidos diretamente pelo visitante.
5. Confira com uma conta autorizada, uma conta diferente e uma sessão desconectada. Verifique a página e a API separadamente antes de receber partidas reais.

## Onde editar

| Parte | Arquivos |
| --- | --- |
| Página e apresentação | `jogo.html`, `public/jogo.js`, `public/style.css` |
| Ações, diálogos e propostas | `public/motor.js` |
| Pontuação e devolutiva | `public/relatorio.js` |
| Checklist, envio de escolhas e PDFs | `public/estudo.js`, `public/pdf.js` |
| Registro e validação | `app/api/partida/route.ts`, `lib/partidas.mjs` |
| Painel, indicadores e CSV | `app/painel/route.ts`, `app/api/painel/route.ts`, `public/painel.js` |
| Permissão do administrador | `lib/acesso.ts` |
| Banco de dados | `db/schema.ts`, `drizzle/0000_furry_imperial_guard.sql` |

Depois de editar o HTML, o motor ou a pontuação, rode `node scripts/sincronizar.mjs` antes de compilar. Esse comando gera `lib/capa.ts` e `lib/regras.mjs` a partir dos arquivos originais. Assim, navegador e servidor passam a usar as mesmas regras.
