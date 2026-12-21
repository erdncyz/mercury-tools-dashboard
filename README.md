# Mercury Tools Dashboard ☿

Ultra modern ve kullanıcı dostu Mercury Tools Dashboard. QA ekibi için özel olarak tasarlanmış, tüm önemli araçlara hızlı erişim sağlayan web tabanlı dashboard.

## 🚀 Özellikler

- **Ultra Modern UI**: Glassmorphism tasarım, gradient renkler ve animasyonlar
- **Responsive Design**: Tüm cihazlarda mükemmel görünüm
- **Hızlı Erişim**: Tüm QA araçlarına tek tıkla erişim
- **Gerçek Zamanlı Durum**: Sistem durumu göstergesi
- **İstatistikler**: Aktif testler, cihaz durumu ve performans metrikleri
- **Klavye Kısayolları**: Ctrl/Cmd + 1-6 ile hızlı erişim
- **Animasyonlar**: Smooth geçişler ve hover efektleri

## 🛠️ Dahil Edilen Araçlar

### Automation Tools
- **Regresyon Automation**: https://farm-regression.example.com/device-farm/#/
- **Production Automation**: https://farm-production.example.com/device-farm/#/

### Device Management
- **Manuel Devices**: https://stf-devices.example.com/auth/mock/
- **QA Device Management**: https://device-management.example.com/auth/login

### Monitoring & Analytics
- **QA Monitoring**: https://monitoring.example.com/dashboard/

### Documentation & Project Management
- **QA Confluence**: https://confluence.example.com/display/QA/Home
- **QA Jira Test Board**: https://jira.example.com/secure/RapidBoard.jspa

## 🎨 Tasarım Özellikleri

- **Glassmorphism**: Şeffaf cam efekti
- **Gradient Backgrounds**: Modern gradient renk geçişleri
- **Hover Animations**: İnteraktif hover efektleri
- **Ripple Effects**: Buton tıklama animasyonları
- **Pulse Animation**: Logo animasyonu
- **Custom Scrollbar**: Özel tasarlanmış kaydırma çubuğu

## 🚀 Kurulum ve Çalıştırma (Port 80 ve Ağ Erişimi)

Bu proje statik bir dashboard olup, kolayca tüm ağdan erişilebilir şekilde ayağa kaldırılabilir.

### Gereksinimler
- [Node.js](https://nodejs.org/) (v12+ önerilir)
- npm

### 1. http-server Kurulumu
Öncelikle, projenin kök dizininde aşağıdaki komut ile http-server paketini global olarak kurun:

```sh
npm install -g http-server
```

### 2. Projeyi 80 Portunda ve Tüm Ağdan Erişilebilir Şekilde Başlatma
Aşağıdaki komut ile projeyi başlatın:

```sh
sudo http-server -p 80 -a 0.0.0.0
```
- `sudo` kullanımı 80 portu için gereklidir.
- `-a 0.0.0.0` ile tüm IP adreslerinden erişim açılır.

### 3. Ağdaki Diğer Cihazlardan Erişim
Aynı ağdaki diğer cihazlar, bu bilgisayarın IP adresi ile dashboarda erişebilir:

```
http://<senin-ip-adresin>/
```
Örneğin: `http://192.168.1.10/`

IP adresini öğrenmek için terminalde şunu yazabilirsin:

```sh
ifconfig | grep inet
```
veya
```sh
ipconfig getifaddr en0
```

### 4. Sunucuyu Durdurmak
Sunucuyu durdurmak için terminalde `CTRL+C` tuşlarına basabilirsin.

---

## Proje Hakkında
- Modern, responsive ve dark/light temalı bir dashboard arayüzü sunar.
- Tüm statik dosyalar (index.html, styles.css, script.js) kök dizindedir.

---

Herhangi bir sorun yaşarsan veya katkıda bulunmak istersen, lütfen iletişime geç!

## ⌨️ Klavye Kısayolları

- **Ctrl/Cmd + 1**: Regresyon Automation
- **Ctrl/Cmd + 2**: Production Automation
- **Ctrl/Cmd + 3**: Manuel Devices
- **Ctrl/Cmd + 4**: QA Device Management
- **Ctrl/Cmd + 5**: QA Monitoring
- **Ctrl/Cmd + 6**: QA Confluence

## 📱 Responsive Tasarım

Dashboard tüm cihazlarda mükemmel çalışır:
- **Desktop**: Tam özellikli görünüm
- **Tablet**: Optimize edilmiş grid düzeni
- **Mobile**: Tek sütun düzeni

## 🎯 Kullanım

1. **Ana Dashboard**: Tüm araçlar kategorilere ayrılmış şekilde görüntülenir
2. **Buton Tıklama**: Herhangi bir butona tıklayarak ilgili araca erişin
3. **Yeni Sekme**: Tüm linkler yeni sekmede açılır
4. **Durum Kontrolü**: Sağ üst köşedeki durum göstergesi sistem durumunu gösterir
5. **İstatistikler**: Alt kısımda gerçek zamanlı metrikler görüntülenir

## 🔧 Özelleştirme

### Yeni Araç Ekleme
1. `index.html` dosyasında uygun kategoriye yeni buton ekleyin
2. CSS'te gerekirse yeni renk varyantı ekleyin
3. JavaScript'te gerekirse yeni fonksiyonalite ekleyin

### Renk Teması Değiştirme
`styles.css` dosyasında gradient renkleri değiştirin:
```css
body {
    background: linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%);
}
```

## 📊 Teknik Detaylar

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS özellikleri (Grid, Flexbox, Animations)
- **Vanilla JavaScript**: Framework bağımsız
- **Font Awesome**: İkonlar için
- **Google Fonts**: Inter font ailesi

## 🐛 Sorun Giderme

### Yaygın Sorunlar

1. **Linkler açılmıyor**
   - Tarayıcı popup blocker'ını kontrol edin
   - URL'lerin doğru olduğundan emin olun

2. **Animasyonlar çalışmıyor**
   - Modern tarayıcı kullandığınızdan emin olun
   - JavaScript'in etkin olduğunu kontrol edin

3. **Responsive tasarım sorunları**
   - Viewport meta tag'inin mevcut olduğunu kontrol edin
   - CSS media query'lerin doğru çalıştığından emin olun

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Commit yapın (`git commit -m 'Add some AmazingFeature'`)
4. Push yapın (`git push origin feature/AmazingFeature`)
5. Pull Request açın

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 👥 Geliştirici

Mercury QA Team

---

**Not**: Bu dashboard QA ekibi için özel olarak tasarlanmıştır. Tüm URL'ler ve araçlar QA süreçlerine özeldir. # mercury-tools-dashboard
