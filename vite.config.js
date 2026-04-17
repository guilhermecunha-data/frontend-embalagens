import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate', // Atualiza o app sozinho no celular do seu amigo quando você mudar o código
      manifest: {
        name: 'Gestor de Boletos',
        short_name: 'Boletos',
        description: 'Aplicativo para gestão de contas a pagar das embalagens.',
        theme_color: '#007bff', // Cor da barra de status do celular
        background_color: '#ffffff',
        display: 'standalone', // Faz o app abrir em tela cheia, sem a barra de URL do navegador
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})