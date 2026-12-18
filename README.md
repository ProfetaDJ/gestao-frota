<p align="center">
  <img src="./caminhao_banner.png" alt="Gestão de Frota & Comissão" width="100%" style="max-height:220px; object-fit:cover; border-radius:10px;">
</p>

# 🚛 Gestão de Frota & Comissão (PWA Offline-First)

Aplicativo web progressivo (PWA) desenvolvido para motoristas e gestores de frota controlarem viagens, abastecimentos, jornada de trabalho, diárias, vencimentos de documentos, rotogramas e fechamento de comissão — com funcionamento **100% offline** na estrada e sincronização automática em nuvem.

🔗 **Acessar Aplicativo:** [Abrir Gestão de Frota](https://pages.dev)

---

<details open>
<summary><b>📋 Ver Funcionalidades Principais</b></summary>

* **Modo Offline & Sincronização Inteligente:** Lança viagens, abastecimentos, macros e diárias mesmo sem internet (Modo Avião) e sincroniza automaticamente ao reconectar ou alternar entre celular e computador.
* **Segurança & Privacidade:** Login individual por e-mail/senha, desbloqueio por Biometria nativa, visão restrita para o motorista (5 últimos registros, sem exclusão) e Modo Administrador protegido por senha com bloqueio automático por inatividade (5 min).
* **Viagens & Rotogramas:** Cálculo automático de Km carregado/vazio, autocompletar por origem/destino/cliente e registro de violações de telemetria.
* **Abastecimentos & Conferência de Tanque:** Cálculo automático de tarifa de garagem (matriz ou filial), dupla conferência de tanque cheio/parcial na troca de veículos e auditoria de consumo por placa.
* **Jornada de Trabalho:** Botões rápidos (*Início Direção*, *Parada / Descanso*, *Aguardando / Espera*) com resposta tátil e fechamento de horas normais, extras 50%, extras 100% e espera (30%).
* **Comissão & Documentos:** Fechamento por veículo ou soma geral com vigências históricas, bônus de telemetria individualizado por placa e alerta preventivo de vencimentos (7 dias).
* **Importação, Exportação & Auditoria:** Relatórios em Excel e PDF, backup completo de encerramento, importação com detecção de divergências, histórico com desfazer, backups automáticos de **7 dias** e Lixeira de **30 dias**.

</details>

<details>
<summary><b>🛠️ Tecnologias Utilizadas & Como Instalar</b></summary>

### Tecnologias
* **Frontend:** HTML5, CSS3 e JavaScript puro (PWA com `manifest.json` + `sw.js`).
* **Backend & Segurança:** Supabase (PostgreSQL, Auth, Storage, RLS e RPCs).
* **Planilhas:** SheetJS (`xlsx.full.min.js`).

### Como Instalar no Celular
1. Acesse o [link oficial do aplicativo](https://pages.dev) pelo navegador (**Chrome** no Android ou **Safari** no iPhone).
2. Toque no menu do navegador e selecione **Adicionar à tela inicial** ou **Instalar aplicativo**.
3. Faça o primeiro login com internet para sincronizar seus dados e ativar a biometria.

</details>
