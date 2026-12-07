# TaskFlow – Görev ve Proje Yönetim Sistemi API

## Proje Hakkında

TaskFlow, Node.js ve Express.js kullanılarak geliştirilen
bir REST API projesidir. Kullanıcıların görev oluşturmasını,
listelemesini, güncellemesini ve silmesini sağlar.

## Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- JSON
- Postman
- Visual Studio Code

## Proje Özellikleri

- Yeni görev oluşturma
- Tüm görevleri listeleme
- ID numarasına göre görev görüntüleme
- Görev bilgilerini güncelleme
- Görev silme
- Logger Middleware
- Temel hata yönetimi

## Kurulum

Proje klasöründe terminali açın.

Gerekli paketleri yükleyin:

```bash
npm install
```

Sunucuyu başlatın:

```bash
node server.js
```

API adresi:

http://localhost:3000

## API Endpointleri

| Metot | Endpoint | Açıklama |
|---|---|---|
| GET | / | Ana sayfa |
| GET | /tasks | Tüm görevleri listeleme |
| GET | /tasks/:id | Belirli bir görevi görüntüleme |
| POST | /tasks | Yeni görev oluşturma |
| PUT | /tasks/:id | Görev güncelleme |
| DELETE | /tasks/:id | Görev silme |

## Örnek Görev Oluşturma

POST /tasks

```json
{
  "title": "Web sitesi tasarımı",
  "description": "Ana sayfanın hazırlanması",
  "assignee": "Ahmet",
  "priority": "high"
}
```

## Logger Middleware

API'ye gelen isteklerin tarih, saat, HTTP metodu ve
URL bilgileri terminale kaydedilmektedir.

## HTTP Durum Kodları

- 200 OK: Başarılı işlem
- 201 Created: Görev başarıyla oluşturuldu
- 404 Not Found: Görev bulunamadı

## Test Süreci

API endpointleri Postman kullanılarak test edilmiştir.
Görev oluşturma, listeleme, görüntüleme, güncelleme,
silme ve bulunamayan görev senaryoları kontrol edilmiştir.

## Veri Saklama

Görevler geçici olarak uygulama belleğinde saklanmaktadır.
Sunucu yeniden başlatıldığında görev verileri sıfırlanır.

## Projenin Amacı

Bu proje, Node.js ile Backend Programlama eğitimi
kapsamında bitirme projesi olarak geliştirilmiştir.# TaskFlow – Görev ve Proje Yönetim Sistemi API

## Proje Hakkında

TaskFlow, Node.js ve Express.js kullanılarak geliştirilen
bir REST API projesidir. Kullanıcıların görev oluşturmasını,
listelemesini, güncellemesini ve silmesini sağlar.

## Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- JSON
- Postman
- Visual Studio Code

## Proje Özellikleri

- Yeni görev oluşturma
- Tüm görevleri listeleme
- ID numarasına göre görev görüntüleme
- Görev bilgilerini güncelleme
- Görev silme
- Logger Middleware
- Temel hata yönetimi

## Kurulum

Proje klasöründe terminali açın.

Gerekli paketleri yükleyin:

```bash
npm install
```

Sunucuyu başlatın:

```bash
node server.js
```

API adresi:

http://localhost:3000

## API Endpointleri

| Metot | Endpoint | Açıklama |
|---|---|---|
| GET | / | Ana sayfa |
| GET | /tasks | Tüm görevleri listeleme |
| GET | /tasks/:id | Belirli bir görevi görüntüleme |
| POST | /tasks | Yeni görev oluşturma |
| PUT | /tasks/:id | Görev güncelleme |
| DELETE | /tasks/:id | Görev silme |

## Örnek Görev Oluşturma

POST /tasks

```json
{
  "title": "Web sitesi tasarımı",
  "description": "Ana sayfanın hazırlanması",
  "assignee": "Ahmet",
  "priority": "high"
}
```

## Logger Middleware

API'ye gelen isteklerin tarih, saat, HTTP metodu ve
URL bilgileri terminale kaydedilmektedir.

## HTTP Durum Kodları

- 200 OK: Başarılı işlem
- 201 Created: Görev başarıyla oluşturuldu
- 404 Not Found: Görev bulunamadı

## Test Süreci

API endpointleri Postman kullanılarak test edilmiştir.
Görev oluşturma, listeleme, görüntüleme, güncelleme,
silme ve bulunamayan görev senaryoları kontrol edilmiştir.

## Veri Saklama

Görevler geçici olarak uygulama belleğinde saklanmaktadır.
Sunucu yeniden başlatıldığında görev verileri sıfırlanır.

## Projenin Amacı

Bu proje, Node.js ile Backend Programlama eğitimi
kapsamında bitirme projesi olarak geliştirilmiştir.
## Projeyi İndirme

Projeyi GitHub üzerinden bilgisayarınıza indirmek için:

```bash
git clone https://github.com/btolingblouord/taskflow.git
cd taskflow
```

Alternatif olarak GitHub sayfasındaki Code > Download ZIP seçeneğini kullanabilirsiniz.