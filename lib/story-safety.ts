const unsafe = /\b(sex|sexy|nude|naked|porn|kill|murder|suicide|weapon|bomb|blood|gore|racist|hate\s+\w+|drug|cocaine)\b/i;
export function cleanIdeas(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.map((v) => String(v).replace(/[<>`]/g, "").replace(/\s+/g, " ").trim()).filter(Boolean).slice(0, 10);
}
export function isSafe(text: string) { return !unsafe.test(text); }
export function words(text: string) { return text.trim().split(/\s+/).filter(Boolean).length; }
/** Flags only unmistakable keyboard mashing or repeated characters; invented names stay welcome. */
export function looksLikeGibberish(text: string) {
  const compact = text.toLowerCase().replace(/[^a-z]/g, "");
  if (compact.length < 5) return false;
  if (/^(.)\1{4,}$/.test(compact) || new Set(compact).size <= 2) return true;
  if (/(asdf|qwer|zxcv|hjkl|poiuy|lkjh)/.test(compact)) return true;
  return compact.length >= 7 && !/[aeiouy]/.test(compact);
}
