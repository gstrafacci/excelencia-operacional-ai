# Instalação por plataforma

As 20 ferramentas e 8 personas deste repositório funcionam em Claude, ChatGPT, Gemini e GitHub Copilot. O conteúdo técnico é o mesmo; muda só o mecanismo de instalação de cada plataforma.

| Plataforma | Mecanismo | Esforço |
|---|---|---|
| [Claude Code](#claude-code) | Plugin marketplace | 2 comandos |
| [Claude (app/web)](#claude-app-ou-web) | Projeto com instruções + arquivos | 5 minutos |
| [ChatGPT](#chatgpt) | Skills nativas (zip pronto) ou GPT personalizado | 5–10 minutos |
| [Gemini](#gemini) | Gem personalizado | 10 minutos |
| [GitHub Copilot](#github-copilot) | Arquivos no repositório | automático |
| [Codex, Cursor, Jules, Aider](#agentes-que-leem-agentsmd) | `AGENTS.md` | automático |

Os arquivos de cada plataforma são **gerados** a partir de `skills/` e `agents/`. Não edite `platforms/`, `.github/` ou `AGENTS.md` à mão — veja [Manutenção](#manutenção).

---

## Claude Code

O caminho mais curto. Este repositório é um marketplace de plugin.

```bash
/plugin marketplace add gstrafacci/excelencia-operacional-ai
```

```bash
/plugin install excelencia-operacional@excelencia-operacional-ai
```

As skills ativam sozinhas pelo assunto da conversa — mencione "Cpk", "ANOVA" ou "carta de controle" e a ferramenta correspondente entra. As personas você chama pelo nome.

Atualizar depois:

```bash
/plugin marketplace update excelencia-operacional-ai
```

---

## Claude (app ou web)

Use um **Projeto**, que aceita instruções personalizadas e arquivos de contexto.

1. Crie um Projeto novo em [claude.ai](https://claude.ai).
2. Em **Instruções personalizadas**, cole o conteúdo de [`chatgpt/instrucoes-gpt.md`](chatgpt/instrucoes-gpt.md) — o mesmo texto serve.
3. Em **Conhecimento do projeto**, envie os 9 arquivos de [`chatgpt/base-de-conhecimento/`](chatgpt/base-de-conhecimento/).
4. Envie também os templates de `templates/excel/` que você usa com mais frequência.

Claude tem janela de contexto grande, então você pode enviar os arquivos de conhecimento inteiros sem se preocupar com corte.

---

## ChatGPT

ChatGPT Skills usa **o mesmo formato SKILL.md do Claude Code** — mesma pasta, mesmo frontmatter `name`/`description`. É por isso que o caminho A abaixo é tão direto: as 28 skills deste repositório (20 ferramentas + 8 personas) já nascem prontas nesse formato, sem tradução nenhuma.

### Opção A — Skills nativas (recomendado)

Zips prontos, um por skill, em [`chatgpt/skills-zip/`](chatgpt/skills-zip/):

1. Baixe o(s) `.zip` que quiser de [`chatgpt/skills-zip/`](chatgpt/skills-zip/) — um arquivo por ferramenta/persona, mais `todas-as-ferramentas.zip` e `todas-as-personas.zip` para instalar tudo de uma vez.
2. No ChatGPT: **Configurações → Skills → Adicionar** e envie o zip.
3. Repita para as demais. As skills ativam sozinhas pelo assunto da conversa, do mesmo jeito que no Claude Code.

Cada zip de ferramenta já traz embutido, em `assets/`, o template Excel correspondente — o modelo tem acesso a ele no ambiente de execução sem você precisar anexar nada.

**Se aparecer "This upload contains multiple skills, but one already exists with the same name":**
Isso significa que uma das skills do lote que você está enviando **já está instalada** na sua conta (de uma tentativa anterior) — o upload em lote falha inteiro por causa de uma só. Resolva assim:

- Prefira sempre os **zips individuais** em vez de `todas-as-ferramentas.zip` — assim uma atualização não trava por causa de outra skill já instalada.
- Para **atualizar** uma skill que já existe: vá em Skills, **exclua** a versão antiga primeiro, depois envie o zip novo. ChatGPT não faz upsert automático por nome.
- Se não sabe qual está duplicada, envie um zip individual de cada vez — o erro aponta exatamente qual.

Para regenerar os zips depois de editar uma skill: `npm run build:chatgpt-zip` (veja [Manutenção](#manutenção)).

### Opção B — GPT personalizado (sem acesso a Skills)

Para contas sem o recurso de Skills, ou quando você quer uma persona única com tudo dentro:

1. Vá em [chatgpt.com/gpts/editor](https://chatgpt.com/gpts/editor) → **Create** → aba **Configure**.
2. **Name:** `Excelência Operacional`
3. **Description:** `Apoio técnico em Lean, Lean Seis Sigma, Kaizen, Benchmarking e Estatística Aplicada.`
4. **Instructions:** cole o conteúdo de [`chatgpt/instrucoes-gpt.md`](chatgpt/instrucoes-gpt.md).
   O arquivo tem menos de 8.000 caracteres, que é o limite do campo — o script de build verifica isso a cada geração.
5. **Knowledge:** envie os 9 arquivos de [`chatgpt/base-de-conhecimento/`](chatgpt/base-de-conhecimento/).
   O limite é 20 arquivos, então sobra espaço para você adicionar material próprio.
6. **Capabilities:** deixe ligado o **Code Interpreter** — é ele que permite ao GPT ler as planilhas Excel que você anexar e calcular de fato. Para o gráfico, o padrão manda usar Canvas com HTML interativo, não o Code Interpreter (que devolveria PNG estático).

> **O Code Interpreter é o que faz diferença aqui.** Sem ele, o GPT descreve a análise mas não roda os números nem gera o painel. Com ele, você anexa o template preenchido e recebe os cálculos, o painel visual e o diagnóstico.

### Opção C — Projeto

1. Crie um **Projeto** e cole o mesmo texto de instruções.
2. Envie os arquivos de conhecimento nos arquivos do projeto.

Projetos não têm o limite de 8.000 caracteres, então você pode colar instruções mais longas se quiser.

---

## Gemini

Use um **Gem** personalizado.

1. Vá em [gemini.google.com](https://gemini.google.com) → **Gems** → **Novo Gem**.
2. **Nome:** `Excelência Operacional`
3. **Instruções:** cole o conteúdo de [`gemini/instrucoes-gem.md`](gemini/instrucoes-gem.md).
4. **Conhecimento:** envie os 9 arquivos de [`gemini/base-de-conhecimento/`](gemini/base-de-conhecimento/).

O limite de arquivos de conhecimento do Gem é 10, e os bundles são 9 — sobra 1 vaga para material seu.

Para análise de dados, anexe o template Excel preenchido na conversa e peça a análise. O Gemini lê planilhas diretamente.

---

## GitHub Copilot

Funciona **sem configuração** se você abrir este repositório no VS Code: o Copilot lê `.github/copilot-instructions.md` automaticamente.

### Comandos de barra

Cada ferramenta também está disponível como prompt file em `.github/prompts/`. No Copilot Chat:

```
/dmaic-navigator
```

```
/capability-study
```

Digite `/` e o nome da ferramenta. São 20 comandos, um por ferramenta.

### Usar em outro repositório

Copie os dois diretórios para o repositório onde você trabalha:

```bash
cp -r .github/copilot-instructions.md .github/prompts/ /caminho/do/seu/repo/.github/
```

No Windows (PowerShell):

```bash
Copy-Item -Recurse ".github\copilot-instructions.md",".github\prompts" "C:\caminho\do\seu\repo\.github\"
```

---

## Agentes que leem AGENTS.md

OpenAI Codex, Cursor, Jules, Aider e outros agentes de código leem [`AGENTS.md`](../AGENTS.md) na raiz do repositório automaticamente. Nenhuma configuração necessária — basta abrir o repositório.

Para usar em outro projeto, copie o `AGENTS.md` junto com as pastas `skills/`, `agents/` e `templates/`.

---

## O que muda entre plataformas

Vale calibrar a expectativa:

| Capacidade | Claude Code | Claude app | ChatGPT (Skills) | ChatGPT (GPT) | Gemini | Copilot |
|---|---|---|---|---|---|---|
| Ativação automática pelo assunto | ✅ nativa | por instrução | ✅ nativa | por instrução | por instrução | por instrução |
| Personas como agentes separados | ✅ nativa | simulada | ✅ nativa | simulada | simulada | simulada |
| Formato de skill | SKILL.md | — | **SKILL.md (idêntico)** | — | — | — |
| Ler Excel anexado | ✅ | ✅ | ✅ | ✅ com Code Interpreter | ✅ | ✅ |
| **Calcular de fato** (não só descrever) | ✅ | ✅ | ✅ | ✅ com Code Interpreter | ✅ | ✅ |
| Gráfico interativo no chat | ✅ widget | ✅ artifact | ✅ canvas | ✅ canvas | ✅ canvas | ⚠ só tabela |
| Atualização | ✅ `/plugin update` | manual | excluir + reenviar zip | manual | manual | ✅ via git |

**Ativação automática** é a diferença prática mais sentida — e o ChatGPT Skills fecha essa lacuna: como usa o mesmo formato SKILL.md, ele também reconhece o assunto e carrega a skill sozinho, sem depender de o modelo seguir uma instrução. As demais rotas (GPT com Knowledge, Gemini, Copilot) dependem da instrução mandar consultar o arquivo certo — funciona bem, mas é menos determinístico.

**Cálculo real** merece atenção no GPT personalizado (Opção B): sem o Code Interpreter ligado, o modelo produz uma análise plausível sem ter rodado conta nenhuma. Ligue — mas note que o gráfico sai por Canvas (HTML interativo), não por ele.

---

## Manutenção

Os arquivos deste diretório, mais `.github/` e `AGENTS.md`, são **gerados**. A fonte de verdade é `skills/` e `agents/`.

Depois de editar qualquer skill ou agente:

```bash
node tools/build-plataformas.js
```

Para regenerar os templates Excel:

```bash
node tools/gerar-templates.js
```

Para regenerar os zips de Skills nativas do ChatGPT (`chatgpt/skills-zip/`):

```bash
node tools/gerar-pacote-chatgpt.js
```

Para validar tudo (templates Excel + zips de skills):

```bash
powershell -ExecutionPolicy Bypass -File tools/validar-templates.ps1
powershell -ExecutionPolicy Bypass -File tools/validar-pacote-chatgpt.ps1
```

Ou tudo de uma vez:

```bash
npm run build
```

O script de build verifica automaticamente que as instruções do ChatGPT cabem no limite de 8.000 caracteres e que toda skill está classificada em algum grupo temático — se você adicionar uma skill nova e esquecer de agrupá-la, o build falha com a mensagem dizendo o que fazer. O validador dos zips confere que cada `SKILL.md` empacotado tem `name` idêntico ao nome do zip e que não há dois zips individuais com o mesmo nome de skill — a mesma causa raiz do erro "already exists with the same name".
