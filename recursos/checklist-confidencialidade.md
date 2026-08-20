# Checklist de Confidencialidade

Dados de cliente colados num assistente de IA saem do seu controle. Podem ser retidos, processados em outra jurisdição, ou usados para treinamento dependendo do serviço e do plano contratado. Este checklist existe para que o uso de IA não vire um problema contratual ou de reputação.

---

## Antes de colar qualquer coisa

### Verificação de contrato

- [ ] O contrato com o cliente tem cláusula de confidencialidade? Ela restringe processamento por terceiros?
- [ ] O cliente tem política de uso de IA? Você a conhece?
- [ ] Há NDA que exija consentimento prévio para uso de ferramentas de terceiros?
- [ ] O setor tem exigência regulatória específica (saúde, financeiro, defesa, dados pessoais)?

Se houver dúvida, a resposta é anonimizar. Sempre.

### Verificação da ferramenta

- [ ] O serviço usa suas conversas para treinamento? Dá para desativar?
- [ ] Existe versão empresarial com retenção zero disponível?
- [ ] Onde os dados são processados e armazenados?
- [ ] Sua organização aprovou esta ferramenta?

---

## O que anonimizar

| Item | O que fazer |
|---|---|
| **Nome da empresa cliente** | Substitua por "Cliente A", "a empresa" |
| **Nomes de pessoas** | Remova. Use "o supervisor", "o operador do turno B" |
| **Nome de produto** | Substitua por "Produto X" quando for informação competitiva |
| **Volumes de produção** | Escalone por um fator constante — a análise não muda |
| **Custos e preços** | Escalone ou converta em índice (base 100) |
| **Faturamento** | Remova ou converta em percentual |
| **Nome de fornecedores** | "Fornecedor A", "Fornecedor B" |
| **Localização específica** | "Planta 1", "unidade do Sul" |
| **Códigos internos de produto/OP** | Renumere |
| **Dados pessoais de funcionários** | Remova sempre — matrícula, CPF, salário, avaliação |
| **Informação de cliente final** | Remova sempre |

### Sobre escalonamento

Multiplicar todos os valores por um fator constante preserva completamente as proporções, as relações estatísticas e as conclusões. Um Cpk calculado sobre dados escalonados é o mesmo. Um teste de hipótese dá o mesmo p-valor. Um Pareto tem a mesma ordem.

O que muda: você precisa lembrar de reverter o fator ao apresentar valores absolutos ao cliente.

**Cuidado:** escalonar não protege se o valor for identificável por outro caminho. "Uma fábrica de vidro plano no Sudeste com três fornos" identifica a empresa independentemente dos números.

---

## O que nunca colar

- Dados pessoais identificáveis (LGPD — nome, CPF, matrícula, dados de saúde, avaliação de desempenho)
- Informação sob acordo de confidencialidade com terceiros
- Segredo industrial: formulação, processo proprietário, parâmetro de receita
- Informação de preço ou política comercial de concorrente
- Documento marcado como confidencial ou restrito, na íntegra
- Credenciais, tokens, senhas, strings de conexão
- Conteúdo de contrato ou proposta de terceiros

---

## Casos de uso e nível de risco

| O que você quer fazer | Risco | Como fazer com segurança |
|---|---|---|
| Estruturar um charter | Baixo | Descreva o problema genericamente |
| Escolher um teste estatístico | Baixo | Descreva a estrutura dos dados, não os valores |
| Analisar dados de processo | **Médio** | Escalone os valores, remova identificadores |
| Revisar um relatório | **Alto** | Anonimize antes; ou revise apenas a estrutura |
| Analisar dados de pessoas | **Alto** | Nunca com dados identificáveis |
| Redigir proposta comercial | **Médio** | Sem informação do concorrente, sem preço de terceiro |
| Preparar treinamento | Baixo | Casos fictícios ou anonimizados |
| Analisar reclamação de cliente final | **Alto** | Remova todo identificador do consumidor |

---

## Fluxo prático

```
1. O dado é necessário para a análise?
   Não → não cole

2. Ele identifica pessoa, empresa ou produto?
   Sim → anonimize ou remova

3. Ele é sensível em valor absoluto (custo, volume, preço)?
   Sim → escalone

4. O conjunto permite reidentificação por contexto?
   Sim → generalize o contexto também

5. Ainda em dúvida?
   → pergunte ao cliente, ou não cole
```

---

## Modelo de comunicação ao cliente

Se você usa IA no trabalho de consultoria, vale ser transparente. A conversa é mais fácil do que se imagina, e evita um problema muito maior depois.

> "Uso ferramentas de IA para acelerar a estruturação de análises e documentos. Nenhum dado que identifique a empresa, pessoas ou informação comercial sensível é inserido nessas ferramentas — os dados são anonimizados e escalonados antes, preservando as relações estatísticas. Se vocês tiverem política específica sobre isso, me informem que eu me adapto."

E se o cliente pedir para não usar, respeite. É a informação dele.

---

## Do lado do cliente

Quando você recomendar uso de IA para a equipe do cliente, inclua na recomendação:

- [ ] Política interna sobre o que pode e não pode ser inserido
- [ ] Ferramenta aprovada pela área de TI/Segurança
- [ ] Versão com retenção zero, quando disponível
- [ ] Treinamento básico sobre anonimização
- [ ] Canal para dúvidas antes de colar algo sensível

Recomendar a ferramenta sem recomendar a governança é meio serviço.
