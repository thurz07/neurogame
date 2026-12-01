// FÍSICA
window.phasesDatabase = window.phasesDatabase || {};

window.phasesDatabase['fisica'] = {
    '1em': [
        // =========================================================================
        // FASE 1: LEIS DE NEWTON (O SKATISTA E A INÉRCIA)
        // =========================================================================
        {
            phase: 1,
            title: 'As Leis de Newton e o Movimento',
            desc: 'Pilote o skatista (teclado ou botões), bata na pedra e identifique qual Lei da Física explica o acontecimento.',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                // Limpa o jogo anterior (animação e teclado) caso a fase seja aberta de novo
                if (window._skateRaf) cancelAnimationFrame(window._skateRaf);
                if (window._skateKeys) {
                    window.removeEventListener('keydown', window._skateKeys.down);
                    window.removeEventListener('keyup', window._skateKeys.up);
                    window.removeEventListener('blur', window._skateKeys.blur);
                }

                let selectedAnswer = null;

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-5 select-none relative">
                        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Física • Fase 1</span>
                        </div>

                        <div class="bg-[#06101e] border border-cyan-900/50 rounded-xl p-4 flex items-center gap-4">
                            <div class="w-12 h-12 rounded-xl bg-cyan-950 border border-cyan-400 flex items-center justify-center text-cyan-400 text-2xl shrink-0 glow-accent">
                                <i class="fa-solid fa-shield"></i>
                            </div>
                            <div>
                                <h2 class="text-xl font-bold text-cyan-400">1ª Lei de Newton e Dinâmica</h2>
                                <p class="text-xs text-slate-300">Pilote o skatista: segure <strong>→</strong> para remar, use <strong>←</strong> para frear e <strong>Espaço</strong> para pular. Bata na pedra com o skate e observe o que acontece com o corpo do atleta.</p>
                            </div>
                        </div>

                        <div class="relative bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-4 flex flex-col gap-3 overflow-hidden shadow-inner">
                            <div class="flex flex-wrap justify-between items-center gap-x-4 gap-y-1 text-slate-500 text-[11px] px-2 font-mono">
                                <span>PISTA DE TESTES // V = <span id="skSpeed" class="text-cyan-300 font-bold">0.0</span> m/s // PEDRA A <span id="skDist" class="text-amber-300 font-bold">--</span> m</span>
                                <span id="statusIndicator" class="text-amber-400 font-bold">Segure → para começar a remar...</span>
                            </div>

                            <canvas id="skateCanvas" width="640" height="200" class="w-full rounded-lg bg-gradient-to-b from-transparent to-[#0b192e]/50" style="touch-action:none"></canvas>

                            <div class="flex flex-wrap justify-center items-center gap-3">
                                <button id="skBrake" type="button" class="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-600 transition-all flex items-center gap-2 cursor-pointer select-none" style="touch-action:none">
                                    <i class="fa-solid fa-hand"></i> <span>Frear (←)</span>
                                </button>
                                <button id="skPush" type="button" class="px-6 py-3 bg-cyan-400 hover:bg-cyan-300 text-[#06101e] font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer select-none" style="touch-action:none">
                                    <i class="fa-solid fa-person-skating text-sm"></i> <span>Remar (segure →)</span>
                                </button>
                                <button id="skJump" type="button" class="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-600 transition-all flex items-center gap-2 cursor-pointer select-none" style="touch-action:none">
                                    <i class="fa-solid fa-arrow-up"></i> <span>Pular (Espaço)</span>
                                </button>
                                <button id="btnResetSim" onclick="resetSkateSimulation()" class="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl border border-slate-600 transition-all cursor-pointer">
                                    <i class="fa-solid fa-rotate-left"></i> Reiniciar
                                </button>
                            </div>
                            <p class="text-center text-[10px] text-slate-500">Teclado: → ou D = remar • ← ou A = frear • Espaço ou ↑ = pular. No celular, use os botões.</p>
                        </div>

                        <div class="bg-[#06101e] p-5 rounded-2xl border border-slate-800 space-y-4">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-200">Qual Lei de Newton explica o motivo de o skatista ter sido arremessado para a frente após o skate travar na pedra?</h3>
                                <p class="text-xs text-slate-400 mt-1">Clique na alternativa correta:</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button onclick="selectNewtonLaw(1)" id="lawOpt1" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">1ª Lei de Newton</span>
                                    <span class="text-[11px] text-slate-400">Princípio da Inércia</span>
                                </button>

                                <button onclick="selectNewtonLaw(2)" id="lawOpt2" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">2ª Lei de Newton</span>
                                    <span class="text-[11px] text-slate-400">Princípio Fundamental (F = m · a)</span>
                                </button>

                                <button onclick="selectNewtonLaw(3)" id="lawOpt3" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">3ª Lei de Newton</span>
                                    <span class="text-[11px] text-slate-400">Princípio da Ação e Reação</span>
                                </button>
                            </div>

                            <div id="feedbackContainer" class="flex flex-col items-center gap-3">
                                <div id="feedbackPhysics" class="min-h-[28px] flex items-center justify-center text-center text-xs font-semibold"></div>
                                <div id="actionButtonsArea" class="flex items-center gap-3 hidden">
                                    <button id="btnRetryPhase" onclick="resetSkateSimulation()" class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-rotate-right"></i> Tentar Novamente
                                    </button>
                                    <button onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#06101e] text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-circle-check"></i> Concluir
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;

                const cv = container.querySelector('#skateCanvas');
                const cx = cv.getContext('2d');
                const statusIndicator = container.querySelector('#statusIndicator');
                const feedbackPhysics = container.querySelector('#feedbackPhysics');
                const actionButtonsArea = container.querySelector('#actionButtonsArea');
                const speedEl = container.querySelector('#skSpeed');
                const distEl = container.querySelector('#skDist');

                // ---------------------------------------------------------------
                // Constantes do mundo (1 metro = 20 pixels)
                // ---------------------------------------------------------------
                const W = 640, H = 200;
                const FLOOR = 170;          // linha do chão na tela
                const SKATER_SCREEN_X = 170; // posição do skatista na tela enquanto a câmera o acompanha
                const PPM = 20;             // pixels por metro
                const BOARD_W = 64;         // comprimento do skate
                const ROCK_W = 56, ROCK_H = 44;
                const GRAV_BOARD = 1500;    // gravidade do pulo (px/s²)
                const GRAV_BODY = 1000;     // gravidade do corpo do skatista (px/s²)
                const SKATER_STAND = 56;    // altura do centro do skatista em cima do skate
                const keys = { push: false, brake: false, jumpReq: false };

                let S = null;
                let statusText = '';

                const setStatus = (text, cls) => {
                    if (text === statusText) return;
                    statusText = text;
                    statusIndicator.className = cls;
                    statusIndicator.textContent = text;
                };

                const nextRock = (from) => from + 650 + Math.random() * 350;

                const initWorld = () => {
                    S = {
                        mode: 'ride', t: 0,
                        x: 0, v: 0, jy: 0, jv: 0,        // skate: posição, velocidade, altura do pulo
                        camX: 0,
                        rock: nextRock(300),
                        rockCleared: false,
                        passed: 0,
                        impactV: 0, impactX: 0, crashT: -9,
                        bx: 0, bv: 0, tilt: 0,           // skate depois da batida (recuo e inclinação)
                        sk: null,                        // corpo do skatista depois da batida
                        note: null
                    };
                    statusText = '';
                    setStatus('Segure → para começar a remar...', 'text-amber-400 font-bold');
                };

                // ---------------------------------------------------------------
                // Batida: o skate para na pedra, o corpo CONTINUA (inércia)
                // ---------------------------------------------------------------
                const crash = () => {
                    S.mode = 'crash';
                    S.crashT = S.t;
                    S.x = S.rock + 8 - BOARD_W / 2;   // skate encostado na pedra
                    S.bx = S.x;
                    S.impactX = S.x;
                    S.impactV = S.v;
                    S.camX = S.x;                      // a câmera para: dá pra ver o corpo sendo arremessado
                    S.bv = -Math.min(70, S.v * 0.22);  // o skate recua um pouquinho
                    S.tilt = -0.55;
                    S.sk = {
                        x: S.x + 12,
                        cy: Math.max(SKATER_STAND + S.jy, ROCK_H + 22),
                        vx: Math.max(130, S.v * 1.15),
                        vy: Math.max(240, Math.min(390, S.v * 1.3)) + Math.max(0, S.jv) * 0.3,
                        th: 0, om: 2.8, maxX: S.x + 12, done: false
                    };
                    S.v = 0;
                    setStatus('COLISÃO! O skate parou na pedra, mas o corpo continuou!', 'text-rose-400 font-bold');
                };

                const finishCrash = () => {
                    setStatus('O skatista parou à frente do skate. Pode responder a pergunta abaixo!', 'text-amber-400 font-bold');
                };

                // ---------------------------------------------------------------
                // Física (a cada quadro)
                // ---------------------------------------------------------------
                const update = (dt) => {
                    S.t += dt;

                    // pulo do skate (vale na corrida e na queda do skate depois da batida)
                    // se o skate já está por cima da pedra (depois de pular), ele pousa em cima dela e desce do outro lado
                    const overRock = S.mode === 'ride' && S.x + BOARD_W / 2 > S.rock + 10 && S.x - BOARD_W / 2 < S.rock + ROCK_W - 10;
                    const gnd = overRock ? ROCK_H - 8 : 0;
                    const grounded = S.jy <= gnd + 0.01 && S.jv <= 0;
                    if (S.mode === 'ride' && keys.jumpReq) { if (grounded) S.jv = 520; }
                    keys.jumpReq = false;
                    if (S.jy > gnd || S.jv !== 0) {
                        S.jv -= GRAV_BOARD * dt;
                        S.jy += S.jv * dt;
                        if (S.jy <= gnd) { S.jy = gnd; S.jv = 0; }
                    }

                    if (S.mode === 'ride') {
                        let a = 0;
                        if (keys.push) a += 190;                 // remada
                        if (keys.brake) a -= 260;                // freio
                        if (!keys.push && !keys.brake && S.v > 0) a -= 35; // atrito leve
                        S.v = Math.max(0, Math.min(300, S.v + a * dt));
                        S.x += S.v * dt;
                        S.camX = S.x;

                        const rx = S.rock;
                        const frontOnRock = S.x + BOARD_W / 2 >= rx + 8 && S.x - BOARD_W / 2 < rx + ROCK_W - 8;
                        if (!S.rockCleared && frontOnRock && S.jy < ROCK_H - 10) {
                            crash();
                        } else if (!S.rockCleared && S.x - BOARD_W / 2 > rx + ROCK_W) {
                            S.rockCleared = true;
                            S.passed++;
                            S.note = { text: 'Passou pela pedra! Para ver a 1ª Lei de Newton, bata nela com o skate.', until: S.t + 4 };
                        }

                        // Só cria uma nova pedra depois que a anterior sair completamente pela borda esquerda da tela
                        const rockScreenRight = SKATER_SCREEN_X + (S.rock + ROCK_W - S.camX);
                        if (S.rockCleared && rockScreenRight < -40) {
                            S.rock = nextRock(S.x);
                            S.rockCleared = false;
                        }

                        if (S.note && S.t < S.note.until) setStatus(S.note.text, 'text-amber-400 font-bold');
                        else if (S.v > 1) setStatus('Skatista em movimento...', 'text-cyan-400 font-bold animate-pulse');
                        else setStatus(S.x < 5 ? 'Segure → para começar a remar...' : 'Skatista parado. Segure → para remar.', 'text-amber-400 font-bold');
                    } else {
                        // skate depois da batida: recuo + inclinação voltando
                        S.bx += S.bv * dt;
                        S.bv *= Math.pow(0.02, dt);
                        S.tilt += (-0.1 - S.tilt) * Math.min(1, 5 * dt);

                        const k = S.sk;
                        if (!k.done) {
                            k.x += k.vx * dt;
                            if (k.x > k.maxX) k.maxX = k.x;
                            k.cy += k.vy * dt;
                            k.vy -= GRAV_BODY * dt;

                            // meia-altura do corpo girado (para ele NUNCA atravessar o chão)
                            const ext = () => 34 * Math.abs(Math.cos(k.th)) + 14 * Math.abs(Math.sin(k.th));

                            k.th = Math.min(1.5, k.th + k.om * dt);

                            // se o corpo passar sobre a pedra, desliza por cima sem rebater para trás do skate
                            const rx = S.rock, low = k.cy - ext();
                            if (k.x + 12 > rx + 4 && k.x - 12 < rx + ROCK_W - 4 && low < ROCK_H) {
                                k.cy = ROCK_H + ext();
                                if (k.vy < 0) k.vy = 0;
                            }

                            // chão
                            const m = ext();
                            if (k.cy <= m) {
                                k.cy = m;
                                if (k.vy < 0) k.vy = (k.vy < -90) ? -k.vy * 0.28 : 0;
                                k.vx -= Math.sign(k.vx) * 450 * dt;   // atrito com o chão
                                if (Math.abs(k.vx) < 6) k.vx = 0;
                                k.om = 7;                              // deita no chão
                                if (k.vx === 0 && k.vy === 0 && k.th >= 1.48) { k.done = true; finishCrash(); }
                            }

                            // câmera acompanha o corpo se ele sair da tela
                            if (k.x - S.camX + SKATER_SCREEN_X > W - 70) S.camX = k.x - (W - 70 - SKATER_SCREEN_X);
                        }
                    }

                    speedEl.textContent = (S.v / PPM).toFixed(1);
                    distEl.textContent = S.mode === 'ride'
                        ? (S.rockCleared ? '--' : Math.max(0, (S.rock - (S.x + BOARD_W / 2)) / PPM).toFixed(0))
                        : '0';
                };

                // ---------------------------------------------------------------
                // Desenho
                // ---------------------------------------------------------------
                const drawRock = (sx) => {
                    cx.save();
                    cx.translate(sx, FLOOR);
                    cx.scale(ROCK_W / 100, ROCK_H / 80);
                    cx.translate(0, -80);
                    cx.fillStyle = 'rgba(0,0,0,.6)'; cx.beginPath(); cx.ellipse(50, 75, 45, 5, 0, 0, 7); cx.fill();
                    cx.lineJoin = 'round';
                    cx.fillStyle = '#475569'; cx.strokeStyle = '#334155'; cx.lineWidth = 3;
                    cx.beginPath(); cx.moveTo(10, 70); cx.lineTo(25, 25); cx.lineTo(60, 10); cx.lineTo(90, 35); cx.lineTo(85, 70); cx.closePath(); cx.fill(); cx.stroke();
                    cx.fillStyle = '#64748b'; cx.beginPath(); cx.moveTo(25, 25); cx.lineTo(60, 10); cx.lineTo(50, 45); cx.lineTo(10, 70); cx.closePath(); cx.fill();
                    cx.fillStyle = '#334155'; cx.beginPath(); cx.moveTo(60, 10); cx.lineTo(90, 35); cx.lineTo(75, 50); cx.lineTo(50, 45); cx.closePath(); cx.fill();
                    cx.strokeStyle = '#10b981'; cx.lineWidth = 4; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(30, 20); cx.quadraticCurveTo(40, 15, 50, 22); cx.stroke();
                    cx.restore();
                };

                const drawBoard = (sx, jy, tilt) => {
                    cx.save();
                    cx.translate(sx, FLOOR - jy);
                    cx.rotate(tilt);
                    cx.fillStyle = '#0f172a'; cx.strokeStyle = '#94a3b8'; cx.lineWidth = 1.5;
                    [-20, 20].forEach(wx => { cx.beginPath(); cx.arc(wx, -6, 6, 0, 7); cx.fill(); cx.stroke(); });
                    cx.fillStyle = '#06b6d4'; cx.strokeStyle = '#ffffff'; cx.lineWidth = 1.5;
                    cx.beginPath(); cx.roundRect ? cx.roundRect(-BOARD_W / 2, -19, BOARD_W, 8, 4) : cx.rect(-BOARD_W / 2, -19, BOARD_W, 8); cx.fill(); cx.stroke();
                    cx.restore();
                };

                // skatista no estilo da fase: cabeça ciano, camiseta vermelha, braço amarelo, calça azul
                const drawSkater = (sx, sy, th, kick) => {
                    cx.save();
                    cx.translate(sx, sy);
                    cx.rotate(th);
                    // perna de trás (remando) ou parada
                    cx.fillStyle = '#2563eb'; cx.strokeStyle = '#2563eb'; cx.lineCap = 'round';
                    if (kick) {
                        const a = 0.35 + 0.45 * Math.sin(S.t * 13);
                        cx.lineWidth = 6; cx.beginPath(); cx.moveTo(-4, 12); cx.lineTo(-4 - 44 * Math.sin(a), 12 + 44 * Math.cos(a)); cx.stroke();
                    } else { cx.fillRect(-7, 12, 6, 20); }
                    cx.fillRect(1, 12, 6, 20);
                    // tronco
                    cx.fillStyle = '#ef4444'; cx.fillRect(-8, -14, 16, 26);
                    // braço
                    cx.save(); cx.translate(0, -6); cx.rotate(-0.25 + (kick ? Math.sin(S.t * 13) * 0.2 : 0)); cx.fillStyle = '#fde68a'; cx.fillRect(-12, -2.5, 24, 5); cx.restore();
                    // cabeça
                    cx.fillStyle = '#22d3ee'; cx.strokeStyle = '#0f172a'; cx.lineWidth = 2.5;
                    cx.beginPath(); cx.arc(0, -26, 10, 0, 7); cx.fill(); cx.stroke();
                    cx.fillStyle = 'rgba(255,255,255,.6)'; cx.beginPath(); cx.arc(-3.5, -29, 2.6, 0, 7); cx.fill();
                    cx.restore();
                };

                const draw = () => {
                    cx.clearRect(0, 0, W, H);

                    // prédios ao fundo (movem devagar: dá sensação de profundidade)
                    cx.fillStyle = '#0a1c33';
                    const par = S.camX * 0.25, first = Math.floor(par / 70) - 1;
                    for (let i = first; i < first + 12; i++) {
                        const bh = 36 + ((i * 7919) % 5 + 5) % 5 * 14;
                        cx.fillRect(i * 70 - par, FLOOR - bh, 52, bh);
                    }

                    // chão
                    cx.fillStyle = '#0b192e'; cx.fillRect(0, FLOOR, W, H - FLOOR);
                    cx.fillStyle = '#475569'; cx.fillRect(0, FLOOR, W, 4);
                    cx.fillStyle = 'rgba(148,163,184,.25)';
                    const off = ((S.camX % 60) + 60) % 60;
                    for (let x = -off; x < W; x += 60) cx.fillRect(x, FLOOR + 14, 28, 3);

                    // pedra
                    const rsx = SKATER_SCREEN_X + (S.rock - S.camX);
                    if (rsx > -90 && rsx < W + 90) drawRock(rsx);

                    // skate
                    const bxw = S.mode === 'ride' ? S.x : S.bx;
                    const bsx = SKATER_SCREEN_X + (bxw - S.camX);
                    drawBoard(bsx, S.jy, S.mode === 'ride' ? 0 : S.tilt);

                    // skatista
                    if (S.mode === 'ride') {
                        const lean = keys.push ? 0.12 : keys.brake ? -0.12 : 0;
                        drawSkater(bsx, FLOOR - (SKATER_STAND + S.jy), lean, keys.push && S.jy <= 0.01);
                    } else {
                        const k = S.sk;
                        drawSkater(SKATER_SCREEN_X + (k.x - S.camX), FLOOR - k.cy, k.th, false);
                        if (S.t - S.crashT < 1.1) {
                            cx.font = '28px sans-serif'; cx.textAlign = 'center';
                            cx.globalAlpha = Math.max(0, 1 - (S.t - S.crashT) / 1.1);
                            cx.fillText('💥', rsx + 6, FLOOR - 52);
                            cx.globalAlpha = 1;
                        }
                    }

                    // dica no começo
                    if (S.mode === 'ride' && S.x < 5 && S.v < 1) {
                        cx.font = 'bold 13px sans-serif'; cx.textAlign = 'center'; cx.fillStyle = 'rgba(103,232,249,.9)';
                        cx.fillText('Segure → (ou o botão Remar) para acelerar', W / 2 + 60, 34);
                    }
                };

                // ---------------------------------------------------------------
                // Controles: teclado e botões (segurar = remar / frear)
                // ---------------------------------------------------------------
                const releaseAll = () => { keys.push = false; keys.brake = false; };
                const onDown = (e) => {
                    if (!cv.isConnected) return;
                    const tag = e.target && e.target.tagName;
                    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
                    const k = e.key;
                    if (k === 'ArrowRight' || k === 'd' || k === 'D') { keys.push = true; e.preventDefault(); }
                    else if (k === 'ArrowLeft' || k === 'a' || k === 'A') { keys.brake = true; e.preventDefault(); }
                    else if (k === ' ' || k === 'ArrowUp' || k === 'w' || k === 'W') { if (!e.repeat) keys.jumpReq = true; e.preventDefault(); }
                };
                const onUp = (e) => {
                    const k = e.key;
                    if (k === 'ArrowRight' || k === 'd' || k === 'D') keys.push = false;
                    else if (k === 'ArrowLeft' || k === 'a' || k === 'A') keys.brake = false;
                };
                window.addEventListener('keydown', onDown);
                window.addEventListener('keyup', onUp);
                window.addEventListener('blur', releaseAll);
                window._skateKeys = { down: onDown, up: onUp, blur: releaseAll };

                const hold = (id, flag) => {
                    const b = container.querySelector(id);
                    const on = (e) => { e.preventDefault(); keys[flag] = true; b.classList.add('ring-2', 'ring-cyan-300'); };
                    const off = () => { keys[flag] = false; b.classList.remove('ring-2', 'ring-cyan-300'); };
                    b.addEventListener('pointerdown', on);
                    b.addEventListener('pointerup', off);
                    b.addEventListener('pointerleave', off);
                    b.addEventListener('pointercancel', off);
                };
                hold('#skPush', 'push');
                hold('#skBrake', 'brake');
                container.querySelector('#skJump').addEventListener('pointerdown', (e) => { e.preventDefault(); keys.jumpReq = true; });

                // ---------------------------------------------------------------
                // Reiniciar e responder
                // ---------------------------------------------------------------
                window.resetSkateSimulation = function() {
                    releaseAll();
                    keys.jumpReq = false;
                    initWorld();
                    feedbackPhysics.innerHTML = '';
                    actionButtonsArea.classList.add('hidden');

                    [1, 2, 3].forEach(num => {
                        const btn = container.querySelector(`#lawOpt${num}`);
                        btn.className = "p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer";
                    });
                };

                window.selectNewtonLaw = function(lawNumber) {
                    selectedAnswer = lawNumber;
                    actionButtonsArea.classList.remove('hidden');

                    [1, 2, 3].forEach(num => {
                        const btn = container.querySelector(`#lawOpt${num}`);
                        if (num === lawNumber) {
                            btn.className = "p-4 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 transition-all text-left flex flex-col gap-1 cursor-pointer glow-accent";
                        } else {
                            btn.className = "p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] transition-all text-left flex flex-col gap-1 cursor-pointer opacity-60";
                        }
                    });

                    if (lawNumber === 1) {
                        feedbackPhysics.className = "w-full text-left";
                        feedbackPhysics.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-emerald-400">🎉 Correto! 1ª Lei de Newton (Princípio da Inércia)</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Explicação do fenômeno:</strong> Todo corpo tende a manter seu estado de repouso ou de movimento retilíneo uniforme a menos que uma força resultante atue sobre ele. A pedra aplicou uma força de frenagem apenas no <strong>skate</strong>, mas nenhuma força segurou o <strong>corpo do skatista</strong>, que continuou avançando pela própria inércia.</p>
                            </div>`;
                        container.querySelector('#btnRetryPhase').classList.add('hidden');
                        if (window.gameProgress) window.gameProgress.completePhase('fisica', '1em', 1);
                    } else if (lawNumber === 2) {
                        feedbackPhysics.className = "w-full text-left";
                        feedbackPhysics.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Você escolheu a 2ª Lei de Newton</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> A 2ª Lei (<em>F = m · a</em>) relaciona a força resultante aplicada a um corpo com a aceleração que ela produz. Aqui, o arremesso para a frente não ocorreu por uma força empurrando o atleta, mas pela <strong>ausência de força</strong> sobre o corpo dele enquanto o skate parava — o que define a <strong>Inércia (1ª Lei)</strong>.</p>
                            </div>`;
                        container.querySelector('#btnRetryPhase').classList.remove('hidden');
                    } else if (lawNumber === 3) {
                        feedbackPhysics.className = "w-full text-left";
                        feedbackPhysics.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Você escolheu a 3ª Lei de Newton</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> A 3ª Lei (Ação e Reação) explica a troca de forças durante o impacto entre o skate e a pedra (o skate empurra a pedra para a frente e a pedra empurra o skate para trás). Porém, o fato de o skatista <strong>continuar em movimento no ar</strong> deve-se à <strong>Inércia (1ª Lei)</strong>.</p>
                            </div>`;
                        container.querySelector('#btnRetryPhase').classList.remove('hidden');
                    }
                };

                // ---------------------------------------------------------------
                // Laço de animação
                // ---------------------------------------------------------------
                initWorld();
                let last = performance.now();
                const tick = (now) => {
                    if (!cv.isConnected) return;
                    const dt = Math.min(0.04, (now - last) / 1000);
                    last = now;
                    update(dt);
                    draw();
                    window._skateRaf = requestAnimationFrame(tick);
                };
                window._skateRaf = requestAnimationFrame(tick);
            }
        },

        // =========================================================================
        // FASE 2: PILOTE O CARRO DE FÓRMULA 1
        // =========================================================================
        {
            phase: 2,
            title: 'Velocidade Média e Aceleração na F1',
            desc: 'Pilote o carro de Fórmula 1 acelerando até a linha de chegada e observe como a física calcula sua velocidade.',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                let carPositionPercent = 0;
                let speedKmh = 0;
                let isAccelerating = false;
                let isBraking = false;
                let gameLoopId = null;
                let hasFinishedRace = false;

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-5 select-none relative">
                        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Física • Fase 2</span>
                        </div>

                        <div class="bg-[#0b192e] border border-cyan-400/40 rounded-xl p-3.5 flex items-center gap-3 shadow-md">
                            <div class="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400 shrink-0">
                                <i class="fa-solid fa-robot text-lg"></i>
                            </div>
                            <div class="text-xs">
                                <span class="font-bold text-cyan-400 block uppercase tracking-wider">DICA DA IA FÍSICA:</span>
                                <p class="text-slate-300">"Pressione o pedal de <strong>ACELERAR</strong> para ganhar velocidade ou o <strong>FREIO</strong> para desacelerar!"</p>
                            </div>
                        </div>

                        <div class="relative bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-4 h-64 overflow-hidden flex flex-col justify-between shadow-inner">
                            <div class="grid grid-cols-3 items-center text-center text-xs font-bold border-b border-slate-800 pb-2">
                                <div class="text-left text-slate-400">STATUS: <span id="raceStatus" class="text-cyan-400">Na Largada</span></div>
                                <div class="bg-[#0b192e] px-4 py-1.5 rounded-full border border-cyan-400/50 flex justify-center items-center gap-2 glow-accent">
                                    <span class="text-slate-400 font-normal">VELOCÍMETRO:</span>
                                    <span class="text-amber-400 font-mono font-black text-base" id="liveSpeed">0 km/h</span>
                                </div>
                                <div class="text-right text-emerald-400 font-mono" id="liveMs">0.0 m/s</div>
                            </div>

                            <div id="f1Track" class="relative w-full h-28 border-b-4 border-slate-600 flex items-center overflow-hidden bg-gradient-to-r from-slate-900 via-[#0b192e] to-slate-900">
                                <div class="w-full border-t-2 border-dashed border-slate-500 absolute"></div>
                                <div class="absolute right-6 top-0 bottom-0 w-4 bg-amber-400 flex flex-col justify-between py-1 z-0 shadow-lg">
                                    <div class="w-full h-2 bg-black"></div>
                                    <div class="w-full h-2 bg-black"></div>
                                    <div class="w-full h-2 bg-black"></div>
                                    <div class="w-full h-2 bg-black"></div>
                                </div>

                                <div id="f1Car" class="absolute bottom-4 z-10 flex items-center" style="left: 0%;">
                                    <span class="text-4xl inline-block transform -scale-x-100">🏎️</span>
                                </div>
                            </div>

                            <div class="flex items-center justify-between bg-[#0b192e] p-3 rounded-xl border border-slate-800">
                                <div class="flex gap-2">
                                    <button id="btnAccelerate" 
                                            onmousedown="pressPedal('acc')" onmouseup="releasePedal('acc')" 
                                            ontouchstart="pressPedal('acc')" ontouchend="releasePedal('acc')"
                                            class="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-2 glow-accent">
                                        <i class="fa-solid fa-play"></i> ACELERAR
                                    </button>

                                    <button id="btnBrake" 
                                            onmousedown="pressPedal('brake')" onmouseup="releasePedal('brake')"
                                            ontouchstart="pressPedal('brake')" ontouchend="releasePedal('brake')"
                                            class="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center gap-2">
                                        <i class="fa-solid fa-ban"></i> FREAR
                                    </button>
                                </div>

                                <button onclick="resetF1Race()" class="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl border border-slate-600 transition-all cursor-pointer">
                                    <i class="fa-solid fa-rotate-left"></i> Reiniciar
                                </button>
                            </div>
                        </div>

                        <div class="bg-[#06101e] p-5 rounded-2xl border border-slate-800 space-y-4">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-200">Enquanto você manteve o botão "ACELERAR" pressionado, o que aconteceu fisicamente com o veículo?</h3>
                                <p class="text-xs text-slate-400 mt-1">Escolha a alternativa com base na sua experiência de pilotagem:</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button onclick="selectF1Answer(1)" id="f1Opt1" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Movimento Acelerado</span>
                                    <span class="text-[11px] text-slate-400">A velocidade aumentou a cada segundo pela força aplicada nos pneus.</span>
                                </button>

                                <button onclick="selectF1Answer(2)" id="f1Opt2" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Movimento Retilíneo Uniforme</span>
                                    <span class="text-[11px] text-slate-400">A velocidade se manteve nula e parada o tempo todo.</span>
                                </button>

                                <button onclick="selectF1Answer(3)" id="f1Opt3" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Movimento Retardado</span>
                                    <span class="text-[11px] text-slate-400">O carro perdeu velocidade até parar completamente.</span>
                                </button>
                            </div>

                            <div id="f1FeedbackContainer" class="flex flex-col items-center gap-3">
                                <div id="f1Feedback" class="min-h-[28px] flex items-center justify-center text-center text-xs font-semibold"></div>
                                <div id="f1ActionButtons" class="flex items-center gap-3 hidden">
                                    <button id="btnRetryF1" onclick="resetF1Race()" class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-rotate-right"></i> Tentar Novamente
                                    </button>
                                    <button onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#06101e] text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer glow-accent">
                                        <i class="fa-solid fa-circle-check"></i> Concluir
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;

                const f1Car = container.querySelector('#f1Car');
                const liveSpeed = container.querySelector('#liveSpeed');
                const liveMs = container.querySelector('#liveMs');
                const raceStatus = container.querySelector('#raceStatus');
                const f1Feedback = container.querySelector('#f1Feedback');
                const f1ActionButtons = container.querySelector('#f1ActionButtons');

                window.pressPedal = function(type) {
                    if (type === 'acc') isAccelerating = true;
                    if (type === 'brake') isBraking = true;
                };

                window.releasePedal = function(type) {
                    if (type === 'acc') isAccelerating = false;
                    if (type === 'brake') isBraking = false;
                };

                function updatePhysicsLoop() {
                    if (!hasFinishedRace) {
                        if (isAccelerating) {
                            speedKmh += 2.0;
                            if (speedKmh > 320) speedKmh = 320;
                        } else if (isBraking) {
                            speedKmh -= 4.0;
                            if (speedKmh < 0) speedKmh = 0;
                        } else {
                            if (speedKmh > 0) speedKmh -= 0.3;
                            if (speedKmh < 0) speedKmh = 0;
                        }

                        carPositionPercent += (speedKmh / 280);

                        if (carPositionPercent >= 86) {
                            carPositionPercent = 86;
                            hasFinishedRace = true;
                            raceStatus.className = "text-emerald-400 font-extrabold";
                            raceStatus.textContent = "CRUZOU A LINHA DE CHEGADA!";
                        } else if (speedKmh > 0) {
                            raceStatus.className = "text-cyan-400 font-bold";
                            raceStatus.textContent = "Em Corrida...";
                        }
                    }

                    const speedMs = (speedKmh / 3.6).toFixed(1);
                    f1Car.style.left = `${carPositionPercent}%`;
                    liveSpeed.textContent = `${Math.round(speedKmh)} km/h`;
                    liveMs.textContent = `${speedMs} m/s`;

                    gameLoopId = requestAnimationFrame(updatePhysicsLoop);
                }

                gameLoopId = requestAnimationFrame(updatePhysicsLoop);

                window.resetF1Race = function() {
                    carPositionPercent = 0;
                    speedKmh = 0;
                    isAccelerating = false;
                    isBraking = false;
                    hasFinishedRace = false;

                    raceStatus.className = "text-cyan-400 font-bold";
                    raceStatus.textContent = "Na Largada";
                    f1Car.style.left = '0%';
                    liveSpeed.textContent = '0 km/h';
                    liveMs.textContent = '0.0 m/s';
                    f1Feedback.innerHTML = '';
                    f1ActionButtons.classList.add('hidden');

                    [1, 2, 3].forEach(num => {
                        const btn = container.querySelector(`#f1Opt${num}`);
                        btn.className = "p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer";
                    });
                };

                window.selectF1Answer = function(optionNum) {
                    f1ActionButtons.classList.remove('hidden');

                    [1, 2, 3].forEach(num => {
                        const btn = container.querySelector(`#f1Opt${num}`);
                        if (num === optionNum) {
                            btn.className = "p-4 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 transition-all text-left flex flex-col gap-1 cursor-pointer glow-accent";
                        } else {
                            btn.className = "p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] transition-all text-left flex flex-col gap-1 cursor-pointer opacity-60";
                        }
                    });

                    if (optionNum === 1) {
                        f1Feedback.className = "w-full text-left";
                        f1Feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-emerald-400">🎉 Correto! Movimento Acelerado</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Explicação do fenômeno:</strong> No Movimento Uniformemente Variado (MUV), quando a força do motor gera uma aceleração no mesmo sentido do deslocamento (<em>a &gt; 0</em>), o módulo da velocidade aumenta continuamente a cada segundo (<em>v = v₀ + a · t</em>).</p>
                            </div>`;
                        container.querySelector('#btnRetryF1').classList.add('hidden');
                        if (window.gameProgress) window.gameProgress.completePhase('fisica', '1em', 2);
                    } else if (optionNum === 2) {
                        f1Feedback.className = "w-full text-left";
                        f1Feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Movimento Retilíneo Uniforme (MRU)</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> No MRU a aceleração é nula (<em>a = 0</em>) e a velocidade permanece sempre constante. Como o velocímetro subiu enquanto você segurava o acelerador, houve variação de velocidade — caracterizando o <strong>Movimento Acelerado</strong>.</p>
                            </div>`;
                        container.querySelector('#btnRetryF1').classList.remove('hidden');
                    } else if (optionNum === 3) {
                        f1Feedback.className = "w-full text-left";
                        f1Feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Movimento Retardado</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> O movimento retardado ocorre quando a aceleração aponta no sentido contrário ao movimento (como ao pisar no <strong>FREIO</strong>), fazendo o velocímetro diminuir. Ao acelerar para a frente, o movimento é <strong>Acelerado</strong>.</p>
                            </div>`;
                        container.querySelector('#btnRetryF1').classList.remove('hidden');
                    }
                };
            }
        },

        // =========================================================================
        // FASE 3: CARRINHO COM MOLA
        // =========================================================================
        {
            phase: 3,
            title: 'Carrinho a Fricção: Conservação de Energia',
            desc: 'Carregue a mola puxando o carrinho para trás para acumular Energia Potencial Elástica e solte para ver a conversão em movimento!',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                let chargeClicks = 0; 
                let maxClicks = 10;
                let isLaunched = false;
                let animToyId = null;

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-5 select-none relative">
                        
                        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Física • Fase 3</span>
                        </div>

                        <div class="bg-[#0b192e] border border-cyan-400/40 rounded-xl p-3.5 flex items-center gap-3 shadow-md">
                            <div class="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400 shrink-0">
                                <i class="fa-solid fa-robot text-lg"></i>
                            </div>
                            <div class="text-xs">
                                <span class="font-bold text-cyan-400 block uppercase tracking-wider">DICA DA IA FÍSICA:</span>
                                <p class="text-slate-300">"Puxe a mola para trás para comprimir e guardar <strong>Energia Potencial Elástica</strong>. Quando solta, ela virará <strong>Energia Cinética</strong>!"</p>
                            </div>
                        </div>

                        <div class="relative bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-4 h-64 overflow-hidden flex flex-col justify-between shadow-inner">
                            
                            <div class="grid grid-cols-3 items-center text-center text-xs font-bold border-b border-slate-800 pb-2">
                                <div class="text-left text-amber-400">ENERGIA DA MOLA: <span id="txtToyElast" class="font-mono">0%</span></div>
                                <div class="text-center text-cyan-400">STATUS: <span id="txtToyStatus">Puxe a mola para recuar</span></div>
                                <div class="text-right text-emerald-400">VELOCIDADE: <span id="txtToySpeed" class="font-mono">0 km/h</span></div>
                            </div>

                            <div id="toyTrack" class="relative w-full h-24 border-b-4 border-slate-600 flex items-center overflow-hidden bg-slate-900/60">
                                <div class="w-full border-t-2 border-dashed border-slate-600 absolute"></div>
                                
                                <svg class="absolute left-2 bottom-5 h-10 z-0" id="springSvgContainer" style="width: 120px;">
                                    <path id="springShape" d="M 0 20 C 10 5, 10 35, 20 20 C 30 5, 30 35, 40 20 C 50 5, 50 35, 60 20 C 70 5, 70 35, 80 20 C 90 5, 90 35, 100 20 C 110 5, 110 35, 120 20" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>

                                <div class="absolute right-5 top-0 bottom-0 w-3 bg-amber-400 flex flex-col justify-between py-1 z-0 shadow-md">
                                    <div class="w-full h-2 bg-black"></div>
                                    <div class="w-full h-2 bg-black"></div>
                                    <div class="w-full h-2 bg-black"></div>
                                </div>

                                <div id="toyCar" class="absolute bottom-3 text-4xl z-10" style="left: 120px;">
                                    <span class="inline-block transform -scale-x-100">🏎️</span>
                                </div>
                            </div>

                            <div class="flex items-center justify-between bg-[#0b192e] p-3 rounded-xl border border-slate-800">
                                <div class="flex items-center gap-3 w-1/2">
                                    <div class="w-full flex flex-col gap-1">
                                        <div class="flex justify-between text-[11px] font-bold text-slate-300">
                                            <span>Mola Comprimida:</span>
                                            <span id="txtToyBarPct" class="text-amber-400 font-mono">0%</span>
                                        </div>
                                        <div class="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-700">
                                            <div id="barToyCharge" class="h-full bg-gradient-to-r from-amber-500 to-emerald-400 w-0 transition-all"></div>
                                        </div>
                                    </div>
                                </div>

                                <div class="flex gap-2">
                                    <button onclick="chargeToyCar()" id="btnChargeToy" class="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-2 active:scale-95">
                                        <i class="fa-solid fa-backward"></i> Carregar Mola (+1)
                                    </button>

                                    <button onclick="launchToyCar()" id="btnLaunchToy" class="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-2 glow-accent">
                                        <i class="fa-solid fa-play"></i> Soltar Carrinho!
                                    </button>

                                    <button onclick="resetToyGame()" class="px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold border border-slate-600 cursor-pointer">
                                        <i class="fa-solid fa-rotate-left"></i>
                                    </button>
                                </div>
                            </div>

                        </div>

                        <div class="bg-[#06101e] p-5 rounded-2xl border border-slate-800 space-y-4">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-200">O que aconteceu com a energia quando você soltou a mola comprimida e o carrinho andou?</h3>
                                <p class="text-xs text-slate-400 mt-1">Selecione a alternativa correta:</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button onclick="selectToyQuiz(1)" id="toyOpt1" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Energia Potencial virou Cinética</span>
                                    <span class="text-[11px] text-slate-400">A energia guardada na mola virou movimento no carrinho.</span>
                                </button>

                                <button onclick="selectToyQuiz(2)" id="toyOpt2" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Energia Destruída</span>
                                    <span class="text-[11px] text-slate-400">A mola perdeu a energia e o carrinho andou por mágica.</span>
                                </button>

                                <button onclick="selectToyQuiz(3)" id="toyOpt3" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Energia Gravitacional</span>
                                    <span class="text-[11px] text-slate-400">O carrinho andou porque caiu de uma ladeira.</span>
                                </button>
                            </div>

                            <div id="toyFeedbackBox" class="flex flex-col items-center gap-3">
                                <div id="toyFeedbackText" class="min-h-[28px] flex items-center justify-center text-center text-xs font-semibold"></div>
                                <div id="toyActionBtns" class="flex items-center gap-3 hidden">
                                    <button id="btnRetryToy" onclick="resetToyGame()" class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-rotate-right"></i> Tentar Novamente
                                    </button>
                                    <button onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#06101e] text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer glow-accent">
                                        <i class="fa-solid fa-circle-check"></i> Concluir
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                `;

                const toyCar = container.querySelector('#toyCar');
                const springSvgContainer = container.querySelector('#springSvgContainer');
                const springShape = container.querySelector('#springShape');
                const txtToyElast = container.querySelector('#txtToyElast');
                const txtToyStatus = container.querySelector('#txtToyStatus');
                const txtToySpeed = container.querySelector('#txtToySpeed');
                const txtToyBarPct = container.querySelector('#txtToyBarPct');
                const barToyCharge = container.querySelector('#barToyCharge');
                const toyFeedbackText = container.querySelector('#toyFeedbackText');
                const toyActionBtns = container.querySelector('#toyActionBtns');

                function updateSpringVisual(springWidth) {
                    springSvgContainer.style.width = `${springWidth}px`;
                    const coils = 6;
                    const step = springWidth / coils;
                    let pathD = `M 0 20 `;
                    for (let i = 0; i < coils; i++) {
                        const x = (i + 1) * step;
                        pathD += `C ${x - (step / 2)} 5, ${x - (step / 2)} 35, ${x} 20 `;
                    }
                    springShape.setAttribute('d', pathD);
                }

                window.chargeToyCar = function() {
                    if (isLaunched) return;
                    if (chargeClicks < maxClicks) {
                        chargeClicks++;
                        const pct = Math.round((chargeClicks / maxClicks) * 100);
                        barToyCharge.style.width = `${pct}%`;
                        txtToyBarPct.textContent = `${pct}%`;
                        txtToyElast.textContent = `${pct}%`;
                        txtToyStatus.textContent = "Comprimindo a mola...";

                        const carX = 120 - (chargeClicks * 9); 
                        const springWidth = Math.max(15, carX);
                        toyCar.style.left = `${carX}px`;
                        updateSpringVisual(springWidth);
                    }
                };

                window.launchToyCar = function() {
                    if (isLaunched || chargeClicks === 0) return;
                    isLaunched = true;
                    txtToyStatus.textContent = "Mola solta! Em aceleração!";

                    let carX = 120 - (chargeClicks * 9);
                    const finishLineX = container.querySelector('#toyTrack').clientWidth - 80;
                    const totalDistance = finishLineX - carX;
                    const maxSpeed = chargeClicks * 12;

                    updateSpringVisual(120);

                    let currentSpeed = 2; 
                    let currentKmh = 0;

                    function animateRun() {
                        const traveled = carX - (120 - (chargeClicks * 9));
                        const progressRatio = traveled / totalDistance;

                        if (progressRatio < 0.6) {
                            currentSpeed += 0.4; 
                        } else {
                            currentSpeed = Math.max(1.5, currentSpeed - 0.2); 
                        }

                        carX += currentSpeed;
                        currentKmh = Math.min(maxSpeed, Math.round(progressRatio * maxSpeed * 1.3));
                        
                        txtToySpeed.textContent = `${currentKmh} km/h`;
                        toyCar.style.left = `${carX}px`;

                        if (carX < finishLineX) {
                            animToyId = requestAnimationFrame(animateRun);
                        } else {
                            txtToySpeed.textContent = `${maxSpeed} km/h`;
                            txtToyStatus.textContent = "Chegou à linha de chegada!";
                            toyFeedbackText.className = "min-h-[28px] text-center text-xs font-bold text-emerald-400 glow-accent";
                            toyFeedbackText.textContent = `🎉 DISPARO PERFEITO! O carrinho atingiu ${maxSpeed} km/h transformando a energia da mola em movimento!`;
                        }
                    }

                    animToyId = requestAnimationFrame(animateRun);
                };

                window.resetToyGame = function() {
                    if (animToyId) cancelAnimationFrame(animToyId);
                    chargeClicks = 0;
                    isLaunched = false;

                    barToyCharge.style.width = '0%';
                    txtToyBarPct.textContent = '0%';
                    txtToyElast.textContent = '0%';
                    txtToySpeed.textContent = '0 km/h';
                    txtToyStatus.textContent = 'Puxe a mola para recuar';
                    toyCar.style.left = '120px';
                    updateSpringVisual(120);

                    toyFeedbackText.innerHTML = '';
                    toyActionBtns.classList.add('hidden');

                    [1, 2, 3].forEach(num => {
                        const btn = container.querySelector(`#toyOpt${num}`);
                        btn.className = "p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer";
                    });
                };

                window.selectToyQuiz = function(optionNum) {
                    toyActionBtns.classList.remove('hidden');

                    [1, 2, 3].forEach(num => {
                        const btn = container.querySelector(`#toyOpt${num}`);
                        if (num === optionNum) {
                            btn.className = "p-4 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 transition-all text-left flex flex-col gap-1 cursor-pointer glow-accent";
                        } else {
                            btn.className = "p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] transition-all text-left flex flex-col gap-1 cursor-pointer opacity-60";
                        }
                    });

                    if (optionNum === 1) {
                        toyFeedbackText.className = "w-full text-left";
                        toyFeedbackText.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-emerald-400">🎉 Correto! Energia Potencial Elástica virou Cinética</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Explicação do fenômeno:</strong> Ao comprimir a mola, você realizou trabalho e armazenou <strong>Energia Potencial Elástica</strong> (<em>Eₚₑ = k·x² / 2</em>). Quando a mola é liberada, essa energia armazenada se converte em <strong>Energia Cinética</strong> (<em>E꜀ = m·v² / 2</em>), impulsionando o carrinho.</p>
                            </div>`;
                        container.querySelector('#btnRetryToy').classList.add('hidden');
                        if (window.gameProgress) window.gameProgress.completePhase('fisica', '1em', 3);
                    } else if (optionNum === 2) {
                        toyFeedbackText.className = "w-full text-left";
                        toyFeedbackText.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Energia Destruída</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> Pelo <strong>Princípio da Conservação da Energia</strong>, a energia não pode ser criada nem destruída, apenas transformada. A energia armazenada na deformação da mola foi transferida ao carrinho na forma de movimento (Energia Cinética).</p>
                            </div>`;
                        container.querySelector('#btnRetryToy').classList.remove('hidden');
                    } else if (optionNum === 3) {
                        toyFeedbackText.className = "w-full text-left";
                        toyFeedbackText.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Energia Potencial Gravitacional</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> A Energia Potencial Gravitacional (<em>Eₚᵍ = m·g·h</em>) depende da altura em relação ao solo. Como a pista é totalmente horizontal e o impulso veio da compressão de uma mola, trata-se de <strong>Energia Potencial Elástica</strong>.</p>
                            </div>`;
                        container.querySelector('#btnRetryToy').classList.remove('hidden');
                    }
                };
            }
        },

        // =========================================================================
        // FASE 4: DESAFIO DO LANÇAMENTO OBLÍQUO
        // =========================================================================
        {
            phase: 4,
            title: 'Desafio do Lançamento Oblíquo',
            desc: 'Ajuste o ângulo e a velocidade inicial do canhão para acertar o alvo móvel e entender a decomposição vetorial!',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                let angleDeg = 45;
                let velocityV0 = 35;
                let isShooting = false;
                let animCannonId = null;
                let targetX = 320; 
                let targetDirection = 1; 
                let targetLoopId = null;
                let hasHitTarget = false;

                const BASE_CENTER_X = 40;
                const BASE_CENTER_Y = 20;
                const BARREL_LENGTH = 44;

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-5 select-none relative">
                        
                        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Física • Fase 4</span>
                        </div>

                        <div class="bg-[#0b192e] border border-cyan-400/40 rounded-xl p-3.5 flex items-center gap-3 shadow-md">
                            <div class="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400 shrink-0">
                                <i class="fa-solid fa-robot text-lg"></i>
                            </div>
                            <div class="text-xs">
                                <span class="font-bold text-cyan-400 block uppercase tracking-wider">DICA DA IA FÍSICA:</span>
                                <p class="text-slate-300">"A linha pontilhada indica a trajetória parabólica. Ajuste o ângulo θ para alinhar a mira com o alvo!"</p>
                            </div>
                        </div>

                        <div class="relative bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-4 h-72 overflow-hidden flex flex-col justify-between shadow-inner">
                            
                            <div class="grid grid-cols-4 items-center text-center text-[11px] font-bold border-b border-slate-800 pb-2">
                                <div class="text-amber-400">ÂNGULO (θ): <span id="txtAngleDisp" class="font-mono">45°</span></div>
                                <div class="text-cyan-400">VELOCIDADE (v₀): <span id="txtV0Disp" class="font-mono">35 m/s</span></div>
                                <div class="text-emerald-400 font-mono">vₓ: <span id="txtVxDisp">24.7 m/s</span></div>
                                <div class="text-indigo-400 font-mono">vᵧ: <span id="txtVyDisp">24.7 m/s</span></div>
                            </div>

                            <div id="cannonField" class="relative w-full h-44 overflow-hidden bg-gradient-to-b from-[#030914] to-[#0a182d] border-b-4 border-slate-700">
                                <svg class="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible" id="aimSvg">
                                    <path id="aimTrajectory" d="" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5,5" fill="none" opacity="0.85" />
                                </svg>

                                <div id="cannonBase" class="absolute bottom-1 left-6 z-20 w-16 h-12 flex items-center justify-start">
                                    <div id="cannonBarrel" class="absolute left-2 w-12 h-4 bg-slate-400 border-2 border-slate-200 rounded-r-full shadow-md z-10" style="transform-origin: 10px 50%; transform: rotate(-45deg);"></div>
                                    <div class="absolute left-0 bottom-0 w-8 h-8 bg-amber-600 rounded-full border-2 border-amber-300 shadow-lg z-20"></div>
                                </div>

                                <div id="cannonBall" class="absolute w-4 h-4 bg-amber-400 rounded-full border border-white z-30 hidden shadow-[0_0_10px_#f59e0b]"></div>

                                <div id="movingTarget" class="absolute bottom-1 z-20 flex flex-col items-center" style="left: 320px;">
                                    <div class="w-8 h-8 rounded-full border-4 border-rose-500 bg-white flex items-center justify-center shadow-lg animate-pulse">
                                        <div class="w-4 h-4 rounded-full bg-rose-600"></div>
                                    </div>
                                    <span class="text-[9px] font-bold text-rose-300 uppercase mt-0.5">Alvo</span>
                                </div>
                            </div>

                            <div class="flex items-center justify-between bg-[#0b192e] p-3 rounded-xl border border-slate-800 gap-4">
                                <div class="flex flex-col gap-1 w-1/3">
                                    <div class="flex justify-between text-[11px] font-bold text-amber-400">
                                        <span>Ângulo (θ):</span>
                                        <span id="txtAngleVal">45°</span>
                                    </div>
                                    <input type="range" id="inputAngle" min="15" max="80" value="45" oninput="updateCannonControls()" class="w-full accent-amber-400 cursor-pointer">
                                </div>

                                <div class="flex flex-col gap-1 w-1/3">
                                    <div class="flex justify-between text-[11px] font-bold text-cyan-400">
                                        <span>Velocidade (v₀):</span>
                                        <span id="txtV0Val">35 m/s</span>
                                    </div>
                                    <input type="range" id="inputV0" min="15" max="55" value="35" oninput="updateCannonControls()" class="w-full accent-cyan-400 cursor-pointer">
                                </div>

                                <div class="flex gap-2">
                                    <button onclick="fireCannon()" id="btnFire" class="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-2 glow-accent">
                                        <i class="fa-solid fa-crosshairs"></i> Fogo!
                                    </button>
                                    <button onclick="resetCannonPhase()" class="px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold border border-slate-600 cursor-pointer">
                                        <i class="fa-solid fa-rotate-left"></i>
                                    </button>
                                </div>
                            </div>

                        </div>

                        <div class="bg-[#06101e] p-5 rounded-2xl border border-slate-800 space-y-4">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-200">No Lançamento Oblíquo, o que acontece com a velocidade horizontal (vₓ) da bola enquanto ela voa pelo ar (desprezando a resistência do ar)?</h3>
                                <p class="text-xs text-slate-400 mt-1">Selecione a resposta correta com base no princípio da independência dos movimentos:</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button onclick="selectCannonQuiz(1)" id="cannonOpt1" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Permanece Constante</span>
                                    <span class="text-[11px] text-slate-400">No eixo horizontal não há forças (MRU), então vₓ não muda durante todo o voo.</span>
                                </button>

                                <button onclick="selectCannonQuiz(2)" id="cannonOpt2" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Aumenta Continuamente</span>
                                    <span class="text-[11px] text-slate-400">A velocidade horizontal fica cada vez mais rápida pela gravidade puxar para o lado.</span>
                                </button>

                                <button onclick="selectCannonQuiz(3)" id="cannonOpt3" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Zera no Ponto Mais Alto</span>
                                    <span class="text-[11px] text-slate-400">A bola para completamente de avançar para a frente no topo do voo.</span>
                                </button>
                            </div>

                            <div id="cannonFeedbackBox" class="flex flex-col items-center gap-3">
                                <div id="cannonFeedbackText" class="min-h-[28px] flex items-center justify-center text-center text-xs font-semibold"></div>
                                <div id="cannonActionBtns" class="flex items-center gap-3 hidden">
                                    <button id="btnRetryCannon" onclick="resetCannonPhase()" class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-rotate-right"></i> Tentar Novamente
                                    </button>
                                    <button onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#06101e] text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer glow-accent">
                                        <i class="fa-solid fa-circle-check"></i> Concluir
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                `;

                const cannonBarrel = container.querySelector('#cannonBarrel');
                const cannonBall = container.querySelector('#cannonBall');
                const movingTarget = container.querySelector('#movingTarget');
                const aimTrajectory = container.querySelector('#aimTrajectory');
                const inputAngle = container.querySelector('#inputAngle');
                const inputV0 = container.querySelector('#inputV0');
                
                const txtAngleVal = container.querySelector('#txtAngleVal');
                const txtV0Val = container.querySelector('#txtV0Val');
                const txtAngleDisp = container.querySelector('#txtAngleDisp');
                const txtV0Disp = container.querySelector('#txtV0Disp');
                const txtVxDisp = container.querySelector('#txtVxDisp');
                const txtVyDisp = container.querySelector('#txtVyDisp');
                
                const cannonFeedbackText = container.querySelector('#cannonFeedbackText');
                const cannonActionBtns = container.querySelector('#cannonActionBtns');

                function startTargetMovement() {
                    function moveTarget() {
                        if (!hasHitTarget) {
                            targetX += targetDirection * 0.8;
                            if (targetX >= 440) targetDirection = -1;
                            if (targetX <= 240) targetDirection = 1;
                            movingTarget.style.left = `${targetX}px`;
                        }
                        targetLoopId = requestAnimationFrame(moveTarget);
                    }
                    targetLoopId = requestAnimationFrame(moveTarget);
                }
                startTargetMovement();

                function getMuzzleCoordinates() {
                    const rad = angleDeg * (Math.PI / 180);
                    const muzzleX = BASE_CENTER_X + Math.cos(rad) * BARREL_LENGTH;
                    const muzzleY = BASE_CENTER_Y + Math.sin(rad) * BARREL_LENGTH;
                    return { muzzleX, muzzleY };
                }

                function drawAimTrajectory() {
                    const { muzzleX, muzzleY } = getMuzzleCoordinates();
                    const rad = angleDeg * (Math.PI / 180);
                    const vx = velocityV0 * Math.cos(rad) * 0.35;
                    let vy = velocityV0 * Math.sin(rad) * 0.35;
                    const g = 0.25;

                    let px = muzzleX;
                    let py = 176 - muzzleY;

                    let dPath = `M ${px} ${py} `;

                    for (let t = 0; t < 120; t++) {
                        px += vx;
                        py -= vy; 
                        vy -= g;

                        dPath += `L ${px} ${py} `;

                        if (py >= 176) break;
                    }

                    aimTrajectory.setAttribute('d', dPath);
                }

                window.updateCannonControls = function() {
                    angleDeg = parseInt(inputAngle.value);
                    velocityV0 = parseInt(inputV0.value);

                    txtAngleVal.textContent = `${angleDeg}°`;
                    txtV0Val.textContent = `${velocityV0} m/s`;
                    txtAngleDisp.textContent = `${angleDeg}°`;
                    txtV0Disp.textContent = `${velocityV0} m/s`;

                    cannonBarrel.style.transform = `rotate(-${angleDeg}deg)`;

                    const rad = angleDeg * (Math.PI / 180);
                    const vx = (velocityV0 * Math.cos(rad)).toFixed(1);
                    const vy = (velocityV0 * Math.sin(rad)).toFixed(1);

                    txtVxDisp.textContent = `${vx} m/s`;
                    txtVyDisp.textContent = `${vy} m/s`;

                    drawAimTrajectory();
                };

                drawAimTrajectory();

                window.fireCannon = function() {
                    if (isShooting) return;
                    isShooting = true;
                    cannonBall.classList.remove('hidden');

                    const { muzzleX, muzzleY } = getMuzzleCoordinates();

                    const rad = angleDeg * (Math.PI / 180);
                    let vx = velocityV0 * Math.cos(rad) * 0.35;
                    let vy = velocityV0 * Math.sin(rad) * 0.35;
                    const g = 0.25;

                    let ballX = muzzleX - 8;
                    let ballY = muzzleY - 8;

                    function animateBall() {
                        ballX += vx;
                        ballY += vy;
                        vy -= g;

                        cannonBall.style.left = `${ballX}px`;
                        cannonBall.style.bottom = `${ballY}px`;

                        const targetLeft = targetX;
                        const targetRight = targetX + 32;

                        if (ballX >= targetLeft && ballX <= targetRight && ballY <= 40 && ballY >= 0) {
                            hasHitTarget = true;
                            isShooting = false;
                            cannonBall.classList.add('hidden');
                            cannonFeedbackText.className = "min-h-[28px] text-center text-xs font-bold text-emerald-400 glow-accent";
                            cannonFeedbackText.textContent = "🎉 TIRO CERTO NA NAU DO ALVO! A combinação do ângulo e velocidade decomposta deu o alcance perfeito!";
                            return;
                        }

                        if (ballY > 0 && ballX < 500) {
                            animCannonId = requestAnimationFrame(animateBall);
                        } else {
                            isShooting = false;
                            cannonBall.classList.add('hidden');
                            if (!hasHitTarget) {
                                cannonFeedbackText.className = "min-h-[28px] text-center text-xs font-bold text-amber-400";
                                cannonFeedbackText.textContent = "⚠️ O tiro errou o alvo móvel! Siga a mira pontilhada e tente novamente.";
                            }
                        }
                    }

                    animCannonId = requestAnimationFrame(animateBall);
                };

                window.resetCannonPhase = function() {
                    if (animCannonId) cancelAnimationFrame(animCannonId);
                    isShooting = false;
                    hasHitTarget = false;

                    inputAngle.value = 45;
                    inputV0.value = 35;
                    updateCannonControls();

                    cannonBall.classList.add('hidden');
                    cannonFeedbackText.innerHTML = '';
                    cannonActionBtns.classList.add('hidden');

                    [1, 2, 3].forEach(num => {
                        const btn = container.querySelector(`#cannonOpt${num}`);
                        btn.className = "p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer";
                    });
                };

                window.selectCannonQuiz = function(optionNum) {
                    cannonActionBtns.classList.remove('hidden');

                    [1, 2, 3].forEach(num => {
                        const btn = container.querySelector(`#cannonOpt${num}`);
                        if (num === optionNum) {
                            btn.className = "p-4 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 transition-all text-left flex flex-col gap-1 cursor-pointer glow-accent";
                        } else {
                            btn.className = "p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] transition-all text-left flex flex-col gap-1 cursor-pointer opacity-60";
                        }
                    });

                    if (optionNum === 1) {
                        cannonFeedbackText.className = "w-full text-left";
                        cannonFeedbackText.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-emerald-400">🎉 Correto! Permanece Constante (MRU na horizontal)</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Explicação do fenômeno:</strong> Pelo <strong>Princípio da Independência dos Movimentos (Galileu)</strong>, o lançamento oblíquo é a soma de dois movimentos simultâneos: na horizontal não há aceleração (desprezando o ar), mantendo <em>vₓ = v₀ · cos(θ)</em> constante, enquanto na vertical atua a gravidade.</p>
                            </div>`;
                        container.querySelector('#btnRetryCannon').classList.add('hidden');
                        if (window.gameProgress) window.gameProgress.completePhase('fisica', '1em', 4);
                    } else if (optionNum === 2) {
                        cannonFeedbackText.className = "w-full text-left";
                        cannonFeedbackText.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Aumenta Continuamente</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> A força da gravidade aponta estritamente para baixo (eixo vertical). Sem nenhuma força empurrando o projétil para os lados após sair do canhão, a componente horizontal <em>vₓ</em> não ganha nem perde velocidade.</p>
                            </div>`;
                        container.querySelector('#btnRetryCannon').classList.remove('hidden');
                    } else if (optionNum === 3) {
                        cannonFeedbackText.className = "w-full text-left";
                        cannonFeedbackText.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Zera no Ponto Mais Alto</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> No ponto mais alto da parábola, apenas a velocidade <strong>vertical (<em>vᵧ</em>)</strong> zera momentaneamente antes de a bola começar a descer. A velocidade <strong>horizontal (<em>vₓ</em>)</strong> continua intacta levando o projétil até o alvo.</p>
                            </div>`;
                        container.querySelector('#btnRetryCannon').classList.remove('hidden');
                    }
                };
            }
        },

        // =========================================================================
        // FASE 5: A MONTANHA-RUSSA DE BOLINHAS (CONSERVAÇÃO DE ENERGIA MECÂNICA)
        // =========================================================================
        {
            phase: 5,
            title: 'A Montanha-Russa de Bolinhas: Conservação de Energia',
            desc: 'Controle a pista em U, aplique impulsos, teste o atrito de diferentes superfícies e complete os desafios de conservação de energia!',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                let s = -0.82;
                let v = 0;
                let heightM = 2.0;
                let maxLaunchH = 2.0;
                let massKg = 1;
                let gravity = 10;
                let frictionType = 'ice';
                let thermalEnergy = 0;
                let totalRefEnergy = 20;
                let activeMission = 1;
                let missionsDone = { 1: false, 2: false, 3: false };
                let isPaused = false;
                let isSlowMo = false;
                let isDragging = false;
                let rollerAnimId = null;

                let particles = [];
                let shockwaves = [];
                let trail = [];

                const frictionMap = {
                    ice: { coeff: 0, label: 'Gelo (Sem Atrito)', color: '#38bdf8' },
                    wood: { coeff: 0.08, label: 'Madeira (Atrito Baixo)', color: '#f59e0b' },
                    sandpaper: { coeff: 0.25, label: 'Lixa (Atrito Alto)', color: '#f43f5e' }
                };

                const missionsConfig = {
                    1: {
                        title: 'Missão 1: Altura Máxima Sem Atrito',
                        text: 'Solte a bolinha de 2,0 m na pista de Gelo para atingir o sensor luminoso do lado direito sem usar impulsos!',
                        targetS: 0.816,
                        targetH: 2.0,
                        color: '#38bdf8'
                    },
                    2: {
                        title: 'Missão 2: O Salto do Turbo',
                        text: 'A bolinha nunca passa da altura inicial sozinha. Solte de 2,0 m e use "Impulso (+10J)" para atingir a bandeira a 3,2 m!',
                        targetS: 1.032,
                        targetH: 3.2,
                        color: '#fbbf24'
                    },
                    3: {
                        title: 'Missão 3: Controle de Atrito Térmico',
                        text: 'Mude a pista para Madeira ou Lixa, solte de 3,0 m e observe a Energia Térmica acumular mais de 12 J.',
                        targetS: 0,
                        targetH: 0,
                        color: '#f43f5e'
                    }
                };

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none relative">
                        
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Física • Fase 5 • Conservação de Energia</span>
                            
                            <div class="flex items-center gap-1.5">
                                <button onclick="selectRollerMission(1)" id="rcMissionBtn1" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-500/20 border border-cyan-400 text-cyan-300 cursor-pointer transition-all">Missão 1</button>
                                <button onclick="selectRollerMission(2)" id="rcMissionBtn2" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-800 border border-slate-700 text-slate-400 cursor-pointer transition-all">Missão 2</button>
                                <button onclick="selectRollerMission(3)" id="rcMissionBtn3" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-800 border border-slate-700 text-slate-400 cursor-pointer transition-all">Missão 3</button>
                            </div>
                        </div>

                        <div class="bg-[#06101e] border border-cyan-400/40 rounded-xl p-3 flex items-center justify-between gap-3">
                            <div class="flex items-center gap-3">
                                <div class="w-9 h-9 rounded-lg bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400 shrink-0">
                                    <i class="fa-solid fa-flag-checkered"></i>
                                </div>
                                <div>
                                    <span id="rcMissionTitle" class="text-xs font-bold text-cyan-300 block">Missão 1: Altura Máxima Sem Atrito</span>
                                    <p id="rcMissionDesc" class="text-[11px] text-slate-300">Solte a bolinha de 2,0 m na pista de Gelo para atingir o sensor luminoso do lado direito sem usar impulsos!</p>
                                </div>
                            </div>
                            <span id="rcMissionBadge" class="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">Em Andamento</span>
                        </div>

                        <div class="bg-[#06101e] px-3.5 py-2.5 rounded-xl border border-slate-800 flex flex-col gap-1.5">
                            <div class="flex justify-between items-center text-[11px] font-bold">
                                <span class="text-slate-400">ENERGIA TOTAL DO SISTEMA (<span class="text-sky-400">Ep</span> + <span class="text-amber-400">Ec</span> + <span class="text-rose-400">Et</span> = Constante)</span>
                                <span id="rcTotalEnergyTxt" class="font-mono text-emerald-400">20.0 J</span>
                            </div>
                            <div class="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden flex border border-slate-700">
                                <div id="rcTotalBarEp" class="h-full bg-sky-500 transition-all duration-75" style="width: 100%"></div>
                                <div id="rcTotalBarEc" class="h-full bg-amber-500 transition-all duration-75" style="width: 0%"></div>
                                <div id="rcTotalBarEt" class="h-full bg-rose-500 transition-all duration-75" style="width: 0%"></div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            
                            <div class="lg:col-span-8 bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 flex flex-col justify-between relative overflow-hidden">
                                <div class="flex justify-between items-center text-[11px] font-mono text-slate-400 pb-1 border-b border-slate-800/80">
                                    <span>ALTURA: <strong id="rcLiveH" class="text-sky-400">2.00 m</strong></span>
                                    <span>VELOCIDADE: <strong id="rcLiveV" class="text-amber-400">0.0 m/s</strong></span>
                                    <span>PISTA: <strong id="rcLiveSurface" class="text-cyan-300">Gelo</strong></span>
                                </div>

                                <div class="relative w-full h-56 my-1">
                                    <canvas id="rollerCanvas" width="520" height="224" class="w-full h-full cursor-grab active:cursor-grabbing"></canvas>
                                </div>

                                <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
                                    <div class="flex items-center gap-1.5">
                                        <span class="text-[10px] font-bold text-slate-400 uppercase mr-1">Soltar de:</span>
                                        <button onclick="setRollerHeight(1)" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-sky-500/30 border border-slate-700 hover:border-sky-400 text-xs font-bold text-sky-300 cursor-pointer transition-all">1m</button>
                                        <button onclick="setRollerHeight(2)" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-sky-500/30 border border-slate-700 hover:border-sky-400 text-xs font-bold text-sky-300 cursor-pointer transition-all">2m</button>
                                        <button onclick="setRollerHeight(3)" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-sky-500/30 border border-slate-700 hover:border-sky-400 text-xs font-bold text-sky-300 cursor-pointer transition-all">3m</button>
                                    </div>

                                    <div class="flex items-center gap-1.5">
                                        <button onclick="applyRollerBoost()" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1 cursor-pointer shadow-md active:scale-95 transition-all">
                                            <i class="fa-solid fa-bolt"></i> Impulso (+10J)
                                        </button>
                                        <button onclick="applyRollerBrake()" class="px-2.5 py-1.5 rounded-lg bg-rose-600/80 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-1 cursor-pointer active:scale-95 transition-all">
                                            <i class="fa-solid fa-hand"></i> Frear
                                        </button>
                                        <button onclick="toggleRollerPause()" id="rcBtnPause" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-xs font-bold cursor-pointer">
                                            <i class="fa-solid fa-pause"></i>
                                        </button>
                                        <button onclick="toggleRollerSlowMo()" id="rcBtnSlow" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 text-[11px] font-bold cursor-pointer">
                                            0.5x
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div class="lg:col-span-4 bg-[#06101e] border border-slate-800 rounded-2xl p-3.5 flex flex-col justify-between">
                                <div class="text-center border-b border-slate-800 pb-2">
                                    <span class="text-xs font-extrabold text-slate-200 uppercase tracking-wider">Béqueres de Energia</span>
                                </div>

                                <div class="grid grid-cols-3 gap-2 my-2 items-end h-40">
                                    <div class="flex flex-col items-center gap-1.5 h-full justify-end">
                                        <span id="rcValEp" class="text-[11px] font-mono font-bold text-sky-400">20.0 J</span>
                                        <div class="w-11 h-28 rounded-b-xl border-2 border-t-0 border-sky-400/70 bg-slate-900/90 relative overflow-hidden flex items-end shadow-inner">
                                            <div id="rcBeakerEp" class="w-full bg-gradient-to-t from-sky-600 to-sky-400 transition-all duration-75" style="height: 50%"></div>
                                        </div>
                                        <span class="text-[10px] font-bold text-sky-300 text-center leading-tight">Potencial<br>(Altura)</span>
                                    </div>

                                    <div class="flex flex-col items-center gap-1.5 h-full justify-end">
                                        <span id="rcValEc" class="text-[11px] font-mono font-bold text-amber-400">0.0 J</span>
                                        <div class="w-11 h-28 rounded-b-xl border-2 border-t-0 border-amber-400/70 bg-slate-900/90 relative overflow-hidden flex items-end shadow-inner">
                                            <div id="rcBeakerEc" class="w-full bg-gradient-to-t from-amber-600 to-amber-400 transition-all duration-75" style="height: 0%"></div>
                                        </div>
                                        <span class="text-[10px] font-bold text-amber-300 text-center leading-tight">Cinética<br>(Veloc.)</span>
                                    </div>

                                    <div class="flex flex-col items-center gap-1.5 h-full justify-end">
                                        <span id="rcValEt" class="text-[11px] font-mono font-bold text-rose-400">0.0 J</span>
                                        <div class="w-11 h-28 rounded-b-xl border-2 border-t-0 border-rose-400/70 bg-slate-900/90 relative overflow-hidden flex items-end shadow-inner">
                                            <div id="rcBeakerEt" class="w-full bg-gradient-to-t from-rose-600 to-rose-400 transition-all duration-75" style="height: 0%"></div>
                                        </div>
                                        <span class="text-[10px] font-bold text-rose-300 text-center leading-tight">Térmica<br>(Atrito)</span>
                                    </div>
                                </div>

                                <div class="space-y-2 pt-2 border-t border-slate-800 text-[11px]">
                                    <div class="flex items-center justify-between gap-1">
                                        <span class="text-slate-400 font-bold">Atrito:</span>
                                        <div class="flex gap-1">
                                            <button onclick="setRollerFriction('ice')" id="rcFricIce" class="px-2 py-0.5 rounded bg-sky-500/30 border border-sky-400 text-sky-200 font-bold cursor-pointer">Gelo</button>
                                            <button onclick="setRollerFriction('wood')" id="rcFricWood" class="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400 font-bold cursor-pointer">Madeira</button>
                                            <button onclick="setRollerFriction('sandpaper')" id="rcFricSand" class="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400 font-bold cursor-pointer">Lixa</button>
                                        </div>
                                    </div>
                                    <div class="flex items-center justify-between gap-2">
                                        <button onclick="toggleRollerMass()" id="rcBtnMass" class="flex-1 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold cursor-pointer">Massa: 1 kg</button>
                                        <button onclick="toggleRollerGravity()" id="rcBtnGrav" class="flex-1 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold cursor-pointer">Terra (10 m/s²)</button>
                                    </div>
                                </div>
                            </div>

                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-200">Na pista sem atrito (Gelo), por que a bolinha solta de 2,0 m nunca ultrapassa 2,0 m do outro lado sem receber um empurrão extra?</h3>
                                <p class="text-xs text-slate-400 mt-0.5">Escolha a explicação física correta:</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button onclick="selectRollerQuiz(1)" id="rcOpt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Conservação da Energia Mecânica</span>
                                    <span class="text-[11px] text-slate-400">Toda energia potencial vira cinética na descida e volta a ser potencial até o mesmo limite inicial.</span>
                                </button>

                                <button onclick="selectRollerQuiz(2)" id="rcOpt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Aumento Espontâneo de Massa</span>
                                    <span class="text-[11px] text-slate-400">A bolinha fica mais pesada ao subir e por isso para na mesma altura.</span>
                                </button>

                                <button onclick="selectRollerQuiz(3)" id="rcOpt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Inversão da Gravidade</span>
                                    <span class="text-[11px] text-slate-400">A gravidade puxa a bolinha para cima na primeira metade e para baixo na segunda.</span>
                                </button>
                            </div>

                            <div class="flex flex-col items-center gap-2">
                                <div id="rcFeedbackText" class="min-h-[24px] flex items-center justify-center text-center text-xs font-semibold"></div>
                                <div id="rcActionBtns" class="flex items-center gap-3 hidden">
                                    <button id="btnRetryRoller" onclick="setRollerHeight(2)" class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-rotate-right"></i> Tentar Novamente
                                    </button>
                                    <button onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#06101e] text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer glow-accent">
                                        <i class="fa-solid fa-circle-check"></i> Concluir
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                `;

                const canvas = container.querySelector('#rollerCanvas');
                const ctx = canvas.getContext('2d');

                function sToCanvas(sVal) {
                    const cx = canvas.width / 2;
                    const bottomY = canvas.height - 26;
                    const scaleX = 185;
                    const scaleY = 48;
                    const h = 3 * sVal * sVal;
                    return {
                        x: cx + sVal * scaleX,
                        y: bottomY - h * scaleY,
                        h: h
                    };
                }

                function canvasToS(px) {
                    const cx = canvas.width / 2;
                    const scaleX = 185;
                    let sVal = (px - cx) / scaleX;
                    return Math.max(-1.05, Math.min(1.05, sVal));
                }

                function updateEnergyUI() {
                    const ep = massKg * gravity * heightM;
                    const ec = 0.5 * massKg * v * v;
                    const total = ep + ec + thermalEnergy;
                    const maxCap = Math.max(45, totalRefEnergy * 1.3);

                    container.querySelector('#rcLiveH').textContent = `${heightM.toFixed(2)} m`;
                    container.querySelector('#rcLiveV').textContent = `${Math.abs(v).toFixed(1)} m/s`;
                    container.querySelector('#rcValEp').textContent = `${ep.toFixed(1)} J`;
                    container.querySelector('#rcValEc').textContent = `${ec.toFixed(1)} J`;
                    container.querySelector('#rcValEt').textContent = `${thermalEnergy.toFixed(1)} J`;
                    container.querySelector('#rcTotalEnergyTxt').textContent = `${total.toFixed(1)} J`;

                    container.querySelector('#rcBeakerEp').style.height = `${Math.min(100, (ep / maxCap) * 100)}%`;
                    container.querySelector('#rcBeakerEc').style.height = `${Math.min(100, (ec / maxCap) * 100)}%`;
                    container.querySelector('#rcBeakerEt').style.height = `${Math.min(100, (thermalEnergy / maxCap) * 100)}%`;

                    if (total > 0) {
                        container.querySelector('#rcTotalBarEp').style.width = `${(ep / total) * 100}%`;
                        container.querySelector('#rcTotalBarEc').style.width = `${(ec / total) * 100}%`;
                        container.querySelector('#rcTotalBarEt').style.width = `${(thermalEnergy / total) * 100}%`;
                    }
                }

                function checkMissionProgress() {
                    if (activeMission === 1 && !missionsDone[1]) {
                        if (frictionType === 'ice' && s > 0.78 && Math.abs(heightM - 2.0) < 0.15 && Math.abs(maxLaunchH - 2.0) < 0.15) {
                            missionsDone[1] = true;
                            updateMissionBanner();
                        }
                    } else if (activeMission === 2 && !missionsDone[2]) {
                        if (s > 0.96 && heightM >= 2.95) {
                            missionsDone[2] = true;
                            updateMissionBanner();
                        }
                    } else if (activeMission === 3 && !missionsDone[3]) {
                        if (frictionType !== 'ice' && thermalEnergy >= 12.0) {
                            missionsDone[3] = true;
                            updateMissionBanner();
                        }
                    }
                }

                function updateMissionBanner() {
                    const m = missionsConfig[activeMission];
                    container.querySelector('#rcMissionTitle').textContent = m.title;
                    container.querySelector('#rcMissionDesc').textContent = m.text;
                    const badge = container.querySelector('#rcMissionBadge');
                    if (missionsDone[activeMission]) {
                        badge.className = "px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-400 shrink-0";
                        badge.textContent = "Concluída! ✓";
                    } else {
                        badge.className = "px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0";
                        badge.textContent = "Em Andamento";
                    }
                }

                window.selectRollerMission = function(num) {
                    activeMission = num;
                    [1, 2, 3].forEach(i => {
                        const btn = container.querySelector(`#rcMissionBtn${i}`);
                        if (i === num) {
                            btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-500/20 border border-cyan-400 text-cyan-300 cursor-pointer transition-all";
                        } else {
                            btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-800 border border-slate-700 text-slate-400 cursor-pointer transition-all";
                        }
                    });
                    updateMissionBanner();
                };

                window.setRollerHeight = function(hTarget) {
                    s = -Math.sqrt(hTarget / 3);
                    v = 0;
                    heightM = hTarget;
                    maxLaunchH = hTarget;
                    thermalEnergy = 0;
                    totalRefEnergy = massKg * gravity * hTarget;
                    trail = [];
                    updateEnergyUI();
                };

                window.applyRollerBoost = function() {
                    const boostEnergy = 10;
                    const dir = v >= 0 ? 1 : -1;
                    const currentEc = 0.5 * massKg * v * v;
                    const newEc = currentEc + boostEnergy;
                    v = dir * Math.sqrt((2 * newEc) / massKg);
                    totalRefEnergy += boostEnergy;

                    const pos = sToCanvas(s);
                    shockwaves.push({ x: pos.x, y: pos.y, r: 8, alpha: 1 });
                    for (let i = 0; i < 14; i++) {
                        particles.push({
                            x: pos.x,
                            y: pos.y,
                            vx: (Math.random() - 0.5) * 5 - dir * 2,
                            vy: (Math.random() - 0.5) * 5,
                            life: 1,
                            color: '#fbbf24'
                        });
                    }
                };

                window.applyRollerBrake = function() {
                    const currentEc = 0.5 * massKg * v * v;
                    if (currentEc > 0.5) {
                        const loss = Math.min(currentEc, 8);
                        const newEc = Math.max(0, currentEc - loss);
                        const dir = v >= 0 ? 1 : -1;
                        v = dir * Math.sqrt((2 * newEc) / massKg);
                        thermalEnergy += loss;
                    }
                };

                window.toggleRollerPause = function() {
                    isPaused = !isPaused;
                    const btn = container.querySelector('#rcBtnPause');
                    btn.innerHTML = isPaused ? '<i class="fa-solid fa-play"></i>' : '<i class="fa-solid fa-pause"></i>';
                };

                window.toggleRollerSlowMo = function() {
                    isSlowMo = !isSlowMo;
                    const btn = container.querySelector('#rcBtnSlow');
                    btn.className = isSlowMo 
                        ? "px-2.5 py-1.5 rounded-lg bg-cyan-500/30 text-cyan-300 border border-cyan-400 text-[11px] font-bold cursor-pointer"
                        : "px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 text-[11px] font-bold cursor-pointer";
                };

                window.setRollerFriction = function(type) {
                    frictionType = type;
                    container.querySelector('#rcLiveSurface').textContent = frictionMap[type].label.split(' ')[0];
                    const mapIds = { ice: 'rcFricIce', wood: 'rcFricWood', sandpaper: 'rcFricSand' };
                    Object.keys(mapIds).forEach(k => {
                        const btn = container.querySelector(`#${mapIds[k]}`);
                        btn.className = k === type 
                            ? "px-2 py-0.5 rounded bg-sky-500/30 border border-sky-400 text-sky-200 font-bold cursor-pointer"
                            : "px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400 font-bold cursor-pointer";
                    });
                };

                window.toggleRollerMass = function() {
                    massKg = massKg === 1 ? 3 : 1;
                    container.querySelector('#rcBtnMass').textContent = `Massa: ${massKg} kg`;
                    setRollerHeight(maxLaunchH);
                };

                window.toggleRollerGravity = function() {
                    gravity = gravity === 10 ? 1.6 : 10;
                    container.querySelector('#rcBtnGrav').textContent = gravity === 10 ? 'Terra (10 m/s²)' : 'Lua (1.6 m/s²)';
                    setRollerHeight(maxLaunchH);
                };

                function handlePointerDown(e) {
                    const rect = canvas.getBoundingClientRect();
                    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
                    const mx = (clientX - rect.left) * (canvas.width / rect.width);
                    const my = (clientY - rect.top) * (canvas.height / rect.height);
                    const ballPos = sToCanvas(s);

                    if (Math.hypot(mx - ballPos.x, my - ballPos.y) < 34) {
                        isDragging = true;
                        v = 0;
                    }
                }

                function handlePointerMove(e) {
                    if (!isDragging) return;
                    const rect = canvas.getBoundingClientRect();
                    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                    const mx = (clientX - rect.left) * (canvas.width / rect.width);
                    s = canvasToS(mx);
                    v = 0;
                    heightM = 3 * s * s;
                    maxLaunchH = heightM;
                    thermalEnergy = 0;
                    totalRefEnergy = massKg * gravity * heightM;
                    trail = [];
                    updateEnergyUI();
                }

                function handlePointerUp() {
                    isDragging = false;
                }

                canvas.addEventListener('mousedown', handlePointerDown);
                window.addEventListener('mousemove', handlePointerMove);
                window.addEventListener('mouseup', handlePointerUp);
                canvas.addEventListener('touchstart', handlePointerDown, { passive: true });
                window.addEventListener('touchmove', handlePointerMove, { passive: true });
                window.addEventListener('touchend', handlePointerUp);

                function renderRollerScene() {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);

                    [1, 2, 3].forEach(hLine => {
                        const yPos = (canvas.height - 26) - hLine * 48;
                        ctx.beginPath();
                        ctx.setLineDash([4, 4]);
                        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
                        ctx.lineWidth = 1;
                        ctx.moveTo(35, yPos);
                        ctx.lineTo(canvas.width - 20, yPos);
                        ctx.stroke();
                        ctx.setLineDash([]);

                        ctx.fillStyle = '#94a3b8';
                        ctx.font = 'bold 10px monospace';
                        ctx.fillText(`${hLine}m`, 8, yPos + 3);
                    });

                    const launchY = (canvas.height - 26) - maxLaunchH * 48;
                    ctx.beginPath();
                    ctx.setLineDash([6, 4]);
                    ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
                    ctx.lineWidth = 1.5;
                    ctx.moveTo(40, launchY);
                    ctx.lineTo(canvas.width - 30, launchY);
                    ctx.stroke();
                    ctx.setLineDash([]);

                    ctx.beginPath();
                    for (let step = -1.08; step <= 1.08; step += 0.02) {
                        const pt = sToCanvas(step);
                        if (step === -1.08) ctx.moveTo(pt.x, pt.y);
                        else ctx.lineTo(pt.x, pt.y);
                    }
                    ctx.strokeStyle = frictionMap[frictionType].color;
                    ctx.lineWidth = 6;
                    ctx.lineCap = 'round';
                    ctx.stroke();

                    if (activeMission === 1 || activeMission === 2) {
                        const targetS = activeMission === 1 ? Math.sqrt(2.0 / 3) : 1.02;
                        const tPt = sToCanvas(targetS);
                        ctx.beginPath();
                        ctx.arc(tPt.x, tPt.y - 12, 10, 0, Math.PI * 2);
                        ctx.fillStyle = activeMission === 1 ? 'rgba(56, 189, 248, 0.25)' : 'rgba(251, 191, 36, 0.25)';
                        ctx.fill();
                        ctx.strokeStyle = activeMission === 1 ? '#38bdf8' : '#fbbf24';
                        ctx.lineWidth = 2;
                        ctx.stroke();
                    }

                    trail.forEach((tr, idx) => {
                        ctx.beginPath();
                        ctx.arc(tr.x, tr.y, (idx / trail.length) * 6, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(56, 189, 248, ${(idx / trail.length) * 0.35})`;
                        ctx.fill();
                    });

                    shockwaves.forEach((sw, i) => {
                        ctx.beginPath();
                        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
                        ctx.strokeStyle = `rgba(251, 191, 36, ${sw.alpha})`;
                        ctx.lineWidth = 2.5;
                        ctx.stroke();
                        sw.r += 2.2;
                        sw.alpha -= 0.04;
                        if (sw.alpha <= 0) shockwaves.splice(i, 1);
                    });

                    particles.forEach((p, i) => {
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
                        ctx.fillStyle = p.color;
                        ctx.globalAlpha = p.life;
                        ctx.fill();
                        ctx.globalAlpha = 1;
                        p.x += p.vx;
                        p.y += p.vy;
                        p.life -= 0.04;
                        if (p.life <= 0) particles.splice(i, 1);
                    });

                    const ballPos = sToCanvas(s);
                    const radius = massKg === 3 ? 13 : 10;
                    const grad = ctx.createRadialGradient(ballPos.x - 3, ballPos.y - 3, 2, ballPos.x, ballPos.y, radius);
                    grad.addColorStop(0, '#ffffff');
                    grad.addColorStop(0.4, '#38bdf8');
                    grad.addColorStop(1, '#0284c7');

                    ctx.beginPath();
                    ctx.arc(ballPos.x, ballPos.y, radius, 0, Math.PI * 2);
                    ctx.fillStyle = grad;
                    ctx.fill();
                    ctx.strokeStyle = '#e0f2fe';
                    ctx.lineWidth = 1.5;
                    ctx.stroke();
                }

                function stepRollerPhysics() {
                    if (!canvas.isConnected) return; // a fase foi fechada: encerra a animação
                    if (!isPaused && !isDragging) {
                        const dt = isSlowMo ? 0.008 : 0.016;
                        const subSteps = 4;
                        const subDt = dt / subSteps;

                        for (let i = 0; i < subSteps; i++) {
                            const dhDs = 6 * s;
                            const slopeAngle = Math.atan(dhDs / 3.8);
                            const accelGrav = -gravity * Math.sin(slopeAngle);
                            const mu = frictionMap[frictionType].coeff;
                            const normalAccel = gravity * Math.cos(slopeAngle);

                            v += accelGrav * subDt;

                            if (mu > 0 && Math.abs(v) > 0.001) {
                                const prevEc = 0.5 * massKg * v * v;
                                const sign = v > 0 ? 1 : -1;
                                const decel = mu * normalAccel * subDt;
                                if (Math.abs(v) <= decel) {
                                    v = 0;
                                } else {
                                    v -= sign * decel;
                                }
                                const newEc = 0.5 * massKg * v * v;
                                thermalEnergy += Math.max(0, prevEc - newEc);
                            }

                            s += (v * subDt) / 3.8;

                            if (s > 1.06) { s = 1.06; v = -Math.abs(v) * 0.85; }
                            if (s < -1.06) { s = -1.06; v = Math.abs(v) * 0.85; }
                        }

                        heightM = 3 * s * s;
                        const pos = sToCanvas(s);
                        trail.push({ x: pos.x, y: pos.y });
                        if (trail.length > 18) trail.shift();

                        updateEnergyUI();
                        checkMissionProgress();
                    }

                    renderRollerScene();
                    rollerAnimId = requestAnimationFrame(stepRollerPhysics);
                }

                updateEnergyUI();
                rollerAnimId = requestAnimationFrame(stepRollerPhysics);

                window.selectRollerQuiz = function(optionNum) {
                    const actionBtns = container.querySelector('#rcActionBtns');
                    const feedbackText = container.querySelector('#rcFeedbackText');
                    actionBtns.classList.remove('hidden');

                    [1, 2, 3].forEach(num => {
                        const btn = container.querySelector(`#rcOpt${num}`);
                        if (num === optionNum) {
                            btn.className = "p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 transition-all text-left flex flex-col gap-1 cursor-pointer glow-accent";
                        } else {
                            btn.className = "p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] transition-all text-left flex flex-col gap-1 cursor-pointer opacity-60";
                        }
                    });

                    if (optionNum === 1) {
                        feedbackText.className = "w-full text-left";
                        feedbackText.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-emerald-400">🎉 Correto! Conservação da Energia Mecânica</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Explicação do fenômeno:</strong> Em um sistema conservativo (sem atrito, <em>Eₜ = 0</em>), a Energia Mecânica total (<em>Eₘ = Eₚ + E꜀</em>) permanece constante. Ao atingir a mesma altura inicial (2,0 m), toda a Energia Cinética já foi convertida novamente em Potencial Gravitacional, zerando a velocidade.</p>
                            </div>`;
                        container.querySelector('#btnRetryRoller').classList.add('hidden');
                        if (window.gameProgress) window.gameProgress.completePhase('fisica', '1em', 5);
                    } else if (optionNum === 2) {
                        feedbackText.className = "w-full text-left";
                        feedbackText.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Aumento Espontâneo de Massa</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> A massa da bolinha é uma propriedade invariável durante o movimento. O limite de altura acontece porque a energia total do sistema não aumenta sozinha sem um trabalho externo (como o botão de Impulso).</p>
                            </div>`;
                        container.querySelector('#btnRetryRoller').classList.remove('hidden');
                    } else if (optionNum === 3) {
                        feedbackText.className = "w-full text-left";
                        feedbackText.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Inversão da Gravidade</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> O campo gravitacional aponta sempre para o centro da Terra (para baixo). Na descida ele acelera a bolinha (<em>Eₚ → E꜀</em>); na subida ele freia a bolinha (<em>E꜀ → Eₚ</em>) até esgotar a energia cinética na mesma cota.</p>
                            </div>`;
                        container.querySelector('#btnRetryRoller').classList.remove('hidden');
                    }
                };
            }
        },

        // =========================================================================
        // FASE 6: A CATAPULTA DE TORQUE (JOGO DE LANÇAMENTO COM ALAVANCA)
        // =========================================================================
        {
            phase: 6,
            title: 'A Catapulta de Torque: Força de Alavanca',
            desc: 'Solte o contrapeso na posição certa da alavanca para arremessar a caixa no alvo flutuante!',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                let selectedWeight = 2;
                let selectedPos = 3;
                let boxWeight = 3;
                let targetX = 435;
                let targetY = 75;
                let targetDir = 1;
                let hits = 0;

                let simState = 'ready';
                let weightY = 38;
                let weightVy = 0;
                let beamAngle = 0.24;
                let beamAngVel = 0;
                let boxX = 0;
                let boxY = 0;
                let boxVx = 0;
                let boxVy = 0;
                let boxRot = 0;
                let particles = [];
                let catAnimId = null;

                const boxPresets = [
                    { w: 3, tY: 85, label: 'Caixa Média (3 kg)' },
                    { w: 4, tY: 65, label: 'Caixa Pesada (4 kg)' },
                    { w: 6, tY: 55, label: 'Cofre de Ferro (6 kg)' },
                    { w: 2, tY: 95, label: 'Caixa Leve (2 kg)' }
                ];

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none relative">
                        
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Física • Fase 6 • Catapulta de Torque</span>
                            <div class="flex items-center gap-3">
                                <span class="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-extrabold">
                                    Alvos Acertados: <span id="catHitsCount">0</span>
                                </span>
                                <button type="button" onclick="nextCatapultRound()" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-200 cursor-pointer flex items-center gap-1.5">
                                    <i class="fa-solid fa-shuffle"></i> Trocar Caixa & Alvo
                                </button>
                            </div>
                        </div>

                        <div class="bg-[#0b192e] border border-cyan-400/40 rounded-xl p-3.5 flex items-center gap-3 shadow-md">
                            <div class="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400 shrink-0">
                                <i class="fa-solid fa-robot text-lg"></i>
                            </div>
                            <div class="text-xs">
                                <span class="font-bold text-cyan-400 block uppercase tracking-wider">DICA DA IA FÍSICA:</span>
                                <p class="text-slate-300">"Para lançar a caixa para o alto, o seu <strong>Torque (Peso × Distância)</strong> precisa vencer o peso da caixa! Quanto maior a diferença, mais longe e mais alto ela voa!"</p>
                            </div>
                        </div>

                        <div class="relative bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 flex flex-col gap-2 overflow-hidden shadow-inner">
                            
                            <div class="flex flex-wrap justify-between items-center text-[11px] font-mono px-1 border-b border-slate-800/80 pb-1.5">
                                <span class="text-sky-300">SEU TORQUE: <strong id="catMyTorque" class="text-sky-400">2 kg × 3 m = 6</strong></span>
                                <span id="catStatusTxt" class="text-amber-300 font-sans font-bold">Escolha peso e distância e clique em SOLTAR PESO!</span>
                                <span class="text-rose-300">CAIXA: <strong id="catBoxInfo" class="text-rose-400">3 kg × 1 m = 3</strong></span>
                            </div>

                            <div class="relative w-full h-60">
                                <canvas id="catapultCanvas" width="680" height="240" class="w-full h-full rounded-xl"></canvas>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-[#0b192e] p-3 rounded-xl border border-slate-800">
                                
                                <div class="md:col-span-4 flex flex-col gap-1">
                                    <span class="text-[10px] font-bold text-slate-400 uppercase">1. Contrapeso:</span>
                                    <div class="flex gap-1.5">
                                        ${[1, 2, 4].map(w => `
                                            <button type="button" onclick="setCatWeight(${w})" id="catWBtn-${w}"
                                                    class="flex-1 py-1.5 rounded-lg border-2 ${w === 2 ? 'border-sky-400 bg-sky-500/20 text-sky-200' : 'border-slate-700 bg-slate-900 text-slate-400'} font-black text-xs cursor-pointer transition-all">
                                                ${w} kg
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>

                                <div class="md:col-span-5 flex flex-col gap-1">
                                    <span class="text-[10px] font-bold text-slate-400 uppercase">2. Posição na Alavanca (Distância):</span>
                                    <div class="flex gap-1.5">
                                        ${[1, 2, 3, 4].map(d => `
                                            <button type="button" onclick="setCatPos(${d})" id="catPBtn-${d}"
                                                    class="flex-1 py-1.5 rounded-lg border-2 ${d === 3 ? 'border-amber-400 bg-amber-500/20 text-amber-200' : 'border-slate-700 bg-slate-900 text-slate-400'} font-mono font-bold text-xs cursor-pointer transition-all">
                                                ${d}m
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>

                                <div class="md:col-span-3 flex gap-2 justify-end">
                                    <button type="button" onclick="dropCatapultWeight()" id="catFireBtn"
                                            class="w-full py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 transition-all glow-accent">
                                        <i class="fa-solid fa-anvil"></i> Soltar Peso!
                                    </button>
                                </div>

                            </div>
                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">Por que soltar o contrapeso na ponta da alavanca (4m) arremessa a caixa muito mais alto do que soltar perto do centro (1m)?</h3>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="answerCatapultQuiz(1)" id="catQuiz1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Maior braço de alavanca = Maior Torque</span>
                                    <span class="text-[11px] text-slate-400">A distância multiplica o efeito de giro da força (Torque = Força × Distância).</span>
                                </button>

                                <button type="button" onclick="answerCatapultQuiz(2)" id="catQuiz2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">O bloco fica mais pesado na ponta</span>
                                    <span class="text-[11px] text-slate-400">A massa do bloco aumenta quando ele é colocado longe do eixo.</span>
                                </button>

                                <button type="button" onclick="answerCatapultQuiz(3)" id="catQuiz3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">A gravidade é mais forte na esquerda</span>
                                    <span class="text-[11px] text-slate-400">O lado esquerdo da catapulta tem mais gravidade que o lado direito.</span>
                                </button>
                            </div>

                            <div class="flex flex-col items-center gap-2">
                                <div id="catQuizFeedback" class="min-h-[24px] text-center text-xs font-bold"></div>
                                <div id="catDoneRow" class="flex items-center gap-3 hidden">
                                    <button type="button" id="catRetryBtn" onclick="resetCatapultShot()" class="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/50 text-amber-300 text-xs font-bold cursor-pointer">
                                        Tentar Novamente
                                    </button>
                                    <button type="button" onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold cursor-pointer">
                                        Concluir Fase ✓
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                `;

                const canvas = container.querySelector('#catapultCanvas');
                const ctx = canvas.getContext('2d');
                const pivotX = 220;
                const pivotY = 185;
                const meterPx = 42;

                function updateHudInfo() {
                    const myT = selectedWeight * selectedPos;
                    const boxT = boxWeight * 1;
                    container.querySelector('#catMyTorque').textContent = `${selectedWeight} kg × ${selectedPos} m = ${myT}`;
                    container.querySelector('#catBoxInfo').textContent = `${boxWeight} kg × 1 m = ${boxT}`;
                }

                window.setCatWeight = function(w) {
                    if (simState !== 'ready') resetCatapultShot();
                    selectedWeight = w;
                    [1, 2, 4].forEach(val => {
                        const btn = container.querySelector(`#catWBtn-${val}`);
                        btn.className = val === w
                            ? "flex-1 py-1.5 rounded-lg border-2 border-sky-400 bg-sky-500/20 text-sky-200 font-black text-xs cursor-pointer transition-all"
                            : "flex-1 py-1.5 rounded-lg border-2 border-slate-700 bg-slate-900 text-slate-400 font-black text-xs cursor-pointer transition-all";
                    });
                    updateHudInfo();
                };

                window.setCatPos = function(p) {
                    if (simState !== 'ready') resetCatapultShot();
                    selectedPos = p;
                    [1, 2, 3, 4].forEach(val => {
                        const btn = container.querySelector(`#catPBtn-${val}`);
                        btn.className = val === p
                            ? "flex-1 py-1.5 rounded-lg border-2 border-amber-400 bg-amber-500/20 text-amber-200 font-mono font-bold text-xs cursor-pointer transition-all"
                            : "flex-1 py-1.5 rounded-lg border-2 border-slate-700 bg-slate-900 text-slate-400 font-mono font-bold text-xs cursor-pointer transition-all";
                    });
                    updateHudInfo();
                };

                window.resetCatapultShot = function() {
                    simState = 'ready';
                    weightY = 34;
                    weightVy = 0;
                    beamAngle = 0.24;
                    beamAngVel = 0;
                    boxRot = 0;
                    const btn = container.querySelector('#catFireBtn');
                    btn.innerHTML = '<i class="fa-solid fa-anvil"></i> Soltar Peso!';
                    btn.className = "w-full py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 transition-all glow-accent";
                    container.querySelector('#catStatusTxt').className = "text-amber-300 font-sans font-bold";
                    container.querySelector('#catStatusTxt').textContent = "Ajuste o peso/posição e clique em SOLTAR PESO!";
                };

                window.nextCatapultRound = function() {
                    const preset = boxPresets[Math.floor(Math.random() * boxPresets.length)];
                    boxWeight = preset.w;
                    targetY = preset.tY;
                    targetX = 420 + Math.floor(Math.random() * 170);
                    resetCatapultShot();
                    updateHudInfo();
                };

                window.dropCatapultWeight = function() {
                    if (simState !== 'ready') {
                        resetCatapultShot();
                        return;
                    }
                    simState = 'dropping';
                    weightVy = 1.5;
                    const btn = container.querySelector('#catFireBtn');
                    btn.innerHTML = '<i class="fa-solid fa-rotate-left"></i> Recarregar';
                    btn.className = "w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-1.5 transition-all";
                };

                function spawnExplosion(x, y, color) {
                    for (let i = 0; i < 22; i++) {
                        particles.push({
                            x, y,
                            vx: (Math.random() - 0.5) * 8,
                            vy: (Math.random() - 0.5) * 8,
                            life: 1,
                            color
                        });
                    }
                }

                function updateCatapultPhysics() {
                    if (simState !== 'hit') {
                        targetX += targetDir * 0.65;
                        if (targetX > 620) targetDir = -1;
                        if (targetX < 390) targetDir = 1;
                    }

                    const dropX = pivotX - selectedPos * meterPx;
                    const beamImpactY = pivotY - Math.sin(beamAngle) * (selectedPos * meterPx);

                    if (simState === 'dropping') {
                        weightVy += 0.65;
                        weightY += weightVy;

                        if (weightY >= beamImpactY - 16) {
                            weightY = beamImpactY - 16;
                            const myTorque = selectedWeight * selectedPos;
                            const boxTorque = boxWeight * 1;
                            const netTorque = myTorque - boxTorque;

                            if (netTorque <= 0) {
                                simState = 'miss';
                                container.querySelector('#catStatusTxt').className = "text-rose-400 font-sans font-bold";
                                container.querySelector('#catStatusTxt').textContent = netTorque === 0
                                    ? "⚖️ Empatou! Seu torque igualou a caixa (barra reta), mas não lançou!"
                                    : "❌ Torque fraco! A caixa é mais pesada que sua alavanca. Aumente o peso ou a distância!";
                            } else {
                                simState = 'launching';
                                beamAngVel = -Math.min(0.16, 0.035 + netTorque * 0.011);
                                container.querySelector('#catStatusTxt').className = "text-cyan-300 font-sans font-bold";
                                container.querySelector('#catStatusTxt').textContent = "🚀 Lançando caixa!";
                            }
                        }
                    } else if (simState === 'launching') {
                        beamAngle += beamAngVel;
                        weightY = pivotY - Math.sin(beamAngle) * (selectedPos * meterPx) - 16;

                        const rightDistPx = 1.4 * meterPx;
                        boxX = pivotX + Math.cos(beamAngle) * rightDistPx;
                        boxY = pivotY + Math.sin(beamAngle) * rightDistPx - 14;

                        if (beamAngle <= -0.32) {
                            beamAngle = -0.32;
                            const netTorque = (selectedWeight * selectedPos) - (boxWeight * 1);
                            const power = 5.5 + netTorque * 0.95;
                            boxVx = power * 0.72;
                            boxVy = -power * 0.85;
                            simState = 'flying';
                        }
                    } else if (simState === 'flying') {
                        boxX += boxVx;
                        boxY += boxVy;
                        boxVy += 0.28;
                        boxRot += 0.12;

                        if (Math.hypot(boxX - targetX, boxY - targetY) < 30) {
                            simState = 'hit';
                            hits++;
                            container.querySelector('#catHitsCount').textContent = hits;
                            spawnExplosion(targetX, targetY, '#10b981');
                            container.querySelector('#catStatusTxt').className = "text-emerald-400 font-sans font-extrabold";
                            container.querySelector('#catStatusTxt').textContent = "🎯 NA MOSCA! Torque perfeito!";
                            setTimeout(() => {
                                if (simState === 'hit') nextCatapultRound();
                            }, 1600);
                        } else if (boxY > 225 || boxX > 690) {
                            simState = 'miss';
                            spawnExplosion(Math.min(660, boxX), 215, '#f59e0b');
                            container.querySelector('#catStatusTxt').className = "text-amber-400 font-sans font-bold";
                            container.querySelector('#catStatusTxt').textContent = "⚠️ Passou perto! Ajuste o peso ou a distância e tente de novo.";
                        }
                    }

                    particles.forEach((p, idx) => {
                        p.x += p.vx;
                        p.y += p.vy;
                        p.life -= 0.035;
                        if (p.life <= 0) particles.splice(idx, 1);
                    });
                }

                function drawCatapultScene() {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);

                    ctx.fillStyle = '#0f233f';
                    ctx.fillRect(0, 220, canvas.width, 20);
                    ctx.strokeStyle = '#1e3a5f';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(0, 220);
                    ctx.lineTo(canvas.width, 220);
                    ctx.stroke();

                    const dropX = pivotX - selectedPos * meterPx;
                    if (simState === 'ready') {
                        ctx.beginPath();
                        ctx.setLineDash([4, 4]);
                        ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
                        ctx.moveTo(dropX, weightY + 16);
                        ctx.lineTo(dropX, pivotY - Math.sin(beamAngle) * (selectedPos * meterPx));
                        ctx.stroke();
                        ctx.setLineDash([]);
                    }

                    if (simState !== 'hit') {
                        ctx.save();
                        ctx.translate(targetX, targetY);
                        ctx.beginPath();
                        ctx.arc(0, 0, 20, 0, Math.PI * 2);
                        ctx.fillStyle = '#ef4444';
                        ctx.fill();
                        ctx.beginPath();
                        ctx.arc(0, 0, 13, 0, Math.PI * 2);
                        ctx.fillStyle = '#ffffff';
                        ctx.fill();
                        ctx.beginPath();
                        ctx.arc(0, 0, 6, 0, Math.PI * 2);
                        ctx.fillStyle = '#ef4444';
                        ctx.fill();
                        ctx.fillStyle = '#fca5a5';
                        ctx.font = 'bold 10px sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText('ALVO', 0, -25);
                        ctx.restore();
                    }

                    ctx.save();
                    ctx.translate(pivotX, pivotY);
                    ctx.rotate(beamAngle);

                    ctx.fillStyle = '#cbd5e1';
                    ctx.beginPath();
                    ctx.roundRect(-4.3 * meterPx, -6, 6.0 * meterPx, 12, 6);
                    ctx.fill();

                    [1, 2, 3, 4].forEach(d => {
                        const mx = -d * meterPx;
                        ctx.fillStyle = d === selectedPos ? '#fbbf24' : '#38bdf8';
                        ctx.beginPath();
                        ctx.arc(mx, 0, d === selectedPos ? 5 : 3.5, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = d === selectedPos ? '#fde047' : '#94a3b8';
                        ctx.font = 'bold 10px monospace';
                        ctx.textAlign = 'center';
                        ctx.fillText(`${d}m`, mx, 18);
                    });

                    ctx.fillStyle = '#f43f5e';
                    ctx.beginPath();
                    ctx.arc(1.2 * meterPx, 0, 4, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#fda4af';
                    ctx.font = 'bold 10px monospace';
                    ctx.textAlign = 'center';
                    ctx.fillText('1m', 1.2 * meterPx, 18);

                    ctx.restore();

                    ctx.fillStyle = '#475569';
                    ctx.beginPath();
                    ctx.moveTo(pivotX, pivotY);
                    ctx.lineTo(pivotX - 24, 220);
                    ctx.lineTo(pivotX + 24, 220);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = '#22d3ee';
                    ctx.beginPath();
                    ctx.arc(pivotX, pivotY, 7, 0, Math.PI * 2);
                    ctx.fill();

                    const wSize = 24 + selectedWeight * 3;
                    ctx.fillStyle = selectedWeight === 1 ? '#38bdf8' : (selectedWeight === 2 ? '#fbbf24' : '#f43f5e');
                    ctx.strokeStyle = '#ffffff';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.roundRect(dropX - wSize / 2, weightY - wSize / 2, wSize, wSize, 6);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = selectedWeight === 4 ? '#ffffff' : '#0f172a';
                    ctx.font = 'bold 11px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(`${selectedWeight}kg`, dropX, weightY + 4);

                    let drawBoxX = boxX;
                    let drawBoxY = boxY;
                    if (simState === 'ready' || simState === 'dropping' || simState === 'miss') {
                        const rightDistPx = 1.2 * meterPx;
                        drawBoxX = pivotX + Math.cos(beamAngle) * rightDistPx;
                        drawBoxY = pivotY + Math.sin(beamAngle) * rightDistPx - 16;
                    }

                    ctx.save();
                    ctx.translate(drawBoxX, drawBoxY);
                    ctx.rotate(boxRot);
                    ctx.fillStyle = '#d97706';
                    ctx.strokeStyle = '#fef3c7';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.roundRect(-15, -15, 30, 30, 5);
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 11px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(`${boxWeight}kg`, 0, 4);
                    ctx.restore();

                    particles.forEach(p => {
                        ctx.globalAlpha = Math.max(0, p.life);
                        ctx.fillStyle = p.color;
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.globalAlpha = 1;
                    });
                }

                function catapultLoop() {
                    updateCatapultPhysics();
                    drawCatapultScene();
                    catAnimId = requestAnimationFrame(catapultLoop);
                }

                updateHudInfo();
                catAnimId = requestAnimationFrame(catapultLoop);

                window.answerCatapultQuiz = function(opt) {
                    const feedback = container.querySelector('#catQuizFeedback');
                    const doneRow = container.querySelector('#catDoneRow');
                    doneRow.classList.remove('hidden');

                    [1, 2, 3].forEach(n => {
                        const btn = container.querySelector(`#catQuiz${n}`);
                        btn.className = n === opt
                            ? "p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 transition-all text-left cursor-pointer"
                            : "p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] opacity-60 transition-all text-left cursor-pointer";
                    });

                    if (opt === 1) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-emerald-400">🎉 Correto! Maior braço de alavanca = Maior Torque</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Explicação do fenômeno:</strong> O momento de uma força (Torque) é dado por <em>τ = F · d</em>. Ao afastar o contrapeso para 4 m do eixo de rotação (fulcro), o efeito de giro quadruplica em relação à posição de 1 m, vencendo com folga o torque resistente da caixa.</p>
                            </div>`;
                        container.querySelector('#catRetryBtn').classList.add('hidden');
                        if (window.gameProgress) window.gameProgress.completePhase('fisica', '1em', 6);
                    } else if (opt === 2) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — O bloco fica mais pesado na ponta</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> O peso do contrapeso (<em>P = m · g</em>) permanece exatamente o mesmo em qualquer ponto da barra. O que muda é a eficiência rotacional (Torque) devido ao aumento da distância até o ponto de apoio.</p>
                            </div>`;
                        container.querySelector('#catRetryBtn').classList.remove('hidden');
                    } else {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — A gravidade é mais forte na esquerda</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> A aceleração da gravidade é uniforme em toda a catapulta. A vantagem mecânica vem exclusivamente da geometria da alavanca: um braço maior gera um torque maior (<em>τ = F · d</em>).</p>
                            </div>`;
                        container.querySelector('#catRetryBtn').classList.remove('hidden');
                    }
                };
            }
        },

        // =========================================================================
        // FASE 7: LABORATÓRIO DE ROLDANAS E DIVISÃO DE FORÇAS
        // =========================================================================
        {
            phase: 7,
            title: 'Laboratório de Roldanas e Divisão de Forças',
            desc: 'Encaixe roldanas móveis na caixa para dividir o peso e puxe a corda para levantar a carga.',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                let movablePulleys = 0;
                let loadMass = 120;
                const maxSafeEffort = 350;

                let liftProgress = 0;
                let isPullingRope = false;
                let lastPullY = 0;
                let handleOffsetY = 0;
                let overloadShake = 0;
                let ropePulledMeters = 0;

                let isDraggingPulley = false;
                let dragX = 0;
                let dragY = 0;

                let particles = [];
                let pulleyAnimId = null;

                function getSystemPhysics() {
                    const weightN = loadMass * 10;
                    const divisionFactor = Math.pow(2, movablePulleys);
                    const effortN = weightN / divisionFactor;
                    const isSafe = effortN <= maxSafeEffort;
                    return { weightN, divisionFactor, effortN, isSafe };
                }

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none relative">
                        
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Física • Fase 7 • Roldanas</span>
                            <div class="flex items-center gap-2">
                                <span class="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
                                    Força Máxima Permitida: <strong class="font-mono text-white">350 N</strong>
                                </span>
                                <button type="button" onclick="resetPulleyLab()" class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-200 cursor-pointer flex items-center gap-1.5">
                                    <i class="fa-solid fa-rotate-left"></i> Reiniciar
                                </button>
                            </div>
                        </div>

                        <div class="bg-[#0b192e] border border-cyan-400/40 rounded-xl p-3.5 flex items-center gap-3 shadow-md">
                            <div class="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400 shrink-0">
                                <i class="fa-solid fa-robot text-lg"></i>
                            </div>
                            <div class="text-xs">
                                <span class="font-bold text-cyan-400 block uppercase tracking-wider">DICA DA IA FÍSICA:</span>
                                <p class="text-slate-200 leading-relaxed">
                                    1. <strong>Arraste a Roldana Móvel</strong> até o gancho da caixa para deixar o peso mais leve.<br>
                                    2. Quando a alça ficar <strong>verde</strong>, <strong>puxe-a para baixo</strong> até a caixa chegar na plataforma.
                                </p>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            
                            <div class="lg:col-span-8 bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 flex flex-col justify-between shadow-inner">
                                <div class="flex flex-wrap justify-between items-center text-[11px] font-mono px-1 pb-2 border-b border-slate-800/80">
                                    <span class="text-slate-300">PESO DA CAIXA: <strong id="plLoadWeightTxt" class="text-amber-400">1200 N</strong></span>
                                    <span id="plStatusTxt" class="text-cyan-300 font-sans font-bold">Passo 1: Coloque roldanas móveis na caixa.</span>
                                    <span class="text-sky-300">CORDA PUXADA: <strong id="plRopeDistTxt" class="text-sky-400">0.0 m</strong></span>
                                </div>

                                <div class="relative w-full h-72 my-1">
                                    <canvas id="pulleyCanvas" width="500" height="288" class="w-full h-full rounded-xl touch-none cursor-grab active:cursor-grabbing"></canvas>
                                </div>

                                <div class="flex flex-wrap items-center justify-between gap-2 bg-[#0b192e] px-3 py-2 rounded-xl border border-slate-800 text-xs">
                                    <span class="text-slate-300 font-bold">Roldanas Móveis na Caixa: <strong id="plCountInline" class="text-amber-400">0</strong></span>
                                    <div class="flex gap-2">
                                        <button type="button" onclick="changeMovableDelta(-1)" class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold cursor-pointer">- Remover</button>
                                        <button type="button" onclick="changeMovableDelta(1)" class="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400 text-amber-200 font-bold cursor-pointer">+ Adicionar Roldana</button>
                                    </div>
                                </div>
                            </div>

                            <div class="lg:col-span-4 bg-[#06101e] border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3">
                                <div class="text-center border-b border-slate-800 pb-2">
                                    <span class="text-xs font-extrabold text-slate-200 uppercase tracking-wider">Medidor de Esforço</span>
                                </div>

                                <div class="flex flex-col gap-2">
                                    <div class="flex justify-between items-baseline">
                                        <span class="text-xs font-bold text-slate-300">Força Necessária:</span>
                                        <span id="plEffortVal" class="text-xl font-mono font-black text-rose-400">1200 N</span>
                                    </div>

                                    <div class="w-full h-6 bg-slate-900 rounded-full overflow-hidden border border-slate-700 p-0.5 relative">
                                        <div id="plEffortBar" class="h-full rounded-full bg-rose-500 transition-all duration-300" style="width: 100%;"></div>
                                    </div>

                                    <div class="flex justify-between text-[11px] font-mono text-slate-400">
                                        <span>Leve (0 N)</span>
                                        <span class="text-emerald-400 font-bold">Ideal ≤ 350 N</span>
                                    </div>
                                </div>

                                <div class="bg-[#0b192e] rounded-xl p-3 border border-slate-800/90 space-y-2 text-xs">
                                    <div class="flex justify-between items-center">
                                        <span class="text-slate-400">Peso Total:</span>
                                        <span id="plSummaryWeight" class="font-mono font-bold text-slate-200">1200 N</span>
                                    </div>
                                    <div class="flex justify-between items-center">
                                        <span class="text-slate-400">Roldanas Móveis:</span>
                                        <span id="plSummaryMovable" class="font-mono font-bold text-amber-300">0</span>
                                    </div>
                                    <div class="pt-1.5 border-t border-slate-800 flex justify-between items-center">
                                        <span class="text-slate-300 font-bold">Peso Dividido Por:</span>
                                        <span id="plSummaryFactor" class="font-mono font-extrabold text-cyan-300">1 parte</span>
                                    </div>
                                </div>

                                <div class="pt-2 border-t border-slate-800 flex flex-col gap-1.5 text-xs">
                                    <span class="text-slate-400 font-bold">Trocar Peso da Caixa:</span>
                                    <div class="grid grid-cols-3 gap-1.5">
                                        <button type="button" onclick="setPulleyLoadMass(80)" id="btnLoad80" class="py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 font-mono font-bold cursor-pointer">800 N</button>
                                        <button type="button" onclick="setPulleyLoadMass(120)" id="btnLoad120" class="py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400 text-cyan-200 font-mono font-bold cursor-pointer">1200 N</button>
                                        <button type="button" onclick="setPulleyLoadMass(160)" id="btnLoad160" class="py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 font-mono font-bold cursor-pointer">1600 N</button>
                                    </div>
                                </div>
                            </div>

                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">O que acontece quando adicionamos roldanas móveis na caixa?</h3>
                                <p class="text-xs text-slate-400 mt-0.5">Toque na resposta certa:</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="selectPulleyQuiz(1)" id="plOpt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">O peso se divide e fica mais leve puxar</span>
                                    <span class="text-[11px] text-slate-300">Precisamos fazer menos força, mas puxamos mais corda.</span>
                                </button>

                                <button type="button" onclick="selectPulleyQuiz(2)" id="plOpt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">A caixa fica mais pesada</span>
                                    <span class="text-[11px] text-slate-300">Precisamos fazer mais força para levantar a caixa.</span>
                                </button>

                                <button type="button" onclick="selectPulleyQuiz(3)" id="plOpt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Não muda nada na força</span>
                                    <span class="text-[11px] text-slate-300">A força necessária continua exatamente igual.</span>
                                </button>
                            </div>

                            <div class="flex flex-col items-center gap-2">
                                <div id="plFeedbackText" class="min-h-[24px] flex items-center justify-center text-center text-xs font-semibold"></div>
                                <div id="plActionBtns" class="flex items-center gap-3 hidden">
                                    <button type="button" id="btnRetryPulley" onclick="resetPulleyLab()" class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-rotate-right"></i> Tentar Novamente
                                    </button>
                                    <button type="button" onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#06101e] text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer glow-accent">
                                        <i class="fa-solid fa-circle-check"></i> Concluir
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                `;

                const canvas = container.querySelector('#pulleyCanvas');
                const ctx = canvas.getContext('2d');

                const trayBox = { x: 14, y: 36, w: 108, h: 96 };
                const movableTrayItem = { x: 68, y: 78, r: 16 };

                const ceilingY = 22;
                const floorY = 264;
                const platformY = 148;
                const fixedPulleyX = 185;
                const boxCenterX = 315;

                function getDropZone() {
                    const baseBoxTopY = floorY - 40;
                    const boxTopY = baseBoxTopY - liftProgress * (baseBoxTopY - platformY);
                    return { x: boxCenterX, y: boxTopY - 28, r: 44 };
                }

                function getHandlePosition() {
                    return { x: 155, y: 175 + handleOffsetY, r: 18 };
                }

                function spawnSparks(x, y, color) {
                    for (let i = 0; i < 14; i++) {
                        particles.push({
                            x, y,
                            vx: (Math.random() - 0.5) * 5,
                            vy: (Math.random() - 0.5) * 5,
                            life: 1,
                            color
                        });
                    }
                }

                function updatePulleyDashboard() {
                    const { weightN, divisionFactor, effortN, isSafe } = getSystemPhysics();
                    const barPct = Math.min(100, (effortN / 1600) * 100);
                    const heightRaisedMeters = liftProgress * 1.5;
                    ropePulledMeters = heightRaisedMeters * divisionFactor;

                    container.querySelector('#plLoadWeightTxt').textContent = `${weightN} N`;
                    container.querySelector('#plRopeDistTxt').textContent = `${ropePulledMeters.toFixed(1)} m`;
                    container.querySelector('#plCountInline').textContent = `${movablePulleys}`;
                    container.querySelector('#plSummaryWeight').textContent = `${weightN} N`;
                    container.querySelector('#plSummaryMovable').textContent = `${movablePulleys}`;
                    container.querySelector('#plSummaryFactor').textContent = divisionFactor === 1 ? '1 parte (sem divisão)' : `${divisionFactor} partes`;

                    const effortValEl = container.querySelector('#plEffortVal');
                    const effortBarEl = container.querySelector('#plEffortBar');
                    effortValEl.textContent = `${Math.round(effortN)} N`;
                    effortBarEl.style.width = `${Math.max(8, barPct)}%`;

                    if (isSafe) {
                        effortValEl.className = "text-xl font-mono font-black text-emerald-400";
                        effortBarEl.className = "h-full rounded-full bg-emerald-400 transition-all duration-300";
                    } else if (effortN <= 600) {
                        effortValEl.className = "text-xl font-mono font-black text-amber-400";
                        effortBarEl.className = "h-full rounded-full bg-amber-400 transition-all duration-300";
                    } else {
                        effortValEl.className = "text-xl font-mono font-black text-rose-400";
                        effortBarEl.className = "h-full rounded-full bg-rose-500 transition-all duration-300";
                    }
                }

                function updateStatusHint() {
                    const { isSafe, effortN } = getSystemPhysics();
                    const statusTxt = container.querySelector('#plStatusTxt');
                    if (liftProgress >= 1) {
                        statusTxt.className = "text-emerald-400 font-sans font-extrabold";
                        statusTxt.textContent = "🎉 Muito bem! A caixa chegou na altura da plataforma!";
                    } else if (isSafe) {
                        statusTxt.className = "text-emerald-400 font-sans font-bold";
                        statusTxt.textContent = `✓ Agora está leve (${Math.round(effortN)} N)! Puxe a alça verde para baixo.`;
                    } else {
                        statusTxt.className = "text-amber-300 font-sans font-bold";
                        statusTxt.textContent = `Muito pesado (${Math.round(effortN)} N). Adicione roldanas móveis!`;
                    }
                }

                window.changeMovableDelta = function(delta) {
                    const next = Math.max(0, Math.min(3, movablePulleys + delta));
                    if (next !== movablePulleys) {
                        movablePulleys = next;
                        const dz = getDropZone();
                        spawnSparks(dz.x, dz.y, '#fbbf24');
                        updateStatusHint();
                        updatePulleyDashboard();
                    }
                };

                window.setPulleyLoadMass = function(mass) {
                    loadMass = mass;
                    [80, 120, 160].forEach(m => {
                        const btn = container.querySelector(`#btnLoad${m}`);
                        btn.className = m === mass
                            ? "py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400 text-cyan-200 font-mono font-bold cursor-pointer"
                            : "py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 font-mono font-bold cursor-pointer";
                    });
                    resetPulleyLab();
                };

                window.resetPulleyLab = function() {
                    liftProgress = 0;
                    handleOffsetY = 0;
                    isPullingRope = false;
                    overloadShake = 0;
                    updateStatusHint();
                    updatePulleyDashboard();
                };

                function getCanvasCoords(e) {
                    const rect = canvas.getBoundingClientRect();
                    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
                    return {
                        x: (clientX - rect.left) * (canvas.width / rect.width),
                        y: (clientY - rect.top) * (canvas.height / rect.height)
                    };
                }

                function onPointerDown(e) {
                    const pt = getCanvasCoords(e);
                    const handle = getHandlePosition();
                    const dz = getDropZone();

                    if (Math.hypot(pt.x - handle.x, pt.y - handle.y) <= handle.r + 14) {
                        isPullingRope = true;
                        lastPullY = pt.y;
                        return;
                    }

                    if (Math.hypot(pt.x - movableTrayItem.x, pt.y - movableTrayItem.y) <= 28) {
                        isDraggingPulley = true;
                        dragX = pt.x;
                        dragY = pt.y;
                        return;
                    }

                    if (Math.hypot(pt.x - dz.x, pt.y - dz.y) <= dz.r) {
                        changeMovableDelta(movablePulleys < 3 ? 1 : -3);
                    }
                }

                function onPointerMove(e) {
                    if (!isPullingRope && !isDraggingPulley) return;
                    const pt = getCanvasCoords(e);

                    if (isDraggingPulley) {
                        dragX = pt.x;
                        dragY = pt.y;
                        return;
                    }

                    if (isPullingRope) {
                        const dy = pt.y - lastPullY;
                        lastPullY = pt.y;

                        const { isSafe, divisionFactor, effortN } = getSystemPhysics();

                        if (!isSafe) {
                            handleOffsetY = Math.max(0, Math.min(10, handleOffsetY + dy * 0.25));
                            overloadShake = 1;
                            const statusTxt = container.querySelector('#plStatusTxt');
                            statusTxt.className = "text-rose-400 font-sans font-bold";
                            statusTxt.textContent = `Pesado demais (${Math.round(effortN)} N). Coloque mais roldanas móveis!`;
                        } else {
                            overloadShake = 0;
                            if (dy > 0 && liftProgress < 1) {
                                const gain = (dy / 100) / (1 + (divisionFactor - 1) * 0.3);
                                liftProgress = Math.min(1, liftProgress + gain);
                                handleOffsetY = Math.min(72, handleOffsetY + dy * 0.75);

                                if (liftProgress >= 1) {
                                    spawnSparks(boxCenterX, platformY, '#10b981');
                                    updateStatusHint();
                                }
                                updatePulleyDashboard();
                            }
                        }
                    }
                }

                function onPointerUp() {
                    if (isDraggingPulley) {
                        const dz = getDropZone();
                        if (Math.hypot(dragX - dz.x, dragY - dz.y) <= 85) {
                            changeMovableDelta(1);
                        }
                        isDraggingPulley = false;
                    }

                    if (isPullingRope) {
                        isPullingRope = false;
                        overloadShake = 0;
                    }
                }

                canvas.addEventListener('mousedown', onPointerDown);
                window.addEventListener('mousemove', onPointerMove);
                window.addEventListener('mouseup', onPointerUp);
                canvas.addEventListener('touchstart', onPointerDown, { passive: true });
                window.addEventListener('touchmove', onPointerMove, { passive: true });
                window.addEventListener('touchend', onPointerUp);

                function drawForceArrow(x, y1, y2, color, label) {
                    ctx.save();
                    ctx.strokeStyle = color;
                    ctx.fillStyle = color;
                    ctx.lineWidth = 2.2;
                    ctx.beginPath();
                    ctx.moveTo(x, y1);
                    ctx.lineTo(x, y2);
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.moveTo(x, y2);
                    ctx.lineTo(x - 4, y2 + 6);
                    ctx.lineTo(x + 4, y2 + 6);
                    ctx.closePath();
                    ctx.fill();

                    if (label) {
                        ctx.font = 'bold 10px monospace';
                        ctx.textAlign = 'left';
                        ctx.fillText(label, x + 6, (y1 + y2) / 2 + 3);
                    }
                    ctx.restore();
                }

                function drawPulleyWheel(x, y, r, isMovable, spinAngle) {
                    ctx.save();
                    ctx.translate(x, y);

                    ctx.strokeStyle = isMovable ? '#fbbf24' : '#38bdf8';
                    ctx.lineWidth = 2.8;
                    ctx.beginPath();
                    if (isMovable) {
                        ctx.moveTo(0, 0);
                        ctx.lineTo(0, r + 7);
                    } else {
                        ctx.moveTo(0, 0);
                        ctx.lineTo(0, -r - 7);
                    }
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.arc(0, 0, r, 0, Math.PI * 2);
                    ctx.fillStyle = '#1e293b';
                    ctx.fill();
                    ctx.lineWidth = 2.5;
                    ctx.strokeStyle = isMovable ? '#f59e0b' : '#22d3ee';
                    ctx.stroke();

                    ctx.rotate(spinAngle);
                    ctx.strokeStyle = 'rgba(248, 250, 252, 0.35)';
                    ctx.lineWidth = 1.4;
                    ctx.beginPath();
                    ctx.moveTo(-r + 3, 0);
                    ctx.lineTo(r - 3, 0);
                    ctx.moveTo(0, -r + 3);
                    ctx.lineTo(0, r - 3);
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.arc(0, 0, 3, 0, Math.PI * 2);
                    ctx.fillStyle = '#ffffff';
                    ctx.fill();

                    ctx.restore();
                }

                function renderScene() {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);

                    if (!isPullingRope && handleOffsetY > 0) {
                        handleOffsetY = Math.max(0, handleOffsetY - 2.5);
                    }

                    const { weightN, effortN, isSafe } = getSystemPhysics();

                    ctx.fillStyle = '#1e3a5f';
                    ctx.fillRect(130, 6, canvas.width - 140, 16);
                    ctx.strokeStyle = '#38bdf8';
                    ctx.lineWidth = 1.5;
                    ctx.strokeRect(130, 6, canvas.width - 140, 16);

                    ctx.fillStyle = '#0f233f';
                    ctx.fillRect(0, floorY, canvas.width, 24);
                    ctx.strokeStyle = '#334155';
                    ctx.beginPath();
                    ctx.moveTo(0, floorY);
                    ctx.lineTo(canvas.width, floorY);
                    ctx.stroke();

                    const metaY = platformY + 40;
                    ctx.save();
                    ctx.setLineDash([6, 4]);
                    ctx.strokeStyle = liftProgress >= 1 ? '#10b981' : 'rgba(16, 185, 129, 0.45)';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(235, metaY);
                    ctx.lineTo(485, metaY);
                    ctx.stroke();
                    ctx.setLineDash([]);

                    ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
                    ctx.fillRect(390, metaY, 95, floorY - metaY);
                    ctx.fillStyle = '#10b981';
                    ctx.fillRect(390, metaY, 95, 7);
                    ctx.fillStyle = '#6ee7b7';
                    ctx.font = 'bold 9px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('ALTURA ALVO', 437, metaY - 6);
                    ctx.restore();

                    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
                    ctx.strokeStyle = '#334155';
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.roundRect(trayBox.x, trayBox.y, trayBox.w, trayBox.h, 12);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#94a3b8';
                    ctx.font = 'bold 9px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('PEÇA DISPONÍVEL', trayBox.x + trayBox.w / 2, trayBox.y + 15);

                    drawPulleyWheel(movableTrayItem.x, movableTrayItem.y, 13, true, 0);
                    ctx.fillStyle = '#fcd34d';
                    ctx.font = 'bold 10px sans-serif';
                    ctx.fillText('Roldana Móvel', movableTrayItem.x, movableTrayItem.y + 26);
                    ctx.fillStyle = '#94a3b8';
                    ctx.font = '9px sans-serif';
                    ctx.fillText('(Arraste até a caixa)', movableTrayItem.x, movableTrayItem.y + 38);

                    const shakeX = overloadShake ? Math.sin(Date.now() * 0.06) * 3 : 0;
                    const baseBoxTopY = floorY - 40;
                    const boxTopY = baseBoxTopY - liftProgress * (baseBoxTopY - platformY);
                    const currentBoxX = boxCenterX + shakeX;

                    const dz = getDropZone();
                    if (isDraggingPulley) {
                        ctx.beginPath();
                        ctx.setLineDash([4, 4]);
                        ctx.arc(dz.x, dz.y, 38, 0, Math.PI * 2);
                        ctx.strokeStyle = '#fbbf24';
                        ctx.lineWidth = 2;
                        ctx.stroke();
                        ctx.setLineDash([]);
                    }

                    const spinAngle = liftProgress * 10 + handleOffsetY * 0.05;
                    const r = 12;
                    const handle = getHandlePosition();

                    drawPulleyWheel(fixedPulleyX, ceilingY + 17, r, false, spinAngle);

                    ctx.strokeStyle = '#e2e8f0';
                    ctx.lineWidth = 2.2;
                    ctx.beginPath();
                    ctx.moveTo(handle.x, handle.y);
                    ctx.lineTo(fixedPulleyX - r, ceilingY + 17);
                    ctx.stroke();

                    if (movablePulleys === 0) {
                        ctx.beginPath();
                        ctx.moveTo(fixedPulleyX + r, ceilingY + 17);
                        ctx.lineTo(currentBoxX, boxTopY);
                        ctx.stroke();

                        drawForceArrow(currentBoxX - 16, boxTopY - 6, boxTopY - 36, '#38bdf8', `${Math.round(effortN)}N`);
                    } else {
                        let prevX = fixedPulleyX + r;
                        let prevY = ceilingY + 17;

                        for (let i = 0; i < movablePulleys; i++) {
                            const movX = currentBoxX + (i - (movablePulleys - 1) / 2) * 28;
                            const movY = boxTopY - 24 - i * 14;
                            const anchorX = movX + r;

                            ctx.beginPath();
                            ctx.moveTo(prevX, prevY);
                            ctx.lineTo(movX - r, movY);
                            ctx.stroke();

                            ctx.beginPath();
                            ctx.moveTo(anchorX, movY);
                            ctx.lineTo(anchorX, ceilingY);
                            ctx.stroke();

                            ctx.fillStyle = '#38bdf8';
                            ctx.beginPath();
                            ctx.arc(anchorX, ceilingY + 2, 3, 0, Math.PI * 2);
                            ctx.fill();

                            const stageForce = Math.round(weightN / Math.pow(2, movablePulleys - i));
                            drawForceArrow(anchorX + 5, movY - 6, movY - 28, '#38bdf8', `${stageForce}N`);

                            drawPulleyWheel(movX, movY, r - 1, true, spinAngle * (i + 1));

                            ctx.strokeStyle = '#f59e0b';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(movX, movY + r - 1);
                            ctx.lineTo(currentBoxX, boxTopY);
                            ctx.stroke();
                            ctx.strokeStyle = '#e2e8f0';
                            ctx.lineWidth = 2.2;

                            prevX = movX;
                            prevY = movY;
                        }
                    }

                    const handleColor = isSafe ? '#10b981' : '#f43f5e';
                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(handle.x, handle.y, handle.r, 0, Math.PI * 2);
                    ctx.fillStyle = isPullingRope ? '#ffffff' : handleColor;
                    ctx.fill();
                    ctx.lineWidth = 3;
                    ctx.strokeStyle = '#f8fafc';
                    ctx.stroke();

                    ctx.fillStyle = isPullingRope ? '#0f172a' : '#ffffff';
                    ctx.font = 'bold 12px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('⬇', handle.x, handle.y + 4);

                    ctx.fillStyle = isSafe ? '#6ee7b7' : '#fda4af';
                    ctx.font = 'bold 10px sans-serif';
                    ctx.fillText(isSafe ? 'PUXE AQUI' : `${Math.round(effortN)}N`, handle.x, handle.y + 30);
                    ctx.restore();

                    ctx.save();
                    ctx.translate(currentBoxX, boxTopY + 20);
                    ctx.fillStyle = '#1e293b';
                    ctx.strokeStyle = liftProgress >= 1 ? '#10b981' : (isSafe ? '#38bdf8' : '#f59e0b');
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.roundRect(-27, -20, 54, 40, 7);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#f8fafc';
                    ctx.font = 'bold 11px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(`${weightN} N`, 0, 4);
                    ctx.restore();

                    if (isDraggingPulley) {
                        drawPulleyWheel(dragX, dragY, 15, true, 0.4);
                    }

                    particles.forEach((p, idx) => {
                        ctx.globalAlpha = Math.max(0, p.life);
                        ctx.fillStyle = p.color;
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.globalAlpha = 1;
                        p.x += p.vx;
                        p.y += p.vy;
                        p.life -= 0.04;
                        if (p.life <= 0) particles.splice(idx, 1);
                    });

                    pulleyAnimId = requestAnimationFrame(renderScene);
                }

                updateStatusHint();
                updatePulleyDashboard();
                pulleyAnimId = requestAnimationFrame(renderScene);

                window.selectPulleyQuiz = function(opt) {
                    const feedback = container.querySelector('#plFeedbackText');
                    const actionBtns = container.querySelector('#plActionBtns');
                    actionBtns.classList.remove('hidden');

                    [1, 2, 3].forEach(n => {
                        const btn = container.querySelector(`#plOpt${n}`);
                        btn.className = n === opt
                            ? "p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 transition-all text-left flex flex-col gap-1 cursor-pointer glow-accent"
                            : "p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] transition-all text-left flex flex-col gap-1 cursor-pointer opacity-60";
                    });

                    if (opt === 1) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-emerald-400">🎉 Correto! O peso se divide e fica mais leve puxar</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Explicação do fenômeno:</strong> Cada roldana móvel divide a força necessária pela metade (<em>F = P / 2ⁿ</em>, onde <em>n</em> é o número de roldanas móveis). Como a energia/trabalho se conserva (<em>W = F · d</em>), ao reduzir a força pela metade você precisa puxar o dobro do comprimento de corda.</p>
                            </div>`;
                        container.querySelector('#btnRetryPulley').classList.add('hidden');
                        if (window.gameProgress) window.gameProgress.completePhase('fisica', '1em', 7);
                    } else if (opt === 2) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — A caixa fica mais pesada</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> O peso da carga é sustentado por vários trechos de corda presos ao teto. Assim, cada trecho suporta apenas uma fração do peso total, reduzindo drasticamente a força aplicada na sua mão.</p>
                            </div>`;
                        container.querySelector('#btnRetryPulley').classList.remove('hidden');
                    } else if (opt === 3) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Não muda nada na força</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> Isso só acontece quando usamos apenas uma <strong>roldana fixa</strong> (que apenas muda a direção do puxão). Já as <strong>roldanas móveis</strong> deslocam-se junto com a carga e dividem a força por 2 a cada polia adicionada.</p>
                            </div>`;
                        container.querySelector('#btnRetryPulley').classList.remove('hidden');
                    }
                };
            }
        },

        // =========================================================================
        // FASE 8: GRAVITAÇÃO UNIVERSAL E ÓRBITAS
        // =========================================================================
        {
            phase: 8,
            title: 'Gravitação Universal e Órbitas',
            desc: 'Puxe o estilingue direcional 2D, desvie dos asteroides e use o combustível com estratégia para fechar 3 missões orbitais!',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                const missions = {
                    1: {
                        name: 'Missão 1: Órbita Baixa',
                        hint: 'Puxe a bola azul para a direita (aprox. 8.0 km/s e 0°) para girar na faixa verde e pegar as 3 estrelas!',
                        gm: 5600,
                        orbitR: 84,
                        idealV: 8.16,
                        planetColor1: '#38bdf8',
                        planetColor2: '#1e3a8a',
                        planetLabel: 'TERRA',
                        asteroids: []
                    },
                    2: {
                        name: 'Missão 2: Órbita Alta + Asteroides',
                        hint: 'Mais longe do planeta a gravidade é mais fraca! Use menos velocidade (~6.8 km/s) e desvie dos asteroides.',
                        gm: 5600,
                        orbitR: 118,
                        idealV: 6.88,
                        planetColor1: '#38bdf8',
                        planetColor2: '#1e3a8a',
                        planetLabel: 'TERRA',
                        asteroids: [
                            { orbitOffset: -34, angle: 0.9, speed: 0.012, r: 10 },
                            { orbitOffset: 26, angle: 3.8, speed: -0.010, r: 11 }
                        ]
                    },
                    3: {
                        name: 'Missão 3: Supergravidade',
                        hint: 'Este planeta puxa com o DOBRO de força! Puxe o estilingue com bem mais potência (~11.0 km/s) para não cair!',
                        gm: 10800,
                        orbitR: 92,
                        idealV: 10.8,
                        planetColor1: '#fb923c',
                        planetColor2: '#9a3412',
                        planetLabel: 'GIGANTE',
                        asteroids: [
                            { orbitOffset: -30, angle: 2.2, speed: 0.014, r: 10 }
                        ]
                    }
                };

                let currentMissionId = 1;
                let completedMissions = { 1: false, 2: false, 3: false };

                let launchSpeed = 6.4;
                let launchAngleDeg = 0;
                let fuelPct = 100;

                let simState = 'ready';
                let isDraggingAim = false;
                let orbitProgress = 0;
                let lastAngle = -Math.PI / 2;
                let totalSweptAngle = 0;

                let satX = 0;
                let satY = 0;
                let satVx = 0;
                let satVy = 0;
                let trail = [];
                let particles = [];
                let orbitAnimId = null;

                let starsCollect = [
                    { angle: 0, collected: false },
                    { angle: Math.PI / 2, collected: false },
                    { angle: Math.PI, collected: false }
                ];

                const bgStars = Array.from({ length: 46 }, (_, i) => ({
                    x: ((i * 137) % 480) + 10,
                    y: ((i * 89) % 270) + 10,
                    r: (i % 2 === 0) ? 1.3 : 0.8,
                    alpha: 0.25 + (i % 5) * 0.12
                }));

                function getActiveMission() {
                    return missions[currentMissionId];
                }

                function getOrbitPrediction(speed, angleDeg) {
                    const m = getActiveMission();
                    const diffV = speed - m.idealV;
                    if (Math.abs(angleDeg) > 16) {
                        return { shortLabel: 'Ângulo Torto', color: '#fbbf24', badgeClass: 'text-amber-400' };
                    }
                    if (diffV < -0.9) {
                        return { shortLabel: 'Vai Cair', color: '#fb7185', badgeClass: 'text-rose-400' };
                    } else if (diffV <= 0.9) {
                        return { shortLabel: 'Órbita Segura', color: '#34d399', badgeClass: 'text-emerald-400' };
                    } else {
                        return { shortLabel: 'Vai Escapar', color: '#c084fc', badgeClass: 'text-purple-400' };
                    }
                }

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none relative">
                        
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Física • Fase 8 • Gravitação</span>
                            
                            <div class="flex items-center gap-1.5">
                                <button type="button" onclick="selectOrbitMission(1)" id="orbMsn1" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-500/20 border border-cyan-400 text-cyan-300 cursor-pointer transition-all">Missão 1</button>
                                <button type="button" onclick="selectOrbitMission(2)" id="orbMsn2" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-800 border border-slate-700 text-slate-400 cursor-pointer transition-all">Missão 2</button>
                                <button type="button" onclick="selectOrbitMission(3)" id="orbMsn3" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-800 border border-slate-700 text-slate-400 cursor-pointer transition-all">Missão 3</button>
                            </div>

                            <div class="flex items-center gap-2">
                                <span id="orbGoalBadge" class="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold flex items-center gap-1">
                                    <span>⭐</span>
                                    <strong id="orbCheckCount" class="text-white">0/3</strong>
                                </span>
                                <button type="button" onclick="resetOrbitLab()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-200 cursor-pointer flex items-center gap-1">
                                    <i class="fa-solid fa-rotate-left"></i>
                                </button>
                            </div>
                        </div>

                        <div class="bg-[#0b192e] border border-cyan-400/40 rounded-xl p-3.5 flex items-center gap-3 shadow-md">
                            <div class="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400 shrink-0">
                                <i class="fa-solid fa-robot text-lg"></i>
                            </div>
                            <div class="text-xs">
                                <span id="orbMissionTitle" class="font-bold text-cyan-400 block uppercase tracking-wider">DICA DA IA • MISSÃO 1: ÓRBITA BAIXA</span>
                                <p id="orbMissionHint" class="text-slate-200 leading-relaxed">
                                    Puxe a bola azul para a direita (aprox. 8.0 km/s e 0°) para girar na faixa verde e pegar as 3 estrelas!
                                </p>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            
                            <div class="lg:col-span-8 bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 flex flex-col justify-between shadow-inner">
                                <div class="flex flex-wrap justify-between items-center text-[11px] font-mono px-1 pb-2 border-b border-slate-800/80">
                                    <span class="text-slate-300">FORÇA: <strong id="orbSpeedHeader" class="text-cyan-300">6.4 km/s</strong> (<strong id="orbAngleHeader" class="text-amber-300">0°</strong>)</span>
                                    <span id="orbStatusTxt" class="text-cyan-300 font-sans font-bold">Arraste a bola azul em 2D para mirar!</span>
                                    <span class="text-emerald-300">VOLTA: <strong id="orbPctHeader" class="text-emerald-400">0%</strong></span>
                                </div>

                                <div class="relative w-full h-72 my-1">
                                    <canvas id="orbitCanvas" width="500" height="288" class="w-full h-full rounded-xl touch-none cursor-grab active:cursor-grabbing"></canvas>
                                </div>

                                <div class="flex flex-wrap items-center justify-between gap-2 bg-[#0b192e] px-3 py-2 rounded-xl border border-slate-800 text-[11px]">
                                    <div class="flex items-center gap-3">
                                        <span class="flex items-center gap-1.5 text-cyan-300 font-bold">
                                            <span class="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"></span> Velocidade
                                        </span>
                                        <span class="flex items-center gap-1.5 text-amber-300 font-bold">
                                            <span class="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span> Gravidade
                                        </span>
                                        <span class="flex items-center gap-1.5 text-slate-300 font-bold">
                                            <span class="w-2.5 h-2.5 rounded-full bg-slate-500 inline-block"></span> Asteroide
                                        </span>
                                    </div>
                                    <span id="orbTrailLegend" class="font-bold text-rose-400">Previsão: Vai Cair</span>
                                </div>
                            </div>

                            <div class="lg:col-span-4 bg-[#06101e] border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3">
                                <div class="text-center border-b border-slate-800 pb-2">
                                    <span class="text-xs font-extrabold text-slate-200 uppercase tracking-wider">Controle da Nave</span>
                                </div>

                                <div class="flex flex-col gap-1.5">
                                    <div class="flex justify-between items-baseline">
                                        <span class="text-xs font-bold text-slate-300">Velocidade:</span>
                                        <span id="orbSpeedVal" class="text-base font-mono font-black text-cyan-300">6.4 km/s</span>
                                    </div>
                                    <div class="flex items-center gap-1.5">
                                        <button type="button" onclick="nudgeOrbitSpeed(-0.2)" class="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-black cursor-pointer shrink-0">-</button>
                                        <input type="range" id="orbSpeedSlider" min="4.0" max="12.5" step="0.2" value="6.4" oninput="setOrbitSpeed(this.value)" class="w-full accent-cyan-400 cursor-pointer">
                                        <button type="button" onclick="nudgeOrbitSpeed(0.2)" class="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-black cursor-pointer shrink-0">+</button>
                                    </div>
                                </div>

                                <div class="flex flex-col gap-1.5">
                                    <div class="flex justify-between items-baseline">
                                        <span class="text-xs font-bold text-slate-300">Ângulo de Saída:</span>
                                        <span id="orbAngleVal" class="text-sm font-mono font-black text-amber-300">0° (Reto)</span>
                                    </div>
                                    <input type="range" id="orbAngleSlider" min="-35" max="35" step="5" value="0" oninput="setOrbitAngle(this.value)" class="w-full accent-amber-400 cursor-pointer">
                                </div>

                                <div class="bg-[#0b192e] rounded-xl p-3 border border-slate-800/90 space-y-2 text-xs">
                                    <div class="flex justify-between items-center">
                                        <span class="text-slate-300 font-bold">Combustível:</span>
                                        <span id="orbFuelTxt" class="font-mono font-bold text-emerald-400">100%</span>
                                    </div>
                                    <div class="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-700">
                                        <div id="orbFuelBar" class="h-full bg-emerald-400 transition-all duration-200" style="width: 100%"></div>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2 pt-1">
                                        <button type="button" onclick="fireFlightThruster(-0.45)" id="btnBrakeOrb" class="py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/50 text-rose-200 font-bold cursor-pointer flex items-center justify-center gap-1 active:scale-95 transition-all">
                                            <i class="fa-solid fa-backward"></i> Frear
                                        </button>
                                        <button type="button" onclick="fireFlightThruster(0.45)" id="btnBoostOrb" class="py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-200 font-bold cursor-pointer flex items-center justify-center gap-1 active:scale-95 transition-all">
                                            <i class="fa-solid fa-forward"></i> Impulso
                                        </button>
                                    </div>
                                </div>

                                <button type="button" id="btnLaunchSat" onclick="launchSatellite()" class="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-95 glow-accent">
                                    <i class="fa-solid fa-rocket"></i> Lançar Satélite
                                </button>
                            </div>

                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">Na Missão 2 (órbita mais distante), por que precisamos de MENOS velocidade do que perto do planeta?</h3>
                                <p class="text-xs text-slate-400 mt-0.5">Toque na resposta certa:</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="selectOrbitQuiz(1)" id="orbOpt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Longe do planeta a gravidade é mais fraca</span>
                                    <span class="text-[11px] text-slate-300">Com menos puxão para baixo, basta uma velocidade menor para equilibrar.</span>
                                </button>

                                <button type="button" onclick="selectOrbitQuiz(2)" id="orbOpt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">O satélite fica mais pesado longe</span>
                                    <span class="text-[11px] text-slate-300">A massa do satélite aumenta quando ele sobe no espaço.</span>
                                </button>

                                <button type="button" onclick="selectOrbitQuiz(3)" id="orbOpt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">A velocidade não muda com a distância</span>
                                    <span class="text-[11px] text-slate-300">Qualquer distância exige exatamente a mesma força.</span>
                                </button>
                            </div>

                            <div class="flex flex-col items-center gap-2">
                                <div id="orbFeedbackText" class="min-h-[24px] flex items-center justify-center text-center text-xs font-semibold"></div>
                                <div id="orbActionBtns" class="flex items-center gap-3 hidden">
                                    <button type="button" id="btnRetryOrbit" onclick="resetOrbitLab()" class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-rotate-right"></i> Tentar Novamente
                                    </button>
                                    <button type="button" onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#06101e] text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer glow-accent">
                                        <i class="fa-solid fa-circle-check"></i> Concluir
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                `;

                const canvas = container.querySelector('#orbitCanvas');
                const ctx = canvas.getContext('2d');

                const earthX = canvas.width / 2;
                const earthY = canvas.height / 2 + 4;
                const earthRadius = 32;

                function getInitialVelocityVec() {
                    const rad = (launchAngleDeg * Math.PI) / 180;
                    return {
                        vx: Math.cos(rad) * launchSpeed,
                        vy: Math.sin(rad) * launchSpeed
                    };
                }

                function getAimHandlePos() {
                    const rad = (launchAngleDeg * Math.PI) / 180;
                    const distPx = launchSpeed * 10.5;
                    return {
                        x: satX + Math.cos(rad) * distPx,
                        y: satY + Math.sin(rad) * distPx,
                        r: 14
                    };
                }

                function updateFuelUI() {
                    const fuelEl = container.querySelector('#orbFuelTxt');
                    const barEl = container.querySelector('#orbFuelBar');
                    fuelEl.textContent = `${fuelPct}%`;
                    barEl.style.width = `${fuelPct}%`;
                    barEl.className = fuelPct > 40 ? 'h-full bg-emerald-400 transition-all duration-200'
                                    : fuelPct > 0 ? 'h-full bg-amber-400 transition-all duration-200'
                                    : 'h-full bg-rose-500 transition-all duration-200';
                }

                function resetSatelliteState() {
                    const m = getActiveMission();
                    simState = 'ready';
                    isDraggingAim = false;
                    satX = earthX;
                    satY = earthY - m.orbitR;
                    const v0 = getInitialVelocityVec();
                    satVx = v0.vx;
                    satVy = v0.vy;
                    trail = [];
                    orbitProgress = 0;
                    lastAngle = -Math.PI / 2;
                    totalSweptAngle = 0;
                    fuelPct = 100;
                    starsCollect.forEach(st => st.collected = false);

                    updateFuelUI();
                    container.querySelector('#orbPctHeader').textContent = '0%';
                    container.querySelector('#orbCheckCount').textContent = '0/3';
                    const btn = container.querySelector('#btnLaunchSat');
                    btn.innerHTML = '<i class="fa-solid fa-rocket"></i> Lançar Satélite';
                    btn.className = "w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-95 glow-accent";
                }

                function updateSpeedUI(currentDisplaySpeed) {
                    const spd = currentDisplaySpeed !== undefined ? currentDisplaySpeed : launchSpeed;
                    const pred = getOrbitPrediction(spd, launchAngleDeg);
                    container.querySelector('#orbSpeedHeader').textContent = `${spd.toFixed(1)} km/s`;
                    container.querySelector('#orbAngleHeader').textContent = `${launchAngleDeg}°`;
                    container.querySelector('#orbSpeedVal').textContent = `${spd.toFixed(1)} km/s`;
                    container.querySelector('#orbAngleVal').textContent = launchAngleDeg === 0 ? '0° (Reto)' : `${launchAngleDeg > 0 ? '+' : ''}${launchAngleDeg}°`;
                    container.querySelector('#orbSpeedSlider').value = Math.max(4.0, Math.min(12.5, spd));
                    container.querySelector('#orbAngleSlider').value = launchAngleDeg;

                    const trailLegend = container.querySelector('#orbTrailLegend');
                    trailLegend.textContent = `Previsão: ${pred.shortLabel}`;
                    trailLegend.className = `font-bold ${pred.badgeClass}`;
                }

                window.selectOrbitMission = function(id) {
                    currentMissionId = id;
                    [1, 2, 3].forEach(n => {
                        const btn = container.querySelector(`#orbMsn${n}`);
                        const done = completedMissions[n];
                        if (n === id) {
                            btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-500/20 border border-cyan-400 text-cyan-300 cursor-pointer transition-all";
                        } else if (done) {
                            btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 cursor-pointer transition-all";
                        } else {
                            btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-800 border border-slate-700 text-slate-400 cursor-pointer transition-all";
                        }
                        btn.textContent = done ? `Missão ${n} ✓` : `Missão ${n}`;
                    });

                    const m = getActiveMission();
                    container.querySelector('#orbMissionTitle').textContent = `DICA DA IA • ${m.name.toUpperCase()}`;
                    container.querySelector('#orbMissionHint').textContent = m.hint;
                    resetOrbitLab();
                };

                window.setOrbitSpeed = function(val) {
                    launchSpeed = Math.max(4.0, Math.min(12.5, parseFloat(val)));
                    if (simState !== 'ready') resetSatelliteState();
                    const v0 = getInitialVelocityVec();
                    satVx = v0.vx;
                    satVy = v0.vy;
                    updateSpeedUI(launchSpeed);
                };

                window.setOrbitAngle = function(val) {
                    launchAngleDeg = Math.max(-35, Math.min(35, parseInt(val, 10)));
                    if (simState !== 'ready') resetSatelliteState();
                    const v0 = getInitialVelocityVec();
                    satVx = v0.vx;
                    satVy = v0.vy;
                    updateSpeedUI(launchSpeed);
                };

                window.nudgeOrbitSpeed = function(delta) {
                    setOrbitSpeed(Math.round((launchSpeed + delta) * 10) / 10);
                };

                window.fireFlightThruster = function(delta) {
                    if (simState !== 'flying') {
                        nudgeOrbitSpeed(delta);
                        return;
                    }
                    if (fuelPct <= 0) {
                        const statusTxt = container.querySelector('#orbStatusTxt');
                        statusTxt.className = "text-rose-400 font-sans font-bold";
                        statusTxt.textContent = "Sem combustível! Reinicie para tentar outra estratégia.";
                        return;
                    }
                    const currentMag = Math.hypot(satVx, satVy);
                    if (currentMag < 0.5) return;

                    fuelPct = Math.max(0, fuelPct - 25);
                    updateFuelUI();

                    const newMag = Math.max(3.5, Math.min(13.0, currentMag + delta));
                    const ratio = newMag / currentMag;
                    satVx *= ratio;
                    satVy *= ratio;
                    spawnSparks(satX, satY, delta > 0 ? '#22d3ee' : '#fb7185');
                    updateSpeedUI(newMag);
                };

                window.launchSatellite = function() {
                    if (simState !== 'ready') {
                        resetOrbitLab();
                        return;
                    }
                    const m = getActiveMission();
                    simState = 'flying';
                    satX = earthX;
                    satY = earthY - m.orbitR;
                    const v0 = getInitialVelocityVec();
                    satVx = v0.vx;
                    satVy = v0.vy;
                    trail = [{ x: satX, y: satY }];
                    lastAngle = -Math.PI / 2;
                    totalSweptAngle = 0;
                    starsCollect.forEach(st => st.collected = false);
                    container.querySelector('#orbCheckCount').textContent = '0/3';

                    const btn = container.querySelector('#btnLaunchSat');
                    btn.innerHTML = '<i class="fa-solid fa-rotate-left"></i> Novo Lançamento';
                    btn.className = "w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-2 transition-all";

                    const statusTxt = container.querySelector('#orbStatusTxt');
                    statusTxt.className = "text-cyan-300 font-sans font-bold";
                    statusTxt.textContent = "Pegue as 3 estrelas e desvie dos asteroides!";
                };

                window.resetOrbitLab = function() {
                    resetSatelliteState();
                    updateSpeedUI(launchSpeed);
                    const statusTxt = container.querySelector('#orbStatusTxt');
                    statusTxt.className = "text-cyan-300 font-sans font-bold";
                    statusTxt.textContent = "Arraste a bola azul em 2D para mirar!";
                };

                function spawnSparks(x, y, color) {
                    for (let i = 0; i < 16; i++) {
                        particles.push({
                            x, y,
                            vx: (Math.random() - 0.5) * 4.5,
                            vy: (Math.random() - 0.5) * 4.5,
                            life: 1,
                            color
                        });
                    }
                }

                function getCanvasCoords(e) {
                    const rect = canvas.getBoundingClientRect();
                    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
                    return {
                        x: (clientX - rect.left) * (canvas.width / rect.width),
                        y: (clientY - rect.top) * (canvas.height / rect.height)
                    };
                }

                function onOrbitPointerDown(e) {
                    if (simState !== 'ready') return;
                    const pt = getCanvasCoords(e);
                    const handle = getAimHandlePos();
                    if (Math.hypot(pt.x - handle.x, pt.y - handle.y) <= 32 || Math.hypot(pt.x - satX, pt.y - satY) <= 28) {
                        isDraggingAim = true;
                    }
                }

                function onOrbitPointerMove(e) {
                    if (!isDraggingAim || simState !== 'ready') return;
                    const pt = getCanvasCoords(e);
                    const dx = Math.max(25, pt.x - satX);
                    const dy = pt.y - satY;
                    const dist = Math.hypot(dx, dy);

                    launchSpeed = Math.round(Math.max(4.0, Math.min(12.5, dist / 10.5)) * 5) / 5;
                    const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
                    launchAngleDeg = Math.max(-35, Math.min(35, Math.round(rawDeg / 5) * 5));

                    const v0 = getInitialVelocityVec();
                    satVx = v0.vx;
                    satVy = v0.vy;
                    updateSpeedUI(launchSpeed);
                }

                function onOrbitPointerUp() {
                    if (isDraggingAim) {
                        isDraggingAim = false;
                        launchSatellite();
                    }
                }

                canvas.addEventListener('mousedown', onOrbitPointerDown);
                window.addEventListener('mousemove', onOrbitPointerMove);
                window.addEventListener('mouseup', onOrbitPointerUp);
                canvas.addEventListener('touchstart', onOrbitPointerDown, { passive: true });
                window.addEventListener('touchmove', onOrbitPointerMove, { passive: true });
                window.addEventListener('touchend', onOrbitPointerUp);

                function computePreviewPath() {
                    const m = getActiveMission();
                    let px = earthX;
                    let py = earthY - m.orbitR;
                    const v0 = getInitialVelocityVec();
                    let pvx = v0.vx;
                    let pvy = v0.vy;
                    const pts = [{ x: px, y: py }];
                    const dt = 0.16;

                    for (let step = 0; step < 48; step++) {
                        const dx = earthX - px;
                        const dy = earthY - py;
                        const dist = Math.hypot(dx, dy);
                        if (dist <= earthRadius + 4 || px < 0 || px > canvas.width || py < 0 || py > canvas.height) break;

                        const accel = m.gm / (dist * dist);
                        pvx += accel * (dx / dist) * dt;
                        pvy += accel * (dy / dist) * dt;
                        px += pvx * dt;
                        py += pvy * dt;
                        pts.push({ x: px, y: py });
                    }
                    return pts;
                }

                function drawStarShape(cx, cy, spikes, outerR, innerR, filled) {
                    let rot = Math.PI / 2 * 3;
                    let x = cx;
                    let y = cy;
                    const step = Math.PI / spikes;

                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(cx, cy - outerR);
                    for (let i = 0; i < spikes; i++) {
                        x = cx + Math.cos(rot) * outerR;
                        y = cy + Math.sin(rot) * outerR;
                        ctx.lineTo(x, y);
                        rot += step;

                        x = cx + Math.cos(rot) * innerR;
                        y = cy + Math.sin(rot) * innerR;
                        ctx.lineTo(x, y);
                        rot += step;
                    }
                    ctx.closePath();
                    ctx.fillStyle = filled ? '#fbbf24' : 'rgba(251, 191, 36, 0.25)';
                    ctx.fill();
                    ctx.lineWidth = 1.8;
                    ctx.strokeStyle = filled ? '#ffffff' : '#fbbf24';
                    ctx.stroke();
                    ctx.restore();
                }

                function drawVectorArrow(x1, y1, x2, y2, color, label) {
                    const dx = x2 - x1;
                    const dy = y2 - y1;
                    const len = Math.hypot(dx, dy);
                    if (len < 6) return;

                    const angle = Math.atan2(dy, dx);
                    ctx.save();
                    ctx.strokeStyle = color;
                    ctx.fillStyle = color;
                    ctx.lineWidth = 2.4;

                    ctx.beginPath();
                    ctx.moveTo(x1, y1);
                    ctx.lineTo(x2, y2);
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.moveTo(x2, y2);
                    ctx.lineTo(x2 - 7 * Math.cos(angle - 0.45), y2 - 7 * Math.sin(angle - 0.45));
                    ctx.lineTo(x2 - 7 * Math.cos(angle + 0.45), y2 - 7 * Math.sin(angle + 0.45));
                    ctx.closePath();
                    ctx.fill();

                    if (label) {
                        ctx.font = 'bold 10px sans-serif';
                        ctx.fillText(label, x2 + 6, y2 + 3);
                    }
                    ctx.restore();
                }

                function stepOrbitPhysics() {
                    const m = getActiveMission();

                    m.asteroids.forEach(ast => {
                        ast.angle += ast.speed;
                    });

                    if (simState === 'flying') {
                        const subSteps = 6;
                        const dt = 0.22 / subSteps;

                        for (let i = 0; i < subSteps; i++) {
                            const dx = earthX - satX;
                            const dy = earthY - satY;
                            const dist = Math.hypot(dx, dy);

                            if (dist <= earthRadius + 6) {
                                simState = 'crashed';
                                spawnSparks(satX, satY, '#fb7185');
                                const statusTxt = container.querySelector('#orbStatusTxt');
                                statusTxt.className = "text-rose-400 font-sans font-bold";
                                statusTxt.textContent = "Caiu no planeta! Aumente a força de lançamento.";
                                break;
                            }

                            let hitAsteroid = false;
                            m.asteroids.forEach(ast => {
                                const rAst = m.orbitR + ast.orbitOffset;
                                const ax = earthX + Math.cos(ast.angle) * rAst;
                                const ay = earthY + Math.sin(ast.angle) * rAst;
                                if (Math.hypot(satX - ax, satY - ay) <= ast.r + 7) {
                                    hitAsteroid = true;
                                }
                            });

                            if (hitAsteroid) {
                                simState = 'crashed';
                                spawnSparks(satX, satY, '#f59e0b');
                                const statusTxt = container.querySelector('#orbStatusTxt');
                                statusTxt.className = "text-amber-400 font-sans font-bold";
                                statusTxt.textContent = "💥 Bateu no asteroide! Ajuste o ângulo ou use os propulsores.";
                                break;
                            }

                            if (satX < -15 || satX > canvas.width + 15 || satY < -15 || satY > canvas.height + 15) {
                                simState = 'escaped';
                                const statusTxt = container.querySelector('#orbStatusTxt');
                                statusTxt.className = "text-purple-400 font-sans font-bold";
                                statusTxt.textContent = "Escapou pelo espaço! Use menos força na próxima.";
                                break;
                            }

                            const accel = m.gm / (dist * dist);
                            const ax = accel * (dx / dist);
                            const ay = accel * (dy / dist);

                            satVx += ax * dt;
                            satVy += ay * dt;
                            satX += satVx * dt;
                            satY += satVy * dt;

                            starsCollect.forEach(st => {
                                if (!st.collected) {
                                    const stx = earthX + Math.cos(st.angle) * m.orbitR;
                                    const sty = earthY + Math.sin(st.angle) * m.orbitR;
                                    if (Math.hypot(satX - stx, satY - sty) <= 22) {
                                        st.collected = true;
                                        spawnSparks(stx, sty, '#fbbf24');
                                        const count = starsCollect.filter(s => s.collected).length;
                                        container.querySelector('#orbCheckCount').textContent = `${count}/3`;
                                    }
                                }
                            });

                            const currentAngle = Math.atan2(satY - earthY, satX - earthX);
                            let dAngle = currentAngle - lastAngle;
                            if (dAngle < -Math.PI) dAngle += Math.PI * 2;
                            if (dAngle > Math.PI) dAngle -= Math.PI * 2;
                            totalSweptAngle += dAngle;
                            lastAngle = currentAngle;
                        }

                        trail.push({ x: satX, y: satY });
                        if (trail.length > 260) trail.shift();

                        if (simState === 'flying') {
                            updateSpeedUI(Math.hypot(satVx, satVy));
                            orbitProgress = Math.min(1, Math.max(0, totalSweptAngle / (Math.PI * 2)));
                            container.querySelector('#orbPctHeader').textContent = `${Math.round(orbitProgress * 100)}%`;

                            const allCollected = starsCollect.every(s => s.collected);
                            if (orbitProgress >= 0.98 && allCollected) {
                                simState = 'orbited';
                                completedMissions[currentMissionId] = true;
                                const btn = container.querySelector(`#orbMsn${currentMissionId}`);
                                if (btn) btn.textContent = `Missão ${currentMissionId} ✓`;

                                spawnSparks(satX, satY, '#34d399');
                                const statusTxt = container.querySelector('#orbStatusTxt');
                                statusTxt.className = "text-emerald-400 font-sans font-extrabold";
                                statusTxt.textContent = currentMissionId < 3
                                    ? `🎉 ${m.name} concluída! Experimente a Missão ${currentMissionId + 1} no topo!`
                                    : "🏆 Incrível! Você completou todas as 3 missões orbitais!";
                            }
                        }
                    }
                }

                function renderOrbitScene() {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    const m = getActiveMission();

                    bgStars.forEach(st => {
                        ctx.fillStyle = `rgba(226, 232, 240, ${st.alpha})`;
                        ctx.beginPath();
                        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
                        ctx.fill();
                    });

                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(earthX, earthY, m.orbitR, 0, Math.PI * 2);
                    ctx.strokeStyle = 'rgba(52, 211, 153, 0.13)';
                    ctx.lineWidth = 20;
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.setLineDash([7, 5]);
                    ctx.arc(earthX, earthY, m.orbitR, 0, Math.PI * 2);
                    ctx.strokeStyle = simState === 'orbited' ? '#34d399' : 'rgba(52, 211, 153, 0.75)';
                    ctx.lineWidth = 2;
                    ctx.stroke();
                    ctx.setLineDash([]);
                    ctx.restore();

                    const pulse = Math.sin(Date.now() * 0.005) * 1.5;
                    starsCollect.forEach(st => {
                        const stx = earthX + Math.cos(st.angle) * m.orbitR;
                        const sty = earthY + Math.sin(st.angle) * m.orbitR;
                        drawStarShape(stx, sty, 5, st.collected ? 9 : 11 + pulse, 4.5, st.collected);
                    });

                    m.asteroids.forEach(ast => {
                        const rAst = m.orbitR + ast.orbitOffset;
                        const ax = earthX + Math.cos(ast.angle) * rAst;
                        const ay = earthY + Math.sin(ast.angle) * rAst;

                        ctx.save();
                        ctx.translate(ax, ay);
                        ctx.rotate(ast.angle * 2);
                        ctx.fillStyle = '#64748b';
                        ctx.strokeStyle = '#cbd5e1';
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.arc(0, 0, ast.r, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#334155';
                        ctx.beginPath();
                        ctx.arc(-3, -2, 2.5, 0, Math.PI * 2);
                        ctx.arc(3, 3, 2, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.restore();
                    });

                    ctx.save();
                    const planetGrad = ctx.createRadialGradient(earthX - 8, earthY - 8, 5, earthX, earthY, earthRadius);
                    planetGrad.addColorStop(0, m.planetColor1);
                    planetGrad.addColorStop(1, m.planetColor2);
                    ctx.fillStyle = planetGrad;
                    ctx.beginPath();
                    ctx.arc(earthX, earthY, earthRadius, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = '#f8fafc';
                    ctx.font = 'bold 9px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(m.planetLabel, earthX, earthY + 3);
                    ctx.restore();

                    const pred = getOrbitPrediction(launchSpeed, launchAngleDeg);
                    if (simState === 'ready') {
                        const prevPts = computePreviewPath();
                        if (prevPts.length > 1) {
                            ctx.save();
                            ctx.setLineDash([4, 4]);
                            ctx.strokeStyle = pred.color;
                            ctx.lineWidth = 2.2;
                            ctx.beginPath();
                            prevPts.forEach((pt, idx) => {
                                if (idx === 0) ctx.moveTo(pt.x, pt.y);
                                else ctx.lineTo(pt.x, pt.y);
                            });
                            ctx.stroke();
                            ctx.restore();
                        }
                    }

                    const trailColor = simState === 'crashed' ? '#fb7185'
                                     : simState === 'escaped' ? '#c084fc'
                                     : simState === 'orbited' ? '#34d399'
                                     : pred.color;

                    if (trail.length > 1) {
                        ctx.save();
                        ctx.strokeStyle = trailColor;
                        ctx.lineWidth = 2.8;
                        ctx.lineCap = 'round';
                        ctx.beginPath();
                        trail.forEach((pt, idx) => {
                            if (idx === 0) ctx.moveTo(pt.x, pt.y);
                            else ctx.lineTo(pt.x, pt.y);
                        });
                        ctx.stroke();
                        ctx.restore();
                    }

                    if (simState !== 'crashed' && simState !== 'escaped') {
                        const vMag = Math.hypot(satVx, satVy);
                        const vScale = (simState === 'ready' ? launchSpeed : vMag) * 5.2;
                        const vxNorm = vMag > 0 ? satVx / vMag : 1;
                        const vyNorm = vMag > 0 ? satVy / vMag : 0;
                        drawVectorArrow(satX, satY, satX + vxNorm * vScale, satY + vyNorm * vScale, '#22d3ee', simState === 'ready' ? '' : 'Vel.');

                        const dx = earthX - satX;
                        const dy = earthY - satY;
                        const dist = Math.hypot(dx, dy);
                        const gScale = Math.min(44, (m.gm / 5600) * (m.orbitR / Math.max(45, dist)) * 30);
                        drawVectorArrow(satX, satY, satX + (dx / dist) * gScale, satY + (dy / dist) * gScale, '#fbbf24', 'Grav.');
                    }

                    if (simState === 'ready') {
                        const handle = getAimHandlePos();
                        ctx.save();
                        ctx.beginPath();
                        ctx.arc(handle.x, handle.y, handle.r, 0, Math.PI * 2);
                        ctx.fillStyle = isDraggingAim ? '#ffffff' : '#22d3ee';
                        ctx.fill();
                        ctx.lineWidth = 2.5;
                        ctx.strokeStyle = '#ffffff';
                        ctx.stroke();

                        ctx.fillStyle = '#06101e';
                        ctx.font = 'bold 11px sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText('✥', handle.x, handle.y + 4);
                        ctx.restore();
                    }

                    if (simState !== 'crashed') {
                        ctx.save();
                        ctx.translate(satX, satY);
                        const angle = Math.atan2(satVy, satVx);
                        ctx.rotate(angle);

                        ctx.fillStyle = '#38bdf8';
                        ctx.fillRect(-4, -13, 8, 26);
                        ctx.strokeStyle = '#e0f2fe';
                        ctx.lineWidth = 1;
                        ctx.strokeRect(-4, -13, 8, 26);

                        ctx.fillStyle = '#f8fafc';
                        ctx.beginPath();
                        ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.restore();
                    }

                    particles.forEach((p, idx) => {
                        ctx.globalAlpha = Math.max(0, p.life);
                        ctx.fillStyle = p.color;
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.globalAlpha = 1;
                        p.x += p.vx;
                        p.y += p.vy;
                        p.life -= 0.035;
                        if (p.life <= 0) particles.splice(idx, 1);
                    });

                    stepOrbitPhysics();
                    orbitAnimId = requestAnimationFrame(renderOrbitScene);
                }

                resetSatelliteState();
                updateSpeedUI(launchSpeed);
                orbitAnimId = requestAnimationFrame(renderOrbitScene);

                window.selectOrbitQuiz = function(opt) {
                    const feedback = container.querySelector('#orbFeedbackText');
                    const actionBtns = container.querySelector('#orbActionBtns');
                    actionBtns.classList.remove('hidden');

                    [1, 2, 3].forEach(n => {
                        const btn = container.querySelector(`#orbOpt${n}`);
                        btn.className = n === opt
                            ? "p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 transition-all text-left flex flex-col gap-1 cursor-pointer glow-accent"
                            : "p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] transition-all text-left flex flex-col gap-1 cursor-pointer opacity-60";
                    });

                    if (opt === 1) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-emerald-400">🎉 Correto! Longe do planeta a gravidade é mais fraca</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Explicação do fenômeno:</strong> Pela <strong>Lei da Gravitação Universal de Newton</strong> (<em>F = G·M·m / d²</em>), a atração gravitacional cai com o quadrado da distância. Como o puxão centrípeto é menor em órbitas altas, a velocidade orbital necessária (<em>v = √(G·M / r)</em>) também é menor.</p>
                            </div>`;
                        container.querySelector('#btnRetryOrbit').classList.add('hidden');
                        if (window.gameProgress) window.gameProgress.completePhase('fisica', '1em', 8);
                    } else if (opt === 2) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — O satélite fica mais pesado longe</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> A massa do satélite é constante e, na verdade, seu <strong>peso</strong> (força gravitacional) <em>diminui</em> com a altitude. Com menos atração puxando para o centro, uma velocidade tangencial menor já evita a queda.</p>
                            </div>`;
                        container.querySelector('#btnRetryOrbit').classList.remove('hidden');
                    } else if (opt === 3) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — A velocidade não muda com a distância</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> Se você lançar o satélite na órbita alta com a mesma velocidade alta da órbita baixa, a gravidade local será fraca demais para curvar sua trajetória e ele escapará para o espaço.</p>
                            </div>`;
                        container.querySelector('#btnRetryOrbit').classList.remove('hidden');
                    }
                };
            }
        },

        // =========================================================================
        // FASE 9: OFICINA INTERATIVA DO ELEVADOR HIDRÁULICO (PRINCÍPIO DE PASCAL)
        // =========================================================================
        {
            phase: 9,
            title: 'Pressão e Princípio de Pascal',
            desc: 'Caminhe com o mecânico pela oficina, estude no quadro-negro, escolha entre o pistão 6× ou 8× na bancada e erga dois veículos diferentes no elevador hidráulico!',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                let playerX = 85;
                let playerDir = 1;
                let walkCycle = 0;
                let moveLeftHeld = false;
                let moveRightHeld = false;

                let boardStudied = false;
                let boardSlide = 0;
                let showBoardModal = false;

                let vehicleStage = 1;
                let stage1Done = false;
                let stage2Done = false;

                let heldPart = null;
                let installedPart = 2;
                let carHeightPct = 0;
                let pumpCount = 0;
                let pumpAnim = 0;
                let shakeTimer = 0;
                let sparks = [];
                let workshopAnimId = null;

                const maxStrengthN = 2500;

                const vehicles = {
                    1: {
                        name: 'Carro Comum',
                        weightN: 12000,
                        colorBody: '#3b82f6',
                        colorRoof: '#93c5fd',
                        isTruck: false
                    },
                    2: {
                        name: 'Caminhão Pesado',
                        weightN: 18000,
                        colorBody: '#f59e0b',
                        colorRoof: '#fde68a',
                        isTruck: true
                    }
                };

                const stations = {
                    board: { x: 185, label: 'Quadro-Negro', icon: '📋' },
                    bench: { x: 365, label: 'Bancada (6× e 8×)', icon: '🔧' },
                    lift:  { x: 555, label: 'Elevador Hidráulico', icon: '🚗' }
                };

                const boardSlides = [
                    {
                        title: '1. O Segredo do Óleo (Princípio de Pascal)',
                        text: 'Quando você aperta um líquido fechado dentro de um tubo, a pressão se espalha por igual para todos os lados sem perder força!',
                        formula: 'Pressão = Força ÷ Área'
                    },
                    {
                        title: '2. Diferença entre Pistão 6× e Pistão 8×',
                        text: 'O Pistão 6× divide o peso por 6 (sobe em 4 bombadas e levanta o Carro de 12.000 N). Já o Pistão 8× divide o peso por 8 (fica ainda mais leve e é o ÚNICO que aguenta o Caminhão de 18.000 N, subindo em 5 bombadas)!',
                        formula: '18.000 N ÷ 6 = 3.000 N (Pesado!) | 18.000 N ÷ 8 = 2.250 N (Leve!)'
                    },
                    {
                        title: '3. Os 2 Desafios da Oficina',
                        text: 'Primeiro erga o Carro Comum (12.000 N) usando o Pistão 6× (ou 8×). Depois, enfrente o Caminhão Pesado (18.000 N), onde só o Pistão 8× funciona!',
                        formula: 'Desafio 1: Carro (12.000 N) → Desafio 2: Caminhão (18.000 N)'
                    }
                ];

                function getActiveVehicle() {
                    return vehicles[vehicleStage];
                }

                function getNearestStation() {
                    let closest = null;
                    let minDist = 68;
                    Object.entries(stations).forEach(([key, st]) => {
                        const d = Math.abs(playerX - st.x);
                        if (d < minDist) {
                            minDist = d;
                            closest = { key, ...st };
                        }
                    });
                    return closest;
                }

                function getCurrentStepInfo() {
                    const veh = getActiveVehicle();
                    const reqForce = veh.weightN / installedPart;
                    const canLift = reqForce <= maxStrengthN;

                    if (!boardStudied) {
                        return {
                            stepBadge: 'OFICINA HIDRÁULICA • PASSO 1',
                            headline: 'Caminhe até o quadro-negro da oficina',
                            sub: 'Ande até a lousa para ver a diferença entre o Pistão 6× e o Pistão 8×.'
                        };
                    }
                    if (!canLift && !heldPart) {
                        if (vehicleStage === 2 && installedPart === 6) {
                            return {
                                stepBadge: 'DESAFIO 2 • CAMINHÃO PESADO (18.000 N)',
                                headline: 'O Pistão 6× não aguentou o caminhão (3.000 N)! Pegue o Pistão 8×',
                                sub: 'Volte até a Bancada, pegue o Pistão 8× (18.000 ÷ 8 = 2.250 N) e instale no elevador!'
                            };
                        }
                        return {
                            stepBadge: `DESAFIO ${vehicleStage} • ${veh.name.toUpperCase()} (${veh.weightN.toLocaleString('pt-BR')} N)`,
                            headline: vehicleStage === 1 ? 'Vá até a Bancada e pegue o Pistão 6×' : 'Vá até a Bancada e pegue o Pistão 8×',
                            sub: `O veículo pesa ${veh.weightN.toLocaleString('pt-BR')} N e sua força máxima é 2.500 N.`
                        };
                    }
                    if (heldPart) {
                        return {
                            stepBadge: `DESAFIO ${vehicleStage} • INSTALAR PEÇA`,
                            headline: `Leve o Pistão ${heldPart}× até o Elevador Hidráulico`,
                            sub: `Com o Pistão ${heldPart}×, o esforço cai para ${Math.round(veh.weightN / heldPart).toLocaleString('pt-BR')} N (sobe em ${heldPart === 6 ? 4 : 5} bombadas).`
                        };
                    }
                    if (carHeightPct < 100) {
                        const totalPumpsNeeded = installedPart === 6 ? 4 : 5;
                        return {
                            stepBadge: `DESAFIO ${vehicleStage} • PISTÃO ${installedPart}× INSTALADO`,
                            headline: `Bombeie a alavanca (${pumpCount}/${totalPumpsNeeded} bombadas)`,
                            sub: `Esforço atual: ${Math.round(reqForce).toLocaleString('pt-BR')} N (Pistão ${installedPart}× = ${installedPart === 6 ? 'mais rápido, 4 bombadas' : 'mais leve, 5 bombadas'}).`
                        };
                    }
                    if (vehicleStage === 1 && !stage2Done) {
                        return {
                            stepBadge: 'DESAFIO 1 CONCLUÍDO! ✓',
                            headline: 'Carro erguido! Agora teste o Caminhão Pesado (18.000 N)',
                            sub: 'Clique em "Próximo Veículo: Caminhão" para ver por que o Pistão 8× é necessário!'
                        };
                    }
                    return {
                        stepBadge: 'OFICINA HIDRÁULICA • TODOS OS DESAFIOS CONCLUÍDOS ✓',
                        headline: 'Parabéns! Você testou na prática os pistões 6× e 8×!',
                        sub: 'Responda a pergunta rápida abaixo para concluir a fase.'
                    };
                }

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none relative">
                        
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <div>
                                <span id="wkStepBadge" class="text-[11px] font-extrabold text-amber-400 uppercase tracking-widest block">OFICINA HIDRÁULICA • PASSO 1</span>
                                <h2 id="wkHeadline" class="text-base sm:text-lg font-extrabold text-white">Caminhe até o quadro-negro da oficina</h2>
                            </div>

                            <div class="flex flex-wrap items-center gap-1.5">
                                <button type="button" onclick="switchWorkshopVehicle(1)" id="wkVehBtn1" class="px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-400 text-cyan-200 text-[11px] font-bold cursor-pointer transition-all">
                                    🚗 Carro (12.000 N)
                                </button>
                                <button type="button" onclick="switchWorkshopVehicle(2)" id="wkVehBtn2" class="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-[11px] font-bold cursor-pointer transition-all">
                                    🚚 Caminhão (18.000 N)
                                </button>
                                <button type="button" onclick="resetPascalWorkshop()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-200 cursor-pointer" title="Reiniciar">
                                    <i class="fa-solid fa-rotate-left"></i>
                                </button>
                            </div>
                        </div>

                        <div class="relative bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 flex flex-col gap-3 overflow-hidden shadow-inner">
                            
                            <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono bg-[#0b192e] px-3 py-1.5 rounded-xl border border-slate-800">
                                <span class="text-slate-300">PISTÃO ATUAL: <strong id="wkHudPiston" class="text-amber-300">2× (Fino)</strong></span>
                                <span class="text-slate-300">ESFORÇO NA MÃO: <strong id="wkHudForce" class="text-rose-400">6.000 N</strong> / 2.500 N</span>
                                <span class="text-slate-300">VELOCIDADE SUBIDA: <strong id="wkHudSpeed" class="text-cyan-300">Travado</strong></span>
                            </div>

                            <div class="relative w-full h-64">
                                <canvas id="workshopCanvas" width="680" height="256" class="w-full h-full rounded-xl"></canvas>

                                <div id="wkBoardOverlay" class="hidden absolute inset-2 bg-[#071527]/95 border-2 border-cyan-400 rounded-xl p-4 flex flex-col justify-between z-20 shadow-2xl">
                                    <div class="flex items-center justify-between border-b border-slate-800 pb-2">
                                        <span class="text-xs font-extrabold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                                            <i class="fa-solid fa-chalkboard-user"></i> Quadro Interativo • Princípio de Pascal
                                        </span>
                                        <button type="button" onclick="closeWorkshopBoard()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 cursor-pointer">
                                            Fechar ✕
                                        </button>
                                    </div>

                                    <div class="my-auto space-y-2 text-center px-2">
                                        <h3 id="wkSlideTitle" class="text-sm sm:text-base font-extrabold text-amber-300">1. O Segredo do Óleo</h3>
                                        <p id="wkSlideText" class="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl mx-auto">
                                            Quando você aperta um líquido fechado dentro de um tubo, a pressão se espalha por igual para todos os lados!
                                        </p>
                                        <div class="inline-block px-4 py-1.5 rounded-xl bg-cyan-500/15 border border-cyan-400/50 text-cyan-300 font-mono text-xs font-bold">
                                            <span id="wkSlideFormula">Pressão = Força ÷ Área</span>
                                        </div>
                                    </div>

                                    <div class="flex items-center justify-between pt-2 border-t border-slate-800">
                                        <button type="button" onclick="changeBoardSlide(-1)" id="wkPrevSlideBtn" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer">
                                            ◀ Anterior
                                        </button>
                                        <span id="wkSlideCounter" class="text-xs font-mono text-slate-400">1 / 3</span>
                                        <button type="button" onclick="changeBoardSlide(1)" id="wkNextSlideBtn" class="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold cursor-pointer">
                                            Próximo ▶
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <p id="wkSubHint" class="text-center text-xs text-slate-300 px-2">
                                Use os botões abaixo ou as setas ◀ ▶ do teclado para caminhar até o Quadro-Negro.
                            </p>

                            <div class="grid grid-cols-12 gap-2.5 items-center bg-[#0b192e] p-2.5 rounded-xl border border-slate-800">
                                <button type="button"
                                        onmousedown="setWalkDir('left', true)" onmouseup="setWalkDir('left', false)" onmouseleave="setWalkDir('left', false)"
                                        ontouchstart="setWalkDir('left', true)" ontouchend="setWalkDir('left', false)"
                                        class="col-span-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-cyan-500/30 border border-slate-600 text-slate-100 font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5 transition-all">
                                    ◀ Esquerda
                                </button>

                                <button type="button" id="wkActionBtn" onclick="triggerWorkshopAction()"
                                        class="col-span-6 py-2.5 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-95 glow-accent">
                                    <i class="fa-solid fa-person-walking"></i> <span id="wkActionBtnLabel">Ir até o Quadro</span>
                                </button>

                                <button type="button"
                                        onmousedown="setWalkDir('right', true)" onmouseup="setWalkDir('right', false)" onmouseleave="setWalkDir('right', false)"
                                        ontouchstart="setWalkDir('right', true)" ontouchend="setWalkDir('right', false)"
                                        class="col-span-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-cyan-500/30 border border-slate-600 text-slate-100 font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5 transition-all">
                                    Direita ▶
                                </button>
                            </div>
                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">Qual foi a diferença prática entre usar o Pistão 6× e o Pistão 8× na oficina?</h3>
                                <p class="text-xs text-slate-400 mt-0.5">Toque na alternativa correta:</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="selectPascalQuiz(1)" id="psOpt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">O Pistão 8× divide mais o peso, mas precisa de mais bombadas</span>
                                    <span class="text-[11px] text-slate-300">O 8× deixa tudo mais leve (aguenta até o caminhão), porém sobe mais devagar (5 bombadas).</span>
                                </button>

                                <button type="button" onclick="selectPascalQuiz(2)" id="psOpt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">O Pistão 6× é mais forte que o Pistão 8×</span>
                                    <span class="text-[11px] text-slate-300">Quanto menor o número do pistão, mais pesado é o veículo que ele levanta.</span>
                                </button>

                                <button type="button" onclick="selectPascalQuiz(3)" id="psOpt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300">Os dois fazem exatamente a mesma força</span>
                                    <span class="text-[11px] text-slate-300">A largura do pistão não muda o esforço nem a quantidade de bombadas.</span>
                                </button>
                            </div>

                            <div class="flex flex-col items-center gap-2">
                                <div id="psFeedbackText" class="min-h-[24px] flex items-center justify-center text-center text-xs font-semibold"></div>
                                <div id="psActionBtns" class="flex items-center gap-3 hidden">
                                    <button type="button" id="btnRetryPascal" onclick="resetPascalWorkshop()" class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-rotate-right"></i> Tentar Novamente
                                    </button>
                                    <button type="button" onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#06101e] text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer glow-accent">
                                        <i class="fa-solid fa-circle-check"></i> Concluir Fase
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                `;

                const canvas = container.querySelector('#workshopCanvas');
                const ctx = canvas.getContext('2d');
                const floorY = 216;

                function spawnSparks(x, y, color) {
                    for (let i = 0; i < 14; i++) {
                        sparks.push({
                            x, y,
                            vx: (Math.random() - 0.5) * 5,
                            vy: (Math.random() - 0.5) * 5,
                            life: 1,
                            color
                        });
                    }
                }

                function updateWorkshopHUD() {
                    const info = getCurrentStepInfo();
                    const veh = getActiveVehicle();
                    const reqForce = Math.round(veh.weightN / installedPart);
                    const isLight = reqForce <= maxStrengthN;

                    container.querySelector('#wkStepBadge').textContent = info.stepBadge;
                    container.querySelector('#wkHeadline').textContent = info.headline;
                    container.querySelector('#wkSubHint').textContent = info.sub;

                    container.querySelector('#wkHudPiston').textContent = installedPart === 2 ? '2× (Fino)' : `${installedPart}× (Largo)`;
                    const forceEl = container.querySelector('#wkHudForce');
                    forceEl.textContent = `${reqForce.toLocaleString('pt-BR')} N`;
                    forceEl.className = isLight ? 'text-emerald-400' : 'text-rose-400';

                    const speedEl = container.querySelector('#wkHudSpeed');
                    if (!isLight) {
                        speedEl.textContent = 'Travado (Pesado!)';
                        speedEl.className = 'text-rose-400';
                    } else if (installedPart === 6) {
                        speedEl.textContent = 'Rápida (4 bombadas)';
                        speedEl.className = 'text-sky-300';
                    } else {
                        speedEl.textContent = 'Suave (5 bombadas)';
                        speedEl.className = 'text-emerald-300';
                    }

                    [1, 2].forEach(vId => {
                        const btn = container.querySelector(`#wkVehBtn${vId}`);
                        const done = vId === 1 ? stage1Done : stage2Done;
                        const labelBase = vId === 1 ? '🚗 Carro (12.000 N)' : '🚚 Caminhão (18.000 N)';
                        btn.textContent = done ? `${labelBase} ✓` : labelBase;
                        btn.className = vId === vehicleStage
                            ? "px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-400 text-cyan-200 text-[11px] font-bold cursor-pointer transition-all"
                            : done
                                ? "px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[11px] font-bold cursor-pointer transition-all"
                                : "px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-[11px] font-bold cursor-pointer transition-all";
                    });

                    const near = getNearestStation();
                    const actionLabel = container.querySelector('#wkActionBtnLabel');
                    const actionBtn = container.querySelector('#wkActionBtn');

                    if (near && near.key === 'board') {
                        actionLabel.textContent = 'Abrir Quadro Interativo';
                        actionBtn.className = "col-span-6 py-2.5 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-95 glow-accent";
                    } else if (near && near.key === 'bench') {
                        if (heldPart === 6) {
                            actionLabel.textContent = 'Trocar para Pistão 8× (+Força)';
                        } else if (heldPart === 8) {
                            actionLabel.textContent = 'Trocar para Pistão 6× (+Rápido)';
                        } else {
                            actionLabel.textContent = vehicleStage === 2 ? 'Pegar Pistão 8× (Para Caminhão)' : 'Pegar Pistão 6× (Para Carro)';
                        }
                        actionBtn.className = "col-span-6 py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-95";
                    } else if (near && near.key === 'lift') {
                        if (heldPart) {
                            actionLabel.textContent = `Instalar Pistão ${heldPart}× no Elevador`;
                            actionBtn.className = "col-span-6 py-2.5 px-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-95";
                        } else if (!isLight) {
                            actionLabel.textContent = `Travado (${reqForce.toLocaleString('pt-BR')} N > 2.500 N)`;
                            actionBtn.className = "col-span-6 py-2.5 px-3 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-95";
                        } else if (carHeightPct < 100) {
                            const totalPumps = installedPart === 6 ? 4 : 5;
                            actionLabel.textContent = `Bombear (${pumpCount}/${totalPumps})`;
                            actionBtn.className = "col-span-6 py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-95 glow-accent";
                        } else if (vehicleStage === 1) {
                            actionLabel.textContent = 'Próximo Veículo: Caminhão 🚚';
                            actionBtn.className = "col-span-6 py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-95";
                        } else {
                            actionLabel.textContent = 'Caminhão Erguido! ✓';
                            actionBtn.className = "col-span-6 py-2.5 px-3 rounded-xl bg-emerald-500/30 border border-emerald-400 text-emerald-200 font-black text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2";
                        }
                    } else {
                        if (!boardStudied) {
                            actionLabel.textContent = 'Ir até o Quadro';
                        } else if (!isLight && !heldPart) {
                            actionLabel.textContent = 'Ir até a Bancada';
                        } else {
                            actionLabel.textContent = 'Ir até o Elevador';
                        }
                        actionBtn.className = "col-span-6 py-2.5 px-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-cyan-200 font-black text-xs uppercase tracking-wider shadow cursor-pointer flex items-center justify-center gap-2 transition-all";
                    }
                }

                window.switchWorkshopVehicle = function(vId) {
                    vehicleStage = vId;
                    carHeightPct = 0;
                    pumpCount = 0;
                    pumpAnim = 0;
                    shakeTimer = 0;
                    updateWorkshopHUD();
                };

                window.setWalkDir = function(dir, active) {
                    if (showBoardModal) return;
                    if (dir === 'left') moveLeftHeld = active;
                    if (dir === 'right') moveRightHeld = active;
                };

                function renderBoardSlide() {
                    const s = boardSlides[boardSlide];
                    container.querySelector('#wkSlideTitle').textContent = s.title;
                    container.querySelector('#wkSlideText').textContent = s.text;
                    container.querySelector('#wkSlideFormula').textContent = s.formula;
                    container.querySelector('#wkSlideCounter').textContent = `${boardSlide + 1} / ${boardSlides.length}`;
                    container.querySelector('#wkPrevSlideBtn').style.visibility = boardSlide === 0 ? 'hidden' : 'visible';
                    container.querySelector('#wkNextSlideBtn').textContent = boardSlide === boardSlides.length - 1 ? 'Concluir Leitura ✓' : 'Próximo ▶';
                }

                window.openWorkshopBoard = function() {
                    showBoardModal = true;
                    moveLeftHeld = false;
                    moveRightHeld = false;
                    boardSlide = 0;
                    renderBoardSlide();
                    container.querySelector('#wkBoardOverlay').classList.remove('hidden');
                };

                window.closeWorkshopBoard = function() {
                    showBoardModal = false;
                    container.querySelector('#wkBoardOverlay').classList.add('hidden');
                    updateWorkshopHUD();
                };

                window.changeBoardSlide = function(delta) {
                    if (boardSlide + delta >= boardSlides.length) {
                        boardStudied = true;
                        spawnSparks(stations.board.x, 120, '#38bdf8');
                        closeWorkshopBoard();
                        return;
                    }
                    boardSlide = Math.max(0, Math.min(boardSlides.length - 1, boardSlide + delta));
                    renderBoardSlide();
                };

                window.triggerWorkshopAction = function() {
                    if (showBoardModal) return;
                    const near = getNearestStation();
                    const veh = getActiveVehicle();

                    if (near && near.key === 'board') {
                        openWorkshopBoard();
                        return;
                    }

                    if (near && near.key === 'bench') {
                        if (heldPart === null) {
                            heldPart = vehicleStage === 2 ? 8 : 6;
                        } else {
                            heldPart = heldPart === 6 ? 8 : 6;
                        }
                        spawnSparks(stations.bench.x, floorY - 38, '#fbbf24');
                        updateWorkshopHUD();
                        return;
                    }

                    if (near && near.key === 'lift') {
                        if (heldPart) {
                            installedPart = heldPart;
                            heldPart = null;
                            carHeightPct = 0;
                            pumpCount = 0;
                            spawnSparks(stations.lift.x + 35, floorY - 25, '#34d399');
                            updateWorkshopHUD();
                            return;
                        }

                        if (carHeightPct >= 100 && vehicleStage === 1) {
                            switchWorkshopVehicle(2);
                            return;
                        }

                        const reqForce = veh.weightN / installedPart;
                        if (reqForce > maxStrengthN) {
                            shakeTimer = 18;
                            pumpAnim = 0.25;
                            spawnSparks(stations.lift.x - 32, floorY - 38, '#f43f5e');
                            return;
                        }

                        if (carHeightPct < 100) {
                            pumpCount++;
                            pumpAnim = 1;
                            const gain = installedPart === 6 ? 25 : 20;
                            carHeightPct = Math.min(100, carHeightPct + gain);
                            spawnSparks(stations.lift.x + 35, floorY - 35 - carHeightPct * 0.65, '#38bdf8');
                            if (carHeightPct >= 100) {
                                if (vehicleStage === 1) stage1Done = true;
                                if (vehicleStage === 2) stage2Done = true;
                                spawnSparks(stations.lift.x + 35, floorY - 105, '#10b981');
                            }
                            updateWorkshopHUD();
                        }
                        return;
                    }

                    if (!boardStudied) {
                        playerX = stations.board.x;
                        openWorkshopBoard();
                    } else if ((veh.weightN / installedPart) > maxStrengthN && !heldPart) {
                        playerX = stations.bench.x;
                        heldPart = vehicleStage === 2 ? 8 : 6;
                        spawnSparks(stations.bench.x, floorY - 38, '#fbbf24');
                        updateWorkshopHUD();
                    } else {
                        playerX = stations.lift.x - 45;
                        updateWorkshopHUD();
                    }
                };

                window.resetPascalWorkshop = function() {
                    playerX = 85;
                    playerDir = 1;
                    boardStudied = false;
                    showBoardModal = false;
                    container.querySelector('#wkBoardOverlay').classList.add('hidden');
                    vehicleStage = 1;
                    stage1Done = false;
                    stage2Done = false;
                    heldPart = null;
                    installedPart = 2;
                    carHeightPct = 0;
                    pumpCount = 0;
                    pumpAnim = 0;
                    shakeTimer = 0;
                    updateWorkshopHUD();
                };

                function handleKeyDown(e) {
                    if (!document.body.contains(canvas)) return;
                    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
                        setWalkDir('left', true);
                    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
                        setWalkDir('right', true);
                    } else if (e.key === ' ' || e.key === 'Enter') {
                        if (document.activeElement?.tagName !== 'BUTTON') {
                            e.preventDefault();
                            triggerWorkshopAction();
                        }
                    }
                }

                function handleKeyUp(e) {
                    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
                        setWalkDir('left', false);
                    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
                        setWalkDir('right', false);
                    }
                }

                window.addEventListener('keydown', handleKeyDown);
                window.addEventListener('keyup', handleKeyUp);

                function drawClockAndDecor() {
                    const wallGrad = ctx.createLinearGradient(0, 0, 0, floorY);
                    wallGrad.addColorStop(0, '#09172b');
                    wallGrad.addColorStop(1, '#102542');
                    ctx.fillStyle = wallGrad;
                    ctx.fillRect(0, 0, canvas.width, floorY);

                    ctx.save();
                    ctx.translate(65, 58);
                    ctx.fillStyle = '#e2e8f0';
                    ctx.beginPath();
                    ctx.arc(0, 0, 20, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.strokeStyle = '#475569';
                    ctx.lineWidth = 3;
                    ctx.stroke();
                    ctx.strokeStyle = '#0f172a';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(0, -11);
                    ctx.moveTo(0, 0);
                    ctx.lineTo(9, 4);
                    ctx.stroke();
                    ctx.restore();

                    ctx.fillStyle = '#4a3525';
                    ctx.fillRect(0, floorY, canvas.width, canvas.height - floorY);
                    ctx.strokeStyle = '#6b4c35';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(0, floorY);
                    ctx.lineTo(canvas.width, floorY);
                    ctx.stroke();
                }

                function drawBlackboardStation(isNear) {
                    const bx = stations.board.x;
                    ctx.save();
                    ctx.translate(bx, 118);

                    if (isNear) {
                        ctx.shadowColor = '#22d3ee';
                        ctx.shadowBlur = 18;
                    }

                    ctx.fillStyle = '#5c3a21';
                    ctx.beginPath();
                    ctx.roundRect(-84, -52, 168, 96, 8);
                    ctx.fill();

                    ctx.fillStyle = '#0f2922';
                    ctx.fillRect(-76, -44, 152, 80);
                    ctx.shadowBlur = 0;

                    ctx.fillStyle = '#34d399';
                    ctx.font = 'bold 9px monospace';
                    ctx.textAlign = 'left';
                    ctx.fillText('FÍSICA • PASCAL', -68, -28);

                    ctx.fillStyle = '#f8fafc';
                    ctx.font = 'bold 11px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('Pistão 6× vs 8×', 0, -8);

                    ctx.fillStyle = '#94a3b8';
                    ctx.font = '9px sans-serif';
                    ctx.fillText('6× = Rápido | 8× = +Força', 0, 8);

                    ctx.fillStyle = boardStudied ? '#34d399' : '#fbbf24';
                    ctx.font = 'bold 9px sans-serif';
                    ctx.fillText(boardStudied ? '✓ Aula Concluída' : '▶ Clique p/ Estudar', 0, 25);

                    ctx.restore();
                }

                function drawWorkbenchStation(isNear) {
                    const wx = stations.bench.x;
                    ctx.save();
                    ctx.translate(wx, floorY);

                    if (isNear) {
                        ctx.shadowColor = '#fbbf24';
                        ctx.shadowBlur = 14;
                    }

                    ctx.fillStyle = '#334155';
                    ctx.fillRect(-52, -36, 8, 36);
                    ctx.fillRect(44, -36, 8, 36);
                    ctx.fillStyle = '#b45309';
                    ctx.beginPath();
                    ctx.roundRect(-60, -42, 120, 10, 4);
                    ctx.fill();
                    ctx.shadowBlur = 0;

                    ctx.fillStyle = heldPart === 6 ? 'rgba(56, 189, 248, 0.25)' : '#38bdf8';
                    ctx.strokeStyle = '#e0f2fe';
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.roundRect(-48, -62, 38, 19, 4);
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = '#06101e';
                    ctx.font = 'bold 9px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('6×', -29, -52);
                    ctx.font = '7px sans-serif';
                    ctx.fillText('4 bomb.', -29, -45);

                    ctx.fillStyle = heldPart === 8 ? 'rgba(52, 211, 153, 0.25)' : '#34d399';
                    ctx.beginPath();
                    ctx.roundRect(-2, -62, 52, 19, 4);
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = '#06101e';
                    ctx.font = 'bold 9px sans-serif';
                    ctx.fillText('8×', 24, -52);
                    ctx.font = '7px sans-serif';
                    ctx.fillText('+Força', 24, -45);

                    ctx.fillStyle = '#cbd5e1';
                    ctx.font = 'bold 9px sans-serif';
                    ctx.fillText('BANCADA', 0, -14);

                    ctx.restore();
                }

                function drawHydraulicLiftStation(isNear) {
                    const lx = stations.lift.x;
                    const veh = getActiveVehicle();
                    const reqForce = veh.weightN / installedPart;
                    const isLight = reqForce <= maxStrengthN;
                    const shakeX = shakeTimer > 0 ? Math.sin(shakeTimer * 1.4) * 3 : 0;
                    const liftOffsetY = (carHeightPct / 100) * 68;
                    const leverDown = pumpAnim * 18;

                    ctx.save();
                    ctx.translate(lx + shakeX, floorY);

                    ctx.fillStyle = '#1e293b';
                    ctx.strokeStyle = isNear ? '#38bdf8' : '#475569';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.roundRect(-62, -14, 145, 14, 4);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#0284c7';
                    ctx.fillRect(-52, -24, 125, 10);

                    ctx.fillStyle = '#94a3b8';
                    ctx.fillRect(-44, -46 + leverDown, 8, 24 - leverDown);
                    ctx.fillStyle = isLight ? '#10b981' : '#f43f5e';
                    ctx.beginPath();
                    ctx.roundRect(-54, -54 + leverDown, 28, 10, 5);
                    ctx.fill();

                    const pistonW = 14 + installedPart * 5.2;
                    ctx.fillStyle = '#cbd5e1';
                    ctx.fillRect(35 - pistonW / 2, -24 - liftOffsetY, pistonW, liftOffsetY + 6);

                    ctx.fillStyle = installedPart === 8 ? '#34d399' : (installedPart === 6 ? '#38bdf8' : '#fbbf24');
                    ctx.beginPath();
                    ctx.roundRect(-12, -32 - liftOffsetY, 94, 8, 4);
                    ctx.fill();

                    ctx.save();
                    ctx.translate(35, -32 - liftOffsetY);

                    if (veh.isTruck) {
                        ctx.fillStyle = carHeightPct >= 100 ? '#10b981' : '#d97706';
                        ctx.beginPath();
                        ctx.roundRect(-42, -34, 48, 27, 4);
                        ctx.fill();
                        ctx.fillStyle = carHeightPct >= 100 ? '#34d399' : '#f59e0b';
                        ctx.beginPath();
                        ctx.roundRect(8, -28, 32, 21, 5);
                        ctx.fill();
                        ctx.fillStyle = '#fef3c7';
                        ctx.fillRect(22, -25, 14, 10);
                    } else {
                        ctx.fillStyle = carHeightPct >= 100 ? '#10b981' : veh.colorBody;
                        ctx.beginPath();
                        ctx.roundRect(-38, -22, 76, 15, 5);
                        ctx.fill();
                        ctx.fillStyle = veh.colorRoof;
                        ctx.beginPath();
                        ctx.roundRect(-20, -34, 40, 14, 5);
                        ctx.fill();
                    }

                    [-24, 24].forEach(wx => {
                        ctx.fillStyle = '#0f172a';
                        ctx.beginPath();
                        ctx.arc(wx, -7, 7, 0, Math.PI * 2);
                        ctx.fill();
                    });

                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 8px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(`${veh.weightN.toLocaleString('pt-BR')}N (${installedPart}×)`, 0, -11);
                    ctx.restore();

                    ctx.setLineDash([4, 4]);
                    ctx.strokeStyle = carHeightPct >= 100 ? '#10b981' : 'rgba(52, 211, 153, 0.5)';
                    ctx.beginPath();
                    ctx.moveTo(-15, -134);
                    ctx.lineTo(85, -134);
                    ctx.stroke();
                    ctx.setLineDash([]);

                    ctx.restore();
                }

                function drawCharacter() {
                    const swing = Math.sin(walkCycle) * 6;
                    ctx.save();
                    ctx.translate(playerX, floorY);

                    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
                    ctx.beginPath();
                    ctx.ellipse(0, 2, 16, 5, 0, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = '#1e3a8a';
                    ctx.beginPath();
                    ctx.roundRect(-9, -22 + (swing > 0 ? -swing * 0.4 : 0), 7, 22, 3);
                    ctx.roundRect(2, -22 + (swing < 0 ? swing * 0.4 : 0), 7, 22, 3);
                    ctx.fill();

                    ctx.fillStyle = '#f8fafc';
                    ctx.strokeStyle = '#38bdf8';
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.roundRect(-13, -52, 26, 32, 6);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#0284c7';
                    ctx.fillRect(-2, -48, 4, 14);

                    ctx.fillStyle = '#fde68a';
                    ctx.beginPath();
                    ctx.arc(0, -64, 12, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = '#0f172a';
                    ctx.beginPath();
                    ctx.roundRect(-11, -73, 22, 7, 3);
                    ctx.fill();
                    ctx.fillStyle = '#38bdf8';
                    ctx.fillRect(-8, -71, 6, 3);
                    ctx.fillRect(2, -71, 6, 3);

                    ctx.fillStyle = '#0f172a';
                    const eyeOffset = playerDir * 3;
                    ctx.beginPath();
                    ctx.arc(-3 + eyeOffset, -63, 1.8, 0, Math.PI * 2);
                    ctx.arc(4 + eyeOffset, -63, 1.8, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = '#e2e8f0';
                    ctx.beginPath();
                    ctx.roundRect(-18, -49 - swing * 0.3, 6, 20, 3);
                    ctx.roundRect(12, -49 + swing * 0.3, 6, 20, 3);
                    ctx.fill();

                    if (heldPart) {
                        const pw = 18 + heldPart * 4;
                        ctx.fillStyle = heldPart === 8 ? '#34d399' : '#38bdf8';
                        ctx.strokeStyle = '#ffffff';
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.roundRect(-pw / 2, -92, pw, 15, 5);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#06101e';
                        ctx.font = 'bold 9px sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText(`Pistão ${heldPart}×`, 0, -81);
                    }

                    ctx.restore();
                }

                function workshopLoop() {
                    if (shakeTimer > 0) shakeTimer--;
                    if (pumpAnim > 0) pumpAnim = Math.max(0, pumpAnim - 0.06);

                    let moved = false;
                    if (moveLeftHeld) {
                        playerX = Math.max(36, playerX - 3.6);
                        playerDir = -1;
                        walkCycle += 0.28;
                        moved = true;
                    }
                    if (moveRightHeld) {
                        playerX = Math.min(stations.lift.x - 42, playerX + 3.6);
                        playerDir = 1;
                        walkCycle += 0.28;
                        moved = true;
                    }
                    if (!moved) {
                        walkCycle = 0;
                    } else {
                        updateWorkshopHUD();
                    }

                    const near = getNearestStation();

                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    drawClockAndDecor();
                    drawBlackboardStation(near && near.key === 'board');
                    drawWorkbenchStation(near && near.key === 'bench');
                    drawHydraulicLiftStation(near && near.key === 'lift');
                    drawCharacter();

                    if (near && !showBoardModal) {
                        ctx.save();
                        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
                        ctx.strokeStyle = '#22d3ee';
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.roundRect(playerX - 58, floorY - 115, 116, 20, 8);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#67e8f9';
                        ctx.font = 'bold 9px sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText(`${near.icon} ${near.label}`, playerX, floorY - 102);
                        ctx.restore();
                    }

                    sparks.forEach((p, idx) => {
                        ctx.globalAlpha = Math.max(0, p.life);
                        ctx.fillStyle = p.color;
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.globalAlpha = 1;
                        p.x += p.vx;
                        p.y += p.vy;
                        p.life -= 0.04;
                        if (p.life <= 0) sparks.splice(idx, 1);
                    });

                    workshopAnimId = requestAnimationFrame(workshopLoop);
                }

                updateWorkshopHUD();
                workshopAnimId = requestAnimationFrame(workshopLoop);

                window.selectPascalQuiz = function(opt) {
                    const feedback = container.querySelector('#psFeedbackText');
                    const actionBtns = container.querySelector('#psActionBtns');
                    actionBtns.classList.remove('hidden');

                    [1, 2, 3].forEach(n => {
                        const btn = container.querySelector(`#psOpt${n}`);
                        btn.className = n === opt
                            ? "p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 transition-all text-left flex flex-col gap-1 cursor-pointer glow-accent"
                            : "p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] transition-all text-left flex flex-col gap-1 cursor-pointer opacity-60";
                    });

                    if (opt === 1) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-emerald-400">🎉 Correto! O Pistão 8× divide mais o peso, mas precisa de mais bombadas</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Explicação do fenômeno:</strong> Pelo <strong>Princípio de Pascal</strong> (<em>F₁ / A₁ = F₂ / A₂</em>), a pressão transmitida pelo óleo hidráulico é integral. Como o Pistão 8× tem área 8 vezes maior que o pistão da alavanca, ele multiplica sua força por 8 (erguendo o caminhão de 18.000 N com 2.250 N), mas desloca um volume maior de óleo por altura, exigindo mais bombadas.</p>
                            </div>`;
                        container.querySelector('#btnRetryPascal').classList.add('hidden');
                        if (window.gameProgress) window.gameProgress.completePhase('fisica', '1em', 9);
                    } else if (opt === 2) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — O Pistão 6× é mais forte que o Pistão 8×</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> A multiplicação de força na prensa hidráulica é diretamente proporcional à área do pistão de saída. O Pistão 6× divide o peso por 6 (exigindo 3.000 N no caminhão, acima do seu limite de 2.500 N), enquanto o Pistão 8× divide por 8 (exigindo apenas 2.250 N).</p>
                            </div>`;
                        container.querySelector('#btnRetryPascal').classList.remove('hidden');
                    } else if (opt === 3) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-rose-400">❌ Incorreto — Os dois fazem exatamente a mesma força</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> Se os pistões têm áreas diferentes, a força resultante também muda (<em>F₂ = P · A₂</em>). Quanto maior a área do pistão sob o veículo, menor a força necessária na alavanca e maior o número de bombeamentos para atingir a mesma altura.</p>
                            </div>`;
                        container.querySelector('#btnRetryPascal').classList.remove('hidden');
                    }
                };
            }
        },

        // =========================================================================
        // FASE 10: LABORATÓRIO DE COLISÕES, IMPULSO E REBOTE (NEUROACESSÍVEL)
        // =========================================================================
        {
            phase: 10,
            title: 'Colisões, Impulso e Rebote',
            desc: 'Experimente carrinhos sobre trilho magnético sem atrito, compare colisões elásticas e inelásticas no seu próprio ritmo e acione o sensor alvo.',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                let massA = 2; // kg
                let massB = 2; // kg
                let velA0 = 4; // m/s
                let collisionMode = 'elastic'; // 'elastic' | 'inelastic'
                let slowMotion = false;
                let simState = 'ready'; // 'ready' | 'running' | 'collided' | 'goal'

                let posA = 130;
                let posB = 380;
                let velA = 4;
                let velB = 0;

                let preMomentum = 8;
                let postMomentum = 8;
                let impactCount = 0;
                let goalReached = false;
                let collisionAnimId = null;

                // Sensor alvo na direita (entre x = 540 e x = 620)
                const sensorStartX = 535;
                const sensorEndX = 625;

                function updateMomentumReadout() {
                    preMomentum = massA * velA0;
                    const pA = Math.round(massA * velA * 10) / 10;
                    const pB = Math.round(massB * velB * 10) / 10;
                    postMomentum = Math.round((pA + pB) * 10) / 10;

                    container.querySelector('#colPreMom').textContent = `${preMomentum.toFixed(1)} kg·m/s`;
                    container.querySelector('#colPostMom').textContent = `${(simState === 'ready' ? preMomentum : postMomentum).toFixed(1)} kg·m/s`;
                    container.querySelector('#colVelATxt').textContent = `${(simState === 'ready' ? velA0 : velA).toFixed(1)} m/s`;
                    container.querySelector('#colVelBTxt').textContent = `${(simState === 'ready' ? 0 : velB).toFixed(1)} m/s`;
                }

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0d1d33] glow-card text-slate-100 flex flex-col gap-4 select-none relative">
                        
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <div>
                                <span class="text-[11px] font-bold text-sky-300 uppercase tracking-widest block">FÍSICA • FASE 10 • IMPULSO E COLISÕES</span>
                                <h2 class="text-base sm:text-lg font-extrabold text-slate-50">Laboratório Calmo de Colisões</h2>
                            </div>

                            <div class="flex items-center gap-2">
                                <button type="button" onclick="toggleCollisionSlowMo()" id="colSlowBtn"
                                        class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-sky-200 cursor-pointer flex items-center gap-1.5 transition-all">
                                    <i class="fa-solid fa-gauge"></i> <span id="colSlowLabel">Velocidade: Normal</span>
                                </button>
                                <button type="button" onclick="resetCollisionLab()"
                                        class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-200 cursor-pointer flex items-center gap-1.5 transition-all">
                                    <i class="fa-solid fa-rotate-left"></i> Reiniciar
                                </button>
                            </div>
                        </div>

                        <!-- Guia passo a passo calmo, previsível e sem cronômetro -->
                        <div class="bg-[#091526] border border-sky-400/35 rounded-xl p-3.5 flex items-center gap-3">
                            <div class="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/50 flex items-center justify-center text-sky-300 shrink-0">
                                <i class="fa-solid fa-compass text-lg"></i>
                            </div>
                            <div class="text-xs leading-relaxed text-slate-200">
                                <strong class="text-sky-300 block mb-0.5">OBJETIVO SEM PRESSA:</strong>
                                Ajuste o peso dos carrinhos e o tipo de para-choque. Depois, clique em <strong>"Iniciar Teste"</strong> para fazer o <strong>Carrinho Verde</strong> alcançar a <strong>Zona Alvo</strong> no final do trilho.
                            </div>
                        </div>

                        <!-- Painel Visual Principal -->
                        <div class="bg-[#081322] border-2 border-[#1e4373] rounded-2xl p-3.5 flex flex-col gap-3 shadow-inner">
                            
                            <!-- Indicadores numéricos claros e estáveis -->
                            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono bg-[#0d1d33] p-2.5 rounded-xl border border-slate-800">
                                <div class="flex flex-col">
                                    <span class="text-slate-400 font-sans">Carrinho Azul (A)</span>
                                    <strong id="colVelATxt" class="text-sky-300 text-xs">4.0 m/s</strong>
                                </div>
                                <div class="flex flex-col">
                                    <span class="text-slate-400 font-sans">Carrinho Verde (B)</span>
                                    <strong id="colVelBTxt" class="text-emerald-300 text-xs">0.0 m/s</strong>
                                </div>
                                <div class="flex flex-col">
                                    <span class="text-slate-400 font-sans">Impulso Antes</span>
                                    <strong id="colPreMom" class="text-amber-300 text-xs">8.0 kg·m/s</strong>
                                </div>
                                <div class="flex flex-col">
                                    <span class="text-slate-400 font-sans">Impulso Total Agora</span>
                                    <strong id="colPostMom" class="text-emerald-300 text-xs">8.0 kg·m/s</strong>
                                </div>
                            </div>

                            <!-- Canvas suave sem flashes bruscos -->
                            <div class="relative w-full h-48">
                                <canvas id="collisionCanvas" width="680" height="192" class="w-full h-full rounded-xl"></canvas>
                            </div>

                            <div id="colStatusBanner" class="text-center text-xs font-semibold text-sky-200 bg-[#0d1d33] py-2 px-3 rounded-xl border border-slate-800">
                                Pronto para testar. Ajuste os controles abaixo quando quiser.
                            </div>

                            <!-- Controles diretos e previsíveis -->
                            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 bg-[#0d1d33] p-3 rounded-xl border border-slate-800">
                                
                                <div class="md:col-span-3 flex flex-col gap-1.5">
                                    <span class="text-[11px] font-bold text-sky-300">1. Massa Azul (A):</span>
                                    <div class="grid grid-cols-3 gap-1">
                                        ${[1, 2, 4].map(m => `
                                            <button type="button" onclick="setColMassA(${m})" id="colMassABtn-${m}"
                                                    class="py-1.5 rounded-lg border ${m === 2 ? 'border-sky-400 bg-sky-500/20 text-sky-200' : 'border-slate-700 bg-slate-900 text-slate-400'} font-mono font-bold text-xs cursor-pointer transition-all">
                                                ${m}kg
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>

                                <div class="md:col-span-3 flex flex-col gap-1.5">
                                    <span class="text-[11px] font-bold text-emerald-300">2. Massa Verde (B):</span>
                                    <div class="grid grid-cols-3 gap-1">
                                        ${[1, 2, 4].map(m => `
                                            <button type="button" onclick="setColMassB(${m})" id="colMassBBtn-${m}"
                                                    class="py-1.5 rounded-lg border ${m === 2 ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200' : 'border-slate-700 bg-slate-900 text-slate-400'} font-mono font-bold text-xs cursor-pointer transition-all">
                                                ${m}kg
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>

                                <div class="md:col-span-3 flex flex-col gap-1.5">
                                    <span class="text-[11px] font-bold text-amber-300">3. Tipo de Batida:</span>
                                    <div class="grid grid-cols-2 gap-1">
                                        <button type="button" onclick="setColMode('elastic')" id="colModeElastic"
                                                class="py-1.5 px-1 rounded-lg border border-amber-400 bg-amber-500/20 text-amber-200 font-bold text-[11px] cursor-pointer transition-all">
                                            Mola (Rebate)
                                        </button>
                                        <button type="button" onclick="setColMode('inelastic')" id="colModeInelastic"
                                                class="py-1.5 px-1 rounded-lg border border-slate-700 bg-slate-900 text-slate-400 font-bold text-[11px] cursor-pointer transition-all">
                                            Ímã (Gruda)
                                        </button>
                                    </div>
                                </div>

                                <div class="md:col-span-3 flex items-end">
                                    <button type="button" onclick="startCollisionTest()" id="colRunBtn"
                                            class="w-full py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5 transition-all">
                                        <i class="fa-solid fa-play"></i> Iniciar Teste
                                    </button>
                                </div>

                            </div>
                        </div>

                        <!-- Pergunta de Reflexão Calma e Clara -->
                        <div class="bg-[#081322] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">Quando o Carrinho Azul bate no Carrinho Verde parado, o que acontece com a Quantidade de Movimento (Impulso Total) do sistema?</h3>
                                <p class="text-xs text-slate-400 mt-0.5">Observe os números "Impulso Antes" e "Impulso Total Agora" no painel acima:</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="selectCollisionQuiz(1)" id="colOpt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0d1d33] hover:border-sky-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-sky-300">Permanece igual (se conserva)</span>
                                    <span class="text-[11px] text-slate-300">O carrinho azul transfere parte ou todo o seu impulso para o carrinho verde.</span>
                                </button>

                                <button type="button" onclick="selectCollisionQuiz(2)" id="colOpt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0d1d33] hover:border-sky-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-sky-300">Desaparece completamente na batida</span>
                                    <span class="text-[11px] text-slate-300">Os dois carrinhos param imediatamente e o impulso vira zero.</span>
                                </button>

                                <button type="button" onclick="selectCollisionQuiz(3)" id="colOpt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0d1d33] hover:border-sky-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                                    <span class="text-xs font-bold text-sky-300">Dobra de valor sozinho</span>
                                    <span class="text-[11px] text-slate-300">A batida cria movimento novo do nada sem empurrão externo.</span>
                                </button>
                            </div>

                            <div class="flex flex-col items-center gap-2">
                                <div id="colFeedbackText" class="min-h-[24px] flex items-center justify-center text-center text-xs font-semibold"></div>
                                <div id="colActionBtns" class="flex items-center gap-3 hidden">
                                    <button type="button" id="btnRetryCol" onclick="resetCollisionLab()" class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-rotate-right"></i> Testar Novamente
                                    </button>
                                    <button type="button" onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-circle-check"></i> Concluir Fase 10
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                `;

                const canvas = container.querySelector('#collisionCanvas');
                const ctx = canvas.getContext('2d');
                const trackY = 136;

                window.setColMassA = function(m) {
                    massA = m;
                    [1, 2, 4].forEach(val => {
                        const btn = container.querySelector(`#colMassABtn-${val}`);
                        btn.className = val === m
                            ? "py-1.5 rounded-lg border border-sky-400 bg-sky-500/20 text-sky-200 font-mono font-bold text-xs cursor-pointer transition-all"
                            : "py-1.5 rounded-lg border border-slate-700 bg-slate-900 text-slate-400 font-mono font-bold text-xs cursor-pointer transition-all";
                    });
                    resetCollisionLab();
                };

                window.setColMassB = function(m) {
                    massB = m;
                    [1, 2, 4].forEach(val => {
                        const btn = container.querySelector(`#colMassBBtn-${val}`);
                        btn.className = val === m
                            ? "py-1.5 rounded-lg border border-emerald-400 bg-emerald-500/20 text-emerald-200 font-mono font-bold text-xs cursor-pointer transition-all"
                            : "py-1.5 rounded-lg border border-slate-700 bg-slate-900 text-slate-400 font-mono font-bold text-xs cursor-pointer transition-all";
                    });
                    resetCollisionLab();
                };

                window.setColMode = function(mode) {
                    collisionMode = mode;
                    const elBtn = container.querySelector('#colModeElastic');
                    const inBtn = container.querySelector('#colModeInelastic');
                    elBtn.className = mode === 'elastic'
                        ? "py-1.5 px-1 rounded-lg border border-amber-400 bg-amber-500/20 text-amber-200 font-bold text-[11px] cursor-pointer transition-all"
                        : "py-1.5 px-1 rounded-lg border border-slate-700 bg-slate-900 text-slate-400 font-bold text-[11px] cursor-pointer transition-all";
                    inBtn.className = mode === 'inelastic'
                        ? "py-1.5 px-1 rounded-lg border border-amber-400 bg-amber-500/20 text-amber-200 font-bold text-[11px] cursor-pointer transition-all"
                        : "py-1.5 px-1 rounded-lg border border-slate-700 bg-slate-900 text-slate-400 font-bold text-[11px] cursor-pointer transition-all";
                    resetCollisionLab();
                };

                window.toggleCollisionSlowMo = function() {
                    slowMotion = !slowMotion;
                    const lbl = container.querySelector('#colSlowLabel');
                    const btn = container.querySelector('#colSlowBtn');
                    lbl.textContent = slowMotion ? 'Velocidade: Lenta (0.4×)' : 'Velocidade: Normal';
                    btn.className = slowMotion
                        ? "px-3 py-1.5 rounded-xl bg-sky-500/25 border border-sky-400 text-xs font-bold text-sky-200 cursor-pointer flex items-center gap-1.5 transition-all"
                        : "px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-sky-200 cursor-pointer flex items-center gap-1.5 transition-all";
                };

                window.resetCollisionLab = function() {
                    simState = 'ready';
                    posA = 130;
                    posB = 380;
                    velA = velA0;
                    velB = 0;
                    goalReached = false;
                    const runBtn = container.querySelector('#colRunBtn');
                    runBtn.innerHTML = '<i class="fa-solid fa-play"></i> Iniciar Teste';
                    runBtn.className = "w-full py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5 transition-all";
                    const banner = container.querySelector('#colStatusBanner');
                    banner.className = "text-center text-xs font-semibold text-sky-200 bg-[#0d1d33] py-2 px-3 rounded-xl border border-slate-800";
                    banner.textContent = "Pronto para testar. Clique em 'Iniciar Teste' para observar a transferência de impulso.";
                    updateMomentumReadout();
                };

                window.startCollisionTest = function() {
                    if (simState !== 'ready') {
                        resetCollisionLab();
                        return;
                    }
                    simState = 'running';
                    posA = 130;
                    posB = 380;
                    velA = velA0;
                    velB = 0;
                    const runBtn = container.querySelector('#colRunBtn');
                    runBtn.innerHTML = '<i class="fa-solid fa-rotate-left"></i> Novo Teste';
                    runBtn.className = "w-full py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5 transition-all";
                    const banner = container.querySelector('#colStatusBanner');
                    banner.textContent = "Carrinho Azul em movimento sobre o trilho sem atrito...";
                };

                function drawCart(x, mass, colorMain, colorAccent, label, vNow) {
                    const width = 54 + mass * 6;
                    const height = 28 + mass * 2;
                    const y = trackY - height - 8;

                    ctx.save();
                    ctx.translate(x, y);

                    // Corpo do carrinho
                    ctx.fillStyle = colorMain;
                    ctx.strokeStyle = colorAccent;
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.roundRect(-width / 2, 0, width, height, 8);
                    ctx.fill();
                    ctx.stroke();

                    // Para-choque (mola ou ímã)
                    if (label === 'A') {
                        ctx.fillStyle = collisionMode === 'elastic' ? '#fbbf24' : '#f472b6';
                        ctx.fillRect(width / 2, height * 0.25, 6, height * 0.5);
                    } else {
                        ctx.fillStyle = collisionMode === 'elastic' ? '#fbbf24' : '#f472b6';
                        ctx.fillRect(-width / 2 - 6, height * 0.25, 6, height * 0.5);
                    }

                    // Rodinhas
                    [-width * 0.28, width * 0.28].forEach(wx => {
                        ctx.fillStyle = '#0f172a';
                        ctx.beginPath();
                        ctx.arc(wx, height + 4, 6, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.strokeStyle = '#94a3b8';
                        ctx.lineWidth = 1.5;
                        ctx.stroke();
                    });

                    // Etiqueta limpa de massa
                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 12px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(`${label} (${mass}kg)`, 0, height / 2 + 4);

                    // Seta suave de velocidade acima do carrinho
                    if (Math.abs(vNow) > 0.1) {
                        const arrowLen = Math.min(75, Math.abs(vNow) * 14);
                        const dir = vNow >= 0 ? 1 : -1;
                        ctx.strokeStyle = colorAccent;
                        ctx.fillStyle = colorAccent;
                        ctx.lineWidth = 2.5;
                        ctx.beginPath();
                        ctx.moveTo(0, -14);
                        ctx.lineTo(dir * arrowLen, -14);
                        ctx.stroke();

                        ctx.beginPath();
                        ctx.moveTo(dir * arrowLen, -14);
                        ctx.lineTo(dir * (arrowLen - 7), -18);
                        ctx.lineTo(dir * (arrowLen - 7), -10);
                        ctx.closePath();
                        ctx.fill();
                    }

                    ctx.restore();
                }

                function stepCollisionPhysics() {
                    if (simState === 'running' || simState === 'collided' || simState === 'goal') {
                        const speedFactor = slowMotion ? 0.32 : 0.85;
                        posA += velA * speedFactor;
                        posB += velB * speedFactor;

                        const halfWA = (54 + massA * 6) / 2 + 6;
                        const halfWB = (54 + massB * 6) / 2 + 6;

                        // Verifica encontro entre Carrinho A e Carrinho B
                        if (simState === 'running' && (posA + halfWA) >= (posB - halfWB)) {
                            posA = posB - halfWB - halfWA;
                            simState = 'collided';
                            impactCount++;

                            if (collisionMode === 'elastic') {
                                // Conservação de momento + energia cinética (1D elástica)
                                const newVelA = ((massA - massB) / (massA + massB)) * velA0;
                                const newVelB = ((2 * massA) / (massA + massB)) * velA0;
                                velA = newVelA;
                                velB = newVelB;
                            } else {
                                // Colisão perfeitamente inelástica (grudam juntos)
                                const commonV = (massA * velA0) / (massA + massB);
                                velA = commonV;
                                velB = commonV;
                            }

                            updateMomentumReadout();

                            const banner = container.querySelector('#colStatusBanner');
                            banner.className = "text-center text-xs font-bold text-amber-200 bg-[#0d1d33] py-2 px-3 rounded-xl border border-amber-400/40";
                            banner.textContent = collisionMode === 'elastic'
                                ? `Colisão com Mola! O Carrinho Verde saiu a ${velB.toFixed(1)} m/s e o Azul ficou a ${velA.toFixed(1)} m/s.`
                                : `Colisão com Ímã! Os dois carrinhos seguiram grudados a ${velB.toFixed(1)} m/s.`;
                        }

                        // Verifica se o Carrinho Verde entrou na Zona Alvo
                        if (!goalReached && posB >= sensorStartX && posB <= sensorEndX) {
                            goalReached = true;
                            simState = 'goal';
                            const banner = container.querySelector('#colStatusBanner');
                            banner.className = "text-center text-xs font-extrabold text-emerald-300 bg-emerald-950/50 py-2 px-3 rounded-xl border border-emerald-400/50";
                            banner.textContent = "✓ Muito bem! O Carrinho Verde alcançou a Zona Alvo com impulso transferido!";
                        }

                        // Limites suaves nas extremidades do trilho
                        if (posA < 46) { posA = 46; velA = 0; }
                        if (posB > 635) { posB = 635; velB = 0; velA = 0; }
                    }
                }

                function renderCollisionScene() {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);

                    // Fundo calmo com grade sutil
                    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
                    ctx.lineWidth = 1;
                    for (let gx = 40; gx < canvas.width; gx += 40) {
                        ctx.beginPath();
                        ctx.moveTo(gx, 16);
                        ctx.lineTo(gx, trackY);
                        ctx.stroke();
                    }

                    // Zona Alvo no lado direito
                    ctx.fillStyle = goalReached ? 'rgba(16, 185, 129, 0.22)' : 'rgba(52, 211, 153, 0.10)';
                    ctx.strokeStyle = goalReached ? '#34d399' : 'rgba(52, 211, 153, 0.45)';
                    ctx.lineWidth = 2;
                    ctx.setLineDash([5, 4]);
                    ctx.beginPath();
                    ctx.roundRect(sensorStartX, 34, sensorEndX - sensorStartX, trackY - 34, 8);
                    ctx.fill();
                    ctx.stroke();
                    ctx.setLineDash([]);

                    ctx.fillStyle = '#6ee7b7';
                    ctx.font = 'bold 10px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('ZONA ALVO', (sensorStartX + sensorEndX) / 2, 50);

                    // Trilho magnético horizontal
                    ctx.fillStyle = '#1e293b';
                    ctx.fillRect(24, trackY, canvas.width - 48, 10);
                    ctx.strokeStyle = '#38bdf8';
                    ctx.lineWidth = 1.5;
                    ctx.strokeRect(24, trackY, canvas.width - 48, 10);

                    // Batentes nas pontas do trilho
                    ctx.fillStyle = '#475569';
                    ctx.fillRect(20, trackY - 18, 8, 28);
                    ctx.fillRect(canvas.width - 28, trackY - 18, 8, 28);

                    const currentVA = simState === 'ready' ? velA0 : velA;
                    const currentVB = simState === 'ready' ? 0 : velB;

                    drawCart(posA, massA, '#0284c7', '#7dd3fc', 'A', currentVA);
                    drawCart(posB, massB, '#059669', '#6ee7b7', 'B', currentVB);

                    stepCollisionPhysics();
                    collisionAnimId = requestAnimationFrame(renderCollisionScene);
                }

                updateMomentumReadout();
                collisionAnimId = requestAnimationFrame(renderCollisionScene);

                window.selectCollisionQuiz = function(opt) {
                    const feedback = container.querySelector('#colFeedbackText');
                    const actionBtns = container.querySelector('#colActionBtns');
                    actionBtns.classList.remove('hidden');

                    [1, 2, 3].forEach(n => {
                        const btn = container.querySelector(`#colOpt${n}`);
                        btn.className = n === opt
                            ? "p-3.5 rounded-xl border-2 border-sky-400 bg-sky-950/50 transition-all text-left flex flex-col gap-1 cursor-pointer"
                            : "p-3.5 rounded-xl border-2 border-slate-700 bg-[#0d1d33] transition-all text-left flex flex-col gap-1 cursor-pointer opacity-65";
                    });

                    if (opt === 1) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-emerald-300">🎉 Correto! Permanece igual (se conserva)</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Explicação do fenômeno:</strong> Em um sistema mecanicamente isolado (trilho sem atrito), vale o <strong>Princípio da Conservação da Quantidade de Movimento</strong> (<em>Q_antes = Q_depois</em>, onde <em>Q = m · v</em>). Tanto na colisão elástica (mola) quanto na inelástica (ímã), a soma vetorial dos momentos dos dois carrinhos permanece constante.</p>
                            </div>`;
                        container.querySelector('#btnRetryCol').classList.add('hidden');
                        if (window.gameProgress) window.gameProgress.completePhase('fisica', '1em', 10);
                    } else if (opt === 2) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-amber-300">⚠️ Quase lá — Desaparece completamente na batida</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> Sem forças externas de atrito freando o trilho, a quantidade de movimento não some: o Carrinho Azul transfere impulso para o Carrinho Verde, fazendo-o se mover até a Zona Alvo de modo que a soma final continue igual ao valor inicial.</p>
                            </div>`;
                        container.querySelector('#btnRetryCol').classList.remove('hidden');
                    } else if (opt === 3) {
                        feedback.className = "w-full text-left";
                        feedback.innerHTML = `
                            <div class="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs space-y-1.5">
                                <div class="font-bold text-amber-300">⚠️ Quase lá — Dobra de valor sozinho</div>
                                <p class="text-slate-200 leading-relaxed"><strong>Por que não é essa?</strong> As forças trocadas entre os carrinhos na colisão são forças internas de ação e reação (iguais e opostas), portanto não aumentam a quantidade de movimento total do sistema — apenas redistribuem o movimento entre A e B.</p>
                            </div>`;
                        container.querySelector('#btnRetryCol').classList.remove('hidden');
                    }
                };
            }
        }
    ],
    '2em': [],
    '3em': []
};

// =========================================================================
// GATILHO AUTOMÁTICO DE RENDERIZAÇÃO DAS FASES DE FÍSICA
// =========================================================================
(function autoAttachPhysicsPhase() {
    const observer = new MutationObserver(() => {
        const gameModal = document.getElementById('gameSimModal');
        const playground = document.getElementById('gamePlayground');
        
        if (gameModal && !gameModal.classList.contains('hidden') && playground) {
            const phaseTitle = document.getElementById('gameModalTitle')?.textContent || '';
            
            if ((phaseTitle.includes('Newton') || phaseTitle.includes('Movimento')) && !playground.querySelector('#skateCanvas')) {
                window.phasesDatabase['fisica']['1em'][0].render('gamePlayground');
            }
            else if ((phaseTitle.includes('Velocidade') || phaseTitle.includes('Deslocamento') || phaseTitle.includes('Fórmula 1')) && !playground.querySelector('#btnAccelerate')) {
                window.phasesDatabase['fisica']['1em'][1].render('gamePlayground');
            }
            else if ((phaseTitle.includes('Fricção') || phaseTitle.includes('Carrinho a Fricção')) && !playground.querySelector('#springSvgContainer')) {
                window.phasesDatabase['fisica']['1em'][2].render('gamePlayground');
            }
            else if ((phaseTitle.includes('Oblíquo') || phaseTitle.includes('Canhão') || phaseTitle.includes('Projétil')) && !playground.querySelector('#cannonBarrel')) {
                window.phasesDatabase['fisica']['1em'][3].render('gamePlayground');
            }
            else if ((phaseTitle.includes('Montanha-Russa') || phaseTitle.includes('Trabalho e Energia') || phaseTitle.includes('Bolinhas')) && !playground.querySelector('#rollerCanvas')) {
                window.phasesDatabase['fisica']['1em'][4].render('gamePlayground');
            }
            else if ((phaseTitle.includes('Catapulta') || phaseTitle.includes('Gangorra') || phaseTitle.includes('Torque') || phaseTitle.includes('Quantidade de Movimento')) && !playground.querySelector('#catapultCanvas')) {
                window.phasesDatabase['fisica']['1em'][5].render('gamePlayground');
            }
            else if ((phaseTitle.includes('Roldana') || phaseTitle.includes('Polia') || phaseTitle.includes('Divisão de Forças') || phaseTitle.includes('Estática')) && !playground.querySelector('#pulleyCanvas')) {
                window.phasesDatabase['fisica']['1em'][6].render('gamePlayground');
            }
            else if ((phaseTitle.includes('Gravitação') || phaseTitle.includes('Órbita') || phaseTitle.includes('Satélite')) && !playground.querySelector('#orbitCanvas')) {
                window.phasesDatabase['fisica']['1em'][7].render('gamePlayground');
            }
            else if ((phaseTitle.includes('Pressão') || phaseTitle.includes('Pascal') || phaseTitle.includes('Hidráulic')) && !playground.querySelector('#workshopCanvas')) {
                window.phasesDatabase['fisica']['1em'][8].render('gamePlayground');
            }
            else if ((phaseTitle.includes('Colis') || phaseTitle.includes('Impulso') || phaseTitle.includes('Rebote')) && !playground.querySelector('#collisionCanvas')) {
                window.phasesDatabase['fisica']['1em'][9].render('gamePlayground');
            }
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
        observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    });
})();

// =========================================================================
// APOIO DA FASE 10 (código solto da simulação): progresso, fechar modal e aviso
// Só é definido se o app principal ainda não tiver essas funções,
// para não sobrescrever o que já existe.
// =========================================================================
(function physicsPhaseSupport() {
    function showPreviewToast(msg) {
        let toast = document.getElementById('previewToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'previewToast';
            toast.className = 'fixed bottom-5 right-5 bg-emerald-500 text-slate-950 font-extrabold text-xs px-4 py-3 rounded-xl shadow-2xl transform translate-y-20 opacity-0 transition-all duration-300 flex items-center gap-2 z-50';
            toast.innerHTML = '<i class="fa-solid fa-trophy text-base"></i><span id="previewToastMsg"></span>';
            document.body.appendChild(toast);
        }
        document.getElementById('previewToastMsg').textContent = msg;
        toast.classList.remove('translate-y-20', 'opacity-0');
        setTimeout(() => {
            toast.classList.add('translate-y-20', 'opacity-0');
        }, 3500);
    }

    if (!window.gameProgress) {
        window.gameProgress = {
            completePhase: function(subject, grade, phaseNum) {
                showPreviewToast(`Progresso salvo: ${subject.toUpperCase()} (${grade}) - Fase ${phaseNum} concluída!`);
            }
        };
    }

    if (!window.closeGameModal) {
        window.closeGameModal = function() {
            showPreviewToast("Fase 10 finalizada com sucesso!");
        };
    }
})();