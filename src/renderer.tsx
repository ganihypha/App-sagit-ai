import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="id">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Wisata Barlingmascakeb 2026 — Pesona Banyumas, Cilacap, Purbalingga, Banjarnegara, Kebumen</title>
        <meta
          name="description"
          content="Panduan lengkap wisata Barlingmascakeb 2026: pantai eksotis Cilacap, lereng Gunung Slamet, Dataran Tinggi Dieng, kuliner Wong Ngapak, dan itinerary lengkap."
        />
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='80' font-size='80'%3E%F0%9F%8C%84%3C/text%3E%3C/svg%3E" />
        <script src="https://cdn.tailwindcss.com"></script>
        <link
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"
          rel="stylesheet"
        />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:wght@500;700;800;900&display=swap" rel="stylesheet" />
        <link href="/static/style.css" rel="stylesheet" />
      </head>
      <body class="bg-stone-50 text-stone-800 font-sans">
        {children}
        <script src="/static/app.js"></script>
      </body>
    </html>
  )
})
