// Mağaza durumu derleme anında Apple'ın herkese açık kataloğundan okunur: uygulama yayına girince siteyi yeniden
// kurmak yeter, kart kendiliğinden bağlantıya döner. Katalog erişilemezse `lastKnown` kalır (onaydan sonra adresi yaz).
const appStoreId = '6852367012';
const lastKnown: string | null = null;

export async function appStoreUrl(): Promise<string | null> {
  try {
    const res = await fetch(`https://itunes.apple.com/lookup?id=${appStoreId}`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return lastKnown;
    const json = (await res.json()) as { resultCount: number };
    return json.resultCount > 0 ? `https://apps.apple.com/app/id${appStoreId}` : lastKnown;
  } catch {
    return lastKnown;
  }
}
