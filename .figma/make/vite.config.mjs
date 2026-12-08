export default {
  appType: 'mpa',
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.github/**', '**/.figma/**', '**/respaldos/**'],
    },
  },
};
