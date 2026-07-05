function kisiekle() { window.location.href = "Employee.html"; }
function izinekle() { window.location.href = "leave-add.html"; }
function calisanlistele() { window.location.href = "leave-list.html"; }



document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split("/").pop().toLowerCase();
    const buttons = document.querySelectorAll(".kisiekle, .izinekle, .liste");

    buttons.forEach(btn => {
        const target = btn.getAttribute("data-target")?.toLowerCase();
        if (target === currentPage) {
            btn.classList.add("active");
        }
    });
});

// İzin formu onaylama işlemi
document.addEventListener("DOMContentLoaded", () => {
    const izinForm = document.getElementById("izinForm");

    if (izinForm) {
        izinForm.addEventListener("submit", async function (e) {
            e.preventDefault();

            const form = e.target;
            // HTML'de name="email" yaptığımız için buradan da "email" olarak çekiyoruz
            const email = form.email.value.trim(); 
            const usedDays = parseInt(form.izinGunSayisi.value);

            if (!email || isNaN(usedDays)) {
                alert("Lütfen geçerli e-posta ve izin günü giriniz.");
                return;
            }

            try {
                // E-posta ile kişiyi veritabanından çek
                const response = await fetch("http://localhost:8080/api/persons");
                const persons = await response.json();
                const person = persons.find(p => p.email === email);

                if (!person) {
                    alert("Bu e-posta ile eşleşen bir çalışan bulunamadı.");
                    return;
                }

                const id = person.id;

                // PUT isteği göndererek izin gününü düşür(günceller)
                const putResponse = await fetch(`http://localhost:8080/api/persons/${id}/izin-kullan`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ usedDays: usedDays })
                });

                const mesaj = await putResponse.text();

                if (!putResponse.ok) {
                    alert("Hata: " + mesaj);
                } else {
                    alert("✅ " + mesaj);
                    form.reset(); // Formu tertemiz yap
                }

            } catch (error) {
                console.error("Hata:", error);
                alert("İşlem sırasında beklenmedik bir hata oluştu.");
            }
        });
    }
});