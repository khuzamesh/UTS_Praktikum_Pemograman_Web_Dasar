const daftarReferensi = [
    { nama: "Kaos Premium", harga: 150000 },
    { nama: "Jaket Denim", harga: 350000 },
    { nama: "Celana Chino", harga: 250000 },
    { nama: "Hoodie Zipper", harga: 275000 },
    { nama: "Kemeja Flanel", harga: 185000 },
    { nama: "Sepatu Sneakers", harga: 420000 },
    { nama: "Topeng Dream", harga: 596000 },
    { nama: "Tas Ransel", harga: 299000 }
];

let products = [
    { id: 1, nama: "Kaos Premium", harga: 150000 },
    { id: 2, nama: "Celana Chino", harga: 250000 },
    { id: 3, nama: "Topeng Dream", harga: 596000 },
    { id: 4, nama: "Tas Ransel", harga: 299000 }
];

const productGrid = document.getElementById('productGrid');

function renderProducts() {
    if (!productGrid) return;
    productGrid.innerHTML = "";

    if (products.length === 0) {
        productGrid.innerHTML = "<p>Tidak ada produk tersedia di wishlist.</p>";
        return;
    }

    products.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'product-card wishlist-card';
        
        card.innerHTML = `
            <h3>${item.nama}</h3>
            <p class="price">Rp ${item.harga.toLocaleString('id-ID')}</p>
            <button class="btn-hapus" onclick="deleteProduct(${item.id})">Hapus</button>
        `;
        
        productGrid.appendChild(card);
    });
}

function addRandomProduct() {
    const produkAcak = daftarReferensi[Math.floor(Math.random() * daftarReferensi.length)];
    
    const itemBaru = {
        id: Date.now(),
        nama: produkAcak.nama,
        harga: produkAcak.harga
    };

    products.push(itemBaru);
    renderProducts();
}

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    renderProducts();
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    const btnTambah = document.getElementById('btnTambah');
    if (btnTambah) {
        btnTambah.addEventListener('click', addRandomProduct);
    }
});

const purchaseForm = document.getElementById('purchaseForm');

purchaseForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    let is_valid = true;

    document.querySelectorAll('.error-msg').forEach(el => el.innerText = "");

    const nama = document.getElementById('nama');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const productselect = document.getElementById('productselect');
    const amount = document.getElementById('amount');

    if (nama.value.trim() === "") {
        document.getElementById('error-nama').innerText = "Nama wajib diisi!";
        is_valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        document.getElementById('error-email').innerText = "Format email tidak valid!";
        is_valid = false;
    }
    
    if (password.value.trim() === "") {
        document.getElementById('error-password').innerText = "Password wajib diisi!";
        is_valid = false;
    } else if (password.value.length < 6) {
        document.getElementById('error-password').innerText = "Password minimal 6 karakter!";
        is_valid = false;
    }

    if (productselect.value.trim() === "") {
        document.getElementById('error-product').innerText = "Silakan pilih produk";
        is_valid = false;
    }

    if (amount.value === "") {
        document.getElementById('error-jumlah').innerText = "Jumlah harus minimal 1";
        is_valid = false;
    }

    if (is_valid) {
        alert("Terima kasih! Pesanan " + nama.value + " sedang diproses.");
        purchaseForm.reset();
    }
});

window.onload = tampilkanKatalog;

function moveSlide(direction) {
    const slider = document.getElementById('slider');
    const scrollAmount = 320;

    if (direction === 1) {
        slider.scrollLeft += scrollAmount;
    } else {
        slider.scrollLeft -= scrollAmount;
    }
}