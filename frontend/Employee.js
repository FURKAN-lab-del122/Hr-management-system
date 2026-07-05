document.addEventListener('DOMContentLoaded', () => {
  // Form gönderme işlemi
  document.getElementById('personForm')?.addEventListener('submit', async function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch('http://localhost:8080/api/persons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const resultBox = document.getElementById('responseMessage');
      
      if (response.ok) {
        resultBox.textContent = "Tebrikler! Kayıt başarıyla eklendi!!";
        resultBox.className = "success";
        this.reset();
      } else {
        resultBox.textContent = "Kayıt sırasında bir hata oluştu!!";
        resultBox.className = "error";
      }

    } catch (error) {
      console.error("İstek hatası:", error);
      document.getElementById('responseMessage').textContent = "Sunucuya bağlanılamadı!!";
    }
  });

  // --- Aktif buton kodu ---
  const currentPage = window.location.pathname.split("/").pop().toLowerCase(); 
  const buttons = document.querySelectorAll(".kisiekle, .izinekle, .liste");

  buttons.forEach(btn => {
    const target = btn.getAttribute("data-target")?.toLowerCase(); 
    if (target === currentPage || (currentPage === "" && target === "employee.html")) {
      btn.classList.add("active"); 
    }
  });
});

// Sayfa geçiş fonksiyonları
function izinekle() {
  window.location.href = "leave-add.html";
}

function kisiekle() {
  window.location.href = "Employee.html";
}

function calisanlistele() {
  window.location.href = "leave-list.html";
}
