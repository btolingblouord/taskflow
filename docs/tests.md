
# TaskFlow Test Dokümantasyonu

## 1. Testin Amacı

Bu doküman, TaskFlow REST API projesinin temel ve gelişmiş özelliklerinin doğruluğunu kontrol etmek amacıyla gerçekleştirilen test senaryolarını ve sonuçlarını içermektedir.

Testlerde API endpointlerinin çalışma durumu, HTTP durum kodları, JSON yanıtları, veri doğrulama mekanizmaları ve raporlama servisleri incelenmiştir.

## 2. Test Ortamı

- İşletim sistemi: Windows 11
- Backend teknolojisi: Node.js
- Framework: Express.js
- Kod editörü: Visual Studio Code
- API test aracı: Postman
- Sunucu adresi: http://localhost:3000
- Veri saklama yöntemi: In-memory JavaScript Array
- Test tarihi: 7 Aralık 2026
- Test yöntemi: Manuel API testi

## 3. Temel API Testleri

| Test No | HTTP Metodu | Endpoint | Beklenen Sonuç | Test Sonucu |
|---|---|---|---|---|
| T01 | POST | /tasks | 201 Created | Başarılı |
| T02 | GET | /tasks | 200 OK | Başarılı |
| T03 | GET | /tasks/1 | 200 OK | Başarılı |
| T04 | PUT | /tasks/1 | 200 OK | Başarılı |
| T05 | DELETE | /tasks/1 | 200 OK | Başarılı |
| T06 | GET | /tasks/1 | 404 Not Found (silme sonrası) | Başarılı |
| T07 | Çeşitli | Çeşitli | Terminal log kaydı | Başarılı |

### T01 - Görev Oluşturma

Yeni görev bilgileri JSON formatında gönderilmiştir. Sistemin görevi oluşturduğu, benzersiz ID atadığı ve varsayılan durumunu pending olarak belirlediği doğrulanmıştır.

[Ekran görüntüsü](../screenshots/01-post-create-task.png)

### T02 - Tüm Görevleri Listeleme

Oluşturulan görevlerin JSON dizisi içerisinde listelendiği doğrulanmıştır.

[Ekran görüntüsü](../screenshots/02-get-all-tasks.png)

### T03 - ID ile Görev Getirme

Belirtilen ID numarasına sahip görevin bilgilerinin döndürüldüğü doğrulanmıştır.

[Ekran görüntüsü](../screenshots/03-get-task-by-id.png)

### T04 - Görev Güncelleme

Görevli kişi, öncelik ve durum bilgilerinin güncellenebildiği doğrulanmıştır.

[Ekran görüntüsü](../screenshots/04-put-update-task.png)

### T05 - Görev Silme

Belirtilen görevin sistemden başarıyla silindiği doğrulanmıştır.

[Ekran görüntüsü](../screenshots/05-delete-task.png)

### T06 - Bulunamayan Görev

Silinen görev tekrar sorgulandığında 404 Not Found durum kodunun ve açıklayıcı hata mesajının döndürüldüğü doğrulanmıştır.

[Ekran görüntüsü](../screenshots/06-task-not-found.png)

### T07 - Logger Middleware

HTTP isteklerinin tarih, metot ve endpoint bilgileriyle terminale kaydedildiği doğrulanmıştır.

[Ekran görüntüsü](../screenshots/07-logger-middleware.png)

## 4. Gelişmiş Özellikler İçin Test Verileri

Filtreleme, arama, sayfalama, sıralama ve raporlama işlemlerini test etmek amacıyla üç örnek görev oluşturulmuştur.

| ID | Başlık | Görevli | Öncelik | Durum |
|---|---|---|---|---|
| 1 | Backend API Development | Musa | high | completed |
| 2 | Frontend Design | Ahmet | medium | pending |
| 3 | Database Planning | Musa | low | pending |

Birinci görev PUT isteği kullanılarak completed durumuna güncellenmiştir.

## 5. Gelişmiş API Testleri

| Test No | Endpoint | Beklenen Sonuç | Test Sonucu |
|---|---|---|---|
| T08 | /tasks?status=completed | ID 1 | Başarılı |
| T09 | /tasks?priority=high | ID 1 | Başarılı |
| T10 | /tasks/search?keyword=backend | ID 1 | Başarılı |
| T11 | /tasks/assignee/musa | ID 1 ve 3 | Başarılı |
| T12 | /tasks?page=1&limit=2 | ID 1 ve 2 | Başarılı |
| T13 | /tasks?sort=createdAt | ID 1, 2 ve 3 | Başarılı |

### T08 - Duruma Göre Filtreleme

Sadece completed durumundaki görevlerin listelendiği gözlemlenmiştir.

HTTP durum kodu: 200 OK

[Ekran görüntüsü](../screenshots/08-filter-by-status.png)

### T09 - Önceliğe Göre Filtreleme

Sadece high öncelik değerine sahip görevlerin listelendiği gözlemlenmiştir.

HTTP durum kodu: 200 OK

[Ekran görüntüsü](../screenshots/09-filter-by-priority.png)

### T10 - Görev Arama

Backend anahtar kelimesi ile yapılan aramada eşleşen görevin döndürüldüğü gözlemlenmiştir.

HTTP durum kodu: 200 OK

[Ekran görüntüsü](../screenshots/10-search-tasks.png)

### T11 - Kullanıcı Bazlı Listeleme

Musa isimli kullanıcıya atanan iki görevin listelendiği gözlemlenmiştir.

HTTP durum kodu: 200 OK

[Ekran görüntüsü](../screenshots/11-filter-by-assignee.png)

### T12 - Sayfalama

Sayfa numarası 1 ve görev limiti 2 olarak gönderilmiştir.

Beklenen ve gözlemlenen değerler:

- totalTasks: 3
- currentPage: 1
- totalPages: 2
- Listelenen görev sayısı: 2

HTTP durum kodu: 200 OK

[Ekran görüntüsü](../screenshots/12-pagination.png)

### T13 - Sıralama

Görevlerin createdAt alanına göre eskiden yeniye sıralandığı gözlemlenmiştir.

HTTP durum kodu: 200 OK

[Ekran görüntüsü](../screenshots/13-sort-by-createdAt.png)

## 6. Validation Middleware Testleri

### T14 - Eksik Başlık Kontrolü

HTTP metodu: POST

Endpoint: /tasks

Gönderilen JSON:

```json
{
    "description": "Test validation middleware",
    "assignee": "Musa",
    "priority": "high"
}
```

Beklenen HTTP durum kodu: 400 Bad Request

Alınan yanıt:

```json
{
    "message": "Title is required!"
}
```

Test sonucu: Başarılı

[Ekran görüntüsü](../screenshots/14-validation-middleware.png)

### T18 - Geçersiz Öncelik Kontrolü

HTTP metodu: POST

Endpoint: /tasks

Gönderilen JSON:

```json
{
    "title": "Validation Test",
    "description": "Testing invalid priority",
    "assignee": "Musa",
    "priority": "urgent"
}
```

Beklenen HTTP durum kodu: 400 Bad Request

Beklenen hata yanıtı:

```json
{
    "message": "Priority must be low, medium or high!"
}
```

Test sonucu: Başarılı

[Ekran görüntüsü](../screenshots/18-validation-invalid-priority.png)

## 7. Raporlama Testleri

### T15 - Tamamlanan Görevler Raporu

HTTP metodu: GET

Endpoint: /reports/completed

HTTP durum kodu: 200 OK

Tamamlanan görev sayısı 1 olarak dönmüş ve ilgili görev listelenmiştir.

Test sonucu: Başarılı

[Ekran görüntüsü](../screenshots/15-report-completed.png)

### T16 - Bekleyen Görevler Raporu

HTTP metodu: GET

Endpoint: /reports/pending

HTTP durum kodu: 200 OK

Bekleyen görev sayısı 2 olarak dönmüş ve ilgili görevler listelenmiştir.

Test sonucu: Başarılı

[Ekran görüntüsü](../screenshots/16-report-pending.png)

### T17 - Genel Görev Raporu

HTTP metodu: GET

Endpoint: /reports/summary

HTTP durum kodu: 200 OK

Alınan JSON yanıtı:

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

Toplam görev sayısının, tamamlanma oranının ve öncelik dağılımının doğru hesaplandığı doğrulanmıştır.

Test sonucu: Başarılı

[Ekran görüntüsü](../screenshots/17-report-summary.png)

## 8. Geliştirme Sürecinde Karşılaşılan Sorun

Validation Middleware testinin ilk uygulamasında eksik başlığa sahip bir görev oluşturulmuş ve beklenen 400 durum kodu yerine 201 durum kodu alınmıştır.

Kaynak kod kontrol edilmiş ve sunucu yeniden başlatılmıştır. Test tekrar gerçekleştirildiğinde 400 Bad Request durum kodu ve doğru hata mesajı alınmıştır.

Sunucunun yeniden başlatılması nedeniyle bellekte saklanan test verileri tekrar oluşturulmuştur.

Bu olay, kaynak kod değişikliklerinden sonra çalışan sunucunun yeniden başlatılmasının önemini göstermiştir.

## 9. Güncel Sürüm Kontrolleri

Gelişmiş özelliklerin eklenmesinin ardından aşağıdaki işlemler güncel sunucuda yeniden kontrol edilmiştir:

- Yeni görev oluşturma
- Görev durumunu güncelleme
- Duruma göre filtreleme
- Önceliğe göre filtreleme
- Görev arama
- Kullanıcı bazlı listeleme
- Sayfalama
- Sıralama
- Görev silme
- Silinen görevi tekrar sorgulama

Tekrarlanan isteklerde beklenen HTTP durum kodları alınmıştır.

Ekran görüntüleri projenin farklı geliştirme aşamalarında kaydedilmiştir. Bu nedenle test verileri ve oluşturulma tarihleri farklılık gösterebilir.

## 10. Test Sonuçlarının Değerlendirilmesi

| Kategori | Belgelenen Test Sayısı |
|---|---:|
| Temel API işlemleri ve Logger Middleware | 7 |
| Gelişmiş API özellikleri | 6 |
| Validation Middleware | 2 |
| Raporlama servisleri | 3 |
| Toplam | 18 |

Gerçekleştirilen manuel testlerde hedeflenen temel ve gelişmiş API özellikleri için başarılı sonuçlar alınmıştır.

Test kapsamı işlevsel API kontrolleriyle sınırlıdır. Performans, yük, güvenlik ve otomatik birim testleri gerçekleştirilmemiştir.

## 11. İlgili Belgeler

- [API Dokümantasyonu](api.md)
- [Kullanım Kılavuzu](usage-guide.md)
- [Proje README](../README.md)
- [Test Ekran Görüntüleri](../screenshots/)
