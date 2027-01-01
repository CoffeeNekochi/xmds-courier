export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[]
  | Record<string, unknown>;

function collectClasses(input: ClassValue, out: string[]): void {
  if (!input || typeof input === 'boolean') return;

  if (typeof input === 'string' || typeof input === 'number') {
    const trimmed = String(input).trim();
    if (trimmed) out.push(trimmed);
    return;
  }

  if (Array.isArray(input)) {
    for (const item of input) {
      collectClasses(item, out);
    }
    return;
  }

  for (const [key, value] of Object.entries(input)) {
    if (value && key.trim()) {
      out.push(key.trim());
    }
  }
}

/**
 * 輕量零依賴 className 合併函式（M0 底座用）。
 * M1／M2 若按需於 UtilityLayout 引入 shadcn/ui，可視需要無痛切換為 `twMerge(clsx(inputs))`。
 */
export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];
  for (const input of inputs) {
    collectClasses(input, classes);
  }
  return classes.join(' ');
}
