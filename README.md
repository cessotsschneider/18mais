# Entre Nós

Copie `.env.example` para `.env.local`. Preencha `SUPABASE_PUBLISHABLE_KEY` do projeto baryvtxbnzmpfwsygmmg e `COUPLE_EMAILS` com um ou dois e-mails separados por vírgula. Configure essas variáveis também na hospedagem. Não publique `.env.local`.

Use Primeiro acesso apenas para uma conta nova. Confirme o e-mail e retorne ao jogo. A sessão usa cookie HttpOnly por até uma hora. Sair remove o cookie local. O servidor valida a conta ao carregar a página. Feche a partida antes de deixar o aparelho. A lista restringe este jogo, não o cadastro global do Supabase.

Primeira etapa privada para dois adultos no mesmo aparelho. Use Node 24 e execute `npm ci`, `npm test`, `npm run build` e `npm start`. Abra http://127.0.0.1:3000. Para desenvolver use `npm run dev` com o servidor de produção parado.

A rota / alterna entre configuração, quatro turnos, resultado e prêmio. Em app/page.tsx ficam as telas, em app/GameView.tsx a partida, em app/rules.ts as regras e em app/game.ts o catálogo e em tests os testes. Cada pessoa responde e depois tenta acertar as respostas da outra. Pular vale zero. Os níveis 2 a 4 combinam cartas temáticas com o baralho leve. O quinto tem dez perguntas íntimas. Todos os níveis aceitam prêmios próprios e exclusões antes da partida. Trocar remove o prêmio da partida.

A troca de turno depende da confiança entre os dois. Quem controla o navegador pode inspecionar a memória da página. Recarregar descarta a sessão. Os apelidos continuam no formulário até recarregar. As sugestões pessoais são descartadas ao mudar de nível ou voltar ao início. A declaração de idade é informal. Não exponha o servidor na internet.

## Próximas etapas propostas

1. Adicionar perfis individuais ao login Supabase. Vincular perfis a um casal por membros, com limite de dois. Restringir leituras por usuário e casal com RLS. Preferências privadas por perfil, revelando somente opções comuns. Permitir desvinculação e exclusão.
2. Migrar o catálogo para PostgreSQL com níveis ligados a perguntas, alternativas e recompensas. Criar /admin para editar conteúdo sem acesso a respostas.
3. Em /partida/[id], vincular cada partida ao casal e cada resposta temporária ao autor e à pergunta. Validar turnos e calcular pontos no servidor. Sincronizar apenas progresso via Realtime. Remover respostas ao terminar ou expirar. Testar isolamento, reconexão e envios duplicados antes do acesso remoto.
4. Criar /historico com placares opcionais, conquistas e estatísticas. Adicionar roleta, instalação PWA e novos jogos gradualmente. Rever verificação etária, privacidade e termos de hospedagem antes de publicar. Sem vendas nesta fase.
