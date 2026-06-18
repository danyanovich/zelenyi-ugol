declare const process: {
  env: Record<string, string | undefined>;
  exit(code?: number): never;
};

declare function setInterval(handler: () => void, timeout?: number): number;
