# Pruva Atlası

[Canlı siteyi aç](https://purubaatlasi.suedesouffle32.chatgpt.site/)

Pruva Atlası, deniz yolculuğuna ilgi duyanlar için hazırlanmış Türkçe bir yolcu gemileri kataloğudur. RMS Titanic’ten Icon of the Seas’e kadar dokuz gemiyi fotoğraflar ve kısa bilgilerle tanıtır.

**Hazırlayan** Yusuf Emir Öztel  
**Üniversite** İstanbul Yeni Yüzyıl Üniversitesi  
**Program** Bilgisayar Programcılığı  
**Ders** Web Tasarımının Temelleri · 2026–2027 Güz Dönemi

## Bilgisayarda çalıştırma

1. ZIP dosyasının tamamını bir klasöre çıkar.
2. Klasördeki `index.html` dosyasını tarayıcıda aç.
3. Sayfalar arasında geçmek için üst menüyü veya sayfanın altındaki site haritasını kullan.

Ek kurulum gerekmez. Görsellerin ve tasarımın doğru yüklenmesi için `css`, `js` ve `images` klasörlerini HTML dosyalarıyla aynı dizinde tut.

## Sayfalar

| Sayfa | Dosya | İçerik |
| --- | --- | --- |
| Ana Sayfa | [index.html](index.html) | Queen Mary 2’nin tanıtımı ve iki fotoğrafı |
| Gemiler | [gemiler.html](gemiler.html) | Dokuz geminin adı, fotoğrafı ve kısa açıklaması |
| Hakkımızda | [hakkimizda.html](hakkimizda.html) | Kataloğun amacı ve gemi türleri |
| Kaynaklar | [kaynak.html](kaynak.html) | Gemi bilgileri, fotoğrafçılar ve lisans bağlantıları |
| İletişim | [iletisim.html](iletisim.html) | Konu ve mesaj alanlarını kontrol eden örnek form |

## Özellikleri deneme

- **Fotoğraflar** — Ana sayfada “Gemiyi keşfet” düğmesine bas. “İkinci fotoğraf” ile geminin ana salonunu görebilir, Esc tuşuyla pencereyi kapatabilirsin.
- **Tema** — Üst menüdeki ay veya güneş simgesiyle açık ve koyu tema arasında geçiş yap. Tarayıcı seçimi `localStorage` içinde saklar.
- **Ekran boyutu** — Gemiler sayfasında pencereyi daralt. Gemi kartları geniş ekranda üç, tablette iki, telefonda tek sütun hâlinde görünür.
- **İletişim formu** — “E-posta gönder” düğmesine önce boş alanlarla, ardından konu ve mesajı doldurarak bas. Yalnızca boşluk girilen alanlar eksik sayılır.

> **İletişim formu deneme amaçlıdır.** Yalnızca ekranda sonuç gösterir. E-posta göndermez ve mesajı kaydetmez.

## Kod ve dosya düzeni

| Dosya veya klasör | Görevi |
| --- | --- |
| `css/style.css` | Renkler, yazı tipleri, Flexbox ve Grid yerleşimleri, ekran genişliğine göre değişen stiller |
| `js/tema.js` | Tema seçimini değiştirme ve hatırlama |
| `js/script.js` | Fotoğraf geçişi ve form kontrolü |
| `images/` | Gemi fotoğrafları ve simgeler |
| [Proje_Raporu.pdf](Proje_Raporu.pdf) | Tasarım süreci, kod örnekleri, testler ve kaynakça |
| [Proje_Sunumu.pdf](Proje_Sunumu.pdf) | Projenin sınıf sunumu |
| [Yayin_Baglantisi.txt](Yayin_Baglantisi.txt) | Canlı sitenin adresi |

## Kaynaklar ve yapay zekâ kullanımı

Gemi bilgileri için İngilizce Vikipedi’den, fotoğraflar için Wikimedia Commons’tan yararlanıldı. Her geminin bilgi ve görsel kaynakları [Kaynaklar sayfasında](kaynak.html) yer alır.

Kodun hazırlanması ve sadeleştirilmesi, testler, yayınlama ve proje belgelerinin düzenlenmesi sırasında ChatGPT ve Codex desteği kullanıldı. Ayrıntılar proje raporunun “Yapay Zekâ Araçlarının Kullanımı” bölümündedir.
