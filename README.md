# Radio Online

Site simples de rádio online. Abra o `index.html` no navegador.

## Como usar

1. Abra `index.html` no navegador.
2. Clique em **Play** para iniciar o stream.
3. Ajuste o volume com o controle.

## Configurar seu próprio stream

Edite `script.js` e substitua `STREAM_URL` pela URL do seu servidor de áudio (Icecast, Shoutcast, etc.):

```js
const STREAM_URL = 'https://seu-servidor.com/seu-stream';
```

Aceita formatos: MP3, AAC, OGG, etc.

## Publicar no GitHub Pages

Envie esta pasta para um repositório GitHub e ative o GitHub Pages nas configurações do repo.
