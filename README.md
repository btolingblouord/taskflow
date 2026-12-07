
# TaskFlow - Görev ve Proje Yönetim Sistemi API

TaskFlow, Node.js ve Express.js kullanılarak geliştirilen RESTful bir görev yönetim API'sidir. Görevlerin oluşturulmasını, atanmasını, güncellenmesini, takip edilmesini ve raporlanmasını sağlar.

Bu proje, Node.js ile Backend Programlama Bitirme Projesi kapsamında geliştirilmiştir.

## Projenin Amacı

Ekiplerin görevlerini merkezi bir sistem üzerinden yönetebilmelerini sağlamak ve backend geliştirme, REST API, CRUD işlemleri, routing, middleware ve veri doğrulama prensiplerini uygulamaktır.

## Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- REST API
- JSON
- Postman
- Git ve GitHub
- Visual Studio Code

## Temel Özellikler

- Yeni görev oluşturma
- Tüm görevleri listeleme
- ID numarasına göre görev getirme
- Görev güncelleme
- Görev silme
- Logger Middleware

## Gelişmiş Özellikler

- Duruma göre filtreleme
- Önceliğe göre filtreleme
- Anahtar kelime ile görev arama
- Kullanıcı bazlı görev listeleme
- Sayfalama (Pagination)
- Oluşturulma tarihine göre sıralama (Sorting)
- Validation Middleware
- Tamamlanan görevler raporu
- Bekleyen görevler raporu
- Genel görev raporu
- Tamamlanma oranı hesaplama
- Öncelik dağılımı
- Hatalı JSON formatı kontrolü

## Kurulum ve Çalıştırma

### 1. Repository'yi klonlayın

```bash
git clone https://github.com/btolingblouord/taskflow.git
```

### 2. Proje klasörüne geçin

```bash
cd taskflow
```

### 3. Bağımlılıkları yükleyin

```bash
npm install
```

Windows PowerShell üzerinde gerekli durumlarda:

```bash
npm.cmd install
```

### 4. Sunucuyu başlatın

```bash
node server.js
```

Sunucu aşağıdaki adreste çalışacaktır:

http://localhost:3000

## API Endpointleri

### Temel İşlemler

| Metot | Endpoint | Açıklama |
|---|---|---|
| GET | / | Sunucu durumunu kontrol etme |
| POST | /tasks | Yeni görev oluşturma |
| GET | /tasks | Tüm görevleri listeleme |
| GET | /tasks/:id | ID ile görev getirme |
| PUT | /tasks/:id | Görev güncelleme |
| DELETE | /tasks/:id | Görev silme |

### Gelişmiş İşlemler

| Metot | Endpoint | Açıklama |
|---|---|---|
| GET | /tasks?status=completed | Duruma göre filtreleme |
| GET | /tasks?priority=high | Önceliğe göre filtreleme |
| GET | /tasks/search?keyword=backend | Görev arama |
| GET | /tasks/assignee/musa | Kullanıcı bazlı listeleme |
| GET | /tasks?page=1&limit=10 | Sayfalama |
| GET | /tasks?sort=createdAt | Tarihe göre sıralama |

### Raporlama Servisleri

| Metot | Endpoint | Açıklama |
|---|---|---|
| GET | /reports/completed | Tamamlanan görevler |
| GET | /reports/pending | Bekleyen görevler |
| GET | /reports/summary | Genel görev istatistikleri |

## Örnek Görev Oluşturma

POST /tasks

Content-Type: application/json

```json
{
    "title": "Backend API Development",
    "description": "Develop REST API endpoints",
    "assignee": "Musa",
    "priority": "high"
}
```

Yeni görevler otomatik olarak benzersiz bir ID, oluşturulma tarihi ve pending durumuyla kaydedilir.

## Görev Veri Modeli

| Alan | Açıklama |
|---|---|
| id | Benzersiz görev numarası |
| title | Görev başlığı |
| description | Görev açıklaması |
| assignee | Görevin atandığı kişi |
| priority | Görev önceliği |
| status | Görev durumu |
| createdAt | Oluşturulma tarihi |

### Geçerli Öncelik Değerleri

- low
- medium
- high

### Geçerli Durum Değerleri

- pending
- completed

## Middleware

### Logger Middleware

Gelen HTTP isteklerinin tarih, metot ve adres bilgilerini terminale kaydeder.

### Validation Middleware

Görev oluşturma ve güncelleme işlemlerinde gönderilen verileri kontrol eder. Eksik veya geçersiz bilgiler için açıklayıcı hata mesajları döndürür.

## HTTP Durum Kodları

| Kod | Açıklama |
|---|---|
| 200 OK | Başarılı işlem |
| 201 Created | Görev başarıyla oluşturuldu |
| 400 Bad Request | Eksik veya geçersiz veri |
| 404 Not Found | Görev bulunamadı |

## Örnek Genel Görev Raporu

GET /reports/summary

```json
{
    "totalTasks": 3,
    "completedTasks": 1,
    "pendingTasks": 2,
    "completionRate": 33.33,
    "priorities": {
        "low": 1,
        "medium": 1,
        "high": 1
    }
}
```

## Proje Dosya Yapısı

```text
taskflow/
├── docs/
│   ├── api.md
│   ├── tests.md
│   └── usage-guide.md
├── screenshots/
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── server.js
└── taskflow.pdf
```

## Dokümantasyon

- [API Dokümantasyonu](docs/api.md)
- [Test Dokümantasyonu](docs/tests.md)
- [Kullanım Kılavuzu](docs/usage-guide.md)
- [Proje Tanıtım Belgesi](taskflow.pdf)

## Postman Testleri

Projenin temel ve gelişmiş API özellikleri Postman kullanılarak manuel olarak test edilmiştir.

Toplam 18 test ekran görüntüsü bulunmaktadır.

[Test Ekran Görüntüleri](screenshots/)

## Veri Saklama

Görevler JavaScript dizisi kullanılarak sunucu belleğinde saklanmaktadır.

Sunucu yeniden başlatıldığında görevler silinir. Bu sürümde kalıcı veri tabanı, kimlik doğrulama ve yetkilendirme kullanılmamaktadır.

## Proje Hakkında

TaskFlow, backend programlama kapsamında REST API geliştirme, HTTP metotları, CRUD işlemleri, routing, middleware, veri doğrulama ve raporlama konularının uygulamalı olarak öğrenilmesi amacıyla geliştirilmiştir.
