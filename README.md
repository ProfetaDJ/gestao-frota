# 🚛 Gestão de Frota & Comissão (PWA Offline-First)

Aplicativo web progressivo (PWA) desenvolvido para motoristas e gestores de frota controlarem viagens, abastecimentos, jornada de trabalho, diárias, vencimentos de documentos, rotogramas e fechamento de comissão — com funcionamento **100% offline** na estrada e sincronização automática em nuvem.

<details>
<summary><b>✨ Ver Funcionalidades Principais</b></summary>

* **Modo Offline & Sincronização Automática:** Lança viagens, abastecimentos, macros e diárias mesmo sem internet (Modo Avião) e sincroniza automaticamente ao reconectar.
* **Segurança & Privacidade:** Login individual por e-mail/senha, desbloqueio por **Biometria**, visão restrita para o motorista (5 últimos registros, sem exclusão) e **Modo Administrador** protegido por senha.
* **Viagens & Rotogramas:** Cálculo automático de Km carregado/vazio, autocompletar inteligente e registro de violações de telemetria.
* **Abastecimentos & Tarifa de Garagem:** Cálculo automático de valor quando abastecido em garagem própria (matriz ou filial).
* **Jornada de Trabalho:** Botões rápidos (*Início Direção*, *Parada / Descanso*, *Aguardando / Espera*) e fechamento automático de horas normais, extras 50%, extras 100% e espera (30%).
* **Comissão & Documentos:** Fechamento por veículo ou geral com vigências históricas, bônus de telemetria proporcional e alerta preventivo de vencimentos (7 dias).
* **Importação, Exportação & Auditoria:** Relatórios em Excel e PDF, importação com detecção de divergências, histórico com desfazer, backups automáticos de 15 dias e Lixeira de 30 dias.

</details>

<details>
<summary><b>🛠️ Tecnologias Utilizadas & Como Instalar</b></summary>

### Tecnologias
* **Frontend:** HTML5, CSS3 e JavaScript puro (PWA com `manifest.json` + `sw.js`).
* **Backend & Segurança:** Supabase (PostgreSQL, Auth, Storage e RPCs).
* **Planilhas:** SheetJS (`xlsx.full.min.js`).

### Como Instalar no Celular
1. Acesse o link oficial do aplicativo pelo navegador (**Chrome** no Android ou **Safari** no iPhone).
2. Toque no menu do navegador e selecione **Adicionar à tela inicial** ou **Instalar aplicativo**.
3. Faça o primeiro login com internet para sincronizar seus dados e ativar a biometria.

</details>
