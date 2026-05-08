# Greg SOC Portfolio

Personal cybersecurity portfolio built as a Security Operations Center dashboard.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy

### Vercel

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Use the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`

### GitHub Pages

1. Install the Pages helper:

```bash
npm install -D gh-pages
```

2. Add these scripts to `package.json`:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

3. Run:

```bash
npm run deploy
```
