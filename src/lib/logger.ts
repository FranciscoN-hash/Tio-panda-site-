// Logs úteis em desenvolvimento. Silencioso em produção.
const isDev = process.env.NODE_ENV !== 'production';
export const log = {
  info: (scope: string, ...a: unknown[]) => { if (isDev) console.info(`[tio-panda:${scope}]`, ...a); },
  warn: (scope: string, ...a: unknown[]) => { if (isDev) console.warn(`[tio-panda:${scope}]`, ...a); },
  error: (scope: string, ...a: unknown[]) => console.error(`[tio-panda:${scope}]`, ...a), // erros sempre aparecem
};
