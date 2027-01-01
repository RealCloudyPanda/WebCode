export const LIMITS = {
  maxFiles: 2000,
  maxFileBytes: 1_000_000,
  maxProjectBytes: 10_000_000,
  maxProjectsPerUser: 20,
  maxCreatesPerHour: 10,
  /** Combined size of every stored project, to stay inside the database plan. */
  siteCapBytes: 400_000_000,
  /** Simultaneous live connections to one project. */
  maxConnections: 20,
  maxDemoPerIpPerHour: 5,
  maxLiveDemos: 300,
  /** Demo copies untouched for a day are deleted. */
  demoIdleMs: 86_400_000,
} as const;
