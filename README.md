# FERRAX

Digital Growth x Technology x Automation.

## Local development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a local environment file:
   ```bash
   copy .env.example .env.local
   ```
3. Start the app:
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000

## Production build

```bash
npm run build
npm run start
```

## Environment variables

Create a `.env.local` file based on `.env.example`.

Required:
- `NEXT_PUBLIC_SITE_URL`: canonical production site URL used for metadata.

Lead delivery:
- `HUBSPOT_PRIVATE_APP_TOKEN`: server-only HubSpot private app token.
- `RESEND_API_KEY`: server-only Resend API key.
- `RESEND_FROM_EMAIL`: verified sender address for Resend.
- `RESEND_TO_EMAIL`: notification recipient address.
- `CONTACT_WEBHOOK_URL`: optional endpoint for form submissions and secure sample-file intake.

This project is intentionally set up to avoid exposing secrets in client code. Contact and AI project enquiries are validated server-side. If no delivery provider is configured, submissions are saved to the local JSON store and the form explicitly reports that they were not sent to an external inbox. Local filesystem storage may be ephemeral on serverless hosts; configure a durable provider before relying on stored leads.

AI project sample files are optional and limited to 5 MB (JPEG, PNG, WebP, MP4, MOV, JSON or CSV). They are accepted only when `CONTACT_WEBHOOK_URL` is configured, and the original file is forwarded to that endpoint as multipart form data with a `submission` JSON field and a `sampleFile` file field. The upload is not retained by the website. Ensure the webhook is an authenticated, access-controlled intake service before enabling this option.

The pilot form offers a free-text budget range and does not quote or promise fixed pricing. The WhatsApp link is shown only with the number configured in `src/lib/contact.ts`; verify it as an authorized FERRAX business number before public launch.

## Routes

The site includes the homepage, AI data services, technology, digital growth, services, industries, work, process, about, pricing, resources, blog, free growth audit, contact, and draft legal pages. Placeholder content remains where real business proof has not yet been supplied.

## Recommended production checklist

- Replace draft legal pages with reviewed legal copy before public launch.
- Add real case studies, testimonials and imagery when available.
- Add valid social media and contact links once approved.
- Use a real provider-side analytics and consent setup if you launch tracking.
- Configure a secure outbound webhook for form submissions.
