
# TaskFlow API Dokümantasyonu

## 1. Genel Bilgiler

TaskFlow, Node.js ve Express.js kullanılarak geliştirilen RESTful bir görev yönetim API'sidir. Görev oluşturma, listeleme, güncelleme, silme, filtreleme, arama, sıralama, sayfalama ve raporlama işlemlerini destekler.

### Base URL

http://localhost:3000

### Veri Formatı

JSON (application/json)

## 2. Görev Veri Modeli

| Alan | Veri Tipi | Açıklama |
|---|---|---|
| id | Number | Benzersiz görev numarası |
| title | String | Görev başlığı |
| description | String | Görev açıklaması |
| assignee | String | Görevin atandığı kişi |
| priority | String | Görev önceliği |
| status | String | Görev durumu |
| createdAt | Date | Oluşturulma tarihi |

Geçerli öncelik değerleri:

- low
- medium
- high

Geçerli durum değerleri:

- pending
- completed

Yeni görevler varsayılan olarak pending durumunda oluşturulur.

## 3. API Endpointleri

| HTTP Metodu | Endpoint | Açıklama |
|---|---|---|
| GET | / | Sunucu durumunu kontrol eder |
| GET | /tasks | Tüm görevleri listeler |
| POST | /tasks | Yeni görev oluşturur |
| GET | /tasks/:id | Belirli bir görevi getirir |
| PUT | /tasks/:id | Görevi günceller |
| DELETE | /tasks/:id | Görevi siler |
| GET | /tasks?status=completed | Duruma göre filtreler |
| GET | /tasks?priority=high | Önceliğe göre filtreler |
| GET | /tasks/search?keyword=backend | Görev araması yapar |
| GET | /tasks/assignee/musa | Kullanıcıya göre listeler |
| GET | /tasks?page=1&limit=2 | Sayfalama yapar |
| GET | /tasks?sort=createdAt | Tarihe göre sıralar |
| GET | /reports/completed | Tamamlanan görevleri raporlar |
| GET | /reports/pending | Bekleyen görevleri raporlar |
| GET | /reports/summary | Genel görev raporu oluşturur |

## 4. Temel API İşlemleri

### 4.1. Sunucu Durumu

GET /

Başarılı yanıt: 200 OK

```text
TaskFlow API is running!
```

### 4.2. Yeni Görev Oluşturma

POST /tasks

İstek gövdesi:

```json
{
    "title": "Backend API Development",
    "description": "Develop REST API endpoints",
    "assignee": "Musa",
    "priority": "high"
}
```

Başarılı yanıt: 201 Created

```json
{
    "message": "Task created successfully!",
    "task": {
        "id": 1,
        "title": "Backend API Development",
        "description": "Develop REST API endpoints",
        "assignee": "Musa",
        "priority": "high",
        "status": "pending",
        "createdAt": "2026-12-07T13:43:20.716Z"
    }
}
```

### 4.3. Tüm Görevleri Listeleme

GET /tasks

İstek gövdesi gerekmez.

Başarılı yanıt: 200 OK

```json
[
    {
        "id": 1,
        "title": "Backend API Development",
        "description": "Develop REST API endpoints",
        "assignee": "Musa",
        "priority": "high",
        "status": "pending",
        "createdAt": "2026-12-07T13:43:20.716Z"
    }
]
```

Görev bulunmadığında boş bir dizi döndürülür.

### 4.4. ID ile Görev Getirme

GET /tasks/1

Başarılı yanıt: 200 OK

```json
{
    "id": 1,
    "title": "Backend API Development",
    "description": "Develop REST API endpoints",
    "assignee": "Musa",
    "priority": "high",
    "status": "pending",
    "createdAt": "2026-12-07T13:43:20.716Z"
}
```

Görev bulunamadığında: 404 Not Found

```json
{
    "message": "Task not found!"
}
```

### 4.5. Görev Güncelleme

PUT /tasks/1

İstek gövdesi:

```json
{
    "status": "completed"
}
```

Başarılı yanıt: 200 OK

```json
{
    "message": "Task updated successfully!",
    "task": {
        "id": 1,
        "title": "Backend API Development",
        "description": "Develop REST API endpoints",
        "assignee": "Musa",
        "priority": "high",
        "status": "completed",
        "createdAt": "2026-12-07T13:43:20.716Z"
    }
}
```

Yalnızca değiştirilmek istenen alanların gönderilmesi yeterlidir. Diğer alanlar mevcut değerlerini korur.

### 4.6. Görev Silme

DELETE /tasks/1

İstek gövdesi gerekmez.

Başarılı yanıt: 200 OK

```json
{
    "message": "Task deleted successfully!"
}
```

Görev bulunamadığında 404 Not Found döndürülür.

## 5. Gelişmiş API Özellikleri

### 5.1. Duruma Göre Filtreleme

GET /tasks?status=completed

Belirtilen durumdaki görevleri JSON dizisi olarak döndürür.

Geçerli değerler: pending, completed.

### 5.2. Önceliğe Göre Filtreleme

GET /tasks?priority=high

Belirtilen önceliğe sahip görevleri JSON dizisi olarak döndürür.

Geçerli değerler: low, medium, high.

Birden fazla filtre birlikte kullanılabilir:

GET /tasks?status=completed&priority=high

### 5.3. Görev Arama

GET /tasks/search?keyword=backend

Görev başlığı ve açıklaması içerisinde anahtar kelime araması yapar. Büyük ve küçük harf ayrımı yapılmaz.

Eşleşen görevler JSON dizisi olarak döndürülür.

Anahtar kelime girilmediğinde:

400 Bad Request

```json
{
    "message": "Search keyword is required!"
}
```

### 5.4. Kullanıcı Bazlı Listeleme

GET /tasks/assignee/musa

Belirtilen kişiye atanan görevleri JSON dizisi olarak döndürür. Büyük ve küçük harf ayrımı yapılmaz.

### 5.5. Sayfalama

GET /tasks?page=1&limit=2

- page: Görüntülenecek sayfa numarası.
- limit: Sayfa başına görev sayısı.

Varsayılan sayfa numarası 1, varsayılan limit 10'dur. Sayfalama yalnızca page veya limit parametresi gönderildiğinde uygulanır.

Örnek yanıt:

```json
{
    "totalTasks": 3,
    "currentPage": 1,
    "totalPages": 2,
    "tasks": [
        {
            "id": 1,
            "title": "Backend API Development",
            "description": "Develop REST API endpoints",
            "assignee": "Musa",
            "priority": "high",
            "status": "completed",
            "createdAt": "2026-12-07T13:43:20.716Z"
        },
        {
            "id": 2,
            "title": "Frontend Design",
            "description": "Design the user interface",
            "assignee": "Ahmet",
            "priority": "medium",
            "status": "pending",
            "createdAt": "2026-12-07T13:43:25.916Z"
        }
    ]
}
```

Geçersiz sayfa veya limit değerlerinde 400 Bad Request döndürülür.

### 5.6. Sıralama

GET /tasks?sort=createdAt

Görevleri oluşturulma tarihine göre eskiden yeniye sıralar.

Filtreleme, sıralama ve sayfalama birlikte kullanılabilir:

GET /tasks?priority=high&sort=createdAt&page=1&limit=10

## 6. Raporlama Servisleri

### 6.1. Tamamlanan Görevler

GET /reports/completed

Tamamlanan görevlerin sayısını ve listesini döndürür.

Örnek yanıt:

```json
{
    "totalCompleted": 1,
    "tasks": [
        {
            "id": 1,
            "title": "Backend API Development",
            "description": "Develop REST API endpoints",
            "assignee": "Musa",
            "priority": "high",
            "status": "completed",
            "createdAt": "2026-12-07T13:43:20.716Z"
        }
    ]
}
```

### 6.2. Bekleyen Görevler

GET /reports/pending

Bekleyen görevlerin sayısını ve listesini döndürür.

Örnek yanıt:

```json
{
    "totalPending": 1,
    "tasks": [
        {
            "id": 2,
            "title": "Frontend Design",
            "description": "Design the user interface",
            "assignee": "Ahmet",
            "priority": "medium",
            "status": "pending",
            "createdAt": "2026-12-07T13:43:25.916Z"
        }
    ]
}
```

### 6.3. Genel Görev Raporu

GET /reports/summary

Toplam görev sayısını, tamamlanan ve bekleyen görevleri, tamamlanma yüzdesini ve öncelik dağılımını gösterir.

Üç görevli test senaryosundan örnek yanıt:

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

Tamamlanma oranı yüzde olarak hesaplanır ve iki ondalık basamağa yuvarlanır. Görev bulunmadığında tamamlanma oranı sıfırdır.

Tüm raporlama servisleri başarılı işlemlerde 200 OK durum kodunu döndürür.

## 7. Middleware Yapısı

### 7.1. Logger Middleware

Gelen HTTP isteklerinin tarihini, metodunu ve adresini terminale kaydeder.

Örnek:

```text
[2026-12-07T13:43:20.716Z] POST /tasks
```

### 7.2. Validation Middleware

Görev oluşturma ve güncelleme işlemlerinde veri doğrulaması yapar.

Görev oluşturulurken title, description, assignee ve priority alanları zorunludur.

Görev güncelleme işleminde gönderilen alanlar doğrulanır. En az bir güncellenebilir alan bulunmalıdır.

Eksik başlık için örnek hata yanıtı:

```json
{
    "message": "Title is required!"
}
```

Geçersiz öncelik için örnek hata yanıtı:

```json
{
    "message": "Priority must be low, medium or high!"
}
```

Geçersiz durum için örnek hata yanıtı:

```json
{
    "message": "Status must be pending or completed!"
}
```

Bu hatalarda 400 Bad Request durum kodu döndürülür.

### 7.3. JSON Hata Kontrolü

Geçersiz JSON formatındaki istekler yakalanır.

400 Bad Request

```json
{
    "message": "Invalid JSON format!"
}
```

## 8. HTTP Durum Kodları

| Kod | Açıklama |
|---|---|
| 200 OK | İşlem başarıyla gerçekleştirildi |
| 201 Created | Yeni görev oluşturuldu |
| 400 Bad Request | Eksik veya geçersiz veri gönderildi |
| 404 Not Found | İstenen görev bulunamadı |

## 9. Veri Saklama ve Sistem Sınırları

Görevler JavaScript dizisi içerisinde, sunucu belleğinde saklanmaktadır. Kalıcı bir veri tabanı kullanılmamaktadır.

Sunucu yeniden başlatıldığında görevler silinir ve ID numaralandırması yeniden başlar.

Proje, backend geliştirme ve REST API prensiplerini uygulamak amacıyla hazırlanmıştır. Kimlik doğrulama ve yetkilendirme mekanizmaları mevcut sürümün kapsamı dışındadır.

## 10. İlgili Belgeler

- [Proje README](../README.md)
- [Test Dokümantasyonu](tests.md)
- [Kullanım Kılavuzu](usage-guide.md)
- [Proje Tanıtım Belgesi](../taskflow.pdf)
- [Test Ekran Görüntüleri](../screenshots/)
