// Gizlilik ve destek sayfalarının metinleri. Uygulamanın Ayarlar › Hakkında bağlantıları bu adreslere gider
// (App/Core/WebPage.swift, desktop/lib/app/web_page.dart): yolu değiştirirsen orada da değiştir.
// Gizlilik metni kodun gerçekten gönderdiğini anlatır; yeni bir servis eklenirse burası da güncellenir.
import type { Lang } from './index';

export type Section = { heading: string; text?: string[]; list?: [string, string][] };
export type Page = { slug: string; title: string; description: string; eyebrow: string; heading: string; accent: string; intro: string; updated?: string; issues?: string; sections: Section[] };
export type PageId = 'privacy' | 'support';

export const pages: Record<PageId, Record<Lang, Page>> = {
  privacy: {
    tr: {
      slug: 'gizlilik',
      title: 'Gizlilik politikası · Perde',
      description: 'Perde hesap istemez, reklam ve analiz içermez. Hangi servise ne gittiği bu sayfada tek tek yazar.',
      eyebrow: 'Gizlilik politikası',
      heading: 'Filmlerin sende kalır.',
      accent: 'sende',
      intro: 'Perde’de hesap, reklam, analiz ve izleyici yok. Geliştirici olarak senin hakkında veri toplamıyorum, satmıyorum, paylaşmıyorum.',
      updated: 'Son güncelleme: 25 Aralık 2026',
      sections: [
        {
          heading: 'Bilgisayarında kalanlar',
          text: ['Film dosyaların hiçbir yere yüklenmez. Şunlar yalnız kendi bilgisayarında durur:'],
          list: [
            ['Kütüphanen', 'Seçtiğin klasörler, tanınan filmler, izleme geçmişin, yer imlerin ve ayarların.'],
            ['Görseller', 'Bir kez alınan afiş ve arka planların önbelleği.'],
            ['Şifreler', 'Ağ paylaşımı ve OpenSubtitles girişleri sistemin güvenli kasasında (macOS’ta Anahtar Zinciri).'],
          ],
        },
        {
          heading: 'İnternete gidenler',
          text: ['Afiş, özet, puan ve altyazı bulmak için şu servislere yalnız gereken bilgi gider. Her internet bağlantısında olduğu gibi servis IP adresini de görür.'],
          list: [
            ['TMDB', 'Filmin ya da dizinin adı, yılı, TMDB numarası ve uygulamanın dili. Afişler doğrudan TMDB’nin görsel sunucusundan gelir. “Nerede izlenir” bilgisi de TMDB üzerinden JustWatch’tan gelir.'],
            ['OMDb', 'IMDb ve diğer puanlar için filmin IMDb numarası.'],
            ['OpenSubtitles', 'Dosyanın özeti (içeriği geri üretilemeyen kısa bir sayı), filmin TMDB numarası ya da adı ve altyazı dili. Kendi hesabınla girersen kullanıcı adın ve şifren de girişte OpenSubtitles’a iletilir.'],
            ['SubDL', 'Filmin TMDB numarası ve altyazı dili.'],
            ['GitHub', 'Yalnız siteden kurulan sürümde: yeni sürüm var mı diye bakılır. App Store sürümü bunu yapmaz.'],
          ],
        },
        {
          heading: 'Perde’nin ara sunucusu',
          text: [
            'Bu isteklerin çoğu perde-keys.kutluhangil.dev adresinden geçer; sunucu servis anahtarını ekleyip isteği iletir. İstekleri kaydetmez, kim olduğunu bilmez.',
            'Aynı filmi tekrar tekrar sormamak için TMDB ve OMDb yanıtlarını en çok 12 saat bellekte tutar. Aşırı kullanımı önlemek için IP adresi başına dakikalık istek sayısını da yalnız bellekte sayar. Bağlantı Cloudflare üzerinden taşınır. Ayarlar’da kendi anahtarlarını girersen o servise doğrudan bağlanılır.',
          ],
        },
        {
          heading: 'iCloud eşitleme',
          text: ['App Store sürümünde, iCloud’a girdiysen kaldığın yer ve izleme listen kendi iCloud hesabında eşitlenir. Bu veriye ben erişemem. Ayarlar › Eşitleme’den kapatabilirsin.'],
        },
        {
          heading: 'Senin başlattıkların',
          text: ['Fragman düğmesi YouTube’u tarayıcında açar. Geri bildirim, yazdığın metni kendi e-posta uygulamana aktarır; sen göndermeden hiçbir şey gitmez. Gönderirsen e-posta adresini ve yazdıklarını yalnız sana yanıt vermek için kullanırım.'],
        },
        {
          heading: 'Bu site',
          text: ['Çerez ve analiz yok. Tema ve dil seçimin yalnız tarayıcında saklanır. Site Cloudflare üzerinden yayınlanır.'],
        },
        {
          heading: 'Silme, çocuklar ve değişiklikler',
          text: [
            'Ayarlar › Gelişmiş’teki “Kütüphaneyi sıfırla” kütüphane kayıtlarını siler. Bende sana ait bir kayıt olmadığı için ayrıca silinecek bir şey yoktur. Perde çocuklardan da bilerek veri toplamaz.',
            'Bu metin değişirse yenisi tarihiyle birlikte burada yayımlanır.',
          ],
        },
      ],
    },
    en: {
      slug: 'privacy',
      title: 'Privacy policy · Perde',
      description: 'Perde needs no account and has no ads or analytics. This page lists exactly what each service receives.',
      eyebrow: 'Privacy policy',
      heading: 'Your films stay with you.',
      accent: 'stay',
      intro: 'Perde has no account, no ads, no analytics and no trackers. As its developer I don’t collect, sell or share data about you.',
      updated: 'Last updated: 25 December 2026',
      sections: [
        {
          heading: 'What stays on your computer',
          text: ['Your film files are never uploaded. These live only on your own computer:'],
          list: [
            ['Your library', 'The folders you pick, the films found, your watch history, bookmarks and settings.'],
            ['Images', 'A cache of posters and backdrops, fetched once.'],
            ['Passwords', 'Network share and OpenSubtitles sign-ins, in the system’s secure store (Keychain on macOS).'],
          ],
        },
        {
          heading: 'What goes online',
          text: ['To find posters, plots, ratings and subtitles, these services receive only what they need. As with any internet connection, a service also sees your IP address.'],
          list: [
            ['TMDB', 'The title, year and TMDB number of a film or series, and the app’s language. Posters come straight from TMDB’s image server. “Where to watch” comes from JustWatch through TMDB.'],
            ['OMDb', 'The film’s IMDb number, for IMDb and other ratings.'],
            ['OpenSubtitles', 'The file’s hash (a short number the content can’t be rebuilt from), the film’s TMDB number or title, and the subtitle language. If you sign in with your own account, your user name and password are passed to OpenSubtitles at sign-in.'],
            ['SubDL', 'The film’s TMDB number and the subtitle language.'],
            ['GitHub', 'Only in the version installed from this site: it checks whether a new version is out. The App Store version doesn’t.'],
          ],
        },
        {
          heading: 'Perde’s relay server',
          text: [
            'Most of these requests pass through perde-keys.kutluhangil.dev, which adds the service key and forwards them. It keeps no record of requests and doesn’t know who you are.',
            'To avoid asking for the same film over and over, it holds TMDB and OMDb answers in memory for up to 12 hours. To prevent abuse, it also counts requests per minute per IP address, in memory only. The connection is carried by Cloudflare. If you enter your own keys in Settings, Perde connects to that service directly.',
          ],
        },
        {
          heading: 'iCloud sync',
          text: ['In the App Store version, if you’re signed in to iCloud, your resume points and watchlist sync through your own iCloud account. I can’t access that data. You can turn it off in Settings › Sync.'],
        },
        {
          heading: 'Things you start',
          text: ['The trailer button opens YouTube in your browser. Feedback hands your text to your own mail app; nothing leaves until you send it. If you do, I use your address and message only to reply to you.'],
        },
        {
          heading: 'This site',
          text: ['No cookies, no analytics. Your theme and language choice stay in your browser. The site is served through Cloudflare.'],
        },
        {
          heading: 'Deletion, children and changes',
          text: [
            '“Reset library” in Settings › Advanced deletes the library’s records. I hold no record of you, so there is nothing else to delete. Perde doesn’t knowingly collect data from children either.',
            'If this text changes, the new one is published here with its date.',
          ],
        },
      ],
    },
  },
  support: {
    tr: {
      slug: 'destek',
      title: 'Destek · Perde',
      description: 'Perde ile ilgili yardım, sık sorunlar ve geliştiriciye ulaşma yolları.',
      eyebrow: 'Destek',
      heading: 'Bir şey mi takıldı?',
      accent: 'takıldı',
      intro: 'Perde’yi tek kişi geliştiriyor; mesajları ben okuyorum. Türkçe ya da İngilizce yazabilirsin.',
      issues: 'GitHub’da sorun bildir',
      sections: [
        {
          heading: 'Bana ulaş',
          list: [
            ['Uygulamadan', 'Kenar çubuğunda “Geri bildirim”e tıkla, yaz, gönder. Sürüm ve sistem bilgisi kendiliğinden eklenir; e-posta uygulamandan gider, yanıt da oraya gelir.'],
            ['E-postayla', 'Uygulama açılmıyorsa yukarıdaki adrese yaz.'],
            ['GitHub’dan', 'Hata ve istekler için herkese açık sorun kaydı aç. Kişisel bilgi yazma.'],
          ],
        },
        {
          heading: 'Sık sorunlar',
          list: [
            ['Film yanlış tanındı', 'Afişe sağ tıkla, “Eşleşmeyi düzelt…” ile doğru filmi seç.'],
            ['Film görünmüyor', 'Dosyalar › “Eşleşme bekleyen” klasörüne bak. Dosya adında filmin adı ve yılı varsa tanınması kolaylaşır.'],
            ['Altyazı bulunamadı', 'Oynatıcıda altyazı düğmesi › “İnternette ara…” ile listeden seç ya da kendi dosyanı ekle.'],
            ['Altyazı kayıyor', 'Aynı paneldeki “Senkron” ile ileri ya da geri al.'],
            ['Ağ paylaşımına bağlanmıyor', 'Sistem Ayarları › Gizlilik ve Güvenlik › Yerel Ağ’da Perde’ye izin ver, sonra adresi ve şifreyi denetle.'],
          ],
        },
        {
          heading: 'Yazarken ekle',
          text: ['Perde sürümü (Ayarlar › Hakkında), işletim sistemi, ne yaptığın ve ne olduğu. Oynatma sorununda dosyanın biçimi (ör. MKV, HEVC, DTS) çok yardımcı olur. Film dosyası gönderme.'],
        },
      ],
    },
    en: {
      slug: 'support',
      title: 'Support · Perde',
      description: 'Help with Perde, common problems and how to reach the developer.',
      eyebrow: 'Support',
      heading: 'Something stuck?',
      accent: 'stuck',
      intro: 'Perde is made by one person, and I read the messages myself. Write in English or Turkish.',
      issues: 'Report an issue on GitHub',
      sections: [
        {
          heading: 'Reach me',
          list: [
            ['From the app', 'Click “Feedback” in the sidebar, write, send. The version and system are added for you; it goes out from your mail app and the reply comes back there.'],
            ['By email', 'If the app won’t open, write to the address above.'],
            ['On GitHub', 'Open a public issue for bugs and requests. Please leave out personal details.'],
          ],
        },
        {
          heading: 'Common problems',
          list: [
            ['A film was matched wrong', 'Right-click its poster and choose “Fix match…”.'],
            ['A film is missing', 'Look in Files › “Needs review”. A file name with the title and year is easier to recognise.'],
            ['No subtitles found', 'In the player, open the subtitle button › “Search Online…” and pick from the list, or add your own file.'],
            ['Subtitles are out of sync', 'Shift them with “Timing” in the same panel.'],
            ['A network share won’t connect', 'Allow Perde in System Settings › Privacy & Security › Local Network, then check the address and password.'],
          ],
        },
        {
          heading: 'What to include',
          text: ['Your Perde version (Settings › About), your operating system, what you did and what happened. For playback problems, the file’s format (e.g. MKV, HEVC, DTS) helps a lot. Please don’t send film files.'],
        },
      ],
    },
  },
};

export const pagePath = (id: PageId, lang: Lang): string => `/${lang}/${pages[id][lang].slug}/`;
