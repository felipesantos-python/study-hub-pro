# Study Hub Pro

Crie um portal acadêmico e de gestão de estudos chamado "Easy Training" com tema Dark/Azul Gradiente, responsivo e moderno.

Estrutura visual e telas do projeto:

Autenticação (Login em 2 Etapas):

Tela 1: Logo no topo, campo "E-mail", botões de login social (Google e Apple), botão "Criar Conta" e botão "Continuar".
Tela 2: Exibe o nome do aluno, campo de "Senha", opção "Mostrar Senha", link "Esqueceu a Senha" e botão "Continuar".
Tela de Redefinição de Senha: Campos para Email, Código de verificação recebido e Nova Senha com botão "Confirmar".
Layout Principal / Dashboard (Após Login):

Sidebar/Cabeçalho com foto de perfil do aluno, Nome ("Anderson Pokas"), RA ("123459088-02") e menu de navegação.
Rodapé fixo contendo: Email de suporte (Uscs123@gmail.com), Contato (11993575442) e Créditos ("Desenvolvido por: Felipe Sobral, Kaua Brito, Luan Calvi, Pedro Tavares").
Páginas e Funcionalidades Principais:

Dashboard Inicial: Atalhos rápidos para Calendário, Notas e Faltas, e cartões das matérias matriculadas (ex: "Programação Avançada" - Prof. Jacinto, "Projeto de Extensão 2").
Visão da Matéria (Ex: Programação Avançada):
Aba Matéria: Exibe foto do professor, campo de arquivos/slides para download e mural de anúncios (ex: "Dia 02/10 não terá aula").
Aba Atividades: Lista de tarefas com datas de entrega (ex: "Atividade 01 - 18/10", "Atividade 02 - 21/10") e campo de upload de arquivos (PDF, imagens, docs).
Calendário Estudantil: Visão mensal interativa com legenda de cores (Azul = Dia selecionado e matéria, Vermelho = Eventos importantes, Amarelo = Provas e Atividades).
Notas e Faltas: Tabela exibindo Porcentagem de Frequência, Nota Atual e Faltas por matéria (Projeto de Extensão, Programação Avançada, Redes, Programação Orientada).
Perfil do Aluno: Formulário com dados cadastrais (Nome, CPF, RG, Celular, Etnia, Endereço completo, RA, etc.).
Configurações:
Idiomas: Seleção de idioma com bandeiras (Português BR/PT, Inglês, Espanhol, Francês, etc.).
Notificações: Opção Sim/Não com botão de confirmação.
Monte uma interface interativa funcional usando React e Tailwind CSS, simulando os dados de exemplo.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/561aa7fa-f6ab-4e45-b775-55ce347fcdad).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
