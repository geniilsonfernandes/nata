import react from '@vitejs/plugin-react'

// Os componentes vêm direto de ../arquivos; as bibliotecas deles, daqui.
export default {
  plugins: [react()],
  resolve: { dedupe: ['react', 'react-dom', 'lucide-react', 'radix-ui', 'vaul'] },
  server: { fs: { allow: ['..'] } },
}
