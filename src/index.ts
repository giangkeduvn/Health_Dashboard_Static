export interface ServiceConfig {
  readonly name: string;
  readonly maxRetries: number;
  readonly revision: number;
}

export function createConfig(overrides: Partial<ServiceConfig> = {}): ServiceConfig {
  return {
    name: overrides.name ?? 'Health_Dashboard_Static',
    maxRetries: overrides.maxRetries ?? 3,
    revision: overrides.revision ?? 25,
  };
}
