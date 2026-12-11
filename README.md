# Genshin Smart Team Builder & Resource Calculator

Plataforma web bilíngue (**PT-BR / EN**) para planejamento estratégico de times, guias multi-fonte, tierlist agregada (Consenso Geral + Abismo + Stygian Onslaught), **Censo Comunitário & Laboratório de Ciência de Dados (40.000 contas)**, **Consultor da Conta**, auditoria de artefatos, estúdio de cards HD, cálculo preditivo de recursos e **scanner nativo de inventário para Linux** em Genshin Impact.

**Projeto Extensionista — UNINASSAU / Ciência de Dados.**
> **Validação em produção (1ª semana de testes públicos):** a plataforma atingiu **3.200 acessos** logo na primeira semana de disponibilização para a comunidade.

---

## Principais Funcionalidades

- **Catálogo, Enciclopédia de Reações & Guias Multi-Fonte (PT-BR / EN):**
  - **129 personagens**, **276 armas** com tags de obtenção (Gacha, Evento, Craftável, Passe, Pesca, Mundo), artefatos com ícones por peça, **317 monstros** no bestiário com taxas de drop, enciclopédia de reações elementais com emblemas SVG e classificador automático de arquétipos de time por reação.
  - Builds agregadas de **5 fontes** (KQM, Game8, Genshin.gg, GameWith e Helper Sheet — 119+ personagens cobertos) com tradução cacheada e seção colapsável de times por personagem com busca e paginação.
- **Comunidade & Laboratório de Ciência de Dados (`/community-stats`):**
  - Censo baseado em snapshot local de **40.000 contas reais** (Paimon.plus, 126 personagens), exibindo distribuições de armas, sets de artefatos, constelações, talentos e medianas de atributos.
  - **Radar SVG estilo Akasha** comparando os atributos reais da build do usuário contra a mediana da comunidade.
  - **Laboratório interativo de Ciência de Dados** no navegador (e script CLI equivalente em Python): clusterização **K-Means**, redução dimensional **PCA 2D**, **Entropia de Shannon** (diversidade de builds), **Correlação de Spearman** e **Benchmark automático da conta**.
- **Meu Roster, Builds, Mochila & Estúdio de Cards HD (`/roster`, `/teams/:id`):**
  - Importação via **UID (Enka.Network)**, **GOOD v2** (`Inventory_Kamera` / `genshin-kamera-linux`) com mesclagem inteligente de scans parciais, ou cadastro 100% manual (zero-JSON).
  - Aba **Minhas Builds & Stats**: calcula atributos reais equipados (HP, ATK, DEF, Taxa/Dano Crít, ER%, EM) com passivas incondicionais e de conversão de armas (R1–R5) + detalhamento *Base + Bônus* estilo Enka, analisa metas (ER%, proporção 1:2 de Crítico ciente de bônus de 4pc, EM) e permite edição visual com seletores de armas/artefatos (`WeaponPickerModal`, `ArtifactPickerModal`).
  - **Build Card Studio HD & Team Card Studio HD**: geração de cards em PNG de alta definição (estilo Enka/Akasha) para personagens individuais e pôsteres completos de times de 4 personagens (iluminação cinemática, medalhões de talentos, faixa de 5 artefatos, upload de arte customizada com zoom/pan, temas e cópia direta para a área de transferência).
  - Aba **Mochila de Artefatos**: audita toda a mochila (inclusive `+0`), destacando peças de alto potencial, candidatas a upgrade e peças descartáveis para Strongbox.
- **Consultor da Conta (`/pull-advisor` ou `/consultor`) — 4 Abas:**
  1. **Quem Pegar:** recomendações personalizadas por cobertura elemental/papéis + Simulador de Banner.
  2. **Quem Upar:** ranking de ROI de investimento com destaque de foco, alcance imediato e **Simulador de Investimento integrado à mochila** (`InvestmentSimulatorModal`).
  3. **Artefatos & Domínios:** recomenda o domínio mais eficiente para a conta cruzando sets desejados e auditoria dos artefatos GOOD.
  4. **Abismo & Stygian:** compositor automático livre de conflito para **2 times (Abismo Espiral)** ou **3 times (Stygian Onslaught)**.
- **Planejador Offline, Modo Foco, Inventário & Backup em Nuvem (`/planner`, `/inventory`):**
  - Cálculo 100% local (via `planner-data.json` com 512 materiais e 163 famílias de alquimia) de XP (suporte aos **3 livros de XP**: 20k, 5k e 1k; e aos **3 minérios de arma** com soma automática), Mora, Resina (tooltips com runs de **20, 40 e 60 — Resina Condensada 3×**), Ley Lines, Alquimia 3:1, Solvente dos Sonhos e estimativa de kills no Bestiário.
  - **Modo Foco de Farm multi-personagem**, filtro de materiais faltantes, estoque editável de Mora/XP, edição direta de itens no modal do personagem e fases de ascensão completas (incluindo 80/90).
  - Widget **"O que farmar hoje"** com calendário semanal completo (incluindo aba *Todos* e visualização de domínios de outros dias).
  - **Backup Local (`.json`) e Sincronização com Google Drive** direto na barra superior.
- **Scanner Nativo para Linux ([`linux-scanner/`](linux-scanner/README.md)):**
  - Alternativa nativa Linux ao `rogerioth/Inventory_Kamera`, com suporte a **X11**, **GNOME/KDE Wayland (PipeWire + `xdg-desktop-portal` sem flash)** e **wlroots**, OCR EN/PT-BR e exportação em **GOOD v2** (incluindo *Elixir Santificador* e substatus `(A ser ativado)` da 6.0+).

---

## Resultados & Métricas do Projeto (Extensão)

| Indicador | Valor |
|---|---|
| **Acessos na 1ª semana de testes públicos** | **3.200 acessos** |
| **Contas analisadas no Censo Comunitário (Paimon.plus)** | **40.000 contas** (126 personagens) |
| **Base catalogada** | 129 personagens · 276 armas · 512 materiais · 163 famílias de alquimia · 317 monstros |
| **Fontes de dados integradas** | 12 fontes de tierlist · 5 fontes de guias · Project Amber (Yatta) · Enka.Network · Paimon.plus |
| **Cobertura de testes automatizados** | **176 testes** (111 Backend Pytest · 57 Frontend Vitest · 8 Scanner Linux Pytest) |

---

## Stack

- **Backend:** FastAPI + SQLAlchemy + Alembic + PostgreSQL 16 + Pytest (19 suítes, 111 testes)
- **Ciência de Dados & Analytics:** `pandas`, `numpy`, `scipy` (Spearman), `scikit-learn` (K-Means, PCA), `rich` (CLI) + engine estatística client-side em TypeScript
- **Frontend:** React 18 + TypeScript + Vite + Vitest (15 suítes, 57 testes) + `@floating-ui/react` + `lucide-react` + `html-to-image` / Canvas HD
- **Scanner Linux:** Python 3.10+ + Tesseract OCR + PipeWire / `xdg-desktop-portal` / GStreamer + `mss` / `xdotool` / `ydotool` (8 testes)
- **Infra:** Docker + Docker Compose (Frontend `:8080`, Backend `:8000`, Postgres `:5432`)

---

## Como Rodar Localmente

```bash
# 1. Subir banco, backend e frontend
docker compose up -d

# 2. Acessar no navegador
# Frontend: http://localhost:8080
# API Docs: http://localhost:8000/docs
```

Para instalar e usar o **Scanner Nativo de Inventário no Linux**, consulte o guia passo a passo em [`linux-scanner/README.md`](linux-scanner/README.md).

---

## Fonte de dados

Os dados de personagens, armas, artefatos, monstros e materiais são importados do [Project Amber](https://gi.yatta.moe) — base comunitária aberta de Genshin Impact — além da integração opcional com a API pública [Enka.Network](https://enka.network) para consulta de vitrine por UID e snapshot local do [Paimon.plus](https://paimon.plus) (40.000 contas) para o censo estatístico e Laboratório de Ciência de Dados.
- API: `https://gi.yatta.moe/api/v2/{lang}/avatar`
- Importer: `backend/app/seed/import_from_ambr.py`
- O `vh` (version hash) muda a cada patch. Se o endpoint retornar 404, atualize `VH` no importer.

Este é um projeto fan-made, sem afiliação com a HoYoverse / Cognosphere.

---

## Guia Rápido de Atualização (Quando Sair Patch Novo, ex.: 7.3)

### 1. Atualizar a base do jogo (Personagens, Armas, Artefatos, Ícones)

```bash
./update.sh
```

Faz tudo em ~30–60s:
1. **AMBR sync** — puxa novos personagens/armas/artefatos da API `gi.yatta.moe`
2. **Inventário DB vs FS** — detecta ícones faltando em `frontend/public/icons/`
3. **Downloads** — baixa ícones faltantes (Yatta/Enka)
4. **Cache bump** — incrementa `?v=N` em `frontend/src/config.ts`
5. **Rebuild frontend** — `docker compose build --no-cache frontend`

Flags úteis do `update_game_data.py`:
- `python3 update_game_data.py --check-only` — só verifica ícones faltando (não altera nada)
- `python3 update_game_data.py --dry-run` — simula sem gravar
- `python3 update_game_data.py --skip-ambr` / `--skip-downloads` / `--no-rebuild` / `--force`

---

### 2. Atualizar Tierlists & Endgame (12 Fontes Automatizadas)

Todas as fontes ficam em `backend/data/sources/tierlists/<site>/`. Basta salvar o arquivo do patch novo (ex.: `7.3.txt` ou `7.3.html`) na pasta correspondente:

| Categoria | Pasta (`--site`) | Formato | Como salvar |
|---|---|---|---|
| **Geral** | `genshin-gg/` | `7.3.txt` | Ctrl+A → Ctrl+C na página `genshin.gg/tier-list/` |
| **Geral** | `genshinlab/` | `7.3.txt` | Ctrl+A → Ctrl+C na página `genshinlab.com/tier-list/` |
| **Geral** | `game8/` | `7.3.txt` | Ctrl+A → Ctrl+C na página de Tier List da Game8 |
| **Geral** | `mobalytics/` | `7.3.txt` | Ctrl+A → Ctrl+C na página `mobalytics.gg/genshin-impact/tier-list` |
| **Geral** | `gamewith/` | `7.3.txt` | Colar as abas (`On-Field` + `Off-Field`, ou todas as 5 abas) no mesmo `.txt` |
| **Geral** | `icy-veins/` | `7.3.txt` | Ctrl+A → Ctrl+C na página `icy-veins.com/genshin-impact/tier-list` |
| **Geral** | `prydwen/` | `7.3.txt` | Ctrl+A → Ctrl+C na aba **Overall** do Prydwen |
| **Abismo (30d)** | `yshelper-abyss/` | `7.3.html` | `Ctrl+S` (Salvar Página) no Spiral Abyss Usage Statistics |
| **Stygian (30d)** | `yshelper-stygian/` | `7.3.html` | `Ctrl+S` (Salvar Página) no Stygian Onslaught Usage Statistics |
| **Stygian (30d)** | `prydwen-stygian-1/` | `7.3.txt` | Ctrl+A → Ctrl+C na aba do **Boss 1** no Prydwen *(nome do chefe atualiza sozinho!)* |
| **Stygian (30d)** | `prydwen-stygian-2/` | `7.3.txt` | Ctrl+A → Ctrl+C na aba do **Boss 2** no Prydwen |
| **Stygian (30d)** | `prydwen-stygian-3/` | `7.3.txt` | Ctrl+A → Ctrl+C na aba do **Boss 3** no Prydwen |

*(Dica: o importador sempre escolhe o arquivo com a maior versão `X.Y` dentro da pasta — evite deixar arquivos soltos com números maiores no nome, como `games8.txt`.)*

```bash
# Importar TODAS as 12 fontes de tierlist (atualiza Consenso Geral, Abismo e Stygian)
docker compose exec backend python -m app.scripts.import_tierlists --all

# Importar também os times reais mais usados do YS Helper (taxa de uso >= 3.0%)
# Obs.: nunca sobrescreve nome/descrição de times que já vieram de KQM/Game8/GameWith/Genshin.gg!
docker compose exec backend python -m app.scripts.import_tierlists --site yshelper-abyss --teams-only
docker compose exec backend python -m app.scripts.import_tierlists --site yshelper-stygian --teams-only

# Ou importar apenas um site específico (use --dry-run para testar antes):
docker compose exec backend python -m app.scripts.import_tierlists --site prydwen --dry-run
docker compose exec backend python -m app.scripts.import_tierlists --site prydwen
```

---

### 3. Atualizar Guias, Builds e Times Recomendados (5 Fontes)

Pastas em `backend/data/sources/guides/`:
- `kqm/` — guias `.txt` do KeqingMains (`{slug}.txt`, ex.: `skirk.txt`)
- `game8/` — guias `.txt` da Game8 (`{slug}.txt`)
- `genshingg/` — guias `.txt` do Genshin.gg (`{slug}.txt`)
- `gamewith/` — guias `.txt` da GameWith (`{slug}.txt`)
- `helper_sheet/` — 7 CSVs elementais (`anemo.csv`, `cryo.csv`, `dendro.csv`, `electro.csv`, `geo.csv`, `hydro.csv`, `pyro.csv`) da Genshin Impact Helper Team Sheet (cobre todos os 119+ personagens!)

```bash
# 1. Converter .txt / .csv em JSONs canônicos em backend/data/parsed/<fonte>/
docker compose exec backend python -m app.scripts.parse_guides --all

# Ou apenas uma fonte específica:
docker compose exec backend python -m app.scripts.parse_guides --source kqm

# 2. Importar builds + fazer merge multi-fonte em TeamTemplate (com substitutos curados)
# Obs.: guias editoriais (KQM > Game8 > GameWith > Genshin.gg) prevalecem sobre descrições do YS Helper.
docker compose exec backend python -m app.scripts.import_guides --all

# (Opcional) Usar --create-team se quiser criar um time em "Meus times" para novos guias:
docker compose exec backend python -m app.scripts.import_guides --source kqm --create-team
```

---

### 3.1. Tags de Obtenção nas Armas (Gacha, Evento, Craftável, Passe, Pesca, Mundo)

Classifica todas as armas no banco consultando a tabela oficial `Weapon/List/By_Availability` da Genshin Impact Wiki (com fallback do Paimon.moe):

```bash
# Sincronizar tags de obtenção das armas (idempotente)
docker compose exec backend python -m app.scripts.sync_weapon_sources

# (Opcional) Validar antes sem gravar no banco:
docker compose exec backend python -m app.scripts.sync_weapon_sources --dry-run
```

---

### 3.2. Traduzir Notas dos Guias para Português (ou outros idiomas)

As notas de armas/artefatos/substitutos vindas de guias em inglês ficam cacheadas na tabela `text_translations` (traduzidas uma única vez por texto único, com glossário de Genshin Impact):

```bash
# Ver quantas strings únicas estão pendentes (sem chamar API)
docker compose exec backend python -m app.scripts.translate_guides --lang pt --dry-run

# Opção A — Google Translate gratuito (sem precisar de API key)
docker compose exec backend python -m app.scripts.translate_guides --lang pt --provider google

# Opção B — Ollama local (offline)
docker compose exec backend python -m app.scripts.translate_guides --lang pt --provider ollama

# Opção C — Gemini API (melhor qualidade gamer/Genshin; defina GEMINI_API_KEY)
docker compose exec -e GEMINI_API_KEY="SUA_CHAVE" backend python -m app.scripts.translate_guides --lang pt --provider gemini

# Opção D — DeepL Free (500k caracteres/mês grátis; defina DEEPL_API_KEY)
docker compose exec -e DEEPL_API_KEY="SUA_CHAVE:fx" backend python -m app.scripts.translate_guides --lang pt --provider deepl
```

*(O script salva checkpoint a cada lote e é incremental: ao importar novos guias em patches futuros, basta rodar de novo que ele traduz só as notas novas.)*

---

### 3.3. Censo Comunitário (Paimon.plus) & Análise de Ciência de Dados (CLI)

O painel `/community-stats` lê um snapshot local em `backend/data/sources/paimon_plus/statistics.json` (40.000 contas, somente leitura via API). Para atualizar o snapshot no servidor ou executar a análise exploratória de Ciência de Dados no terminal (K-Means, PCA 2D, Entropia de Shannon, Correlação de Spearman e exportação CSV):

```bash
# Atualizar snapshot local do Paimon.plus
docker compose exec backend python -m app.scripts.sync_paimon_stats

# Instalar dependências analíticas opcionais (pandas, numpy, scipy, scikit-learn, rich)
pip install -r backend/requirements-analytics.txt

# Executar análise de padrões de builds no terminal
python3 backend/app/scripts/analyze_community_patterns.py
python3 backend/app/scripts/analyze_community_patterns.py --character furina
python3 backend/app/scripts/analyze_community_patterns.py --clusters 6 --export-csv community_patterns.csv
```

---

### 4. Migrations, Rebuild e Testes

Sempre que puxar mudanças novas do GitHub (`git pull origin main`):

```bash
# 1. Aplicar migrations do banco (idempotente)
docker compose exec backend alembic upgrade head

# 2. Reiniciar backend (se houver mudança em Python)
docker compose restart backend

# 3. Rebuild do frontend (se houver mudança em React/TS/CSS)
docker compose build --no-cache frontend && docker compose up -d frontend

# 4. Rodar testes automatizados (Backend, Frontend e Linux Scanner)
docker compose exec backend pytest -v
(cd frontend && npm test -- --run)
(cd linux-scanner && .venv/bin/pytest -v)
```

*(Para consultas rápidas no Postgres local via Docker: `docker compose exec db psql -U genshin -d genshin_db`)*

---

### Troubleshooting

- **AMBR retorna 404:** o `vh` (version hash) muda a cada patch. Atualize `VH` em `backend/app/seed/import_from_ambr.py`.
- **Ícone não baixa:** a rede de segurança tenta Yatta primeiro e depois Enka. Se ambos falharem, o ícone ainda não existe no CDN.
- **Scanner Linux no Ubuntu GNOME Wayland:** instale `python3-gi gir1.2-gstreamer-1.0 gstreamer1.0-pipewire` para captura nativa PipeWire sem flash (`--capture portal`, ativado automaticamente). Detalhes completos em [`linux-scanner/README.md`](linux-scanner/README.md).
- **Enriquecer substitutos de times customizados antigos:**
  ```bash
  docker compose exec backend python -m app.scripts.enrich_substitutes --team-ids 6,8,10,11 --dry-run
  docker compose exec backend python -m app.scripts.enrich_substitutes --team-ids 6,8,10,11
  ```
