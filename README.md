# Sudarshan Timalsina - Portfolio

A responsive Next.js portfolio with an interactive 3D orbital navigation scene.

## Portfolio

Visit [timalsinasudarshan.com.np](https://timalsinasudarshan.com.np).

## Development

Requires Node.js 22.17.1 and npm. Install dependencies and start the development server:

```sh
npm ci
npm run dev
```

Use the development address printed in the terminal.

## Render deployment

The repository includes a Render Blueprint in `render.yaml`. Create a Blueprint in Render from `Darshann0/Portfolio`; it installs the locked npm dependencies, builds the Next.js app, and runs it on Render's Free plan.

The custom domain is `timalsinasudarshan.com.np`. Configure these DNS records with your domain provider:

| Host | Type | Value |
| --- | --- | --- |
| `www` | CNAME | `sudarshan-portfolio-1vmk.onrender.com` |
| `@` | ALIAS/ANAME | `sudarshan-portfolio-1vmk.onrender.com` |

If your provider does not support ALIAS/ANAME records at the root, use an A record for `@` pointing to `216.24.57.1`. Remove any AAAA records. Once DNS has propagated, verify the domain in Render; Render will provision HTTPS automatically.
