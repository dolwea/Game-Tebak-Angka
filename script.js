// Variabel Global
let targetNumber;
let minRange;
let maxRange;
let score = 0;

// Ambil elemen dari DOM
const startRangeInput = document.getElementById('startRange');
const endRangeInput = document.getElementById('endRange');
const startGameBtn = document.getElementById('startGameBtn');
const sectionGame = document.querySelector('.section-game');
const sectionInput = document.querySelector('.section-input');

const minDisplay = document.getElementById('minDisplay');
const maxDisplay = document.getElementById('maxDisplay');
const guessInput = document.getElementById('guessInput');
const checkGuessBtn = document.getElementById('checkGuessBtn');
const messageDisplay = document.getElementById('message');
const scoreDisplay = document.getElementById('scoreDisplay');
const resetGameBtn = document.getElementById('resetGameBtn');

// --- FUNGSI UTAMA ---

// 1. Menghasilkan Angka Acak
function generateRandomNumber(min, max) {
    // Pastikan min dan max adalah angka dan min <= max
    if (min > max) {
        [min, max] = [max, min]; // Tukar jika terbalik
    }
    // Rumus: Math.floor(Math.random() * (max - min + 1)) + min;
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 2. Memulai Permainan
function startGame() {
    minRange = parseInt(startRangeInput.value);
    maxRange = parseInt(endRangeInput.value);
    
    // Validasi input
    if (isNaN(minRange) || isNaN(maxRange) || minRange >= maxRange) {
        alert("Mohon masukkan Angka Awal dan Akhir yang valid, dan pastikan Angka Akhir lebih besar dari Angka Awal.");
        return;
    }

    // Reset dan atur
    score = 0;
    scoreDisplay.textContent = score;
    targetNumber = generateRandomNumber(minRange, maxRange);
    
    // Tampilkan rentang di layar
    minDisplay.textContent = minRange;
    maxDisplay.textContent = maxRange;
    messageDisplay.textContent = "Silakan masukkan tebakanmu!";
    
    // Aktifkan area permainan
    sectionInput.style.display = 'none';
    sectionGame.style.display = 'block';
    guessInput.value = ''; // Kosongkan input
    guessInput.disabled = false;
    checkGuessBtn.disabled = false;
    resetGameBtn.textContent = "Mulai Ulang"; // Pastikan teksnya benar
    console.log("Angka Rahasia (debug):", targetNumber); // Untuk debugging
}

// 3. Memeriksa Tebakan Pengguna
function checkGuess() {
    const userGuess = parseInt(guessInput.value);

    // Validasi tebakan
    if (isNaN(userGuess) || userGuess < minRange || userGuess > maxRange) {
        messageDisplay.textContent = `Tebakan harus berupa angka antara ${minRange} dan ${maxRange}!`;
        messageDisplay.style.color = '#ffc107'; // Kuning
        return;
    }
    
    // Logika Tebakan
    if (userGuess === targetNumber) {
        // Tepat!
        score += 100; // Tambah skor
        scoreDisplay.textContent = score;
        messageDisplay.textContent = `🎉 SELAMAT! Kamu berhasil menebak angka ${targetNumber} dengan benar! Skor kamu bertambah 100!`;
        messageDisplay.style.color = '#28a745'; // Hijau
        
        // Nonaktifkan input dan tombol cek
        guessInput.disabled = true;
        checkGuessBtn.disabled = true;
        resetGameBtn.textContent = "Lanjut ke Ronde Baru"; // Ganti teks untuk ronde baru

    } else if (userGuess < targetNumber) {
        // Terlalu rendah
        messageDisplay.textContent = "Terlalu Rendah! Coba lagi.";
        messageDisplay.style.color = '#dc3545'; // Merah
        score = Math.max(0, score - 5); // Kurangi skor, minimal 0
    } else {
        // Terlalu tinggi
        messageDisplay.textContent = "Terlalu Tinggi! Coba lagi.";
        messageDisplay.style.color = '#dc3545'; // Merah
        score = Math.max(0, score - 5); // Kurangi skor, minimal 0
    }

    scoreDisplay.textContent = score;
    guessInput.value = ''; // Bersihkan input setelah tebak
}

// 4. Reset Permainan (Mulai Ulang atau Ronde Baru)
function resetGame() {
    // Jika tombolnya "Lanjut ke Ronde Baru", jangan reset skor
    if (resetGameBtn.textContent === "Lanjut ke Ronde Baru") {
        startGame(); // Mulai ronde baru dengan skor yang sama
        return;
    }
    
    // Kembali ke awal
    sectionInput.style.display = 'block';
    sectionGame.style.display = 'none';
    
    // Reset Skor
    score = 0;
    scoreDisplay.textContent = score;
    messageDisplay.textContent = '';
    
    // Atur ulang tombol reset
    resetGameBtn.textContent = "Mulai Ulang";
}

// --- Event Listeners ---
startGameBtn.addEventListener('click', startGame);
checkGuessBtn.addEventListener('click', checkGuess);
resetGameBtn.addEventListener('click', resetGame);

// Juga cek tebakan jika user menekan 'Enter' di input
guessInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !checkGuessBtn.disabled) {
        checkGuess();
    }
});

// Inisialisasi tampilan awal
sectionGame.style.display = 'none';