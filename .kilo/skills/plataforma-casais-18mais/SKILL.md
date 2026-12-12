---
name: plataforma-casais-18mais
description: Especificação base do projeto Plataforma Interativa 18+ para Casais. Define objetivo, tecnologias, identidade visual, cadastro, níveis de intensidade, jogo MVP, sistema de recompensas, gamificação, painel administrativo, monetização, segurança, arquitetura e etapas de implementação.
---

# PROJETO — PLATAFORMA INTERATIVA 18+ PARA CASAIS

## 1. Objetivo do projeto

Desenvolver uma aplicação web exclusiva para casais maiores de 18 anos, voltada ao entretenimento, à intimidade, à cumplicidade e à descoberta de novas experiências a dois, utilizando elementos de gamificação.

A proposta é criar uma plataforma na qual o casal possa sair da rotina, participar de jogos, responder a quizzes, disputar partidas, acumular pontos e conquistar recompensas românticas ou íntimas, conforme suas preferências e limites consensuais.

O nome do projeto ainda será definido.

## 2. Tecnologias

Utilizar preferencialmente:

- Next.js;
- TypeScript;
- Tailwind CSS;
- Supabase;
- PostgreSQL;
- Supabase Auth;
- Supabase Realtime;
- GitHub para versionamento;
- Vercel para hospedagem, condicionada à compatibilidade com seus termos de utilização;
- PWA, permitindo instalar a aplicação no celular sem depender inicialmente das lojas de aplicativos.

A arquitetura deverá ser modular, escalável, segura e independente do provedor de hospedagem, permitindo futuras expansões e migrações.

## 3. Identidade visual

Criar uma interface premium, moderna, elegante, envolvente e intuitiva.

Diretrizes:

- Tema predominantemente escuro;
- Tons de preto, vinho, roxo e vermelho;
- Animações suaves;
- Transições entre telas;
- Efeitos visuais nas premiações;
- Cartas interativas;
- Roletas animadas;
- Indicadores de progresso;
- Ícones modernos;
- Excelente experiência em dispositivos móveis;
- Aparência discreta, sem elementos visualmente vulgares;
- Design responsivo, priorizando mobile-first.

A experiência deve transmitir exclusividade, mistério, diversão e intimidade.

## 4. Cadastro e relacionamento

Permitir que cada participante tenha seu próprio login e senha.

Um participante poderá criar o perfil do casal e convidar seu parceiro mediante código ou link exclusivo.

O perfil deverá contemplar:

- Nome ou apelido dos participantes;
- Avatar opcional;
- Preferências individuais;
- Níveis disponíveis;
- Histórico de partidas, sem retenção desnecessária de respostas íntimas;
- Pontuação;
- Conquistas;
- Configurações de privacidade;
- Limites individuais;
- Exclusão de conta;
- Desvinculação do casal.

Apenas maiores de 18 anos poderão utilizar a plataforma, mediante mecanismos adequados de verificação etária.

## 5. Níveis de intensidade

Criar cinco níveis inicialmente:

### Nível 1 — Leve

Para casais mais tímidos, com foco em carinho, diversão, conexão e cumplicidade.

### Nível 2 — Envolvente

Para casais que desejam explorar o romantismo, a sedução e sair da rotina.

### Nível 3 — Ousado

Para casais que desejam descobrir novas preferências e aprofundar a intimidade.

### Nível 4 — Intenso

Para casais mais abertos a experiências íntimas diferentes, dentro dos limites consensuais.

### Nível 5 — Sem limites predefinidos

Experiência personalizada para casais adultos que desejam explorar novas possibilidades, respeitando os limites individuais previamente estabelecidos.

Cada nível deverá possuir seu próprio banco de perguntas, jogos, desafios e recompensas.

Os nomes dos níveis deverão ser configuráveis pelo administrador.

## 6. Primeiro jogo — Você me conhece?

Desenvolver inicialmente este jogo como principal funcionalidade do MVP.

### Funcionamento

1. O casal escolhe o nível de intensidade.
2. O sistema sorteia três perguntas para cada participante.
3. O participante A responde às suas perguntas secretamente.
4. O participante B responde às suas perguntas secretamente.
5. O participante A tenta adivinhar as respostas do participante B.
6. O participante B tenta adivinhar as respostas do participante A.
7. Cada resposta correta corresponde a um ponto.
8. O sistema apresenta o placar final.
9. O vencedor recebe uma recompensa sorteada automaticamente.
10. Em caso de empate, poderá existir uma pergunta de desempate ou recompensa compartilhada.

As respostas deverão permanecer ocultas até o momento apropriado.

As perguntas deverão variar entre partidas, evitando repetições frequentes.

Permitir partidas com 3, 5 ou 10 perguntas por participante.

### Modalidades

- Modo presencial: os participantes compartilham o mesmo celular, alternando as respostas.
- Modo sincronizado: cada participante utiliza seu próprio celular, com atualização em tempo real.

## 7. Sistema de recompensas

Criar um banco de recompensas dividido por:

- Nível de intensidade;
- Perfil do participante;
- Preferências individuais;
- Recompensas românticas;
- Recompensas íntimas;
- Recompensas universais;
- Recompensas personalizadas pelo casal.

O sistema deverá considerar quem venceu a partida e selecionar uma recompensa compatível com as preferências previamente estabelecidas por ambos.

Implementar:

- Sorteio animado;
- Roleta de recompensas;
- Cartas surpresa;
- Possibilidade de trocar a recompensa;
- Possibilidade de recusar sem penalização;
- Recompensas compartilhadas;
- Controle de frequência e repetição;
- Recompensas especiais.

Nenhuma recompensa deverá representar uma obrigação. A realização dependerá sempre da concordância atual dos dois participantes.

## 8. Outros jogos para implementação futura

### Roleta do casal

Roleta interativa com sorteio de experiências e recompensas.

### Verdade ou desafio

Perguntas e desafios alternados conforme a intensidade selecionada.

### Desejos secretos

Cada participante seleciona suas preferências individualmente. O sistema revela apenas aquelas aceitas por ambos.

### Cartas misteriosas

Baralho virtual com perguntas, desafios, recompensas e surpresas.

### Quem é mais provável?

Perguntas divertidas sobre comportamentos e características do casal.

### Campeonato a dois

Sequência de diferentes minijogos com pontuação acumulada e recompensa final.

### Jogo da memória do casal

Perguntas relacionadas à história, aos momentos e às experiências compartilhadas.

### Modo personalizado

Possibilidade de o próprio casal cadastrar perguntas, desafios e recompensas privadas.

A arquitetura deverá permitir adicionar novos jogos sem reconstruir o sistema existente.

## 9. Gamificação

Implementar progressivamente:

- Pontuação individual;
- Ranking interno do casal;
- Histórico de vitórias;
- Medalhas;
- Conquistas;
- Sequência de dias jogados;
- Desafios semanais;
- Eventos especiais;
- Recompensas surpresa;
- Experiência acumulada;
- Estatísticas de partidas.

O objetivo é incentivar a utilização recorrente da plataforma, e não apenas uma experiência isolada.

## 10. Painel administrativo

Criar um painel administrativo completo, protegido por autenticação e permissões específicas.

O administrador deverá conseguir:

- Cadastrar, editar e excluir perguntas;
- Cadastrar alternativas de respostas;
- Cadastrar recompensas;
- Criar e editar níveis;
- Classificar conteúdos;
- Ativar e desativar conteúdos;
- Configurar probabilidades de sorteio;
- Criar novos pacotes de jogos;
- Gerenciar usuários;
- Gerenciar assinaturas;
- Criar cupons promocionais;
- Consultar estatísticas gerais;
- Configurar funcionalidades;
- Definir quais conteúdos são gratuitos ou premium.

Todo o conteúdo deverá ser gerenciado pelo banco de dados, sem necessidade de alterar o código-fonte ou realizar novo deploy.

O administrador não deverá ter acesso irrestrito às respostas íntimas dos usuários.

## 11. Monetização

Preparar a arquitetura para um modelo Freemium.

### Plano gratuito

- Cadastro do casal;
- Acesso ao nível inicial;
- Quantidade limitada de jogos;
- Perguntas e recompensas selecionadas.

### Plano Premium

- Acesso a todos os níveis;
- Jogos ilimitados;
- Recompensas personalizadas;
- Conteúdos exclusivos;
- Jogos adicionais;
- Novos pacotes de experiências.

Valor inicial sugerido para estudo: R$ 19,90 mensais por casal.

Possibilitar futuramente:

- Assinaturas mensais;
- Assinaturas anuais;
- Cupons promocionais;
- Pacotes adicionais;
- Período de degustação;
- Campanhas promocionais.

Verificar previamente a compatibilidade dos provedores de pagamento com o modelo de negócio.

Não implementar pagamentos reais na primeira etapa.

## 12. Segurança e privacidade

Considerar a privacidade como requisito fundamental do projeto.

Implementar:

- Adequação à LGPD;
- Tratamento adequado de dados pessoais sensíveis;
- Autenticação segura;
- Row Level Security (RLS) no Supabase;
- Isolamento completo entre os dados dos casais;
- Proteção contra acessos indevidos;
- Validação de dados no frontend e backend;
- Proteção das rotas administrativas;
- Rate limiting;
- Gerenciamento seguro de sessões;
- Exclusão de conta e dados pessoais;
- Retenção mínima de informações;
- Descarte de respostas íntimas após as partidas, sempre que possível;
- Notificações discretas;
- Termos de utilização;
- Política de privacidade;
- Mecanismos de verificação etária;
- Consentimento individual;
- Possibilidade de desistir de qualquer experiência sem penalização.

Nunca expor credenciais, tokens ou chaves privadas no frontend.

Não registrar respostas íntimas em logs, ferramentas de analytics ou serviços externos.

## 13. Arquitetura e desenvolvimento

O código deverá ser:

- Modular;
- Organizado;
- Documentado;
- Escalável;
- Reutilizável;
- Seguro;
- De fácil manutenção;
- Preparado para internacionalização;
- Preparado para futuras integrações.

Separar claramente:

- Interface;
- Autenticação;
- Banco de dados;
- Motor de jogos;
- Sistema de pontuação;
- Sistema de recompensas;
- Painel administrativo;
- Sistema de assinaturas;
- Configurações.

Criar migrations do banco de dados, documentação técnica, arquivo .env.example, testes automatizados e instruções para execução local e deploy.

Não utilizar IA durante as partidas inicialmente. As perguntas e recompensas deverão ser provenientes de um banco de dados administrável.

## 14. Etapas de implementação

### Fase 1 — MVP

- Identidade visual;
- Landing page;
- Cadastro e login;
- Vinculação do casal;
- Dashboard;
- Seleção de níveis;
- Jogo Você me conhece?;
- Pontuação;
- Sorteio de recompensas;
- Painel administrativo básico;
- Banco de dados;
- Segurança e privacidade;
- Deploy inicial.

### Fase 2 — Expansão

- Sincronização entre dispositivos;
- Novos jogos;
- Roletas;
- Cartas interativas;
- Conquistas;
- Estatísticas;
- Personalização;
- PWA.

### Fase 3 — Comercialização

- Assinaturas;
- Integração com pagamentos;
- Cupons;
- Landing page comercial;
- SEO;
- Internacionalização;
- Otimização de desempenho;
- Monitoramento;
- Testes de segurança.

## 15. Orientação para o agente de desenvolvimento

Atue como arquiteto de software, desenvolvedor full-stack sênior, especialista em UX/UI, segurança, gamificação e desenvolvimento de produtos SaaS.

Antes de iniciar a programação:

1. Analise integralmente os requisitos apresentados.
2. Proponha a arquitetura técnica.
3. Defina a estrutura de diretórios.
4. Modele o banco de dados.
5. Apresente os relacionamentos entre as tabelas.
6. Defina as rotas e páginas da aplicação.
7. Apresente o fluxo completo dos usuários.
8. Identifique riscos técnicos, jurídicos, comerciais e de segurança.
9. Elabore um plano de implementação por etapas.
10. Apresente a proposta para minha aprovação antes de iniciar alterações significativas.

Não tente desenvolver todas as funcionalidades simultaneamente.

Priorize um MVP completamente funcional, visualmente excelente, seguro e preparado para expansão.

Não utilize funcionalidades fictícias, botões sem ação ou dados simulados como solução definitiva.

Sempre que possível, utilize componentes reutilizáveis e configurações dinâmicas provenientes do banco de dados.

Preserve a arquitetura estabelecida durante as futuras alterações e evite modificações desnecessárias em funcionalidades já validadas.

O objetivo é construir um produto comercial real, e não apenas uma demonstração visual.

**Inicie apresentando o planejamento completo do projeto, sem começar a programar até minha aprovação.**
