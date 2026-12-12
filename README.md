# 🚕 Sivas Taksi – Web Sitesi

Sivas merkezde 7/24 hizmet veren bir taksi durağı için hazırlanmış tek sayfalık, mobil uyumlu tanıtım web sitesi.

![Sivas Taksi ana sayfa](img/ekran-goruntusu.png)

## Özellikler

- **Tek tıkla iletişim:** "Hemen Ara" ve "WhatsApp'tan Yaz" butonları, sayfada sabit duran WhatsApp butonu
- **Hizmet bölgeleri:** Otogar, terminal, Cumhuriyet Üniversitesi kampüsü, Numune, Alibaba, Seyrantepe, Şeyhşamil
- **Sivas Turu:** Çifte Minareli Medrese, Gök Medrese, Şifaiye Medresesi, Kongre Binası, Divriği Ulu Camii ve Darüşşifası
- **Rezervasyon formu:** Bilgiler WhatsApp mesajı olarak hazırlanıp gönderilir
- **Müşteri yorumları ve Sıkça Sorulan Sorular** bölümleri
- **Mobil uyumlu** tasarım ve kaydırınca beliren animasyonlar
- **SEO:** Meta etiketleri, Open Graph ve `TaxiService` yapılandırılmış verisi (schema.org)

## Ekran Görüntüleri

| Hizmetler | Neden Biz |
|---|---|
| ![Hizmetler bölümü](ekran-goruntuleri/hizmetler.png) | ![Neden Biz bölümü](ekran-goruntuleri/neden-biz.png) |
| **Sivas Turu** | **Müşteri Yorumları** |
| ![Sivas Turu bölümü](ekran-goruntuleri/sivas-turu.png) | ![Müşteri yorumları bölümü](ekran-goruntuleri/yorumlar.png) |
| **Rezervasyon Formu** | **Sıkça Sorulan Sorular** |
| ![Rezervasyon formu](ekran-goruntuleri/rezervasyon.png) | ![Sıkça sorulan sorular](ekran-goruntuleri/sss.png) |

### Mobil Görünüm

<p align="center">
  <img src="ekran-goruntuleri/mobil.png" alt="Sitenin telefondaki görünümü" width="320">
</p>

## Kullanılan Teknolojiler

- HTML5
- CSS3 (Flexbox, Grid, animasyonlar, medya sorguları)
- JavaScript (kütüphanesiz, saf JS)
- Google Fonts: Manrope ve Playfair Display

## Dosya Yapısı

```
sivas-taksi/
├── index.html      → Sayfanın tamamı
├── css/style.css   → Tasarım ve renkler
├── js/main.js      → Menü, animasyonlar, rezervasyon formu
├── img/            → Fotoğraflar ve site simgesi
└── ekran-goruntuleri/ → README'deki ekran görüntüleri
```

## Nasıl Çalıştırılır?

Herhangi bir kurulum gerekmez. Projeyi indirip `index.html` dosyasını tarayıcıda açmanız yeterlidir.
