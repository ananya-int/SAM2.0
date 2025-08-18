/// <reference types="react-scripts" />

interface ImportMetaEnv {
  readonly VITE_REACT_APP_BASE_URL: string;
  // add more VITE_ env variables here as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "*.svg" {
  const content: string;
  export default content;
}
