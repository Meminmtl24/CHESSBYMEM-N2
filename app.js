// Quiz Uygulaması Ana Mantığı (Chess Mind Engine)

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elementleri
    const welcomeScreen = document.getElementById('welcomeScreen');
    const quizScreen = document.getElementById('quizScreen');
    const resultScreen = document.getElementById('resultScreen');
    
    const startBtn = document.getElementById('startBtn');
    const prevBtn = document.getElementById('prevBtn');
    const restartBtn = document.getElementById('restartBtn');
    const shareBtn = document.getElementById('shareBtn');
    const soundToggle = document.getElementById('soundToggle');
    const toast = document.getElementById('toast');

    const questionCategory = document.getElementById('questionCategory');
    const questionTracker = document.getElementById('questionTracker');
    const progressBar = document.getElementById('progressBar');
    const questionTitle = document.getElementById('questionTitle');
    const questionText = document.getElementById('questionText');
    const optionsContainer = document.getElementById('optionsContainer');

    // Sonuç Ekranı Elementleri
    const matchPercentage = document.getElementById('matchPercentage');
    const playerAvatar = document.getElementById('playerAvatar');
    const playerArchetype = document.getElementById('playerArchetype');
    const playerName = document.getElementById('playerName');
    const playerEra = document.getElementById('playerEra');
    const playerTitle = document.getElementById('playerTitle');
    const playerQuote = document.getElementById('playerQuote');
    const playerDescription = document.getElementById('playerDescription');
    const playerFamousGame = document.getElementById('playerFamousGame');
    const traitsGrid = document.getElementById('traitsGrid');

    // Uygulama Durumu (State)
    let currentQuestionIndex = 0;
    let userAnswers = new Array(QUESTIONS.length).fill(null);
    let soundEnabled = true;

    // Web Audio API Ses Efekti Oluşturucu
    function playAudioTone(freq, type = 'sine', duration = 0.1) {
        if (!soundEnabled) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch (e) {
            console.log('Audio not allowed yet');
        }
    }

    function playClickSound() {
        playAudioTone(520, 'sine', 0.08);
    }

    function playSuccessSound() {
        if (!soundEnabled) return;
        setTimeout(() => playAudioTone(440, 'triangle', 0.15), 0);
        setTimeout(() => playAudioTone(554, 'triangle', 0.15), 120);
        setTimeout(() => playAudioTone(659, 'triangle', 0.3), 240);
    }

    // Ses Toggle Etkileşimi
    soundToggle.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        const icon = soundToggle.querySelector('i');
        if (soundEnabled) {
            icon.className = 'fa-solid fa-volume-high';
            soundToggle.style.color = 'var(--primary-gold)';
            playClickSound();
        } else {
            icon.className = 'fa-solid fa-volume-xmark';
            soundToggle.style.color = 'var(--text-muted)';
        }
    });

    // Testi Başlat
    startBtn.addEventListener('click', () => {
        playClickSound();
        switchScreen(welcomeScreen, quizScreen);
        renderQuestion(0);
    });

    // Ekran Değiştirici Animasyonlu
    function switchScreen(fromScreen, toScreen) {
        fromScreen.classList.remove('active');
        setTimeout(() => {
            toScreen.classList.add('active');
        }, 150);
    }

    // Soruyu Arayüze Bas
    function renderQuestion(index) {
        currentQuestionIndex = index;
        const q = QUESTIONS[index];

        // İlerleme ve Rozetler
        questionCategory.textContent = q.category;
        questionTracker.textContent = `Soru ${index + 1} / ${QUESTIONS.length}`;
        const progressPct = ((index + 1) / QUESTIONS.length) * 100;
        progressBar.style.width = `${progressPct}%`;

        // Başlık & Metin
        questionTitle.textContent = q.title;
        questionText.textContent = q.question;

        // Navigasyon Butonları
        prevBtn.disabled = index === 0;

        // Seçenekleri Oluştur
        optionsContainer.innerHTML = '';
        const optionLabels = ['A', 'B', 'C', 'D'];

        q.options.forEach((opt, optIdx) => {
            const card = document.createElement('div');
            card.className = 'option-card';
            if (userAnswers[index] === optIdx) {
                card.classList.add('selected');
            }

            card.innerHTML = `
                <div class="option-badge">${optionLabels[optIdx]}</div>
                <div class="option-text">${opt.text}</div>
            `;

            card.addEventListener('click', () => handleOptionSelect(optIdx));
            optionsContainer.appendChild(card);
        });
    }

    // Seçenek Seçildiğinde
    function handleOptionSelect(optIndex) {
        playClickSound();
        userAnswers[currentQuestionIndex] = optIndex;

        // Görsel Seçim Vurgusu
        const cards = optionsContainer.querySelectorAll('.option-card');
        cards.forEach((c, idx) => {
            if (idx === optIndex) {
                c.classList.add('selected');
            } else {
                c.classList.remove('selected');
            }
        });

        // 300ms Bekleyip Sonraki Soruya Geç Veya Testi Bitir
        setTimeout(() => {
            if (currentQuestionIndex < QUESTIONS.length - 1) {
                renderQuestion(currentQuestionIndex + 1);
            } else {
                calculateResult();
            }
        }, 320);
    }

    // Önceki Soru Butonu
    prevBtn.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            playClickSound();
            renderQuestion(currentQuestionIndex - 1);
        }
    });

    // EŞLEŞME ALGORİTMASI VE SONUÇ HESAPLAMA
    function calculateResult() {
        // 1. Kullanıcı Puanlarını Hesapla
        const userTotals = { aggression: 0, tactics: 0, positional: 0, defense: 0, endgame: 0, intuition: 0 };
        const maxPotentials = { aggression: 0, tactics: 0, positional: 0, defense: 0, endgame: 0, intuition: 0 };

        QUESTIONS.forEach((q, qIdx) => {
            const selectedOptIdx = userAnswers[qIdx];
            const selectedOpt = q.options[selectedOptIdx];

            // Seçilen şıkkın ağırlıklarını ekle
            for (let trait in selectedOpt.weights) {
                userTotals[trait] += selectedOpt.weights[trait];
            }

            // Maksimum potansiyel ağırlıkları bul (Normalize etmek için)
            for (let trait in maxPotentials) {
                let maxForQuestion = 0;
                q.options.forEach(o => {
                    if (o.weights[trait] > maxForQuestion) {
                        maxForQuestion = o.weights[trait];
                    }
                });
                maxPotentials[trait] += maxForQuestion;
            }
        });

        // 2. Kullanıcı Profilini 0 - 100 Skalasına Normalize Et
        const userNormalized = {};
        for (let trait in userTotals) {
            const pct = (userTotals[trait] / maxPotentials[trait]) * 100;
            userNormalized[trait] = Math.round(pct);
        }

        // 3. Efsanevi Oyuncular Arasında En Yakın Benzerliği (Vektör Mesafesi) Hesapla
        let bestMatch = null;
        let highestSimilarity = -1;

        for (let key in PLAYERS) {
            const player = PLAYERS[key];
            let sumSqDiff = 0;

            for (let trait in userNormalized) {
                const diff = userNormalized[trait] - player.traits[trait];
                sumSqDiff += diff * diff;
            }

            const distance = Math.sqrt(sumSqDiff); // Euclidean Distance
            // Max olası mesafe ~ 150 civarıdır. Benzerlik yüzdesine çevir:
            let similarity = Math.round(100 - (distance / 2.2));
            if (similarity > 99) similarity = 98; // Gerçekçi görünsün
            if (similarity < 65) similarity = 68;

            if (similarity > highestSimilarity) {
                highestSimilarity = similarity;
                bestMatch = player;
            }
        }

        // 4. Sonuç Ekranını Doldur
        displayResult(bestMatch, highestSimilarity, userNormalized);
    }

    // Sonucu Arayüze Basma
    function displayResult(player, matchPct, userTraits) {
        matchPercentage.textContent = `%${matchPct} UYUM`;
        playerAvatar.textContent = player.avatar;
        playerArchetype.textContent = player.archetype;
        playerName.textContent = player.name;
        playerEra.textContent = player.era;
        playerTitle.textContent = player.title;
        playerQuote.textContent = player.quote;
        playerDescription.textContent = player.description;
        playerFamousGame.textContent = player.famousGame;

        // Yetenek Grafiği Barlarını Doldur
        const traitNamesTr = {
            aggression: 'Saldırganlık & Baskı',
            tactics: 'Taktik & Feda Yeteneği',
            positional: 'Pozisyonel Strateji',
            defense: 'Savunma & Profilaksi',
            endgame: 'Oyun Sonu Tekniği',
            intuition: 'Sezgi & Yaratıcılık'
        };

        traitsGrid.innerHTML = '';
        for (let trait in userTraits) {
            const statVal = userTraits[trait];
            const statItem = document.createElement('div');
            statItem.className = 'stat-item';
            statItem.innerHTML = `
                <div class="stat-header">
                    <span class="stat-name">${traitNamesTr[trait]}</span>
                    <span class="stat-val">%${statVal}</span>
                </div>
                <div class="stat-bar-bg">
                    <div class="stat-bar-fill" style="width: 0%;"></div>
                </div>
            `;
            traitsGrid.appendChild(statItem);

            // Dolum Animasyonu
            setTimeout(() => {
                const fill = statItem.querySelector('.stat-bar-fill');
                if (fill) fill.style.width = `${statVal}%`;
            }, 300);
        }

        // Başarı Sesi ve Ekran Geçişi
        playSuccessSound();
        switchScreen(quizScreen, resultScreen);
    }

    // Yeniden Başlat
    restartBtn.addEventListener('click', () => {
        playClickSound();
        userAnswers = new Array(QUESTIONS.length).fill(null);
        currentQuestionIndex = 0;
        switchScreen(resultScreen, welcomeScreen);
    });

    // Paylaş / Kopyala
    shareBtn.addEventListener('click', () => {
        playClickSound();
        const pName = playerName.textContent;
        const pct = matchPercentage.textContent;
        const shareText = `♟️ Satranç Kişilik Testini Çözdüm! Ben %${pct.replace('%', '')} oranla ${pName} gibiyim! Sen hangi efsanesin? Testi dene!`;

        if (navigator.clipboard) {
            navigator.clipboard.writeText(shareText).then(() => {
                showToast('Sonuç Panoya Kopyalandı!');
            });
        } else {
            showToast('Sonuç kopyalandı!');
        }
    });

    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }
});
