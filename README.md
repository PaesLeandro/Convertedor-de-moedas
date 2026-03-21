# Convert

Aplicação web simples para converter valores entre moedas utilizando a API pública da AwesomeAPI (economia.awesomeapi.com.br).

## Funcionalidades
- Conversão entre BRL, USD, EUR e GBP.
- Ajuste automático da taxa quando o par envolve BRL ou quando é uma conversão estrangeira → estrangeira (passando por BRL).
- Exibição do valor convertido e da cotação usada.
- Validação básica: impede envio se a moeda de origem for igual à de destino.

## Pré-requisitos
- Navegador moderno com suporte a `fetch`.
- Conexão à internet (as cotações vêm da API pública).

## Como executar
1) Faça o clone ou download deste diretório.  
2) Abra `index.html` no navegador.  
   - Dica: usar a extensão “Live Server” no VS Code evita problemas de caminho de arquivos locais.

## Estrutura dos arquivos
- `index.html` – marcação e select das moedas.
- `styles.css` – layout escuro com imagem de fundo e responsividade básica para telas menores/baixas.
- `scripts.js` – lógica de conversão e atualização do resultado.
- `img/` – assets (logo, ícones, background).

## API de câmbio
- Endpoint usado: `https://economia.awesomeapi.com.br/last/{PAR}`.  
  Exemplos: `USD-BRL`, `EUR-BRL`, `USD-BRL,EUR-BRL`.
- A conversão entre duas moedas estrangeiras usa o BRL como referência intermediária.

## Limitações e próximos passos
- O campo de valor atualmente aceita apenas números inteiros (o regex remove ponto/vírgula). Ajustar para permitir decimais seria uma melhoria.
- Não há tratamento de timeout/queda da API além de um alerta genérico.
- Os valores iniciais na tela são placeholders; considere disparar uma conversão automática no `DOMContentLoaded` para preencher cotação real ao abrir.

## Licença
Defina a licença do projeto (por exemplo, MIT) conforme sua preferência.
