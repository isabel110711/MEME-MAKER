document.addEventListener('DOMContentLoaded', () => {
    const uploadButton = document.getElementById('upload-button');
    const imageUpload = document.getElementById('image-upload');
    const addTextButton = document.getElementById('add-text-button');
    const doneButton = document.getElementById('done-button');
    const topTextInput = document.getElementById('top-text-input');
    const bottomTextInput = document.getElementById('bottom-text-input');
    const memeCanvas = document.getElementById('meme-canvas');
    const placeholderText = document.getElementById('placeholder-text');
    
    // Dapatkan konteks 2D dari canvas
    const ctx = memeCanvas.getContext('2d');
    
    let uploadedImage = null; // Variabel untuk menyimpan objek Image

    // --- Fungsi Utama untuk Menggambar Meme ---
    function drawMeme() {
        if (!uploadedImage) return;

        // 1. Atur Ukuran Canvas
        // Atur lebar dan tinggi canvas sesuai dengan gambar yang diunggah
        memeCanvas.width = uploadedImage.naturalWidth;
        memeCanvas.height = uploadedImage.naturalHeight;

        // 2. Gambar Gambar
        ctx.clearRect(0, 0, memeCanvas.width, memeCanvas.height); // Bersihkan canvas
        ctx.drawImage(uploadedImage, 0, 0, memeCanvas.width, memeCanvas.height);

        // 3. Siapkan Gaya Teks
        ctx.strokeStyle = 'black'; // Outline teks
        ctx.lineWidth = 4;
        ctx.fillStyle = 'white'; // Warna teks
        ctx.textAlign = 'center';
        
        // Ukuran font yang responsif (misalnya, 10% dari tinggi gambar)
        const fontSize = memeCanvas.height * 0.10; 
        ctx.font = `bolder ${fontSize}px Impact, sans-serif`;

        // 4. Tambahkan Teks Atas
        const topText = topTextInput.value.toUpperCase();
        if (topText) {
            const x = memeCanvas.width / 2;
            const y = fontSize + (memeCanvas.height * 0.02); // Sedikit margin dari atas
            
            // Draw Outline
            ctx.strokeText(topText, x, y);
            // Draw Teks
            ctx.fillText(topText, x, y);
        }

        // 5. Tambahkan Teks Bawah
        const bottomText = bottomTextInput.value.toUpperCase();
        if (bottomText) {
            const x = memeCanvas.width / 2;
            const y = memeCanvas.height - (memeCanvas.height * 0.02); // Sedikit margin dari bawah
            
            // Draw Outline
            ctx.strokeText(bottomText, x, y);
            // Draw Teks
            ctx.fillText(bottomText, x, y);
        }
    }

    // --- Event Listener untuk Unggah Gambar ---
    uploadButton.addEventListener('click', () => {
        imageUpload.click(); // Memicu klik input file
    });

    imageUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                uploadedImage = new Image();
                uploadedImage.onload = () => {
                    placeholderText.style.display = 'none';
                    memeCanvas.style.display = 'block';
                    
                    // Gambar meme pertama kali dengan gambar yang baru diunggah
                    drawMeme(); 

                    // Aktifkan tombol dan input
                    addTextButton.disabled = false;
                    doneButton.disabled = false;
                    uploadButton.textContent = 'Ganti Gambar'; // Ubah teks tombol
                };
                uploadedImage.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // --- Event Listener untuk Tombol Tambah Teks ---
    addTextButton.addEventListener('click', () => {
        // Aktifkan input teks
        topTextInput.disabled = false;
        bottomTextInput.disabled = false;
        
        // Fokuskan ke input pertama
        topTextInput.focus();
        
        // Tombol ini tidak lagi perlu diklik, jadi bisa dinonaktifkan/disembunyikan
        addTextButton.disabled = true;
    });

    // --- Event Listener untuk Input Teks (Real-time update) ---
    // Gambar ulang meme setiap kali teks berubah
    topTextInput.addEventListener('input', drawMeme);
    bottomTextInput.addEventListener('input', drawMeme);

    // --- Event Listener untuk Tombol Selesai & Unduh ---
    doneButton.addEventListener('click', () => {
        if (uploadedImage) {
            // Konversi konten canvas menjadi URL data gambar (PNG)
            const imageURL = memeCanvas.toDataURL('image/png');
            
            // Buat elemen <a> sementara untuk mengunduh gambar
            const link = document.createElement('a');
            link.href = imageURL;
            link.download = 'meme-maker-hasil.png'; // Nama file
            
            // Klik link secara otomatis untuk memicu unduhan
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            alert('Silakan unggah gambar terlebih dahulu!');
        }
    });
});