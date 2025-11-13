# 🧱 Breakout - Brick Breaker Game

Game klasik Breakout/Brick Breaker yang dibangun dengan HTML5 Canvas API. Hancurkan semua balok dengan bola pantul dan raih skor tertinggi!

![Game Screenshot](https://img.shields.io/badge/Game-Breakout-blue)
![HTML5](https://img.shields.io/badge/HTML5-Canvas-orange)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![Mobile](https://img.shields.io/badge/Mobile-Friendly-green)

## ✨ Fitur Utama

### 🎮 Gameplay
- **Animasi smooth** menggunakan Canvas API dan requestAnimationFrame
- **Sistem level** yang semakin menantang
- **3 lives** untuk setiap permainan
- **Sistem scoring** berdasarkan posisi brick
- **Particle effects** saat brick hancur
- **Sound effects** menggunakan Web Audio API

### 📱 Mobile-Friendly
- **Touch controls** - sentuh dan geser paddle
- **Responsive design** - otomatis menyesuaikan ukuran layar
- **Landscape mode support** - bermain dalam mode landscape
- **Touch events** yang smooth dan responsif

### 💾 Persistensi Data
- **localStorage** untuk menyimpan high score
- High score tetap tersimpan meskipun browser ditutup
- Notifikasi saat mencapai high score baru

### 🎨 Design
- **Gradient backgrounds** yang menarik
- **Smooth animations** CSS untuk UI
- **Responsive UI** untuk semua ukuran layar
- **Modern glass-morphism** design

## 🎯 Cara Bermain

### Desktop
- **Mouse**: Gerakkan mouse untuk mengontrol paddle
- **Keyboard**: Gunakan tombol Arrow Left/Right
- **Pause**: Tekan ESC atau P untuk pause

### Mobile
- **Touch**: Sentuh dan geser layar untuk menggerakkan paddle
- **Tap**: Ketuk tombol kontrol untuk pause/resume

### Objective
1. Hancurkan semua brick dengan memantulkan bola
2. Jangan biarkan bola jatuh ke bawah
3. Selesaikan level untuk melanjutkan ke level berikutnya
4. Raih skor setinggi mungkin!

## 🛠️ Teknologi yang Digunakan

### HTML5 Canvas API
```javascript
// Smooth animation menggunakan requestAnimationFrame
function gameLoop() {
    if (gameState.running && !gameState.paused) {
        movePaddle();
        moveBall();
        collisionDetection();
        draw();
    }
    requestAnimationFrame(gameLoop);
}
```

### CSS Animations
```css
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideIn {
    from {
        transform: translateY(-50px);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}
```

### localStorage untuk High Score
```javascript
function saveHighScore() {
    localStorage.setItem('breakoutHighScore', highScore.toString());
}

function loadHighScore() {
    const saved = localStorage.getItem('breakoutHighScore');
    if (saved) {
        highScore = parseInt(saved);
    }
}
```

### Touch Events
```javascript
canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const touchX = (e.touches[0].clientX - rect.left) * scaleX;

    paddle.x = touchX - paddle.width / 2;
}, { passive: false });
```

## 📂 Struktur File

```
game-brick-bracker/
├── index.html          # Main HTML file
├── style.css           # Styling dan responsive design
├── game.js             # Game logic dan Canvas API
├── LICENSE             # License file
└── README.md           # Dokumentasi
```

## 🚀 Cara Menjalankan

1. Clone repository ini:
```bash
git clone https://github.com/rochiyat-bit/game-brick-bracker.git
```

2. Buka file `index.html` di browser:
```bash
cd game-brick-bracker
open index.html  # Mac
start index.html # Windows
xdg-open index.html # Linux
```

Atau gunakan live server jika menggunakan VS Code.

## 🎮 Kontrol Game

| Kontrol | Desktop | Mobile |
|---------|---------|--------|
| Gerakkan Paddle | Mouse / Arrow Keys | Touch & Drag |
| Pause | ESC / P / Button | Button |
| Resume | ESC / P / Button | Button |
| Mute Sound | Button | Button |

## 📱 Responsive Breakpoints

- **Desktop**: > 800px
- **Tablet**: 600px - 800px
- **Mobile**: < 600px
- **Small Mobile**: < 480px
- **Landscape**: Height < 600px

## 🎨 Fitur Visual

- Gradient backgrounds untuk visual yang menarik
- Shadow effects pada paddle dan ball
- Particle system untuk efek hancurnya brick
- Smooth animations menggunakan CSS
- Glass-morphism UI design

## 🔊 Sound Effects

Game ini menggunakan Web Audio API untuk menghasilkan sound effects:
- Brick hit sound
- Paddle hit sound
- Wall bounce sound
- Ball lost sound
- Level complete sound
- Game over sound

## 🏆 Sistem Scoring

- Brick di baris atas: **50 points**
- Brick di baris tengah: **30 points**
- Brick di baris bawah: **10 points**
- Level complete: **Bonus points**

## 🌟 Fitur Tambahan

- **Progressive difficulty**: Kecepatan bola meningkat setiap level
- **Dynamic ball angle**: Sudut pantulan tergantung posisi hit di paddle
- **Visual feedback**: Particle effects dan animations
- **Pause system**: Pause game kapan saja
- **Sound toggle**: Matikan/nyalakan sound

## 🔧 Customization

Anda bisa mengcustomize game dengan mengubah variabel di `game.js`:

```javascript
// Ubah kecepatan bola
ball.speed = 4;

// Ubah jumlah lives
lives = 3;

// Ubah ukuran paddle
paddle.width = 100;

// Ubah jumlah bricks
brickRowCount = 5;
brickColumnCount = 8;
```

## 📝 Tips Bermain

1. **Kontrol sudut pantulan**: Hit ball di tepi paddle untuk sudut lebih tajam
2. **Perhatikan kecepatan**: Ball semakin cepat setiap level
3. **Target brick atas**: Brick di atas memberikan poin lebih banyak
4. **Gunakan tepi**: Manfaatkan pantulan dinding untuk jangkauan lebih luas

## 🤝 Contributing

Kontribusi sangat diterima! Silakan:
1. Fork repository
2. Buat branch baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👨‍💻 Developer

Dibuat dengan ❤️ menggunakan HTML5 Canvas API

## 🙏 Acknowledgments

- Inspired by classic Breakout game
- Built with modern web technologies
- Designed for all devices

---

**Selamat bermain! 🎮**
