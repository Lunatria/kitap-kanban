# 📚 Kitap Kanban

Okuma listesini **Okunacak / Okunuyor / Bitti** sütunlarında takip eden, React (Vite) ile yazılmış küçük bir web uygulaması. Veriler tarayıcının **LocalStorage**'ında saklanır; sayfayı yenileyince kitaplar kaybolmaz.

**Canlı demo:** https://kitap-kanban-proje.netlify.app  
**GitHub:** https://github.com/Lunatria/kitap-kanban

![Ekran görüntüsü](docs/ekran-goruntusu.png)

## Özellikler
- Kitap ekleme (ad, yazar, başlangıç durumu)
- Kitabı sütunlar arasında ileri/geri taşıma
- Kitap silme
- Kitap veya yazar adına göre arama (Türkçe harf duyarlı)
- Tamamlanan kitap sayısı ve ilerleme çubuğu
- Başlıktan otomatik üretilen renkli kapak alanı
- Mobil uyumlu (dar ekranda sütunlar alt alta gelir)
- İlk açılışta örnek kitaplar yüklenir; yapılan her değişiklik LocalStorage'a kaydedilir

## Kullanılan teknolojiler
- React 19 + Vite
- Saf CSS (CSS değişkenleri, grid, flexbox)
- LocalStorage (`useLocalStorage` özel hook'u)

## Kurulum
```bash
git clone https://github.com/Lunatria/kitap-kanban.git
cd kitap-kanban
npm install
npm run dev      # geliştirme sunucusu
npm run build    # dist/ klasörüne üretim derlemesi
```

## Yayına alma (Netlify)
Proje Netlify'da yayında: https://kitap-kanban-proje.netlify.app

Yayına alırken izlenen adımlar:
1. `npm run build` ile üretim derlemesi alındı; `dist/` klasörü oluştu.
2. Netlify'da **Add new project → Deploy manually** seçildi (ya da app.netlify.com/drop).
3. `dist/` klasörü sürükle-bırak ile yüklendi.
4. Proje adı `kitap-kanban-proje` olarak değiştirildi.

Güncelleme için: yeniden `npm run build` alıp yeni `dist/` klasörünü projenin **Deploys** sayfasına sürüklemek yeterli.

## Klasör yapısı
```
src/
  App.jsx                 # durum, filtreleme, sütunlar
  components/BookForm.jsx # kitap ekleme formu
  components/BookCard.jsx # kitap kartı ve taşıma/silme butonları
  hooks/useLocalStorage.js
  index.css
```

## Yapay zekanın kullanımı
Bu projede yapay zeka asistanı **Claude** kullanıldı:
- **Planlama:** Fikrin, üç sütunlu ekran düzeninin ve veri modelinin (`id, title, author, status`) belirlenmesi.
- **Geliştirme:** Bileşenlerin (`BookForm`, `BookCard`), `useLocalStorage` hook'unun ve CSS'in taslağının üretilmesi.
- **Doğrulama:** Derleme, lint ve tarayıcıda otomatik test (ekleme, taşıma, sayfa yenileme sonrası kalıcılık, arama) ile sonuçların kontrol edilmesi.
- **Dokümantasyon:** Bu README taslağının hazırlanması.

Üretilen kodun tamamı okunup çalıştırılarak denendi.
