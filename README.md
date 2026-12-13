🚛 Gestão de Frota & Comissão (PWA Offline-First)

Aplicativo web progressivo (PWA) desenvolvido para motoristas e gestores de frota controlarem viagens, abastecimentos, jornada de trabalho, diárias, vencimentos de documentos, rotogramas e fechamento de comissão — com funcionamento 100% offline na estrada e sincronização automática em nuvem.

✨ Funcionalidades Principais

• Modo Offline & Sincronização Automática: Permite lançar viagens, abastecimentos, macros e diárias mesmo sem sinal de internet (Modo Avião), enviando automaticamente os dados para a nuvem assim que a conexão é restabelecida.
• Segurança & Privacidade:
	• Autenticação individual por e-mail/senha com desbloqueio rápido por Biometria do Aparelho (Digital ou Rosto via WebAuthn).
	• Separação entre Visão do Motorista (acesso rápido aos lançamentos e histórico limitado aos 5 últimos registros, sem botões de exclusão) e Modo Administrador (protegido por senha validada no servidor e com suporte a validação offline criptografada).
• Controle de Viagens & Rotogramas:
	• Cálculo automático de Km rodado (carregado e vazio), autocompletar inteligente de cidades/clientes e busca automática de distância oficial.
	• Registro de violações de telemetria (velocidade/freada e cerca eletrônica).
• Abastecimentos & Tarifa de Garagem:
	• Cálculo automático de custo quando o abastecimento ocorre em garagem própria (matriz ou filial), multiplicando litros de Diesel e Arla pelos valores vigentes cadastrados nos parâmetros.
• Jornada de Trabalho (Lei do Motorista):
	• Botões de apontamento rápido (Início Direção, Parada / Descanso e Aguardando / Espera) e fechamento automático de horas normais (até 8h), extras 50%, extras 100% (domingos e feriados), tempo de espera (peso 30%) e descanso.
• Fechamento de Comissão & Telemetria:
	• Cálculo por veículo ou frota geral com base em vigências históricas de metas de consumo, comissão fixa e bônus de telemetria (com corte proporcional de 50% na 1ª violação e 100% a partir da 2ª ocorrência no período).
• Documentos & Alertas:
	• Controle de vencimentos (CNH, cursos, tacógrafo, licenciamento, etc.) com alerta preventivo nos últimos 7 dias antes do vencimento.
• Importação, Exportação & Auditoria:
	• Exportação de relatórios individuais ou backup completo em Excel (.xlsx) e PDF.
	• Importação inteligente com detecção de divergências campo a campo, histórico de lotes importados com opção de desfazer e Lixeira de 30 dias.

🛠️ Tecnologias Utilizadas

• Frontend: HTML5, CSS3 e JavaScript puro (Vanilla JS) com arquitetura PWA (manifest.json + sw.js).
• Backend & Autenticação: Supabase (PostgreSQL, Auth, Storage e RPCs de segurança).
• Planilhas: SheetJS (xlsx.full.min.js).

📱 Como Instalar no Celular

1. Acesse o link oficial do aplicativo pelo navegador (Chrome no Android ou Safari no iPhone).
2. Toque no menu do navegador e selecione Adicionar à tela inicial ou Instalar aplicativo.
3. Faça o primeiro login com internet para sincronizar seus dados e ativar a biometria.
