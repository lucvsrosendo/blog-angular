# Angular Blog Portfolio

Aplicacao de blog feita com Angular, TypeScript, RxJS e TailwindCSS para estudo e portfolio.

## Funcionalidades

- Listagem de posts consumindo um `BlogService` mockado.
- Detalhe do post por rota usando `ActivatedRoute`.
- Busca reativa por titulo com `FormControl`, `debounceTime` e `combineLatest`.
- Estado centralizado de tema claro/escuro no `AppStateService`.
- Componentizacao em `header`, `footer`, `card-post`, `sidebar`, `post-list` e `post-detail`.

## Comandos

```bash
npm install
npm start
npm run build
```

A aplicacao local roda em `http://127.0.0.1:4200/`.

## Nota Sobre Erros De Install

Se o npm falhar com `EFTYPE` em `esbuild.exe`, o problema costuma ser um `node_modules` corrompido ou travado por outro processo. Feche servidores/editores que possam estar usando a pasta e rode:

```bash
npm cache verify
rm -rf node_modules package-lock.json
npm install
```

No Windows PowerShell, substitua a remocao por:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
```
