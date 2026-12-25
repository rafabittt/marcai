import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Teste (25/12/2026): cópia estática do site do Legroom em /legroom.
  // Os arquivos ficam em public/legroom; aqui só damos o endereço sem "index.html".
  // Para desfazer: apagar public/legroom e este bloco.
  async rewrites() {
    return [
      { source: "/legroom", destination: "/legroom/index.html" },
      { source: "/legroom/pt", destination: "/legroom/pt/index.html" },
    ];
  },
};

export default nextConfig;
