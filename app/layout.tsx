import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Jasa Pembuatan Website UMKM Murah & Gratis Hosting | RuangMaju",
  description: "Bikin website UMKM anti ribet, gratis hosting, aman & super cepat (PageSpeed 90+). Optimasi SEO & siap untuk meledakkan konversi iklan + pesanan WhatsApp.",
  keywords: ["jasa pembuatan website murah", "jasa web umkm", "bikin web gratis hosting", "website seo kenceng", "landing page konversi iklan", "web toko whatsapp"],
  openGraph: {
    title: "Jasa Pembuatan Website UMKM Murah, Cepat, Aman | RuangMaju",
    description: "Spesialis jasa web UMKM anti-ribet! Gratis hosting, super cepat, SEO optimized, dan terintegrasi otomatis untuk direct order ke WhatsApp bisnis Anda.",
    images: ["/og-image.png"],
    type: "website",
    locale: "id_ID",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://ruangmaju.net" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "WebCraft",
    "description": "Jasa pembuatan website profesional",
    "areaServed": "ID",
    "serviceType": ["Web Design", "Web Development", "SEO"]
  };

  return (
    <html lang="id" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Placeholder for Google Tag Manager */}
        {/* <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0], j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src= 'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f); })(window,document,'script','dataLayer','GTM-XXXXXXX');` }} /> */}
      </head>
      <body className="font-sans bg-neo-black text-neo-black selection:bg-neo-yellow selection:text-neo-black antialiased" suppressHydrationWarning>
        {/* Placeholder for GTM (noscript) */}
        {/* <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX" height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe></noscript> */}
        {children}
      </body>
    </html>
  );
}

