// _DEX // TERMLINK — entra direto, sem tela de pergunta.

// Troque aqui pelo link do seu perfil no LivePix (ex: https://livepix.gg/seunome).
const LIVEPIX_URL = 'https://livepix.gg/samnws';

// Playlist completa (link "ABRIR NO YT MUSIC" e comando `playlist`).
const PLAYLIST_ID = 'PLXfgsQ4CfS2Q';

// Faixas da playlist que o YouTube deixa tocar dentro de outro site.
// As outras 86 são bloqueadas pelas gravadoras (erro 150) e só tocam no próprio YouTube.
// Pra adicionar: ['ID_DO_VIDEO', 'NOME'] — o ID é o que vem depois de watch?v= no link.
const TRACKS = [
  ['Hh9yZWeTmVM', 'ONE OK ROCK - The Beginning'],
  ['HIU_zbFFOLA', 'Chains (The Tower)'],
  ['iO2_bYgldlU', 'Nightmare (The Devil)'],
  ['I2gX4SAB04U', 'Bite Marks'],
  ['Igq3d6XA75Y', 'SAMURAI - Chippin\' In'],
  ['6IdMp-H9vhA', 'Never Fade Away'],
  ['GjTTB6yII4o', 'Short Change Hero'],
  ['WuPNhMQcZQg', 'Live It Up'],
  ['STZrEyVFVKw', 'Buried in the Sun'],
  ['tGD4WjRIpCw', 'Usurper'],
  ['CzRFOP-lDG8', 'Kickstart My Heart'],
  ['zaniPzczhqs', 'War'],
  ['UkafjN76VFo', 'Awaken'],
  ['VKWkYBpGh_I', 'Drown'],
];

(() => {
  document.querySelectorAll('#livepix-btn, [data-livepix]').forEach((a) => { a.href = LIVEPIX_URL; });

  /* ---------- boot: sistema operacional ligando ---------- */
  (() => {
    const screen = document.getElementById('boot-screen');
    const out = document.getElementById('boot-text');
    const fill = document.getElementById('boot-fill');
    let finished = false;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      screen.classList.add('off');
      document.body.classList.add('booted');
      window.dispatchEvent(new Event('dex:booted'));
      setTimeout(() => screen.remove(), 700);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }

    const lines = [
      ['DEX BIOS v2.06  (C) 2026 _DEX SYSTEMS', 0],
      ['CPU: AMD RYZEN // 16 THREADS ............ OK', 120],
      ['__MEM__', 120],
      ['NVME0: 1024 GB ............................. OK', 900],
      ['USB / INPUT DEVICES ........................ OK', 140],
      ['', 120],
      ['BOOTING FROM NVME0 ...', 200],
      ['LOADING KERNEL ofs-os-1.0.26 .............. [ OK ]', 260],
      ['MOUNTING /operator ......................... [ OK ]', 160],
      ['STARTING NETWORK RELAY // NODE 001 ......... [ OK ]', 160],
      ['STARTING DISPLAY SERVER ................... [ OK ]', 160],
      ['', 100],
      ['OFS-OS READY.', 200],
    ];

    let text = '';
    let t = 200;
    lines.forEach(([line, gap]) => {
      t += gap;
      if (line === '__MEM__') {
        // contador de memória subindo
        const total = 32768;
        for (let i = 1; i <= 16; i++) {
          later(() => {
            out.textContent = `${text}MEMORY TEST: ${String(Math.round(total * i / 16)).padStart(5, ' ')} MB ${i === 16 ? 'OK' : ''}`;
          }, t + i * 45);
        }
        later(() => { text += `MEMORY TEST: ${total} MB OK\n`; out.textContent = text; }, t + 17 * 45);
        t += 17 * 45;
        return;
      }
      later(() => { text += `${line}\n`; out.textContent = text; }, t);
    });

    // barra de carregamento no final
    const barStart = t + 150;
    for (let i = 1; i <= 20; i++) later(() => { fill.style.width = `${i * 5}%`; }, barStart + i * 40);
    later(finish, barStart + 20 * 40 + 350);

    const skip = (e) => { if (e.type === 'keydown' && e.repeat) return; finish(); };
    screen.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', skip, { once: true });
  })();

  /* ---------- fundo: pontos conectados (bem sutil) ---------- */
  const canvas = document.getElementById('dots');
  const g = canvas.getContext('2d');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pts = [];
  let mouse = { x: innerWidth / 2, y: innerHeight / 2 };

  const build = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    pts = [];
    const cols = 18, rows = 12;
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const ox = (x + 0.5) * innerWidth / cols + (Math.random() - 0.5) * 30;
        const oy = (y + 0.5) * innerHeight / rows + (Math.random() - 0.5) * 30;
        pts.push({ ox, oy, x: ox, y: oy, ph: Math.random() * Math.PI * 2, sp: 0.4 + Math.random() * 0.6 });
      }
    }
    pts.forEach((p) => {
      p.near = pts.filter((q) => q !== p)
        .sort((a, b) => (a.ox - p.ox) ** 2 + (a.oy - p.oy) ** 2 - ((b.ox - p.ox) ** 2 + (b.oy - p.oy) ** 2))
        .slice(0, 4);
    });
  };

  const draw = (t) => {
    g.clearRect(0, 0, canvas.width, canvas.height);
    const time = t / 1000;
    pts.forEach((p) => {
      p.x = p.ox + Math.cos(time * p.sp + p.ph) * 25;
      p.y = p.oy + Math.sin(time * p.sp * 0.8 + p.ph) * 25;
    });
    pts.forEach((p) => {
      const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      const a = Math.max(0.03, 0.35 - d / 1400);
      g.strokeStyle = `rgba(255,255,255,${a * 0.5})`;
      p.near.forEach((q) => { g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); });
      g.fillStyle = `rgba(255,255,255,${a})`;
      g.beginPath(); g.arc(p.x, p.y, 1.8, 0, Math.PI * 2); g.fill();
    });
    if (!still) requestAnimationFrame(draw);
  };

  build();
  requestAnimationFrame(draw);
  addEventListener('resize', build);
  addEventListener('pointermove', (e) => { mouse = { x: e.clientX, y: e.clientY }; });

  /* ---------- áudio: libera sozinho no primeiro clique/tecla ---------- */
  let ctx = null;
  let sfxOn = localStorage.getItem('dex-sfx') !== 'off';

  const unlock = () => {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  };
  window.addEventListener('pointerdown', unlock, { once: true });
  window.addEventListener('keydown', unlock, { once: true });

  const beep = (freq = 880, dur = 0.04, vol = 0.03) => {
    if (!sfxOn || !ctx || ctx.state !== 'running') return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  };

  const sfxBtn = document.getElementById('sfx-btn');
  const paintSfx = () => { sfxBtn.textContent = sfxOn ? 'SFX: ON' : 'SFX: OFF'; };
  paintSfx();
  sfxBtn.addEventListener('click', (e) => {
    e.preventDefault();
    sfxOn = !sfxOn;
    localStorage.setItem('dex-sfx', sfxOn ? 'on' : 'off');
    paintSfx();
    beep(1200, 0.06);
  });

  /* ---------- relógio ---------- */
  const clock = document.getElementById('clock');
  const date = document.getElementById('date');
  const pad = (n) => String(n).padStart(2, '0');
  const tick = () => {
    const d = new Date();
    clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    date.textContent = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- linha de boot (só decoração, não bloqueia nada) ---------- */
  const bootEl = document.getElementById('boot');
  const bootLines = [
    '> LOADING OPERATOR RECORD ... OK',
    '> LINK ESTABLISHED // NODE 001',
    '> WELCOME BACK, VISITOR.',
  ];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const typeLine = (text, done) => {
    if (reduced) { bootEl.textContent = text; done(); return; }
    let i = 0;
    const step = () => {
      bootEl.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(step, 22);
      else setTimeout(done, 600);
    };
    step();
  };
  let li = 0;
  const nextBoot = () => { if (li < bootLines.length) typeLine(bootLines[li++], nextBoot); };
  if (document.body.classList.contains('booted')) nextBoot();
  else window.addEventListener('dex:booted', nextBoot, { once: true });

  /* ---------- troca de telas ---------- */
  const links = [...document.querySelectorAll('nav a[data-screen]')];
  const screens = [...document.querySelectorAll('.screen')];

  const show = (id, push = true) => {
    if (!document.getElementById(id)) return;
    screens.forEach((s) => s.classList.toggle('active', s.id === id));
    links.forEach((a) => a.classList.toggle('active', a.dataset.screen === id));
    if (push) history.replaceState(null, '', `#${id}`);
    beep(660, 0.05);
  };

  links.forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    show(a.dataset.screen);
  }));

  document.addEventListener('keydown', (e) => {
    if (e.target.closest?.('input, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
    const n = Number(e.key);
    if (n >= 1 && n <= links.length) show(links[n - 1].dataset.screen);
  });

  const initial = location.hash.slice(1);
  if (initial) show(initial, false);

  document.querySelectorAll('a').forEach((a) => a.addEventListener('mouseenter', () => beep(1400, 0.02, 0.015)));

  /* ---------- linhas de cada tela digitam em sequência ---------- */
  screens.forEach((s) => {
    [...s.querySelectorAll('h2, p, li, tr, figure, .support')].forEach((el, i) => {
      el.classList.add('ln');
      el.style.setProperty('--i', i);
    });
  });

  /* ---------- linha de comando ---------- */
  const LINKS = {
    github: 'https://github.com/Samwns',
    youtube: 'https://www.youtube.com/@DEX-i1f',
    instagram: 'https://www.instagram.com/_dex_i1f/',
    livepix: LIVEPIX_URL,
    coffee: 'https://www.buymeacoffee.com/',
    playlist: `https://music.youtube.com/playlist?list=${PLAYLIST_ID}`,
  };
  const ALIASES = { '1': 'dossie', '2': 'projetos', '3': 'workstation', '4': 'diretivas', '5': 'contato',
    about: 'dossie', sobre: 'dossie', projects: 'projetos', setup: 'workstation', todo: 'diretivas', contact: 'contato' };

  const form = document.getElementById('cmd');
  const input = document.getElementById('cmd-input');
  const log = document.getElementById('cmd-log');
  const print = (text, cls = '') => {
    const p = document.createElement('p');
    p.textContent = text;
    if (cls) p.className = cls;
    log.appendChild(p);
    while (log.children.length > 8) log.firstChild.remove();
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = input.value.trim();
    input.value = '';
    if (!raw) return;
    const cmd = raw.toLowerCase().replace(/^[#/]/, '');
    print(`> ${raw}`);
    beep(880, 0.04);

    const screen = ALIASES[cmd] || cmd;
    if (document.getElementById(screen)?.classList.contains('screen')) {
      show(screen);
      print(`OPENING ${screen.toUpperCase()} ... OK`, 'out');
    } else if (LINKS[cmd]) {
      window.open(LINKS[cmd], '_blank', 'noopener');
      print(`RELAY -> ${cmd.toUpperCase()}`, 'out');
    } else if (cmd === 'help' || cmd === 'ajuda') {
      print('TELAS: dossie projetos workstation diretivas contato', 'out');
      print('LINKS: github youtube instagram livepix coffee playlist', 'out');
      print('OUTROS: clear date whoami sfx play pause next prev', 'out');
    } else if (cmd === 'clear' || cmd === 'cls') {
      log.innerHTML = '';
    } else if (cmd === 'date') {
      print(new Date().toLocaleString('pt-BR'), 'out');
    } else if (cmd === 'whoami') {
      print('visitor@node-001 // acesso público', 'out');
    } else if (['play', 'pause', 'next', 'prev'].includes(cmd)) {
      document.getElementById(cmd === 'pause' ? 'play-btn' : `${cmd}-btn`).click();
      print(`MUSIC // ${cmd.toUpperCase()}`, 'out');
    } else if (cmd === 'sfx') {
      sfxBtn.click();
      print(`SFX ${sfxOn ? 'ON' : 'OFF'}`, 'out');
    } else {
      print(`'${raw}' NÃO É UM COMANDO RECONHECIDO. DIGITE help.`, 'out');
      beep(180, 0.12, 0.04);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); }
  });

  /* ---------- fila de diretivas (salva no navegador) ---------- */
  const KEY = 'dex-queue';
  const saved = new Set(JSON.parse(localStorage.getItem(KEY) || '["d1"]'));
  document.querySelectorAll('#queue li').forEach((item) => {
    item.classList.toggle('done', saved.has(item.dataset.id));
    item.addEventListener('click', () => {
      item.classList.toggle('done');
      if (item.classList.contains('done')) saved.add(item.dataset.id);
      else saved.delete(item.dataset.id);
      localStorage.setItem(KEY, JSON.stringify([...saved]));
      beep(item.classList.contains('done') ? 990 : 440, 0.06);
    });
  });

  /* ---------- logo ASCII: DEX vira SAMWNS ao passar o mouse ---------- */
  (() => {
    const cv = document.getElementById('logo-grid');
    const c = cv.getContext('2d');
    const CHARS = '.:+*#%@0369';
    const SPRING = 0.025, DAMPING = 0.5, PUSH_RADIUS = 5, PUSH_FORCE = 30;
    let size, step, cols, rows, w, h, cells = [];
    const mouse = { col: -999, row: -999, moving: false };
    let idle, hovering = false;
    const WORD_A = 'DEX', WORD_B = 'SAMWNS';

    const setup = () => {
      const dpr = window.devicePixelRatio || 1;
      w = cv.clientWidth; h = cv.clientHeight;
      if (!w || !h) return;
      size = w < 700 ? 3 : 6; step = size + (w < 700 ? 1 : 2);
      cols = Math.floor(w / step); rows = Math.floor(h / step);
      cv.width = w * dpr; cv.height = h * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);

      // desenha a palavra numa tela pequena e lê quais células ficam acesas
      const sample = (word) => {
        const s = document.createElement('canvas');
        s.width = cols; s.height = rows;
        const sc = s.getContext('2d');
        sc.fillStyle = '#000'; sc.fillRect(0, 0, cols, rows);
        sc.fillStyle = '#fff'; sc.textAlign = 'center'; sc.textBaseline = 'middle';
        let fs = rows * 1.05;
        sc.font = `900 ${fs}px Arial, Helvetica, sans-serif`;
        const tw = sc.measureText(word).width;
        if (tw > cols * 0.95) { fs *= (cols * 0.95) / tw; sc.font = `900 ${fs}px Arial, Helvetica, sans-serif`; }
        sc.fillText(word, cols / 2, rows / 2 + fs * 0.04);
        const { data } = sc.getImageData(0, 0, cols, rows);
        return (i) => data[i * 4] / 255 > 0.5;
      };
      const litA = sample(WORD_A), litB = sample(WORD_B);

      cells = [];
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          const i = r * cols + col;
          const a = litA(i), b = litB(i);
          cells.push({ col, r, a, b, lit: hovering ? b : a, want: null, at: 0,
            ch: CHARS[(Math.random() * CHARS.length) | 0], ox: 0, oy: 0, vx: 0, vy: 0 });
        }
      }
    };

    // cada célula troca num instante aleatório: a palavra "se desfaz" e forma a outra
    const morph = (toB) => {
      if (hovering === toB) return;
      hovering = toB;
      const now = performance.now();
      const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      for (const k of cells) {
        const target = toB ? k.b : k.a;
        if (target === k.lit) { k.at = 0; continue; }
        if (instant) { k.lit = target; continue; }
        k.want = target;
        k.at = now + Math.random() * 450;
      }
      if (instant) render();
    };
    const settle = () => {
      const now = performance.now();
      for (const k of cells) if (k.at && now >= k.at) { k.lit = k.want; k.at = 0; }
    };

    const render = () => {
      if (!cells.length) return;
      c.clearRect(0, 0, w, h);
      c.fillStyle = '#141414';
      for (const k of cells) c.fillRect(k.col * step, k.r * step, size, size);
      c.font = `${size + 3}px monospace`;
      c.textBaseline = 'top'; c.textAlign = 'center';
      c.fillStyle = '#e8e8e8';
      for (const k of cells) {
        if (!k.lit) continue;
        c.fillText(k.ch, (k.col + Math.round(k.ox)) * step + size / 2, (k.r + Math.round(k.oy)) * step);
      }
    };

    const physics = () => {
      for (const k of cells) {
        if (!k.lit) continue;
        if (mouse.moving) {
          const dx = k.col + k.ox - mouse.col, dy = k.r + k.oy - mouse.row;
          const d = Math.hypot(dx, dy);
          if (d < PUSH_RADIUS && d > 0) {
            const f = (1 - d / PUSH_RADIUS) ** 2 * PUSH_FORCE;
            k.vx += (dx / d) * f; k.vy += (dy / d) * f;
          }
        }
        k.vx = (k.vx - k.ox * SPRING) * DAMPING;
        k.vy = (k.vy - k.oy * SPRING) * DAMPING;
        k.ox += k.vx; k.oy += k.vy;
        if (Math.abs(k.ox) < 0.01 && Math.abs(k.vx) < 0.01) k.ox = k.vx = 0;
        if (Math.abs(k.oy) < 0.01 && Math.abs(k.vy) < 0.01) k.oy = k.vy = 0;
      }
    };

    const loop = () => { settle(); physics(); render(); requestAnimationFrame(loop); };

    const start = () => {
      setup(); render();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      setInterval(() => { for (const k of cells) if (k.lit) k.ch = CHARS[(Math.random() * CHARS.length) | 0]; }, 60);
      requestAnimationFrame(loop);
    };

    addEventListener('resize', () => { setup(); render(); });
    cv.addEventListener('pointermove', (e) => {
      const rect = cv.getBoundingClientRect();
      mouse.col = (e.clientX - rect.left) / step; mouse.row = (e.clientY - rect.top) / step;
      mouse.moving = true;
      clearTimeout(idle); idle = setTimeout(() => { mouse.moving = false; }, 50);
    });
    cv.addEventListener('pointerenter', () => morph(true));
    cv.addEventListener('pointerleave', () => { mouse.col = mouse.row = -999; mouse.moving = false; morph(false); });

    if (document.body.classList.contains('booted')) start();
    else window.addEventListener('dex:booted', () => requestAnimationFrame(start), { once: true });
  })();

  /* ---------- player da playlist (YouTube) ---------- */
  (() => {
    const title = document.getElementById('track-title');
    const state = document.getElementById('track-state');
    const playBtn = document.getElementById('play-btn');
    const eq = document.querySelector('.widget .eq');
    let player = null, ready = false, wantPlay = false, skipped = 0;

    eq.classList.add('paused');

    const paint = (playing) => {
      playBtn.textContent = playing ? 'PAUSE' : 'PLAY';
      playBtn.setAttribute('aria-label', playing ? 'Pausar' : 'Tocar');
      eq.classList.toggle('paused', !playing);
    };

    const play = () => { wantPlay = true; if (ready) player.playVideo(); };

    window.onYouTubeIframeAPIReady = () => {
      player = new YT.Player('yt-player', {
        width: '100%',
        height: '100%',
        videoId: TRACKS[0][0],
        playerVars: { playlist: TRACKS.slice(1).map((t) => t[0]).join(','), loop: 1, controls: 0, rel: 0, playsinline: 1 },
        events: {
          onReady: () => {
            ready = true;
            player.setVolume(60);
            state.textContent = `PRONTO // ${TRACKS.length} FAIXAS`;
            title.textContent = `01/${TRACKS.length} ${TRACKS[0][1].toUpperCase()}`;
            if (wantPlay) player.playVideo();
          },
          onStateChange: (e) => {
            const playing = e.data === YT.PlayerState.PLAYING;
            paint(playing);
            const id = player.getVideoData?.().video_id;
            const n = TRACKS.findIndex((t) => t[0] === id);
            if (n >= 0) title.textContent = `${String(n + 1).padStart(2, '0')}/${TRACKS.length} ${TRACKS[n][1].toUpperCase()}`;
            if (playing) { skipped = 0; state.textContent = 'TOCANDO // ROKZIN'; }
            else if (e.data === YT.PlayerState.PAUSED) state.textContent = 'PAUSADO';
            else if (e.data === YT.PlayerState.BUFFERING) state.textContent = 'CARREGANDO...';
          },
          // 101/150 = o dono do vídeo bloqueou tocar fora do YouTube: pula pra próxima
          onError: (e) => {
            skipped += 1;
            if ((e.data === 101 || e.data === 150) && skipped < 25) {
              state.textContent = `FAIXA BLOQUEADA // PULANDO (${skipped})`;
              setTimeout(() => player.nextVideo(), 400);
            } else {
              state.textContent = 'SEM SINAL // ABRA NO YT MUSIC';
            }
          },
        },
      });
    };

    const api = document.createElement('script');
    api.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(api);

    playBtn.addEventListener('click', () => {
      if (!ready) { play(); return; }
      if (player.getPlayerState() === YT.PlayerState.PLAYING) { wantPlay = false; player.pauseVideo(); }
      else play();
    });
    document.getElementById('next-btn').addEventListener('click', () => { if (ready) player.nextVideo(); });
    document.getElementById('prev-btn').addEventListener('click', () => { if (ready) player.previousVideo(); });

    // começa a tocar sozinho na primeira interação (o navegador não deixa antes disso)
    const firstTouch = (e) => {
      if (e.target.closest?.('.player-ctrl')) return;
      play();
    };
    window.addEventListener('pointerdown', firstTouch, { once: true });
    window.addEventListener('keydown', firstTouch, { once: true });
  })();
})();
