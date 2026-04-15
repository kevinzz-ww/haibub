// Data Pertanyaan Salting
const saltingQuestions = [
    "1. Kamu tahu gak bedanya kamu sama jarum jam? Kalau jam muterin angka, kalau kamu muterin pikiranku... 🙈",
    "2. Aku mau laporin kamu ke polisi! Soalnya kamu udah mencuri hatiku tanpa izin... 🚓💖",
    "3. Boleh pinjam flashdisk gak? Aku mau transfer hatiku ke kamu... 💻✨",
    "4. Coba tebak, di dunia ini ada 3 hal yang gak bisa dihitung: Bintang di langit, pasir di pantai, sama cintaku ke kamu... 🌌",
    "5. Katanya bidadari itu cuma mitos, tapi kok sekarang ada yang lagi baca tulisan ini ya? 👼"
];

// Data Pertanyaan Pacaran (5 basa basi, 2 merasuk)
const pacaranQuestions = [
    "1. Hai... lagi apa nih? Keliatannya asik banget bacanya... 👀",
    "2. Kalau weekend gini biasanya kamu suka jalan-jalan atau di rumah aja? 🏡",
    "3. Btw, dari kemarin aku kepikiran sesuatu nih... 🤔",
    "4. Kamu ngerasa gak sih kalau kita tuh makin lama makin nyambung? 🔗",
    "5. Kalau misalkan ada orang yang naksir berat sama kamu, kamu bakal ngapain? 😳",
    "6. Aku gatau sejak kapan, tapi aku ngerasa nyaman banget kalau bahas apapun sama kamu... 🥺",
    "7. Dan sejujurnya, orang yang naksir berat sama kamu itu... Aku. Kamu mau gak jadi pacarku? 💐"
];

// State
let saltingIndex = 0;
let pacaranIndex = 0;

// Referensi DOM
const pages = {
    home: document.getElementById('home-page'),
    salting: document.getElementById('salting-page'),
    pacaran: document.getElementById('pacaran-page'),
    result: document.getElementById('result-page')
};

function showPage(pageId) {
    Object.values(pages).forEach(page => {
        page.classList.remove('active');
        page.classList.remove('fade-in');
    });
    pages[pageId].classList.add('active');
    pages[pageId].classList.add('fade-in');
}

// --- LOGIKA TEST SALTING ---
function startSalting() {
    saltingIndex = 0;
    updateSaltingUI();
    showPage('salting');
}

function updateSaltingUI() {
    document.getElementById('salting-question').textContent = saltingQuestions[saltingIndex];
    const progress = ((saltingIndex) / saltingQuestions.length) * 100;
    document.getElementById('salting-progress').style.width = progress + '%';
}

function nextSalting() {
    saltingIndex++;
    if (saltingIndex < saltingQuestions.length) {
        updateSaltingUI();
    } else {
        showResult("Cieee Salting Yaaa! 😚💘", "Mukanya udah merah tuh, gak usah ngelak lagiii hihihi!");
    }
}

// --- LOGIKA TEST PACARAN ---
function startPacaran() {
    pacaranIndex = 0;
    updatePacaranUI();
    showPage('pacaran');
}

function updatePacaranUI() {
    document.getElementById('pacaran-question').textContent = pacaranQuestions[pacaranIndex];
    const progress = ((pacaranIndex) / pacaranQuestions.length) * 100;
    document.getElementById('pacaran-progress').style.width = progress + '%';

    const optionsContainer = document.getElementById('pacaran-options');
    optionsContainer.innerHTML = ''; // Bersihkan opsi sebelumnya
    
    // Jika masih di pertanyaan biasa
    if (pacaranIndex < pacaranQuestions.length - 1) {
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.textContent = 'Lanjut 👉';
        btn.onclick = nextPacaran;
        optionsContainer.appendChild(btn);
    } else {
        // Pertanyaan terakhir (nembak)
        const btnBeneran = document.createElement('button');
        btnBeneran.className = 'btn btn-primary bounce';
        btnBeneran.textContent = 'Mau! 😍';
        btnBeneran.onclick = () => showResult("YAYYY!! 🎉💖", "Akhirnya jadian! Jangan lupa traktir makan-makan yaa!");
        
        const btnGak = document.createElement('button');
        btnGak.id = 'btn-run';
        btnGak.className = 'btn btn-secondary btn-runaway';
        btnGak.textContent = 'Gak Mau 😜';
        btnGak.onmouseover = moveButton;
        btnGak.onclick = moveButton; // untuk di hape biar loncat pas di klik
        
        optionsContainer.style.flexDirection = 'row';
        optionsContainer.style.justifyContent = 'center';
        
        optionsContainer.appendChild(btnBeneran);
        optionsContainer.appendChild(btnGak);
    }
}

function nextPacaran() {
    pacaranIndex++;
    if (pacaranIndex < pacaranQuestions.length) {
        updatePacaranUI();
    }
}

function moveButton(e) {
    const btn = document.getElementById('btn-run');
    // Ambil ukuran window dan kurangi ukuran tombol biar gak keluar batas
    const maxX = window.innerWidth - btn.offsetWidth - 50;
    const maxY = window.innerHeight - btn.offsetHeight - 50;
    
    // Set posisi random
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    
    btn.style.position = 'fixed';
    btn.style.left = randomX + 'px';
    btn.style.top = randomY + 'px';
}

// --- LOGIKA HASIL & UMUM ---
function showResult(title, desc) {
    document.getElementById('result-title').textContent = title;
    document.getElementById('result-desc').textContent = desc;
    showPage('result');
    spawnManyEmojis();
}

function goHome() {
    showPage('home');
}

// --- LOGIKA EMOJI LOVE BETERBANGAN ---
document.addEventListener('click', (e) => {
    // Abaikan jika yang diklik adalah tombol lari
    if (e.target.id === 'btn-run') return;
    spawnEmoji(e.clientX, e.clientY);
});

function spawnEmoji(x, y) {
    const emojis = ['💖', '💕', '💘', '😍', '✨', '🥰'];
    const emojiStr = emojis[Math.floor(Math.random() * emojis.length)];
    
    const emoji = document.createElement('div');
    emoji.className = 'floating-emoji';
    emoji.textContent = emojiStr;
    emoji.style.left = (x - 15) + 'px'; // tengahin sedikit
    emoji.style.top = (y - 15) + 'px';
    
    document.getElementById('emoji-container').appendChild(emoji);
    
    // Hapus element setelah animasi selesai (2 detik)
    setTimeout(() => {
        emoji.remove();
    }, 2000);
}

function spawnManyEmojis() {
    for(let i=0; i<30; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            spawnEmoji(x, y);
        }, i * 100);
    }
}
