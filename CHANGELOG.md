# Changelog

Todas as mudanças notáveis deste projeto são documentadas neste arquivo.

O formato é baseado em [Mantenha um Changelog](https://keepachangelog.com/pt-BR/1.1.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/spec/v2.0.0.html).

## [Não publicado]

## [1.2.0] - 2026-12-01

### Adicionado

- Tela **Minha conta**, aberta pelo nome no rodapé do menu, onde cada usuário (administrador ou oficina) troca a própria senha. Ao trocar, as sessões abertas em outros aparelhos são encerradas.
- Prévia do link ao compartilhar o endereço no WhatsApp e nas redes: imagem com o logo, a proposta do sistema e um exemplo de composição de custos.
- Instalação na tela inicial do celular com nome e cores do Axios Calc.

### Modificado

- Identidade visual alinhada ao logo oficial: símbolo do "A" em camadas no menu, logo completo na tela de login, texto em marfim e a linha "Oficina de custos 3D".
- Senhas novas, inclusive as criadas pelo administrador, precisam ter pelo menos 8 caracteres (antes eram 4).

## [1.1.0] - 2026-12-01

### Adicionado

- Ícone próprio do Axios Calc na aba do navegador e na tela inicial do celular. É o "A" em camadas sobre a mesa de impressão, do logo novo.
- Selo "SolaSoftware · Soli Deo Gloria" no rodapé do menu lateral e da tela de login.

### Modificado

- O Axios Calc passa a responder em `https://axios.solasoftware.com.br`, na VPS da Sola. O endereço antigo `axioscalc.sgdev.cloud` deixa de ser usado.

## [1.0.0] - 2026-07-13

### Adicionado

- Versão base. Calculadora de custo e preço de venda para impressão 3D em resina e em filamento (PLA, ABS, PETG, TPU, Nylon), com cálculo ao vivo de material, energia, acabamento, frete e lucro, e precificação por margem ou por preço manual.
- Histórico de orçamentos com busca, filtros, status, duplicação, ficha técnica e registro dos custos da época em cada orçamento.
- Cadastro de resinas, impressoras e presets de acabamento, além de configurações gerais e dashboard.
- Login com contas isoladas por usuário e painel de administração para criar contas, com teste de 30 dias.

[Não publicado]: https://github.com/sergioguimas/axios-calc/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/sergioguimas/axios-calc/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/sergioguimas/axios-calc/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/sergioguimas/axios-calc/releases/tag/v1.0.0
