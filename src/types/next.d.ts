import 'next';

declare module 'next' {
  export interface NextConfig {
    /** Webpack configuration */
    webpack?: (
      config: import('webpack').Configuration,
      options: { isServer: boolean; dev: boolean; buildId: string }
    ) => import('webpack').Configuration;
  }
}