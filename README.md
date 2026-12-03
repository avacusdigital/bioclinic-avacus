# Clínica Dra. Mariana Harkbart — MH Clinic

Site institucional oficial da **Clínica Dra. Mariana Harkbart — Harmonização Facial e Rejuvenescimento (MH Clinic)**, localizada em Vitória da Conquista - BA.

## Informações Institucionais

- **Profissional Responsável:** Dra. Mariana Harkbart (`CRBM 20177 — CRBM-BA`)
- **Razão Social:** M. R. H. Estética Avançada Ltda
- **CNPJ:** `27.526.693/0001-07`
- **Áreas de Atuação:** Harmonização Facial, Rejuvenescimento Facial, Rejuvenescimento Corporal e Saúde Integrativa
- **Endereço:** Centro Médico Otávio Santos — Avenida Otávio Santos, 5º andar, Sala 501, Recreio, Vitória da Conquista - BA
- **WhatsApp Principal:** `+55 77 9989-2025`
- **Telefone Alternativo:** `(77) 98857-1073`
- **E-mail Principal:** `comercial.marianaharkbart@gmail.com`
- **E-mail Institucional:** `institutoharmonizarvc@gmail.com`

## Arquitetura Técnica

- **Stack:** React 18 + Vite 6 + TypeScript + Tailwind CSS
- **Pré-renderização SSR Estática:** `scripts/prerender.mjs` injeta HTML semântico completo e JSON-LD (`Organization`, `HealthAndBeautyBusiness`, `OfferCatalog`, `FAQPage`, `BreadcrumbList`) em `dist/index.html`
- **Configuração Centralizada:** `src/config/clinic.ts` concentra dados institucionais, contatos, parâmetros editáveis de agenda/horários, procedimentos, FAQ e SEO
- **Agendamento em 5 Etapas:** `src/components/BookingSection.tsx` + `src/utils/schedule.ts` (dados salvos localmente, seleção de procedimento, calendário inteligente, 4 turnos + horário personalizado validado e envio estruturado ao WhatsApp)
- **LGPD & Cookies:** `src/components/LegalAndCookies.tsx`
- **Ativos & Open Graph:** `scripts/process-assets.mjs` e `scripts/render-og-art.mjs`

## Comandos

```bash
npm install
npm run dev          # Ambiente de desenvolvimento
npm run build        # Build cliente + SSR + pré-renderização
npm run preview      # Pré-visualização da build de produção
node scripts/process-assets.mjs  # Reprocessar favicons e imagens editoriais
node scripts/render-og-art.mjs   # Gerar arte Open Graph 1200x630
node scripts/verify-seo.mjs      # Auditoria técnica de SEO, SSR e zero vestígios
```

---

Desenvolvido por [Avacus Digital](https://avacusdigital.com.br).
