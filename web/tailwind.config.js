// import type { Config } from 'tailwindcss'
import commonConfig from './tailwind-common-config'
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './context/**/*.{js,ts,jsx,tsx}',
  ],
  ...commonConfig,
}

export default config;
