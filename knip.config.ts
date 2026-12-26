import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  // TypeScript looks for the base of @markcom/web-config's tsconfig here, where Knip can't see it.
  ignoreDependencies: ['@tsconfig/strictest'],
};

export default config;
