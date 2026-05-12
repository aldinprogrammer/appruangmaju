import { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://ruangmaju.net',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    // Jika nanti ada halaman blog atau portfolio detail, tambahkan di sini
  ]
}
