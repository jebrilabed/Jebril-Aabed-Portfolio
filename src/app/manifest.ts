import { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Jebril Aabed Portfolio',
    short_name: 'Jebril',
    description: 'Jebril Aabed is a Web Developer (MERN Stack) & AI Engineer specialized in building scalable full-stack web applications and AI-integrated systems.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B1020',
    theme_color: '#29DDE0',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: '/icon.png',
        sizes: '64x64',
        type: 'image/png',
      },
    ],
  }
}
