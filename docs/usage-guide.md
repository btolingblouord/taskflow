
# TaskFlow Kullanım Kılavuzu

## 1. Giriş

TaskFlow, görevlerin oluşturulmasını, atanmasını, takip edilmesini ve raporlanmasını sağlayan RESTful bir görev yönetim API'sidir.

Bu kılavuz, projenin kurulumu, çalıştırılması ve API servislerinin kullanılması için gerekli adımları açıklamaktadır.

## 2. Sistem Gereksinimleri

- Node.js
- npm
- Git
- Postman
- Visual Studio Code veya herhangi bir kod editörü

## 3. Kurulum

### 3.1. Projeyi İndirme

Terminal üzerinden aşağıdaki komutu çalıştırın:

```bash
git clone https://github.com/btolingblouord/taskflow.git
```

Proje klasörüne geçin:

```bash
cd taskflow
```

### 3.2. Bağımlılıkları Yükleme

```bash
npm install
```

Windows PowerShell üzerinde script çalıştırma kısıtlaması bulunuyorsa aşağıdaki komut kullanılabilir:

```bash
npm.cmd install
```

### 3.3. Sunucuyu Başlatma

```bash
node server.js
```

Sunucu başarıyla başlatıldığında terminalde aşağıdaki mesaj görüntülenir:

```text
TaskFlow server is running on port 3000
```

### 3.4. Sunucu Bağlantısını Kontrol Etme

Tarayıcı veya Postman üzerinden aşağıdaki adrese erişin:

http://localhost:3000

Beklenen yanıt:

```text
TaskFlow API is running!
```

## 4. Postman Kullanımı

1. Postman uygulamasını açın.
2. Yeni bir HTTP isteği oluşturun.
3. Kullanılacak HTTP metodunu seçin.
4. İlgili API adresini girin.
5. POST ve PUT isteklerinde Body bölümünü açın.
6. raw ve JSON seçeneklerini seçin.
7. Gönderilecek JSON verisini girin.
8. Send butonuna basın.
9. HTTP durum kodunu ve yanıt gövdesini kontrol edin.

## 5. Temel Kullanım Senaryosu

### Adım 1 - Yeni Görev Oluşturma

HTTP metodu: POST

Adres:

http://localhost:3000/tasks

İstek gövdesi:

```json
{
    "title": "Backend API Development",
    "description": "Develop REST API endpoints",
    "assignee": "Musa",
    "priority": "high"
}
```

Beklenen sonuç: 201 Created

### Adım 2 - Görevleri Listeleme

HTTP metodu: GET

Adres:

http://localhost:3000/tasks

Sistemde bulunan tüm görevler listelenir.

### Adım 3 - Belirli Bir Görevi Görüntüleme

HTTP metodu: GET

Adres:

http://localhost:3000/tasks/1

Birinci görevin bilgileri görüntülenir. Kullanılacak ID, oluşturulan görevin ID değerine göre değiştirilmelidir.

### Adım 4 - Görev Durumunu Güncelleme

HTTP metodu: PUT

Adres:

http://localhost:3000/tasks/1

İstek gövdesi:

```json
{
    "status": "completed"
}
```

Görev tamamlandı olarak güncellenir.

Beklenen sonuç: 200 OK

### Adım 5 - Tamamlanan Görevleri Görüntüleme

HTTP metodu: GET

Adres:

http://localhost:3000/tasks?status=completed

Yalnızca tamamlanan görevler listelenir.

### Adım 6 - Genel Raporu Görüntüleme

HTTP metodu: GET

Adres:

http://localhost:3000/reports/summary

Görevlerin genel durumu, tamamlanma oranı ve öncelik dağılımı görüntülenir.

### Adım 7 - Görev Silme

HTTP metodu: DELETE

Adres:

http://localhost:3000/tasks/1

Beklenen sonuç: 200 OK

Silinen görev tekrar sorgulandığında 404 Not Found yanıtı alınır.

## 6. Gelişmiş Özelliklerin Kullanımı

Aşağıdaki işlemlerin tamamı GET metodu ile gerçekleştirilir.

| Özellik | Endpoint |
|---|---|
| Tamamlanan görevler | /tasks?status=completed |
| Bekleyen görevler | /tasks?status=pending |
| Yüksek öncelikli görevler | /tasks?priority=high |
| Görev arama | /tasks/search?keyword=backend |
| Kullanıcı bazlı listeleme | /tasks/assignee/musa |
| Sayfalama | /tasks?page=1&limit=10 |
| Tarihe göre sıralama | /tasks?sort=createdAt |
| Tamamlanan görevler raporu | /reports/completed |
| Bekleyen görevler raporu | /reports/pending |
| Genel görev raporu | /reports/summary |

Bu endpointlerin başına http://localhost:3000 adresi eklenmelidir.

### Birden Fazla Özelliği Birlikte Kullanma

Filtreleme, sıralama ve sayfalama parametreleri aynı istekte kullanılabilir.

Örnek:

http://localhost:3000/tasks?priority=high&sort=createdAt&page=1&limit=10

Bu istek yüksek öncelikli görevleri oluşturulma tarihine göre sıralayarak ilk sayfada en fazla 10 görev döndürür.

## 7. API Entegrasyonu

TaskFlow API, JavaScript fetch fonksiyonu kullanılarak başka uygulamalara entegre edilebilir.

Aşağıdaki örnekler Node.js ortamında çalıştırılabilir.

### Görevleri Listeleme

```javascript
fetch("http://localhost:3000/tasks")
    .then(response => {
        if (!response.ok) {
            throw new Error("Request failed");
        }

        return response.json();
    })
    .then(data => console.log(data))
    .catch(error => console.error(error));
```

### Yeni Görev Oluşturma

```javascript
fetch("http://localhost:3000/tasks", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        title: "New Project Task",
        description: "Prepare project documentation",
        assignee: "Musa",
        priority: "medium"
    })
})
    .then(response => {
        if (!response.ok) {
            throw new Error("Request failed");
        }

        return response.json();
    })
    .then(data => console.log(data))
    .catch(error => console.error(error));
```

Bu örneklerin çalışması için TaskFlow sunucusunun açık olması gerekir. Farklı bir tarayıcı origin'i üzerinden entegrasyon yapılması durumunda ayrıca CORS yapılandırması gerekebilir.

## 8. Veri Giriş Kuralları

Yeni görev oluşturulurken aşağıdaki alanlar zorunludur:

- title
- description
- assignee
- priority

Öncelik değerleri:

- low
- medium
- high

Görev durumları:

- pending
- completed

Yeni görevlerin başlangıç durumu pending olarak belirlenir.

Eksik veya geçersiz bilgiler gönderildiğinde API, 400 Bad Request durum kodu ve açıklayıcı bir hata mesajı döndürür.

## 9. Sık Karşılaşılan Sorunlar

### Sunucuya Bağlanılamıyor

Sunucunun çalıştığını ve doğru port numarasının kullanıldığını kontrol edin.

```bash
node server.js
```

### 400 Bad Request

Gönderilen JSON verisini, zorunlu alanları ve geçerli alan değerlerini kontrol edin.

### 404 Not Found

Sorgulanan görevin ID numarasını ve görevin sistemde bulunup bulunmadığını kontrol edin.

### Kod Değişiklikleri Uygulanmıyor

Dosyayı kaydedin. Terminalde Ctrl + C ile sunucuyu durdurun ve yeniden başlatın:

```bash
node server.js
```

### Port Kullanımda

3000 numaralı portu kullanan başka bir sunucu bulunup bulunmadığını kontrol edin. Önceden başlatılmış TaskFlow sunucusunu kapatın.

### Görevler Kayboldu

TaskFlow görevleri geçici olarak sunucu belleğinde saklamaktadır. Sunucu kapatıldığında veya yeniden başlatıldığında görevlerin silinmesi normaldir.

## 10. Sunucuyu Durdurma

Sunucunun çalıştığı terminalde Ctrl + C tuşlarına basarak uygulamayı durdurabilirsiniz.

GitHub repository'sinin erişilebilir olması için yerel sunucunun sürekli açık kalmasına gerek yoktur.

## 11. İlgili Belgeler

- [Proje README](../README.md)
- [API Dokümantasyonu](api.md)
- [Test Dokümantasyonu](tests.md)
- [Proje Tanıtım Belgesi](../taskflow.pdf)
- [Postman Test Ekran Görüntüleri](../screenshots/)

## 12. Proje Repository

https://github.com/btolingblouord/taskflow
