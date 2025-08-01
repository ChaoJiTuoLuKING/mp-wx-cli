// types/env.ts
export interface EnvConfig {
    apiUrl: string;
  }
  
  export interface Env {
    development: EnvConfig;
    production: EnvConfig;
  }
  