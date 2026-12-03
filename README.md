# Ege Grup — Kredi Yönetim Danışmanlığı Web Sitesi

İzmir Bornova merkezli **Ege Grup Kredi Yönetim Danışmanlığı** için geliştirilen tek sayfalık (SPA hissi veren statik) kurumsal tanıtım web sitesi.

**Canlı Önizleme:** https://ege-grup-website.vercel.app

## Özellikler

- **Teknoloji Yığını:** Saf HTML5, yerel derlenmiş Tailwind CSS v3, özel CSS animasyonları, Vanilla JavaScript ve yerel Lucide Icons.
- **Akıcı Bölüm Geçişleri:** `#anasayfa`, `#hakkimizda` ve `#iletisim` hash rotalarıyla sayfa yenilemeden geçiş; doğrudan `/hakkimizda/` ve `/iletisim/` girişleri için yönlendirme desteği ve özel `404.html` sayfası.
- **Duyarlı (Responsive) Tasarım:** Masaüstü, tablet ve mobil ekranlara özel düzen; dokunmatik dostu yatay kart kaydırma (carousel) ve mobil menü.
- **İletişim & Harita Entegrasyonu:** Doğrudan arama (`tel:`) ve WhatsApp bağlantıları, kaydırma kazalarını önleyen etkileşim korumalı Google Haritalar gömülü görünümü.
- **Üretim ve SEO Optimizasyonu:** Harici CSS/JS CDN bağımlılığı olmadan yerel varlıklar, OpenGraph/Twitter önizleme kartları, `FinancialService` JSON-LD yapılandırılmış verisi, `robots.txt` ve `vercel.json` başlık/önbellek ayarları.

## Proje Yapısı

```text
.
├── index.html                  # Ana sayfa, SEO/OpenGraph ve bölüm içerikleri
├── 404.html                    # Özel 404 hata sayfası
├── robots.txt                  # Arama motoru tarama izinleri
├── vercel.json                 # Vercel statik yönlendirme ve HTTP başlık ayarları
├── favicon.ico                 # Site ikonu
├── anasayfa/index.html         # /anasayfa yönlendirmesi
├── hakkimizda/index.html       # /hakkimizda yönlendirmesi
├── iletisim/index.html         # /iletisim yönlendirmesi
└── assets/
    ├── css/
    │   ├── tailwind.css        # Yerel olarak derlenmiş Tailwind CSS çıktısı
    │   └── style.css           # Özel tema stilleri, animasyonlar ve kırılım noktaları
    ├── js/
    │   ├── lucide.min.js       # Yerel Lucide ikon paketi
    │   └── main.js             # Bölüm geçişleri, carousel, mobil menü ve harita koruması
    └── images/                 # Marka logosu, favicon ve tanıtım görselleri
```

## Yerel Önizleme

Herhangi bir derleme adımı gerektirmez; klasörü statik bir sunucuyla açmanız yeterlidir:

```bash
npx serve .
```

## Yayınlama (Vercel)

Proje sıfır derleme adımlı statik site olarak Vercel üzerinde barındırılmaktadır:

```bash
npx vercel --prod
```
