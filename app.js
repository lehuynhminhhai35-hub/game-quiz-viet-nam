// Main app logic (moved from index.html)

let state = {
    score: 0,
    correct: 0,
    total: 0,
    doneProv: {},
    currentRegion: null,
    currentProv: null,
    currentQuestions: [],
    currentQIdx: 0,
    answered: false,
    regionDone: { north: 0, central: 0, south: 0 },
    highscore: 0,
    provQIdx: {}
};

// Timer state
state.timerDuration = 30; // seconds per question
state.timerRemaining = 0;
state.timerInterval = null;


// ------------------ SOUND (WebAudio) ------------------
function ensureAudio() {
    if (state.audioCtx) return state.audioCtx;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        state.audioCtx = new AudioCtx();
    } catch (e) {
        state.audioCtx = null;
    }
    return state.audioCtx;
}

function playSound(kind) {
    const enabled = localStorage.getItem('vn_explorer_sound') !== '0';
    if (!enabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { } }
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    const now = ctx.currentTime;
    if (kind === 'correct') {
        o.frequency.setValueAtTime(880, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.4, now + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
        o.start(now); o.stop(now + 0.42);
    } else if (kind === 'wrong') {
        o.frequency.setValueAtTime(220, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.35, now + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
        o.start(now); o.stop(now + 0.52);
    } else if (kind === 'toast') {
        o.type = 'sine';
        o.frequency.setValueAtTime(660, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.35, now + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
        o.start(now); o.stop(now + 0.52);
    }
}

// ------------------ BACKGROUND MUSIC (WebAudio) ------------------
state.bgMusic = null;
state.bgMusicGain = null;

function startBGMusic() {
    const enabled = localStorage.getItem('vn_explorer_sound') !== '0';
    if (!enabled) return;
    if (state.bgMusic) return; // already playing
    const ctx = ensureAudio();
    if (!ctx) return;
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { } }

    var masterGain = ctx.createGain();
    masterGain.gain.value = 0.12;
    masterGain.connect(ctx.destination);
    state.bgMusicGain = masterGain;

    // Pentatonic melody notes (C major pentatonic - fun & upbeat)
    var melody = [
        523, 587, 659, 784, 880, 784, 659, 587,
        523, 659, 784, 880, 1047, 880, 784, 659,
        523, 587, 659, 523, 784, 659, 587, 523,
        659, 784, 880, 784, 659, 587, 523, 587
    ];
    var bassNotes = [
        262, 262, 330, 330, 392, 392, 330, 330,
        262, 262, 330, 330, 392, 392, 330, 330,
        262, 262, 330, 330, 392, 392, 330, 330,
        262, 262, 330, 330, 392, 392, 262, 262
    ];
    var noteDur = 0.22;
    var loopLen = melody.length * noteDur;

    function scheduleLoop() {
        if (localStorage.getItem('vn_explorer_sound') === '0') {
            state.bgMusic = null;
            state.bgMusicGain = null;
            return;
        }
        var now = ctx.currentTime;
        // Melody
        for (var i = 0; i < melody.length; i++) {
            var t = now + i * noteDur;
            var o = ctx.createOscillator();
            var g = ctx.createGain();
            o.type = 'triangle';
            o.frequency.setValueAtTime(melody[i], t);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(0.6, t + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, t + noteDur * 0.9);
            o.connect(g); g.connect(masterGain);
            o.start(t); o.stop(t + noteDur);
        }
        // Bass
        for (var i = 0; i < bassNotes.length; i++) {
            var t = now + i * noteDur;
            var ob = ctx.createOscillator();
            var gb = ctx.createGain();
            ob.type = 'sine';
            ob.frequency.setValueAtTime(bassNotes[i], t);
            gb.gain.setValueAtTime(0.0001, t);
            gb.gain.exponentialRampToValueAtTime(0.3, t + 0.02);
            gb.gain.exponentialRampToValueAtTime(0.0001, t + noteDur * 0.85);
            ob.connect(gb); gb.connect(masterGain);
            ob.start(t); ob.stop(t + noteDur);
        }
        state.bgMusic = setTimeout(scheduleLoop, loopLen * 1000 - 50);
    }
    scheduleLoop();
}

function stopBGMusic() {
    if (state.bgMusic) { clearTimeout(state.bgMusic); state.bgMusic = null; }
    if (state.bgMusicGain) { state.bgMusicGain.gain.value = 0; state.bgMusicGain = null; }
}

function toggleSoundUI() {
    const btn = document.getElementById('soundToggle');
    const cur = localStorage.getItem('vn_explorer_sound');
    const enabled = cur !== '0';
    const next = enabled ? '0' : '1';
    localStorage.setItem('vn_explorer_sound', next);
    btn.textContent = enabled ? '🔇' : '🔊';
    if (enabled) { stopBGMusic(); } else { startBGMusic(); }
}

// ------------------ THEME TOGGLE ------------------
function toggleThemeUI() {
    var btn = document.getElementById('themeToggle');
    var current = document.body.getAttribute('data-theme') || 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', next);
    localStorage.setItem('vn_explorer_theme', next);
    btn.textContent = next === 'dark' ? '🌙' : '☀️';
}

// ===================== MAP TOOLTIP =====================
function positionTooltip(mouseEvent, text) {
    const tooltip = document.getElementById('mapTooltipDiv');
    const container = document.querySelector('.region-map-container');
    const rect = container.getBoundingClientRect();
    tooltip.textContent = text;
    tooltip.style.left = (mouseEvent.clientX - rect.left + 12) + 'px';
    tooltip.style.top = (mouseEvent.clientY - rect.top - 32) + 'px';
    tooltip.classList.add('visible');
}

function hideMapTooltip() {
    const tooltip = document.getElementById('mapTooltipDiv');
    if (tooltip) tooltip.classList.remove('visible');
}

// ===================== MAP HANDLERS =====================
function initMapHandlers() {
    const map = document.getElementById('vietnamMap');
    if (!map) return;

    // Click: start quiz or show "no quiz" feedback
    map.addEventListener('click', function (e) {
        // Check if clicked on an island group (Hoàng Sa / Trường Sa)
        const islandGroup = e.target.closest('.island-group');
        if (islandGroup) {
            const linkSlug = islandGroup.dataset.linkSlug;
            if (linkSlug) {
                const meta = PROVINCE_MAP[linkSlug];
                if (meta && meta.gameIdx !== null) {
                    selectProvince(meta.region, meta.gameIdx, linkSlug);
                    return;
                }
            }
            return;
        }

        const pathEl = e.target.closest('.province-shape');
        if (!pathEl) return;

        const slug = pathEl.dataset.slug;
        const meta = PROVINCE_MAP[slug];
        if (!meta) return;

        if (meta.gameIdx === null) {
            // Non-quiz province: brief visual feedback
            positionTooltip(e, meta.nameVi + ' – Chưa có câu hỏi');
            setTimeout(hideMapTooltip, 2000);
            return;
        }

        selectProvince(meta.region, meta.gameIdx, slug);
    });

    // Hover: show province name tooltip
    map.addEventListener('mousemove', function (e) {
        // Island group hover
        const islandGroup = e.target.closest('.island-group');
        if (islandGroup) {
            positionTooltip(e, islandGroup.getAttribute('aria-label') || '');
            return;
        }

        const pathEl = e.target.closest('.province-shape');
        if (!pathEl) {
            hideMapTooltip();
            return;
        }
        const slug = pathEl.dataset.slug;
        const meta = PROVINCE_MAP[slug];
        if (!meta) return;

        const doneKey = meta.gameIdx !== null ? `${meta.region}-${meta.gameIdx}` : null;
        const isDone = doneKey && state.doneProv[doneKey];
        let label = meta.nameVi;
        if (meta.gameIdx === null) label += ' (chưa có câu hỏi)';
        else if (isDone) label += ' ✓';
        positionTooltip(e, label);
    });

    map.addEventListener('mouseleave', hideMapTooltip);

    // Keyboard accessibility for quiz provinces
    map.querySelectorAll('.province-shape[role="button"]').forEach(function (pathEl) {
        pathEl.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                pathEl.dispatchEvent(new MouseEvent('click', { bubbles: true }));
            }
        });
    });

    // Keyboard accessibility for island groups
    map.querySelectorAll('.island-group[role="button"]').forEach(function (grp) {
        grp.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                grp.dispatchEvent(new MouseEvent('click', { bubbles: true }));
            }
        });
    });
}

// ===================== SELECT PROVINCE (from map) =====================
function selectProvince(regionKey, provIdx, slug) {
    // Clear all map highlights
    document.querySelectorAll('.province-shape').forEach(function (p) {
        p.classList.remove('selected');
    });

    // Highlight selected province on map
    const pathEl = document.getElementById('prov-' + slug);
    if (pathEl) pathEl.classList.add('selected');

    // Always open the corresponding region grid (don't toggle)
    document.querySelectorAll('.province-grid').forEach(function (g) { g.classList.remove('show'); });
    document.querySelectorAll('.region-btn').forEach(function (b) { b.classList.remove('active'); });
    var grid = document.getElementById(regionKey + '-provinces');
    if (grid) grid.classList.add('show');
    var regionBtn = document.querySelector('.region-btn.' + regionKey);
    if (regionBtn) regionBtn.classList.add('active');

    // Start the quiz
    startProvince(regionKey, provIdx);
}

// ===================== INIT =====================
function loadEditorData() {
    try {
        var raw = localStorage.getItem('vn_quiz_editor');
        if (!raw) return;
        var saved = JSON.parse(raw);
        if (saved.DATA) {
            // Check if localStorage data is stale (fewer questions than data.js)
            var savedTotal = 0, fileTotal = 0;
            Object.keys(saved.DATA).forEach(function(r) {
                if (saved.DATA[r].provinces) saved.DATA[r].provinces.forEach(function(p) { savedTotal += p.questions.length; });
            });
            Object.keys(DATA).forEach(function(r) {
                DATA[r].provinces.forEach(function(p) { fileTotal += p.questions.length; });
            });
            if (savedTotal < fileTotal) {
                // data.js has more content — discard stale localStorage
                localStorage.removeItem('vn_quiz_editor');
                return;
            }
            Object.keys(DATA).forEach(function(k) { delete DATA[k]; });
            Object.keys(saved.DATA).forEach(function(k) { DATA[k] = saved.DATA[k]; });
        }
        if (saved.FUN_FACTS) {
            FUN_FACTS.length = 0;
            saved.FUN_FACTS.forEach(function(f) { FUN_FACTS.push(f); });
        }
    } catch(e) { /* use defaults */ }
}

// ------------------ SAVE / LOAD PROGRESS ------------------
var PROGRESS_KEY = 'vn_quiz_progress';

function saveProgress() {
    try {
        var data = {
            score: state.score,
            correct: state.correct,
            total: state.total,
            doneProv: state.doneProv,
            regionDone: state.regionDone,
            provQIdx: state.provQIdx
        };
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
    } catch (e) { /* ignore */ }
}


function init() {
    // Load editor overrides from localStorage (if any)
    loadEditorData();

    // Render province buttons (mobile fallback)
    Object.keys(DATA).forEach(function (regionKey) {
        var region = DATA[regionKey];
        var grid = document.getElementById(regionKey + '-provinces');
        document.getElementById(regionKey + '-total').textContent = region.provinces.length;
        region.provinces.forEach(function (prov, i) {
            var btn = document.createElement('button');
            btn.className = 'prov-btn';
            btn.id = 'prov-' + regionKey + '-' + i;
            btn.textContent = prov.name;
            btn.onclick = function () { startProvince(regionKey, i); };
            grid.appendChild(btn);
        });
    });

    // Clear previous progress — each page load is a new game
    localStorage.removeItem(PROGRESS_KEY);

    // Load high score from localStorage
    try {
        state.highscore = parseInt(localStorage.getItem('vn_explorer_highscore') || '0', 10) || 0;
    } catch (e) { state.highscore = 0; }
    var hsEl = document.getElementById('highScoreDisplay');
    if (hsEl) hsEl.textContent = state.highscore;

    // initialize sound toggle label from localStorage
    var soundBtn = document.getElementById('soundToggle');
    if (soundBtn) {
        var enabled = localStorage.getItem('vn_explorer_sound') !== '0';
        soundBtn.textContent = enabled ? '🔊' : '🔇';
        soundBtn.onclick = function () { toggleSoundUI(); };
    }

    // initialize theme from localStorage
    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        var savedTheme = localStorage.getItem('vn_explorer_theme') || 'light';
        document.body.setAttribute('data-theme', savedTheme);
        themeBtn.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
        themeBtn.onclick = function () { toggleThemeUI(); };
    }

    // Start background music on first user interaction (browser autoplay policy)
    function startMusicOnce() {
        document.removeEventListener('click', startMusicOnce);
        startBGMusic();
    }
    document.addEventListener('click', startMusicOnce);

    // Initialize province-level map handlers
    initMapHandlers();

    rotateFunFact();
    setupIntroHandlers();
    showIntro();

    // refresh UI elements that depend on state
    updateScoreDisplay();
}

function rotateFunFact() {
    var el = document.getElementById('funFact');
    var idx = 0;
    setInterval(function () {
        el.style.opacity = '0';
        setTimeout(function () {
            idx = (idx + 1) % FUN_FACTS.length;
            el.textContent = FUN_FACTS[idx];
            el.style.opacity = '1';
        }, 500);
    }, 6000);
    el.style.transition = 'opacity 0.5s';
}

// ===================== REGION TOGGLE =====================
function toggleRegion(regionKey, btn) {
    var grid = document.getElementById(regionKey + '-provinces');
    var isOpen = grid.classList.contains('show');
    // close any open province lists and clear highlights
    document.querySelectorAll('.province-grid').forEach(function (g) { g.classList.remove('show'); });
    document.querySelectorAll('.region-btn').forEach(function (b) { b.classList.remove('active'); });

    if (!isOpen) {
        grid.classList.add('show');
        if (btn) {
            btn.classList.add('active');
        } else {
            var btnEl = document.querySelector('.region-btn.' + regionKey);
            if (btnEl) btnEl.classList.add('active');
        }
    }
}

// ===================== START PROVINCE =====================
function startProvince(regionKey, provIdx) {
    var key = regionKey + '-' + provIdx;

    // Province already completed — skip
    if (state.doneProv[key]) {
        var provName = DATA[regionKey].provinces[provIdx].name;
        showToast('✅', provName, 'Tỉnh này đã hoàn thành!');
        return;
    }

    state.currentRegion = regionKey;
    state.currentProv = provIdx;
    state.currentQuestions = DATA[regionKey].provinces[provIdx].questions;
    // Resume from saved question index if available
    state.currentQIdx = state.provQIdx[key] || 0;
    if (state.currentQIdx >= state.currentQuestions.length) state.currentQIdx = 0;
    state.answered = false;

    var region = DATA[regionKey];
    var prov = region.provinces[provIdx];

    // Highlight on map
    document.querySelectorAll('.province-shape').forEach(function (p) { p.classList.remove('selected'); });
    if (prov.slug) {
        var mapPath = document.getElementById('prov-' + prov.slug);
        if (mapPath) mapPath.classList.add('selected');
    }

    // Update quiz header
    document.getElementById('quizBadge').textContent = region.name;
    document.getElementById('quizBadge').className = 'badge ' + region.badgeClass;
    document.getElementById('quizProvName').textContent = prov.name;
    document.getElementById('quizPlaceholder').classList.add('hide');
    document.getElementById('quizContent').classList.add('show');
    // Hide province image by default (shown per-question if available)
    var imgEl = document.getElementById('quizImg');
    if (imgEl) { imgEl.style.display = 'none'; imgEl.src = ''; }
    renderQuestion();
}

// ===================== RENDER QUESTION =====================
function renderQuestion() {
    var q = state.currentQuestions[state.currentQIdx];
    var total = state.currentQuestions.length;
    document.getElementById('questionNum').textContent = 'Câu hỏi ' + (state.currentQIdx + 1) + ' / ' + total;
    document.getElementById('questionText').textContent = q.q;

    // Show illustration only if question has an image
    var imgEl = document.getElementById('quizImg');
    if (imgEl) {
        if (q.image) {
            imgEl.src = q.image;
            imgEl.style.display = '';
            imgEl.onerror = function () { imgEl.onerror = null; imgEl.style.display = 'none'; };
        } else {
            imgEl.style.display = 'none';
            imgEl.src = '';
        }
    }

    var opts = document.getElementById('optionsContainer');
    opts.innerHTML = '';
    var letters = ['A', 'B', 'C', 'D'];
    q.opts.forEach(function (opt, i) {
        var btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = '<span class="opt-letter">' + letters[i] + '</span> ' + opt;
        btn.onclick = function () { selectAnswer(i, q.ans, q.explain); };
        // staggered entrance animation
        btn.classList.add('animate');
        btn.style.animationDelay = (i * 80) + 'ms';
        opts.appendChild(btn);
    });

    document.getElementById('resultMsg').style.display = 'none';
    document.getElementById('nextBtn').style.display = 'none';
    state.answered = false;

    // animate question block
    var qc = document.getElementById('quizContent');
    if (qc) {
        qc.classList.remove('animate');
        void qc.offsetWidth;
        qc.classList.add('animate');
        setTimeout(function () { if (qc) qc.classList.remove('animate'); }, 900);
    }

    // start/reset timer for this question
    startTimer();
}

// ===================== SELECT ANSWER =====================
function selectAnswer(selected, correct, explain) {
    if (state.answered) return;
    state.answered = true;
    // stop timer when answered
    stopTimer();

    var btns = document.querySelectorAll('.option-btn');
    btns.forEach(function (b) { b.disabled = true; });
    var isCorrect = selected === correct;
    btns[selected].classList.add(isCorrect ? 'correct' : 'wrong');
    if (!isCorrect) btns[correct].classList.add('correct');
    var msg = document.getElementById('resultMsg');
    msg.style.display = 'block';
    if (isCorrect) {
        state.score += 10;
        state.correct++;
        msg.className = 'result-msg correct-msg';
        msg.innerHTML = '✅ <strong>Chính xác! +10 điểm</strong><br>' + explain;
        if (state.currentQIdx === 0) spawnConfetti(5);
        try { playSound('correct'); } catch (e) { }
    } else {
        msg.className = 'result-msg wrong-msg';
        msg.innerHTML = '❌ <strong>Chưa đúng!</strong><br>' + explain;
        try { playSound('wrong'); } catch (e) { }
    }
    state.total++;
    updateScoreDisplay();
    saveProgress();
    var nextBtn = document.getElementById('nextBtn');
    if (state.currentQIdx < state.currentQuestions.length - 1) {
        nextBtn.style.display = 'block';
        nextBtn.textContent = 'Câu tiếp theo ▶';
        nextBtn.onclick = nextQuestion;
    } else {
        nextBtn.style.display = 'block';
        nextBtn.textContent = '🏁 Hoàn thành tỉnh này!';
        nextBtn.onclick = finishProvince;
    }
}

// ===================== NEXT QUESTION =====================
function nextQuestion() {
    state.currentQIdx++;
    // Save current question index for this province
    var key = state.currentRegion + '-' + state.currentProv;
    state.provQIdx[key] = state.currentQIdx;
    saveProgress();
    document.getElementById('nextBtn').onclick = nextQuestion;
    renderQuestion();
}

// ===================== FINISH PROVINCE =====================
function finishProvince() {
    var key = state.currentRegion + '-' + state.currentProv;
    if (!state.doneProv[key]) {
        state.doneProv[key] = true;
        delete state.provQIdx[key];
        state.regionDone[state.currentRegion]++;
        state.score += 5; // bonus

        // Mark province button as done
        var btnEl = document.getElementById('prov-' + state.currentRegion + '-' + state.currentProv);
        if (btnEl) btnEl.classList.add('done');

        // Mark province on map as done
        var provData = DATA[state.currentRegion].provinces[state.currentProv];
        if (provData.slug) {
            var mapPath = document.getElementById('prov-' + provData.slug);
            if (mapPath) {
                mapPath.classList.remove('selected');
                mapPath.classList.add('done');
            }
        }

        updateProgressBars();
        var regionData = DATA[state.currentRegion];
        var provName = regionData.provinces[state.currentProv].name;
        showToast('🏅', 'Khám phá thành công!', provName + ' đã hoàn thành! +5 điểm thưởng');
        spawnConfetti(15);
    }
    updateScoreDisplay();
    saveProgress();
    checkWin();
    // stop timer when finishing province
    stopTimer();
    // Reset to placeholder
    document.getElementById('quizPlaceholder').classList.remove('hide');
    document.getElementById('quizContent').classList.remove('show');
    document.getElementById('quizPlaceholder').innerHTML = '<div class="big-icon">🎉</div><p>Tuyệt vời! Bạn đã khám phá xong<br><strong style="color:var(--gold)">' + DATA[state.currentRegion].provinces[state.currentProv].name + '</strong><br>Chọn tỉnh tiếp theo để tiếp tục!</p>';
    state.currentQuestions = [];
    document.getElementById('nextBtn').style.display = 'none';
}

// ===================== CHECK WIN =====================
function checkWin() {
    var totalProvs = Object.keys(DATA).reduce(function (sum, r) { return sum + DATA[r].provinces.length; }, 0);
    if (Object.keys(state.doneProv).length >= totalProvs) {
        setTimeout(function () {
            document.getElementById('finalScore').innerHTML = state.score + ' <span>điểm</span>';
            document.getElementById('finalStats').textContent = 'Trả lời đúng ' + state.correct + '/' + state.total + ' câu hỏi';
            document.getElementById('finalScreen').classList.add('show');
            spawnConfetti(60);
        }, 1000);
    }
}

// ===================== UI UPDATES =====================
function updateScoreDisplay() {
    document.getElementById('scoreDisplay').textContent = state.score;
    document.getElementById('correctDisplay').textContent = state.correct;
    document.getElementById('provDisplay').textContent = Object.keys(state.doneProv).length;
    if (state.currentRegion) {
        var el = document.getElementById(state.currentRegion + '-prog');
        if (el) el.textContent = state.regionDone[state.currentRegion];
    }
    // update map stats for all regions
    Object.keys(DATA).forEach(function (r) {
        var stat = document.getElementById(r + '-stat');
        if (stat) stat.textContent = state.regionDone[r] + '/' + DATA[r].provinces.length;
    });
    // update highscore if surpassed
    var prevHigh = parseInt(localStorage.getItem('vn_explorer_highscore') || '0', 10) || 0;
    if (state.score > prevHigh) {
        try { localStorage.setItem('vn_explorer_highscore', state.score); } catch (e) { }
        state.highscore = state.score;
        var hsEl = document.getElementById('highScoreDisplay');
        if (hsEl) hsEl.textContent = state.highscore;
        showToast('🏆', 'Kỷ lục mới!', 'Điểm cao nhất: ' + state.highscore);
    } else {
        var hsEl2 = document.getElementById('highScoreDisplay');
        if (hsEl2) hsEl2.textContent = state.highscore || prevHigh;
    }
}

function updateProgressBars() {
    Object.keys(DATA).forEach(function (r) {
        var total = DATA[r].provinces.length;
        var done = state.regionDone[r];
        document.getElementById('pb-' + r).style.width = ((done / total) * 100) + '%';
        document.getElementById('pc-' + r).textContent = done + '/' + total;
    });
}

// ===================== TOAST =====================
function showToast(icon, title, sub) {
    document.getElementById('toastIcon').textContent = icon;
    document.getElementById('toastTitle').textContent = title;
    document.getElementById('toastSub').textContent = sub;
    var toast = document.getElementById('toast');
    toast.classList.add('show');
    try { playSound('toast'); } catch (e) { }
    setTimeout(function () { toast.classList.remove('show'); }, 3500);
}

// ===================== CONFETTI =====================
function spawnConfetti(count) {
    var container = document.getElementById('confettiContainer');
    var colors = ['#C8102E', '#FFD700', '#1B5E20', '#0D47A1', '#FF6F00'];
    for (var i = 0; i < count; i++) {
        var el = document.createElement('div');
        el.className = 'confetti-piece';
        el.style.left = Math.random() * 100 + 'vw';
        el.style.background = colors[Math.floor(Math.random() * colors.length)];
        el.style.width = (Math.random() * 8 + 6) + 'px';
        el.style.height = (Math.random() * 8 + 6) + 'px';
        el.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        el.style.animationDelay = Math.random() * 0.5 + 's';
        container.appendChild(el);
        setTimeout(function () { el.remove(); }, 3000);
    }
}

// ===================== TIMER HELPERS =====================
function updateTimerUI() {
    var countEl = document.getElementById('timerCount');
    if (!countEl) return;
    countEl.textContent = state.timerRemaining + 's';
}

function startTimer() {
    stopTimer();
    if (!state.currentQuestions || state.currentQuestions.length === 0) return;
    state.timerRemaining = state.timerDuration;
    updateTimerUI();
    // Smooth CSS transition for the bar
    var fillEl = document.getElementById('timerFill');
    if (fillEl) {
        fillEl.style.transition = 'none';
        fillEl.style.width = '100%';
        // Force reflow so the browser registers 100% before transitioning
        fillEl.offsetWidth;
        fillEl.style.transition = 'width ' + state.timerDuration + 's linear';
        fillEl.style.width = '0%';
    }
    state.timerInterval = setInterval(function () {
        state.timerRemaining -= 1;
        if (state.timerRemaining < 0) state.timerRemaining = 0;
        updateTimerUI();
        if (state.timerRemaining <= 0) {
            stopTimer();
            if (state.answered) return;
            state.answered = true;
            var btns = document.querySelectorAll('.option-btn');
            btns.forEach(function (b) { b.disabled = true; });
            var q = state.currentQuestions[state.currentQIdx];
            if (q && typeof q.ans === 'number') {
                var correctIdx = q.ans;
                if (btns[correctIdx]) btns[correctIdx].classList.add('correct');
            }
            var msg = document.getElementById('resultMsg');
            msg.style.display = 'block';
            msg.className = 'result-msg wrong-msg';
            var correctText = q && q.opts && q.opts[q.ans] ? q.opts[q.ans] : '';
            msg.innerHTML = '⏰ <strong>Hết thời gian!</strong><br>Đáp án đúng: <strong>' + correctText + '</strong>';
            try { playSound('wrong'); } catch (e) { }
            state.total++;
            updateScoreDisplay();
            saveProgress();
            var nextBtn = document.getElementById('nextBtn');
            nextBtn.style.display = 'block';
            if (state.currentQIdx < state.currentQuestions.length - 1) {
                nextBtn.textContent = 'Câu tiếp theo ▶';
                nextBtn.onclick = nextQuestion;
            } else {
                nextBtn.textContent = '🏁 Hoàn thành tỉnh này!';
                nextBtn.onclick = finishProvince;
            }
        }
    }, 1000);
}

function stopTimer() {
    if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
    // Freeze the bar at its current position
    var fillEl = document.getElementById('timerFill');
    if (fillEl) {
        var computed = getComputedStyle(fillEl).width;
        fillEl.style.transition = 'none';
        fillEl.style.width = computed;
    }
}

// Intro / tutorial controls
function showIntro() { var el = document.getElementById('introScreen'); if (el) el.classList.add('show'); }
function hideIntro() { var el = document.getElementById('introScreen'); if (el) el.classList.remove('show'); }
function setupIntroHandlers() {
    var start = document.getElementById('introStart');
    if (start) start.onclick = function () { hideIntro(); };
}

// Restart
function restartGame() {
    stopTimer();
    stopBGMusic();
    var savedCtx = state.audioCtx;
    var savedHigh = parseInt(localStorage.getItem('vn_explorer_highscore') || '0', 10) || 0;
    state = {
        score: 0, correct: 0, total: 0, doneProv: {},
        currentRegion: null, currentProv: null,
        currentQuestions: [], currentQIdx: 0,
        answered: false, regionDone: { north: 0, central: 0, south: 0 },
        highscore: savedHigh, provQIdx: {},
        timerDuration: 30, timerRemaining: 0, timerInterval: null,
        audioCtx: savedCtx, bgMusic: null, bgMusicGain: null
    };
    startBGMusic();
    localStorage.removeItem(PROGRESS_KEY);
    document.querySelectorAll('.prov-btn').forEach(function (b) { b.classList.remove('done'); });
    document.querySelectorAll('.province-grid').forEach(function (g) { g.classList.remove('show'); });
    document.querySelectorAll('.region-btn').forEach(function (b) { b.classList.remove('active'); });
    // Clear map province states
    document.querySelectorAll('.province-shape').forEach(function (p) { p.classList.remove('done', 'selected'); });
    document.getElementById('finalScreen').classList.remove('show');
    document.getElementById('quizPlaceholder').classList.remove('hide');
    document.getElementById('quizPlaceholder').innerHTML = '<div class="big-icon">🏮</div><p>Chọn một tỉnh thành trên bản đồ<br>để bắt đầu hành trình khám phá!</p>';
    document.getElementById('quizContent').classList.remove('show');
    Object.keys(DATA).forEach(function (r) { document.getElementById(r + '-prog').textContent = '0'; });
    updateScoreDisplay();
    updateProgressBars();
}

// ===================== AUTO PLAY (TEST) =====================
var autoPlayTimer = null;
function autoPlayStop() {
    if (autoPlayTimer) { clearTimeout(autoPlayTimer); autoPlayTimer = null; }
    document.getElementById('autoPlayBtn').textContent = 'Tự động';
}
function autoPlayStep() {
    // If final screen is showing, stop
    if (document.getElementById('finalScreen').classList.contains('show')) { autoPlayStop(); return; }

    // If next button is visible, click it then schedule next step
    var nextBtn = document.getElementById('nextBtn');
    if (nextBtn && nextBtn.style.display === 'block') {
        nextBtn.click();
        autoPlayTimer = setTimeout(autoPlayStep, 300);
        return;
    }

    // If quiz is active and not answered, pick random answer
    if (state.currentQuestions && state.currentQuestions.length > 0 && !state.answered) {
        var opts = document.querySelectorAll('.option-btn:not(:disabled)');
        if (opts.length > 0) {
            opts[Math.floor(Math.random() * opts.length)].click();
            autoPlayTimer = setTimeout(autoPlayStep, 300);
            return;
        }
    }

    // Pick a random unfinished province and start it
    var unfinished = [];
    Object.keys(DATA).forEach(function (r) {
        DATA[r].provinces.forEach(function (_, i) {
            var key = r + '-' + i;
            if (!state.doneProv[key]) unfinished.push({ region: r, idx: i });
        });
    });
    if (unfinished.length > 0) {
        var pick = unfinished[Math.floor(Math.random() * unfinished.length)];
        startProvince(pick.region, pick.idx);
        // Wait a bit for renderQuestion to complete, then answer
        autoPlayTimer = setTimeout(autoPlayStep, 500);
    } else {
        autoPlayStop();
    }
}
function autoPlay() {
    if (autoPlayTimer) { autoPlayStop(); return; }
    document.getElementById('autoPlayBtn').textContent = 'Dừng';
    // Close intro & confirm popups
    document.getElementById('introScreen').classList.remove('show');
    document.getElementById('confirmRestart').classList.remove('show');
    autoPlayStep();
}

// start app
init();
