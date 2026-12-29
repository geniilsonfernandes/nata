import react from '@vitejs/plugin-react'

// Os componentes vêm direto de ../arquivos; as bibliotecas deles, daqui.
export default {
  plugins: [react()],
  resolve: { dedupe: ['react', 'react-dom', 'lucide-react', 'radix-ui', 'vaul', '@fontsource-variable/figtree', '@fontsource-variable/fraunces'] },
  server: { fs: { allow: ['..'] } },
}
