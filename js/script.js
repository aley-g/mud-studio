/**
 * Mud Studio - Main JavaScript File
 * Includes: Contact Form Simulation & Search Bar Functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================================
    // 1. BÖLÜM: İLETİŞİM FORMU (SİMÜLASYON)
    // ============================================================
    const contactForm = document.getElementById('contactForm');
    const successAlert = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            
            // Sayfanın yenilenmesini engelle
            event.preventDefault();
            event.stopPropagation();

            if (contactForm.checkValidity()) {
                // --- FORM GEÇERLİ İSE ---
                
                // 1. Butonu "Gönderiliyor..." yap
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerText;
                submitBtn.disabled = true;
                submitBtn.innerText = "SENDING...";

                // 2. Kullanıcı adını al
                const nameInput = document.getElementById('name');
                const userName = nameInput.value;

                // 3. 1.5 saniye bekle (Gerçekçi olsun diye)
                setTimeout(function() {
                    
                    // Başarı Mesajını Göster
                    if(successAlert) {
                        successAlert.innerHTML = `
                            <div class="d-flex align-items-center">
                                <i class="fas fa-check-circle me-2"></i>
                                <div><strong>Great!</strong> Thanks ${userName}, your message has been sent.</div>
                            </div>`;
                        
                        successAlert.classList.remove('d-none');
                        successAlert.classList.add('d-flex');
                        
                        // 5 saniye sonra mesajı gizle
                        setTimeout(() => {
                            successAlert.classList.add('d-none');
                            successAlert.classList.remove('d-flex');
                        }, 5000);
                    } else {
                        // Eğer HTML'de alert kutusu yoksa basit uyarı ver
                        alert(`Thanks ${userName}, your message has been sent!`);
                    }

                    // Formu temizle ve butonu düzelt
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalBtnText;

                }, 1500); // 1.5 saniye bekleme süresi

            } else {
                // --- FORM GEÇERSİZ İSE ---
                // Kırmızı hataları göster
                contactForm.classList.add('was-validated');
            }
        });
    }


    // ============================================================
    // 2. BÖLÜM: ARAMA ÇUBUĞU (SEARCH BAR)
    // ============================================================
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');

    if (searchForm && searchInput) {
        
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Sayfa yenilenmesini engelle
            
            // Metni al, küçült, temizle
            const query = searchInput.value.toLowerCase().trim();

            console.log("Searching for:", query);

            // --- YÖNLENDİRME KURALLARI ---

            // 1. WORKSHOPS
            if (query.includes('price') || query.includes('cost') || query.includes('money') || 
                query.includes('pay') || query.includes('workshop') || query.includes('course') || 
                query.includes('class') || query.includes('lesson') || query.includes('schedule') || 
                query.includes('calendar') || query.includes('daily') || query.includes('monthly')) {
                
                window.location.href = 'workshops.html';
            }
            
            // 2. ABOUT
            else if (query.includes('about') || query.includes('team') || query.includes('story') || 
                     query.includes('history') || query.includes('teacher') || query.includes('instructor') || 
                     query.includes('artist') || query.includes('who') || query.includes('zeynep') || 
                     query.includes('caner') || query.includes('elif')) {
                
                window.location.href = 'about.html';
            }
            
            // 3. CONTACT
            else if (query.includes('contact') || query.includes('mail') || query.includes('email') || 
                     query.includes('phone') || query.includes('call') || query.includes('map') || 
                     query.includes('address') || query.includes('location') || query.includes('where') || 
                     query.includes('visit') || query.includes('message')) {
                
                window.location.href = 'contact.html';
            }
            
            // 4. HOME
            else if (query.includes('home') || query.includes('mud') || query.includes('studio') || 
                     query.includes('main') || query.includes('ceramic') || query.includes('pottery') || 
                     query.includes('clay')) {
                
                window.location.href = 'index.html';
            }
            
            // 5. BULUNAMADI
            else {
                alert("No results found for: '" + query + "'\n\nTry searching for:\n- 'price'\n- 'team'\n- 'location'");
            }
        });
    }
});