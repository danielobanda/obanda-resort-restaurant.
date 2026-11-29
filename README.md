# OBANDA Resort & Restaurant — demo website

A mobile-first, single-page Next.js website for a Kenyan resort and restaurant. It uses local demo content and WhatsApp links; it has no backend or booking engine.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Deploy free on Vercel
1. Create a GitHub repository and upload the contents of this folder (the `app` folder and `package.json` should be at the repository root).
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the detected framework as **Next.js**. Vercel should detect the build command automatically (`npm run build`).
5. Click **Deploy**. Vercel will provide a live `*.vercel.app` URL.
6. To use your own domain, open the project **Settings → Domains** and follow the DNS instructions.

## Before showing this to a real resort client
- Replace `254700000000` in `app/page.tsx` with the client's WhatsApp number, including country code and no `+`.
- Replace the sample phone number, location details and map search in the footer.
- Confirm all room names, prices, meal inclusions, restaurant hours and event services with the business.
- The 4.9 Google rating, guest reviews, 12-room count and 2022 establishment date are demo placeholders. Do not publish them as real claims unless the client verifies them.
- Replace stock Unsplash images with photos the client owns or has permission to use. Images are loaded from Unsplash at runtime, so the first visit requires an internet connection.
- Add the real Google Maps pin/embed once the client supplies the exact location.
- Update `metadataBase` in `app/layout.tsx` to the final live domain.

## WhatsApp behaviour
Every booking and enquiry link opens WhatsApp in a new tab with a pre-filled message. The booking bar includes the selected dates and guest count in its message. It does not check live room availability or accept payments.