# IvenXR

Site da IvenXR para apresentar a solução de realidade mista, receber pedidos de demonstração e disponibilizar o conversor de arquivos. O site usa Next.js e shadcn/ui com conteúdo em português (`/`), inglês (`/en`), espanhol (`/es`) e francês (`/fr`). O seletor mantém a página ao trocar de idioma.

## Rodar localmente

```sh
npm install
npm run dev
```

Acesse [localhost:3000](http://localhost:3000).

## Configurar os dados do produto

Crie `.env.local` na raiz do projeto com os valores confirmados pelo cliente. Configure as mesmas variáveis no serviço de hospedagem antes da build.

| Variável | Valor esperado |
| --- | --- |
| `IVENXR_SITE_URL` | URL HTTPS pública do site para endereços canônicos e páginas equivalentes em cada idioma. |
| `IVENXR_META_STORE_URL` | Link HTTPS da página do aplicativo IvenXR na Meta Quest Store. |
| `IVENXR_DOWNLOAD_WINDOWS_URL` | Link direto do instalador do conversor para Windows. `IVENXR_DOWNLOAD_URL` ainda é aceito como alternativa para esta versão. |
| `IVENXR_DOWNLOAD_MACOS_URL` | Link direto do instalador do conversor para macOS. |
| `IVENXR_DOWNLOAD_LINUX_URL` | Link direto do instalador do conversor para Linux. |
| `IVENXR_TUTORIAL_CALIBRATION_URL` | Link do vídeo do YouTube sobre calibração. |
| `IVENXR_TUTORIAL_PROJECT_URL` | Link do vídeo do YouTube sobre abrir projetos. |
| `IVENXR_TUTORIAL_POSITIONING_URL` | Link do vídeo do YouTube sobre posicionamento. |
| `IVENXR_TUTORIAL_TOOLS_URL` | Link do vídeo do YouTube sobre as ferramentas do app. |
| `IVENXR_SUPPORT_EMAIL` | E-mail público de suporte que receberá os relatos e arquivos. |
| `IVENXR_SUPPORT_PHONE` | Telefone para ligações, com código do país e DDD. O site exibe a formatação informada. |
| `IVENXR_WHATSAPP_NUMBER` | Número oficial de atendimento no WhatsApp em formato internacional, com código do país e código de área. |
| `IVENXR_TERMS_PT_URL` | Termos de uso em português. |
| `IVENXR_PRIVACY_PT_URL` | Política de privacidade em português. |
| `IVENXR_TERMS_EN_URL` | Termos de uso em inglês. |
| `IVENXR_PRIVACY_EN_URL` | Política de privacidade em inglês. |
| `IVENXR_TERMS_ES_URL` | Termos de uso em espanhol. |
| `IVENXR_PRIVACY_ES_URL` | Política de privacidade em espanhol. |
| `IVENXR_TERMS_FR_URL` | Termos de uso em francês. |
| `IVENXR_PRIVACY_FR_URL` | Política de privacidade em francês. |

Em modo local, reinicie o servidor após mudar a configuração. A abertura oferece atalhos para a demonstração, para o seletor de versão do conversor e para a loja Meta Quest. O link da Meta Quest usa a vitrine como destino padrão. O seletor mostra quais versões estão disponíveis e oferece download para os sistemas com link configurado. Para downloads em outro domínio, o servidor que entrega o instalador precisa enviá-lo como anexo para iniciar o download diretamente. Os links legais aceitam URLs HTTPS ou caminhos locais. Para usar um PDF local, coloque-o em `public/documentos/` e configure o caminho a partir de `/documentos/`.

Preencha `compatibleHeadsets` e `supportedFormats` em `lib/site-config.ts` assim que receber a lista oficial. Os textos dos quatro idiomas ficam em `lib/localized-copy/`, um arquivo por idioma.

Os canais configurados aparecem na página Suporte e contato. O endereço de e-mail abre o aplicativo de e-mail do visitante, e o telefone abre o discador.

As páginas de tutoriais usam os mesmos vídeos e apresentam a interface no idioma da página. As quatro aulas usam o vídeo padrão configurado em `lib/site-config.ts` até receberem um link próprio. Use links HTTPS de vídeos do YouTube. O player carrega quando a pessoa clica em Assistir à aula.

O botão flutuante de atendimento abre um menu com atalhos para o suporte e as perguntas frequentes, além dos canais diretos configurados. O link do WhatsApp inclui uma mensagem inicial no idioma da página.
