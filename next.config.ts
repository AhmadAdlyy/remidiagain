/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ini penting untuk ESM packages seperti Font Awesome
  transpilePackages: ['@fortawesome/react-fontawesome', '@fortawesome/fontawesome-svg-core', '@fortawesome/free-brands-svg-icons', '@fortawesome/free-solid-svg-icons'],
  
  // Atau pakai alternatif ini kalau yang di atas tidak work:
  // webpack: (config) => {
  //   config.resolve.fallback = { fs: false, path: false };
  //   return config;
  // },
}

module.exports = nextConfig