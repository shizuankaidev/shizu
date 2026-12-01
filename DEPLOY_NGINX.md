# Deploy com Nginx — Shizu.inc

Este projeto é uma SPA em **Vite + React + TypeScript** publicada em um
subdiretório. O caminho configurado em `vite.config.ts` é:

```ts
base: '/shizuPortifolio/'
```

> Atenção: o caminho de publicação usa **`shizuPortifolio`** (com `i`), mesmo
> que a pasta local se chame `shizuPortfolio`. Mantenha os dois em sincronia ao
> publicar.

---

## Deploy rápido com Docker Compose (recomendado)

O repositório já inclui `Dockerfile`, `docker-compose.yml` e
`deploy/nginx.conf`. Em qualquer máquina com Docker:

```bash
docker compose up -d --build
```

- URL: `http://localhost:8080` → redireciona para `/shizuPortifolio/`.
- Porta personalizada: copie `.env.example` para `.env` e ajuste `PORT`, ou
  use `PORT=8081 docker compose up -d` (Linux/macOS) /
  `$env:PORT=8081; docker compose up -d` (PowerShell).
- Status: `docker compose ps`.
- Logs: `docker compose logs -f web`.
- Parar: `docker compose down`.

A imagem final usa **Nginx Alpine** e contém apenas o build de `dist/`. O
`healthcheck` consulta `/healthz`. Para produção com domínio próprio, mantenha
a porta publicada apenas em localhost e use um proxy reverso:

```yaml
ports:
  - "127.0.0.1:8080:80"
```

```nginx
location /shizuPortifolio/ {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

Também é possível usar `https://seu-dominio.com/shizuPortifolio/` diretamente,
sem proxy, liberando a porta no firewall. Nesse caso, ajuste a porta publicada
para `80:80` (ou `443:443` com TLS).

---

## 1. Pré-requisitos

- **Node.js 20 LTS ou superior** (inclui `npm`)
- **Nginx** instalado no servidor de destino
- Acesso de escrita ao diretório web do Nginx (normalmente `/var/www`)

Confira as versões:

```bash
node --version
npm --version
nginx -v
```

---

## 2. Instalar dependências

Na raiz do projeto:

```bash
npm install
```

Para uma instalação reproduzível a partir do `package-lock.json`:

```bash
npm ci
```

---

## 3. Rodar em desenvolvimento

```bash
npm run dev
```

O Vite exibe a URL local (por padrão `http://localhost:5173/shizuPortifolio/`).
Como o `base` está configurado, acesse sempre **com** o subdiretório no final.

---

## 4. Gerar o build de produção

```bash
npm run build
```

O comando executa `tsc -b` e depois `vite build`. O resultado fica em:

```text
dist/
├── index.html
├── favicon.svg
└── assets/
    ├── index-*.css
    └── index-*.js
```

Todos os caminhos de assets já saem prefixados com `/shizuPortifolio/`.

### Pré-visualizar o build localmente

```bash
npm run preview
```

Acesse a URL informada pelo Vite, por exemplo
`http://localhost:4173/shizuPortifolio/`.

---

## 5. Publicar os arquivos

Envie **o conteúdo** de `dist/` (não a pasta `dist` em si) para o diretório
escolhido no servidor. Exemplo:

```bash
sudo mkdir -p /var/www/shizuPortifolio
sudo rsync -av --delete dist/ /var/www/shizuPortifolio/
sudo chown -R www-data:www-data /var/www/shizuPortifolio
sudo chmod -R 755 /var/www/shizuPortifolio
```

O caminho final deve ser:

```text
/var/www/shizuPortifolio/index.html
/var/www/shizuPortifolio/assets/...
```

> Não copie a pasta `src/`, `node_modules/` ou arquivos de configuração do Vite
> para o servidor. Apenas o conteúdo de `dist/` é necessário.

---

## 6. Configurar o Nginx

Edite (ou crie) o arquivo do site, por exemplo
`/etc/nginx/sites-available/shizuPortifolio`:

```nginx
server {
    listen 80;
    server_name seu-dominio.com;

    # Redireciona /shizuPortifolio para /shizuPortifolio/
    location = /shizuPortifolio {
        return 301 /shizuPortifolio/;
    }

    location /shizuPortifolio/ {
        # O alias deve apontar para a pasta que contém o index.html.
        alias /var/www/shizuPortifolio/;

        # Fallback de SPA: qualquer rota desconhecida devolve o index.
        try_files $uri $uri/ /shizuPortifolio/index.html;

        index index.html;

        # Assets com hash podem ficar em cache por muito tempo.
        location ~* ^/shizuPortifolio/assets/.*\.(?:css|js|woff2?|svg|png|jpe?g|webp|ico)$ {
            alias /var/www/shizuPortifolio/;
            try_files $uri =404;
            expires 1y;
            add_header Cache-Control "public, immutable";
            access_log off;
        }
    }

    # Opcional: bloqueia acesso direto a arquivos sensíveis por engano.
    location ~ /\.(?!well-known) {
        deny all;
    }
}
```

### Por que `alias` e não `root`?

Com `root /var/www`, o Nginx procuraria o arquivo em
`/var/www/shizuPortifolio/...`, o que também funciona se a pasta tiver esse
nome. Com `alias`, o prefixo `/shizuPortifolio/` é removido e o caminho aponta
diretamente para a pasta do build. Use **apenas uma** das abordagens; não
misture `root` e `alias` no mesmo bloco.

Se preferir `root`:

```nginx
location /shizuPortifolio/ {
    root /var/www;
    try_files $uri $uri/ /shizuPortifolio/index.html;
}
```

Nesse caso, os arquivos devem estar em `/var/www/shizuPortifolio/`.

### Fallback de SPA

O roteamento da aplicação usa a **History API** (`/shizuPortifolio/` e
`/shizuPortifolio/servicos`), então o servidor também recebe esses caminhos.
O fallback `try_files ... /shizuPortifolio/index.html` é obrigatório: garante
que refresh e deep links abram a aplicação em vez de retornar 404.

---

## 7. Ativar e recarregar

```bash
sudo ln -s /etc/nginx/sites-available/shizuPortifolio /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

`nginx -t` precisa terminar com `syntax is ok` e `test is successful`.

Se o servidor usar SELinux, libere a leitura do diretório:

```bash
sudo chcon -R -t httpd_sys_content_t /var/www/shizuPortifolio
```

---

## 8. Verificar o deploy

### Resposta HTTP

```bash
curl -I http://seu-dominio.com/shizuPortifolio/
```

Esperado: `HTTP/1.1 200 OK` (ou redirecionamento 301 para a barra final).

### Assets

Abra o site com o DevTools (F12) → aba **Network** e confirme:

- `index.html` responde 200;
- CSS e JS carregam de `/shizuPortifolio/assets/...` (sem 404);
- o favicon carrega de `/shizuPortifolio/favicon.svg`;
- a aba **Console** não mostra erros.

Ou via terminal:

```bash
curl -I http://seu-dominio.com/shizuPortifolio/assets/SEU-ARQUIVO.css
curl -I http://seu-dominio.com/shizuPortifolio/favicon.svg
```

### Navegação

1. Abra `http://seu-dominio.com/shizuPortifolio/`.
2. Alterne entre **Sobre mim** (`/shizuPortifolio/`) e **Serviços e projetos**
   (`/shizuPortifolio/servicos`).
3. Recarregue a página: a URL limpa deve permanecer e o conteúdo deve abrir.
4. Teste o formulário de orçamento e o botão de WhatsApp.
5. Teste em larguras mobile (360 px, 390 px, 768 px) e desktop.

---

## 9. Atualizar uma nova versão

```bash
npm ci
npm run build
sudo rsync -av --delete dist/ /var/www/shizuPortifolio/
sudo systemctl reload nginx
```

O `--delete` remove assets antigos com hash. Se preferir rollback simples,
mantenha uma cópia da versão anterior antes de sincronizar.

---

## 10. Solução de problemas

| Sintoma | Causa provável | Correção |
| --- | --- | --- |
| Página em branco e 404 nos assets | Build feito com `base` diferente ou arquivos copiados para o lugar errado | Confirme `base: '/shizuPortifolio/'` e publique o conteúdo de `dist/` em `/var/www/shizuPortifolio/` |
| 404 ao acessar `/shizuPortifolio` sem barra | Falta o redirecionamento | Adicione `location = /shizuPortifolio { return 301 /shizuPortifolio/; }` |
| 403 Forbidden | Permissões ou SELinux | Ajuste `chown`/`chmod` e o contexto SELinux |
| CSS/JS antigos após deploy | Cache do navegador ou proxy | Faça hard refresh; os assets com hash devem mudar a cada build |
| `nginx -t` falha com `alias` | Caminho inexistente ou bloco duplicado | Confira o caminho real e remova configurações conflitantes |

---

## 11. Checklist rápido

- [ ] `npm ci` sem erros
- [ ] `npm run build` concluído
- [ ] conteúdo de `dist/` publicado em `/var/www/shizuPortifolio/`
- [ ] `nginx -t` aprovado
- [ ] `/shizuPortifolio/` responde 200
- [ ] assets e favicon respondem 200
- [ ] URLs limpas e navegação funcionam após refresh (SPA fallback)
- [ ] formulário de orçamento abre o WhatsApp com a mensagem preenchida
- [ ] contatos `pedrosoares10100@gmail.com` e `+55 34 99638-5917` funcionam
