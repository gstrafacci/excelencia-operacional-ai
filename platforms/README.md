# Instalação por plataforma

As 20 ferramentas e 8 personas deste repositório funcionam em Claude, ChatGPT, Gemini e GitHub Copilot. O conteúdo técnico é o mesmo; muda só o mecanismo de instalação de cada plataforma.

| Plataforma | Mecanismo | Esforço |
|---|---|---|
| [Claude Code](#claude-code) | Plugin marketplace | 2 comandos |
| [Claude (app/web)](#claude-app-ou-web) | Projeto com instruções + arquivos | 5 minutos |
| [ChatGPT](#chatgpt) | GPT personalizado ou Projeto | 10 minutos |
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
3. Em **Conhecimento do projeto**, envie os 8 arquivos de [`chatgpt/base-de-conhecimento/`](chatgpt/base-de-conhecimento/).
4. Envie também os templates de `templates/excel/` que você usa com mais frequência.

Claude tem janela de contexto grande, então você pode enviar os arquivos de conhecimento inteiros sem se preocupar com corte.

---

## ChatGPT

Duas opções. **GPT personalizado** é melhor se você quer reutilizar sempre; **Projeto** é mais rápido de montar.

### Opção A — GPT personalizado (recomendado)

1. Vá em [chatgpt.com/gpts/editor](https://chatgpt.com/gpts/editor) → **Create** → aba **Configure**.
2. **Name:** `Excelência Operacional`
3. **Description:** `Apoio técnico em Lean, Lean Seis Sigma, Kaizen, Benchmarking e Estatística Aplicada.`
4. **Instructions:** cole o conteúdo de [`chatgpt/instrucoes-gpt.md`](chatgpt/instrucoes-gpt.md).
   O arquivo tem menos de 8.000 caracteres, que é o limite do campo — o script de build verifica isso a cada geração.
5. **Knowledge:** envie os 8 arquivos de [`chatgpt/base-de-conhecimento/`](chatgpt/base-de-conhecimento/).
   O limite é 20 arquivos, então sobra espaço para você adicionar material próprio.
6. **Capabilities:** deixe ligado o **Code Interpreter** — é ele que permite ao GPT ler as planilhas Excel que você anexar e efetivamente calcular.

> **O Code Interpreter é o que faz diferença aqui.** Sem ele, o GPT descreve a análise mas não roda os números. Com ele, você anexa o template preenchido e recebe os cálculos, os gráficos e o diagnóstico.

### Opção B — Projeto

1. Crie um **Projeto** e cole o mesmo texto em **Instruções**.
2. Envie os arquivos de conhecimento nos arquivos do projeto.

Projetos não têm o limite de 8.000 caracteres, então você pode colar instruções mais longas se quiser.

---

## Gemini

Use um **Gem** personalizado.

1. Vá em [gemini.google.com](https://gemini.google.com) → **Gems** → **Novo Gem**.
2. **Nome:** `Excelência Operacional`
3. **Instruções:** cole o conteúdo de [`gemini/instrucoes-gem.md`](gemini/instrucoes-gem.md).
4. **Conhecimento:** envie os 8 arquivos de [`gemini/base-de-conhecimento/`](gemini/base-de-conhecimento/).

O limite de arquivos de conhecimento do Gem é 10, e os bundles são exatamente 8 justamente por isso — sobram 2 vagas para material seu.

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

| Capacidade | Claude Code | Claude app | ChatGPT | Gemini | Copilot |
|---|---|---|---|---|---|
| Ativação automática pelo assunto | ✅ nativa | por instrução | por instrução | por instrução | por instrução |
| Personas como agentes separados | ✅ nativa | simulada | simulada | simulada | simulada |
| Ler Excel anexado | ✅ | ✅ | ✅ com Code Interpreter | ✅ | ✅ |
| **Calcular de fato** (não só descrever) | ✅ | ✅ | ✅ com Code Interpreter | ✅ | ✅ |
| Gerar gráficos | ✅ | ✅ | ✅ | ✅ | limitado |
| Atualização automática | ✅ `/plugin update` | manual | manual | manual | ✅ via git |

**Ativação automática** é a diferença prática mais sentida. No Claude Code, mencionar "Cpk" carrega a skill sozinha. Nas outras plataformas, a instrução manda o modelo consultar o arquivo de conhecimento — funciona bem, mas depende de o modelo seguir a instrução, o que é menos determinístico.

**Cálculo real** merece atenção no ChatGPT: sem o Code Interpreter ligado, o modelo produz uma análise plausível sem ter rodado conta nenhuma. Ligue.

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

Para validar os templates gerados:

```bash
powershell -ExecutionPolicy Bypass -File tools/validar-templates.ps1
```

Ou tudo de uma vez:

```bash
npm run build
```

O script de build verifica automaticamente que as instruções do ChatGPT cabem no limite de 8.000 caracteres e que toda skill está classificada em algum grupo temático — se você adicionar uma skill nova e esquecer de agrupá-la, o build falha com a mensagem dizendo o que fazer.
