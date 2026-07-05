// Butonların aktif olmasını sağlayan kod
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

// Listeleme fonksiyonu
function listeleVeriler() {
    fetch("http://localhost:8080/api/persons")
        .then(response => {
            if (!response.ok) throw new Error("Veriler alınamadı: " + response.status);
            return response.json();
        })
        .then(data => renderTable(data))
        .catch(error => {
            console.error("Hata:", error);
            document.getElementById("responseMessage").innerText = "Veriler alınırken hata oluştu!";
        });
}

// Tabloyu render et (Sil ve Detaylar butonlarıyla)
function renderTable(data) {
    const tableBody = document.getElementById("veriTablosu");
    tableBody.innerHTML = "";

    if (data.length === 0) {
        document.getElementById("responseMessage").innerText = "Hiç kayıt bulunamadı.";
        return;
    }

    data.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.surname}</td>
            <td>${item.phone}</td>
            <td>
                <button onclick="kisiSil(${item.id})" class="sil-btn">Sil</button>
                <button onclick='detayGoster(${JSON.stringify(item)})' class="detaylar">Detaylar</button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    document.getElementById("responseMessage").innerText = "Liste başarıyla yüklendi.";
}

// Detaylar butonu fonksiyonu
    function detayGoster(item) {
    const Detaylar = `
    Email: ${item.email} 
    District: ${item.district} 
    Identification Number: ${item.identificationNumber} 
    Leave Days Remaining: ${item.leaveDaysRemaining}
    `;
    alert(Detaylar); 
}


// Arama
function searchPerson() {
    const name = document.getElementById("searchPerson").value.trim();
    if (!name) {
        document.getElementById("responseMessage").innerText = "Lütfen bir isim giriniz.";
        return;
    }

    fetch(`http://localhost:8080/api/persons/search?name=${name}`)
        .then(response => {
            if (!response.ok) throw new Error("Arama başarısız: " + response.status);
            return response.json();
        })
        .then(data => {
            if (data.length === 0) {
                document.getElementById("responseMessage").innerText = `"${name}" adına sahip kişi bulunamadı.`;
                document.getElementById("veriTablosu").innerHTML = "";
            } else {
                renderTable(data);
            }
        })
        .catch(error => {
            console.error("Hata:", error);
            document.getElementById("responseMessage").innerText = "Arama sırasında hata oluştu!";
        });
}

// Silme
function kisiSil(id) {
    if (!confirm("Bu kişiyi silmek istediğinize emin misiniz?")) return;

    fetch(`http://localhost:8080/api/persons/${id}`, { method: "DELETE" })
        .then(response => {
            if (!response.ok) throw new Error("Silme işlemi başarısız: " + response.status);
            return response.text();
        })
        .then(message => {
            alert(message);
            listeleVeriler(); // Listeyi güncelle
        })
        .catch(error => {
            console.error("Hata:", error);
            alert("Silme sırasında hata oluştu!");
        });
}

// Sayfa geçişleri
function kisiekle() { window.location.href = "Employee.html"; }
function izinekle() { window.location.href = "leave-add.html"; }
function calisanlistele() { window.location.href = "leave-list.html"; }
