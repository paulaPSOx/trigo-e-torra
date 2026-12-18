# Guia de personalização — Trigo & Torra 2.1

Os estilos ficam organizados na pasta `css/`, no arquivo `style.css`.

O objetivo é adaptar o mesmo projeto a diferentes padarias, cafeterias e confeitarias sem reconstruir as páginas. Faça uma cópia do projeto por cliente e comece por `config.js`.

## 1. Identidade visual

No início de `config.js`, altere `tema` para uma das opções:

- `padaria`: tons de café, creme e terracota.
- `cafeteria`: preto, creme e caramelo.
- `confeitaria`: rosa suave, creme e ameixa.

A marca gráfica também precisa ser substituída: atualize `imagens/logo.svg` e `imagens/favicon.svg` mantendo os nomes dos arquivos, ou altere os caminhos no HTML.

## 2. Dados comerciais

Edite `negocio` em `config.js`. Troque nome, descrição, slogan, história, logo, WhatsApp, telefone, endereço, fuso horário, mapa e redes sociais. O mapa é opcional: deixe `mapaUrl` vazio para usar a busca pelo endereço; sem endereço, os elementos de mapa são ocultados. O WhatsApp deve conter apenas números com DDI e DDD. Links sociais vazios não aparecem no rodapé.

Use apenas dados confirmados pelo estabelecimento. Não publique o endereço ilustrativo, telefone de demonstração ou links de redes sociais genéricos.

## 3. Horários, exceções e encomendas

`horarios` usa números de 0 a 6 (domingo a sábado). Informe `[horaInicial, horaFinal]` ou `null` para fechado. Em `excecoes`, use datas `AAAA-MM-DD`; informe `null` para fechar ou um intervalo para horário especial.

`tiposEncomenda` controla as opções do formulário e o prazo mínimo de cada pedido. Adicione, remova ou altere os objetos dessa lista; as opções são criadas automaticamente.

## 4. Cardápio e combos

Edite `fornadas` para alterar horários, dias da semana, títulos e descrições das fornadas. Use dias de 0 (domingo) a 6 (sábado).

Edite `categorias` para criar, remover ou reorganizar categorias e produtos. Cada produto aceita:

- `nome`: nome exibido.
- `descricao`: descrição curta.
- `preco`: número em reais, sem símbolo de moeda.
- `unidade`: opcional, por exemplo `un.` ou `fatia`.
- `disponivel`: opcional; `false` oculta o item.
- `imagem` e `alt`: opcionais, para fotografia do produto.

Edite `combos` para atualizar nome, descrição, horário e preço. `disponivel: false` oculta um combo.

## 5. SEO e compartilhamento

- `siteUrl`: URL pública final, sem barra no fim. Ao preenchê-la, o site cria a URL canonical e o metadado `og:url`. Atualize também as tags equivalentes no `<head>` do `index.html` para oferecer metadados iniciais aos robôs que não executam JavaScript.
- `imagemCompartilhamento`: caminho/URL de uma imagem de compartilhamento. Crie uma imagem própria, preferencialmente 1200 × 630 px, e salve-a em `imagens/og-image.jpg`.
- `demonstracao`: mantenha `true` enquanto houver conteúdo fictício. Só altere para `false` após confirmar todos os dados; isso habilita o JSON-LD de negócio local.
- `tipo`: tipo Schema.org apropriado, como `Bakery`, `CafeOrCoffeeShop` ou `FoodEstablishment`.
- `latitude` e `longitude`: opcionais, apenas coordenadas verificadas.

O `robots.txt` e `sitemap.xml` incluídos são modelos. Atualize o domínio e os caminhos depois de publicar em domínio próprio. Não envie sitemap com URL de exemplo.

## 6. Imagens e conteúdo

Substitua as fotografias externas por imagens próprias ou licenciadas. Salve-as em `imagens/`, comprima-as e use WebP/AVIF quando possível. Escreva `alt` descritivo para imagens informativas e `alt` vazio para imagens puramente decorativas.

Os depoimentos ainda são demonstrativos no HTML. Remova-os ou substitua-os por avaliações verdadeiras e autorizadas pelo cliente. História e fornadas são controladas por `config.js`. Revise também preços, textos e o aviso do rodapé.

## 7. Antes de publicar

Consulte `CHECKLIST-DE-ENTREGA.md`. Teste WhatsApp, formulário, mapa, links sociais, datas, navegação por teclado e layout em dispositivos reais.
