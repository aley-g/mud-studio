/**
 * Mud Studio - Form Validation and Handling Script
 * Prepared in accordance with Guidelines Article 15 and 10.
 */

// Sayfa tamamen yüklendiğinde çalışacak kod bloğu
document.addEventListener('DOMContentLoaded', function() {
    
    // HTML elemanlarını seçiyoruz
    const contactForm = document.getElementById('contactForm');
    const successAlert = document.getElementById('formSuccess');

    // Eğer sayfada iletişim formu varsa dinlemeye başla
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            
            // 1. Formun varsayılan gönderimini (sayfa yenilemeyi) engelle
            event.preventDefault();
            event.stopPropagation();

            // 2. Formun geçerliliğini kontrol et (HTML5 Validation API)
            if (contactForm.checkValidity()) {
                // Form geçerliyse özel fonksiyonumuzu çağır (Madde 15)
                processFormSubmission();
            } else {
                // Form geçerli değilse hataları göster (Bootstrap class'ı ekle)
                contactForm.classList.add('was-validated');
            }
        });
    }

    /**
     * Custom Function: Çalıştığında formu resetler ve başarı mesajı verir.
     * Madde 15 gereksinimini karşılar.
     */
    function processFormSubmission() {
        // Kullanıcının ismini al (Kişiselleştirilmiş mesaj için)
        const nameInput = document.getElementById('name');
        const userName = nameInput.value;

        // Konsola bilgi bas (Geliştirici kontrolü için)
        console.log(`Form submitted by: ${userName}`);

        // Başarı mesajını İNGİLİZCE olarak güncelle
        successAlert.innerHTML = `
            <i class="fas fa-check-circle me-2"></i>
            <div>
                <strong>Great!</strong> Thanks ${userName}, your message has been sent to Mud Studio. 
                We will get back to you shortly.
            </div>
        `;

        // Mesaj kutusunu görünür yap ('d-none' class'ını kaldır)
        successAlert.classList.remove('d-none');
        successAlert.classList.add('d-flex'); // İkon ve yazıyı hizalamak için

        // Formu temizle ve validasyon stilini kaldır
        contactForm.reset();
        contactForm.classList.remove('was-validated');

        // 5 saniye sonra başarı mesajını otomatik gizle
        setTimeout(function() {
            successAlert.classList.add('d-none');
            successAlert.classList.remove('d-flex');
        }, 5000);
    }
});