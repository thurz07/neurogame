// LÍNGUA INGLESA - 1º ANO ENSINO MÉDIO (Currículo de Pernambuco / BNCC)
// Banco completo de 10 fases lúdicas de plataforma com personagem explorador (TEA-friendly)
window.phasesDatabase = window.phasesDatabase || {};

// =========================================================================
// MOTOR DE JOGO DE PLATAFORMA COMPARTILHADO PARA AS 10 FASES DE INGLÊS
// =========================================================================
window.createEngPlatformGame = function(config) {
    const container = document.getElementById('gamePlayground') ||
                      (typeof config.containerId === 'string' ? document.getElementById(config.containerId) : config.containerId);
    if (!container) return;

    let roundIdx = 0;
    let animId = null;
    let particles = [];
    let completedRounds = new Set();

    const bot = {
        x: 55,
        y: 185,
        vx: 0,
        vy: 0,
        onGround: true,
        facing: 1,
        walkStep: 0,
        carrying: null
    };
    const keys = { left: false, right: false };
    const groundY = 190;

    function spawnParticles(x, y, color) {
        for (let i = 0; i < 14; i++) {
            const angle = (Math.PI * 2 * i) / 14;
            particles.push({
                x, y,
                vx: Math.cos(angle) * (1.5 + Math.random() * 2.5),
                vy: Math.sin(angle) * (1.5 + Math.random() * 2.5) - 1,
                life: 28,
                color
            });
        }
    }

    function buildUI() {
        const r = config.rounds[roundIdx];
        container.innerHTML = `
            <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0d1d33] text-slate-100 flex flex-col gap-4 select-none border border-slate-800">
                <!-- Cabeçalho -->
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                        <span class="text-[11px] font-bold text-sky-300 uppercase tracking-widest block">INGLÊS • FASE ${config.phase} • ${config.tag}</span>
                        <h2 class="text-base sm:text-lg font-extrabold text-slate-50">${config.headerTitle}</h2>
                    </div>
                    <button type="button" id="engResetBtn-${config.phase}" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-200 cursor-pointer flex items-center gap-1.5">
                        <i class="fa-solid fa-rotate-left"></i> Reiniciar Fase
                    </button>
                </div>

                <!-- Guia Lúdico -->
                <div class="bg-[#091526] border border-sky-400/35 rounded-xl p-3 flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/50 flex items-center justify-center text-sky-300 shrink-0 text-lg">
                        ${config.themeIcon}
                    </div>
                    <div class="text-xs leading-relaxed text-slate-200">
                        <strong class="text-sky-300 block mb-0.5">MISSÃO DO EXPLORADOR (SETAS ← ↑ → OU BOTÕES):</strong>
                        ${config.missionText}
                    </div>
                </div>

                <!-- Arena Interativa de Plataforma -->
                <div class="bg-[#081322] border-2 border-[#1e4373] rounded-2xl p-4 flex flex-col gap-3">
                    <!-- Seletor de Missões / Rodadas -->
                    <div class="flex flex-wrap items-center justify-between gap-2 bg-[#0d1d33] p-3 rounded-xl border border-slate-800">
                        <div class="flex flex-wrap gap-1.5" id="engRoundTabs-${config.phase}">
                            ${config.rounds.map((item, idx) => `
                                <button type="button" data-ridx="${idx}"
                                        class="eng-round-btn px-3 py-1.5 rounded-xl border ${idx === roundIdx ? 'border-sky-400 bg-sky-500/20 text-sky-200' : 'border-slate-700 bg-slate-900 text-slate-400'} font-extrabold text-xs cursor-pointer">
                                    ${completedRounds.has(idx) ? '✅' : item.badge} ${item.tabLabel}
                                </button>
                            `).join('')}
                        </div>
                        <div id="engPromptBanner-${config.phase}" class="text-xs sm:text-sm font-mono font-extrabold text-white">
                            ${r.promptHTML}
                        </div>
                    </div>

                    <!-- Canvas do Jogo -->
                    <canvas id="engCanvas-${config.phase}" width="580" height="225" class="w-full h-56 rounded-xl bg-[#060f1c] border border-slate-800"></canvas>

                    <!-- Controles Táteis + Feedback em Tempo Real -->
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex gap-2">
                            <button type="button" id="btnLeft-${config.phase}"
                                    class="px-4 py-2.5 rounded-xl bg-slate-800 active:bg-sky-500 active:text-slate-950 border border-slate-600 text-xs font-extrabold cursor-pointer">⬅️ Andar</button>
                            <button type="button" id="btnJump-${config.phase}"
                                    class="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold cursor-pointer">⬆️ Pular</button>
                            <button type="button" id="btnRight-${config.phase}"
                                    class="px-4 py-2.5 rounded-xl bg-slate-800 active:bg-sky-500 active:text-slate-950 border border-slate-600 text-xs font-extrabold cursor-pointer">➡️ Andar</button>
                        </div>
                        <div id="engStatus-${config.phase}" class="text-xs font-semibold text-sky-200">
                            ${r.initialHint}
                        </div>
                    </div>
                </div>

                <!-- Desafio Final de Fixação -->
                <div class="bg-[#081322] p-4 rounded-2xl border border-slate-800 space-y-3">
                    <div class="text-center">
                        <span class="text-[10px] font-bold uppercase tracking-widest text-amber-300 block mb-1">DESAFIO FINAL DA FASE ${config.phase}</span>
                        <h3 class="text-sm font-bold text-slate-100">${config.quiz.question}</h3>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        ${config.quiz.options.map((opt, idx) => `
                            <button type="button" data-opt="${idx + 1}" id="engOpt-${config.phase}-${idx + 1}"
                                    class="eng-quiz-btn p-3.5 rounded-xl border-2 border-slate-700 bg-[#0d1d33] hover:border-sky-400 transition-all text-left cursor-pointer">
                                <span class="text-xs font-bold text-sky-300 block mb-0.5">${opt.title}</span>
                                <span class="text-[11px] text-slate-300">${opt.desc}</span>
                            </button>
                        `).join('')}
                    </div>

                    <div class="flex flex-col items-center gap-2">
                        <div id="engQuizFb-${config.phase}" class="min-h-[24px] text-center text-xs font-semibold"></div>
                        <div id="engDoneRow-${config.phase}" class="flex items-center gap-3 hidden">
                            <button type="button" id="btnRetryQuiz-${config.phase}" class="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/50 text-amber-300 text-xs font-bold cursor-pointer">Tentar Novamente</button>
                            <button type="button" onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold cursor-pointer">Concluir Fase ${config.phase} ✓</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        bindEvents();
    }

    function resetBotPosition() {
        bot.x = 55;
        bot.y = groundY;
        bot.vx = 0;
        bot.vy = 0;
        bot.onGround = true;
        bot.carrying = null;
        bot.walkStep = 0;
    }

    function jumpBot() {
        if (bot.onGround) {
            bot.vy = -10.8;
            bot.onGround = false;
        }
    }

    function bindEvents() {
        const canvas = container.querySelector(`#engCanvas-${config.phase}`);
        const ctx = canvas.getContext('2d');

        // Botões de rodada
        container.querySelectorAll('.eng-round-btn').forEach(btn => {
            btn.onclick = () => {
                roundIdx = Number(btn.getAttribute('data-ridx'));
                resetBotPosition();
                buildUI();
            };
        });

        // Reiniciar fase
        container.querySelector(`#engResetBtn-${config.phase}`).onclick = () => {
            roundIdx = 0;
            completedRounds.clear();
            resetBotPosition();
            buildUI();
        };

        // Controles táteis
        const bLeft = container.querySelector(`#btnLeft-${config.phase}`);
        const bRight = container.querySelector(`#btnRight-${config.phase}`);
        const bJump = container.querySelector(`#btnJump-${config.phase}`);

        bLeft.onmousedown = bLeft.ontouchstart = (e) => { e.preventDefault(); keys.left = true; };
        bLeft.onmouseup = bLeft.onmouseleave = bLeft.ontouchend = () => { keys.left = false; };

        bRight.onmousedown = bRight.ontouchstart = (e) => { e.preventDefault(); keys.right = true; };
        bRight.onmouseup = bRight.onmouseleave = bRight.ontouchend = () => { keys.right = false; };

        bJump.onclick = () => jumpBot();

        // Controles de teclado globais limpos
        if (window._engActiveKeyDown) document.removeEventListener('keydown', window._engActiveKeyDown);
        if (window._engActiveKeyUp) document.removeEventListener('keyup', window._engActiveKeyUp);

        window._engActiveKeyDown = function(e) {
            if (!document.getElementById(`engCanvas-${config.phase}`)) return;
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); keys.left = true; }
            if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); keys.right = true; }
            if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') { e.preventDefault(); jumpBot(); }
        };
        window._engActiveKeyUp = function(e) {
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
            if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
        };

        document.addEventListener('keydown', window._engActiveKeyDown);
        document.addEventListener('keyup', window._engActiveKeyUp);

        // Quiz buttons
        container.querySelectorAll('.eng-quiz-btn').forEach(btn => {
            btn.onclick = () => {
                const chosen = Number(btn.getAttribute('data-opt'));
                const fb = container.querySelector(`#engQuizFb-${config.phase}`);
                const doneRow = container.querySelector(`#engDoneRow-${config.phase}`);
                const retryBtn = container.querySelector(`#btnRetryQuiz-${config.phase}`);
                doneRow.classList.remove('hidden');

                container.querySelectorAll('.eng-quiz-btn').forEach(b => {
                    const num = Number(b.getAttribute('data-opt'));
                    b.className = num === chosen
                        ? "eng-quiz-btn p-3.5 rounded-xl border-2 border-sky-400 bg-sky-950/50 transition-all text-left cursor-pointer"
                        : "eng-quiz-btn p-3.5 rounded-xl border-2 border-slate-700 bg-[#0d1d33] opacity-65 transition-all text-left cursor-pointer";
                });

                if (chosen === config.quiz.correct) {
                    fb.className = "min-h-[24px] text-center text-xs font-bold text-emerald-300";
                    fb.textContent = config.quiz.successMsg;
                    retryBtn.classList.add('hidden');
                    if (window.gameProgress) window.gameProgress.completePhase('ingles', '1em', config.phase);
                } else {
                    fb.className = "min-h-[24px] text-center text-xs font-bold text-amber-300";
                    fb.textContent = config.quiz.retryMsg;
                    retryBtn.classList.remove('hidden');
                }
            };
        });

        container.querySelector(`#btnRetryQuiz-${config.phase}`).onclick = () => {
            container.querySelector(`#engQuizFb-${config.phase}`).textContent = '';
            container.querySelector(`#engDoneRow-${config.phase}`).classList.add('hidden');
            container.querySelectorAll('.eng-quiz-btn').forEach(b => {
                b.className = "eng-quiz-btn p-3.5 rounded-xl border-2 border-slate-700 bg-[#0d1d33] hover:border-sky-400 transition-all text-left cursor-pointer";
            });
        };

        // Loop principal de animação e física
        if (animId) cancelAnimationFrame(animId);

        function loop() {
            const activeCanvas = document.getElementById(`engCanvas-${config.phase}`);
            if (!activeCanvas) return;

            const r = config.rounds[roundIdx];
            const isSolved = completedRounds.has(roundIdx);
            const statusEl = container.querySelector(`#engStatus-${config.phase}`);
            const bannerEl = container.querySelector(`#engPromptBanner-${config.phase}`);

            // Movimento horizontal
            if (keys.left) {
                bot.vx = -4.0;
                bot.facing = -1;
                bot.walkStep += 0.28;
            } else if (keys.right) {
                bot.vx = 4.0;
                bot.facing = 1;
                bot.walkStep += 0.28;
            } else {
                bot.vx = 0;
                bot.walkStep = 0;
            }

            // Física vertical
            bot.vy += 0.56;
            bot.x += bot.vx;
            bot.y += bot.vy;

            if (bot.x < 25) bot.x = 25;
            if (bot.x > 555) bot.x = 555;

            if (bot.y >= groundY) {
                bot.y = groundY;
                bot.vy = 0;
                bot.onGround = true;
            }

            // Colisão com itens flutuantes
            r.items.forEach((item, i) => {
                const ix = 135 + i * 115;
                const iy = i % 2 === 0 ? 105 : 75;
                if (Math.hypot(bot.x - ix, (bot.y - 22) - iy) < 35) {
                    if (bot.carrying !== item.label) {
                        bot.carrying = item.label;
                        spawnParticles(ix, iy, '#38bdf8');
                        statusEl.className = "text-xs font-semibold text-sky-200";
                        statusEl.textContent = `Item "${item.label}" coletado! Leve até ${r.goalTitle} à direita.`;
                    }
                }
            });

            // Colisão com a zona de entrega (Portal/Leitor)
            const goalX = 510;
            const goalY = 148;
            if (bot.carrying && Math.hypot(bot.x - goalX, (bot.y - 22) - goalY) < 48) {
                if (bot.carrying === r.answer) {
                    completedRounds.add(roundIdx);
                    bot.carrying = null;
                    spawnParticles(goalX, goalY, '#34d399');
                    bannerEl.innerHTML = r.solvedHTML;
                    statusEl.className = "text-xs font-bold text-emerald-300";
                    statusEl.textContent = `✓ ${r.successTip}`;

                    // Atualiza aba com check verde
                    const tabBtn = container.querySelector(`.eng-round-btn[data-ridx="${roundIdx}"]`);
                    if (tabBtn) tabBtn.innerHTML = `✅ ${r.tabLabel}`;
                } else {
                    const wrongPicked = bot.carrying;
                    bot.carrying = null;
                    spawnParticles(goalX, goalY, '#fbbf24');
                    statusEl.className = "text-xs font-semibold text-amber-300";
                    statusEl.textContent = `"${wrongPicked}" não encaixa aqui! ${r.hintOnWrong}`;
                }
            }

            // Renderização do cenário
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Estrelas decorativas de fundo
            ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
            for (let s = 0; s < 12; s++) {
                ctx.fillRect((s * 53 + 20) % 560, (s * 29 + 15) % 120, 2, 2);
            }

            // Chão temático
            ctx.fillStyle = '#0f233d';
            ctx.fillRect(0, groundY, canvas.width, 35);
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, groundY);
            ctx.lineTo(canvas.width, groundY);
            ctx.stroke();

            // Zona de Entrega (Portal / Máquina)
            ctx.fillStyle = isSolved ? '#064e3b' : '#132742';
            ctx.strokeStyle = isSolved ? '#34d399' : '#38bdf8';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.roundRect(goalX - 48, goalY - 34, 96, 72, 12);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#f8fafc';
            ctx.font = 'bold 11px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(isSolved ? 'COMPLETO ✓' : r.goalTitle, goalX, goalY - 10);
            ctx.fillStyle = isSolved ? '#6ee7b7' : '#fbbf24';
            ctx.font = 'bold 12px monospace';
            ctx.fillText(isSolved ? r.answer : '[ ??? ]', goalX, goalY + 12);

            // Itens flutuantes nas plataformas
            r.items.forEach((item, i) => {
                if (bot.carrying === item.label) return;
                const ix = 135 + i * 115;
                const floatOffset = Math.sin(Date.now() / 320 + i) * 3;
                const iy = (i % 2 === 0 ? 105 : 75) + floatOffset;

                // Mini plataforma sob o item
                ctx.fillStyle = '#1e3a5f';
                ctx.fillRect(ix - 34, iy + 20, 68, 5);

                // Cápsula do item
                ctx.fillStyle = '#132742';
                ctx.strokeStyle = '#fbbf24';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(ix - 38, iy - 16, 76, 32, 8);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 12px monospace';
                ctx.fillText(item.label, ix, iy + 4);
            });

            // Partículas
            particles.forEach((pt, idx) => {
                pt.x += pt.vx;
                pt.y += pt.vy;
                pt.life--;
                ctx.fillStyle = pt.color;
                ctx.fillRect(pt.x, pt.y, 4, 4);
                if (pt.life <= 0) particles.splice(idx, 1);
            });

            // Desenho do Bonequinho Explorador
            const legSwing = Math.sin(bot.walkStep) * 6;
            const armSwing = Math.cos(bot.walkStep) * 5;

            // Pernas
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(bot.x - 4, bot.y - 12);
            ctx.lineTo(bot.x - 4 - legSwing, bot.y);
            ctx.moveTo(bot.x + 4, bot.y - 12);
            ctx.lineTo(bot.x + 4 + legSwing, bot.y);
            ctx.stroke();

            // Braços
            ctx.strokeStyle = '#7dd3fc';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(bot.x - 9, bot.y - 26);
            ctx.lineTo(bot.x - 13, bot.y - 16 + armSwing);
            ctx.moveTo(bot.x + 9, bot.y - 26);
            ctx.lineTo(bot.x + 13, bot.y - 16 - armSwing);
            ctx.stroke();

            // Tronco
            ctx.fillStyle = '#0284c7';
            ctx.beginPath();
            ctx.roundRect(bot.x - 9, bot.y - 31, 18, 20, 4);
            ctx.fill();

            // Cabeça e Visor
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath();
            ctx.arc(bot.x, bot.y - 41, 10, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            ctx.fillRect(bot.x + (bot.facing * 2) - 2, bot.y - 44, 6, 4);

            // Item carregado acima da cabeça
            if (bot.carrying) {
                ctx.fillStyle = '#0f172a';
                ctx.strokeStyle = '#fbbf24';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(bot.x - 38, bot.y - 78, 76, 22, 6);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#fbbf24';
                ctx.font = 'bold 11px monospace';
                ctx.fillText(bot.carrying, bot.x, bot.y - 63);
            }

            animId = requestAnimationFrame(loop);
        }

        animId = requestAnimationFrame(loop);
    }

    buildUI();
};

// =========================================================================
// BANCO DAS 10 FASES DE LÍNGUA INGLESA (1º EM)
// =========================================================================
window.phasesDatabase['ingles'] = {
    '1em': [
        // FASE 1 (Resposta correta: 2)
        {
            phase: 1,
            title: 'Estratégias de Leitura e Cognatos: O Scanner de Notícias',
            desc: 'Ande e pule com o explorador para coletar o significado real das palavras em inglês e evitar os falsos cognatos.',
            type: 'custom',
            render: function(containerId) {
                window.createEngPlatformGame({
                    containerId,
                    phase: 1,
                    tag: 'READING STRATEGIES',
                    headerTitle: 'O Scanner de Notícias: Cognatos e Falsos Cognatos',
                    themeIcon: '🔍',
                    missionText: 'Pule para pegar a tradução verdadeira da palavra destacada e entregue no SCANNER à direita!',
                    rounds: [
                        {
                            badge: '📰',
                            tabLabel: 'Palavra 1: Parents',
                            promptHTML: 'Manchete: "<span class="text-amber-300 underline">Parents</span> help students."',
                            solvedHTML: '"<span class="text-emerald-300">Parents</span>" = Pais (pai e mãe)!',
                            goalTitle: 'SCANNER',
                            items: [{ label: 'parentes' }, { label: 'pais' }, { label: 'amigos' }],
                            answer: 'pais',
                            initialHint: 'Cuidado: "Parents" é um falso cognato! Pule para pegar o significado real.',
                            successTip: 'Excelente! "Parents" significa pais (pai e mãe), não parentes ("relatives").',
                            hintOnWrong: '"Parents" parece "parentes", mas é falso cognato!'
                        },
                        {
                            badge: '🌍',
                            tabLabel: 'Palavra 2: Actually',
                            promptHTML: 'Manchete: "It is <span class="text-amber-300 underline">actually</span> true."',
                            solvedHTML: '"<span class="text-emerald-300">Actually</span>" = Na verdade!',
                            goalTitle: 'SCANNER',
                            items: [{ label: 'atualmente' }, { label: 'rapidamente' }, { label: 'na verdade' }],
                            answer: 'na verdade',
                            initialHint: 'Pegue a tradução correta de "actually" e leve ao Scanner.',
                            successTip: 'Muito bem! "Actually" significa "na verdade" (atualmente = "currently").',
                            hintOnWrong: '"Actually" NÃO significa atualmente! Tente outra cápsula.'
                        },
                        {
                            badge: '💻',
                            tabLabel: 'Palavra 3: Technology',
                            promptHTML: 'Manchete: "Green <span class="text-amber-300 underline">technology</span> grows."',
                            solvedHTML: '"<span class="text-emerald-300">Technology</span>" = Tecnologia!',
                            goalTitle: 'SCANNER',
                            items: [{ label: 'tecnologia' }, { label: 'geografia' }, { label: 'biologia' }],
                            answer: 'tecnologia',
                            initialHint: 'Esta é um cognato verdadeiro! Colete e valide.',
                            successTip: 'Perfeito! Cognatos verdadeiros têm a mesma raiz e sentido do português.',
                            hintOnWrong: 'Observe as letras de "technology" — ela parece muito com o português!'
                        }
                    ],
                    quiz: {
                        question: 'Usando estratégias de leitura, qual é o sentido correto de "My parents actually love green technology"?',
                        correct: 2,
                        successMsg: '🎉 Perfeito! Você dominou cognatos verdadeiros e falsos cognatos!',
                        retryMsg: 'Lembre-se: "parents" = pais e "actually" = na verdade. Tente novamente!',
                        options: [
                            { title: 'Meus parentes atualmente amam tecnologia verde', desc: 'Confundiu os dois falsos cognatos da frase.' },
                            { title: 'Meus pais na verdade amam tecnologia verde', desc: 'Parents (pais), actually (na verdade), technology (tecnologia).' },
                            { title: 'Meus amigos hoje odeiam computadores', desc: 'Não corresponde ao vocabulário da frase.' }
                        ]
                    }
                });
            }
        },

        // FASE 2 (Resposta correta: 1)
        {
            phase: 2,
            title: 'Textos Multimodais: O Painel Ambiental',
            desc: 'Ande pela floresta digital e colete as frases em inglês que correspondem a cada símbolo ecológico.',
            type: 'custom',
            render: function(containerId) {
                window.createEngPlatformGame({
                    containerId,
                    phase: 2,
                    tag: 'MULTIMODAL TEXTS',
                    headerTitle: 'O Painel Ambiental: Ícones + Frases em Inglês',
                    themeIcon: '🌱',
                    missionText: 'Colete a frase em inglês que combina com o símbolo ecológico da rodada e leve ao PAINEL!',
                    rounds: [
                        {
                            badge: '💧',
                            tabLabel: 'Ícone 1: Água',
                            promptHTML: 'Símbolo 💧 (Torneira fechada): [ ______ ]',
                            solvedHTML: '💧 = <span class="text-emerald-300">Save water</span> (Economize água)',
                            goalTitle: 'PAINEL ECO',
                            items: [{ label: 'Save water' }, { label: 'Burn trash' }, { label: 'Cut trees' }],
                            answer: 'Save water',
                            initialHint: 'Pegue a frase sobre economia de água e leve ao Painel Eco.',
                            successTip: 'Isso aí! Ícones visuais ajudam a deduzir o significado do texto em inglês.',
                            hintOnWrong: 'Procure a palavra "water" (água) nas plataformas!'
                        },
                        {
                            badge: '♻️',
                            tabLabel: 'Ícone 2: Reciclagem',
                            promptHTML: 'Símbolo ♻️ (Coleta seletiva): [ ______ ]',
                            solvedHTML: '♻️ = <span class="text-emerald-300">Recycle plastic</span> (Recicle plástico)',
                            goalTitle: 'PAINEL ECO',
                            items: [{ label: 'Drive cars' }, { label: 'Recycle plastic' }, { label: 'Waste food' }],
                            answer: 'Recycle plastic',
                            initialHint: 'Pule para pegar a campanha de reciclagem!',
                            successTip: 'Ótimo! "Recycle plastic" é um cognato transparente ligado ao ícone ♻️.',
                            hintOnWrong: 'Olhe o símbolo ♻️ e procure a palavra parecida com "reciclar".'
                        }
                    ],
                    quiz: {
                        question: 'Por que infográficos e campanhas combinam ícones visuais com frases curtas como "Save water"?',
                        correct: 1,
                        successMsg: '🎉 Correto! Textos multimodais unem imagem e texto para facilitar a leitura.',
                        retryMsg: 'Pense em como o desenho da gota 💧 ajudou a identificar "Save water".',
                        options: [
                            { title: 'Para unir imagem e texto e facilitar a compreensão rápida', desc: 'A linguagem visual reforça o significado das palavras em inglês.' },
                            { title: 'Apenas para ocupar espaço vazio na página', desc: 'Os ícones têm função comunicativa essencial.' },
                            { title: 'Porque não existem substantivos em inglês', desc: '"Water" e "plastic" são substantivos.' }
                        ]
                    }
                });
            }
        },

        // FASE 3 (Resposta correta: 3)
        {
            phase: 3,
            title: 'Verbo To Be e Identidade: O Passaporte de Intercâmbio',
            desc: 'Ande e pule com o bonequinho para pegar o carimbo certo (am, is, are) e validar o passaporte no leitor.',
            type: 'custom',
            render: function(containerId) {
                window.createEngPlatformGame({
                    containerId,
                    phase: 3,
                    tag: 'VERB TO BE',
                    headerTitle: 'Terminal de Embarque: Carimbe o Passaporte',
                    themeIcon: '🛂',
                    missionText: 'Pule para pegar o carimbo verbal certo (am, is ou are) e entregue no LEITOR à direita!',
                    rounds: [
                        {
                            badge: '🇧🇷',
                            tabLabel: 'Pronome: I',
                            promptHTML: 'Passaporte: "<span class="text-sky-300">I</span> [ ___ ] from Brazil."',
                            solvedHTML: '"<span class="text-emerald-300">I am from Brazil.</span>"',
                            goalTitle: 'LEITOR',
                            items: [{ label: 'am' }, { label: 'is' }, { label: 'are' }],
                            answer: 'am',
                            initialHint: 'Com o pronome "I" (Eu), qual carimbo usamos?',
                            successTip: 'Perfeito! Com "I" sempre usamos "am".',
                            hintOnWrong: 'Com "I" (Eu), o verbo To Be exclusivo é "am"!'
                        },
                        {
                            badge: '🇨🇦',
                            tabLabel: 'Pronome: She',
                            promptHTML: 'Passaporte: "<span class="text-sky-300">She</span> [ ___ ] from Canada."',
                            solvedHTML: '"<span class="text-emerald-300">She is from Canada.</span>"',
                            goalTitle: 'LEITOR',
                            items: [{ label: 'am' }, { label: 'is' }, { label: 'are' }],
                            answer: 'is',
                            initialHint: 'Para "She" (Ela - singular), pegue o carimbo correto!',
                            successTip: 'Muito bem! "He / She / It" (singular) usam "is".',
                            hintOnWrong: '"She" é singular! Pegue o carimbo "is".'
                        },
                        {
                            badge: '🇿🇦',
                            tabLabel: 'Pronome: They',
                            promptHTML: 'Passaporte: "<span class="text-sky-300">They</span> [ ___ ] from South Africa."',
                            solvedHTML: '"<span class="text-emerald-300">They are from South Africa.</span>"',
                            goalTitle: 'LEITOR',
                            items: [{ label: 'am' }, { label: 'is' }, { label: 'are' }],
                            answer: 'are',
                            initialHint: 'Para "They" (Eles/Elas - plural), pegue o carimbo!',
                            successTip: 'Show! "We / You / They" (plural) usam "are".',
                            hintOnWrong: '"They" está no plural! Use o carimbo "are".'
                        }
                    ],
                    quiz: {
                        question: 'Qual combinação completa corretamente: "She ___ from Canada and they ___ from South Africa"?',
                        correct: 3,
                        successMsg: '🎉 Excelente! She is (singular) e They are (plural).',
                        retryMsg: 'Relembre: She = singular (is) e They = plural (are).',
                        options: [
                            { title: 'am / is', desc: '"am" é usado apenas com o pronome "I".' },
                            { title: 'are / am', desc: 'As formas verbais estão trocadas.' },
                            { title: 'is / are', desc: '"She is" (ela é) e "They are" (eles são).' }
                        ]
                    }
                });
            }
        },

        // FASE 4 (Resposta correta: 2)
        {
            phase: 4,
            title: 'Simple Present e Rotina: O Relógio do Dia',
            desc: 'Colete a forma verbal correta do Simple Present para completar as rotinas no relógio.',
            type: 'custom',
            render: function(containerId) {
                window.createEngPlatformGame({
                    containerId,
                    phase: 4,
                    tag: 'SIMPLE PRESENT',
                    headerTitle: 'O Relógio do Dia: Rotina e 3ª Pessoa (-s / -es)',
                    themeIcon: '⏰',
                    missionText: 'Observe o sujeito da frase ("I" ou "She"), pegue o verbo flexionado certo e leve ao RELÓGIO!',
                    rounds: [
                        {
                            badge: '🌅',
                            tabLabel: '07:00 (I)',
                            promptHTML: 'Rotina: "<span class="text-sky-300">I</span> [ _____ ] at 7 o’clock."',
                            solvedHTML: '"<span class="text-emerald-300">I wake up at 7 o’clock.</span>"',
                            goalTitle: 'RELÓGIO',
                            items: [{ label: 'wake up' }, { label: 'wakes up' }, { label: 'waking' }],
                            answer: 'wake up',
                            initialHint: 'Com "I", o verbo fica na forma normal sem -s!',
                            successTip: 'Isso mesmo! Com I / You / We / They não adicionamos -s.',
                            hintOnWrong: 'Com "I" não colocamos -s no final do verbo.'
                        },
                        {
                            badge: '🚌',
                            tabLabel: '13:00 (She)',
                            promptHTML: 'Rotina: "<span class="text-amber-300">She</span> [ _____ ] to school."',
                            solvedHTML: '"<span class="text-emerald-300">She goes to school.</span>" (+es)',
                            goalTitle: 'RELÓGIO',
                            items: [{ label: 'go' }, { label: 'goes' }, { label: 'going' }],
                            answer: 'goes',
                            initialHint: 'Atenção: "She" é 3ª pessoa! Verbos terminados em -o ganham -es.',
                            successTip: 'Perfeito! Na 3ª pessoa (He/She/It), "go" vira "goes".',
                            hintOnWrong: 'Com "She" (ela), precisamos flexionar o verbo "go" com -es!'
                        }
                    ],
                    quiz: {
                        question: 'Quando mudamos o sujeito de "I" para "She" (3ª pessoa do singular), como fica "She ___ to school"?',
                        correct: 2,
                        successMsg: '🎉 Correto! Verbos terminados em -o recebem "-es" na 3ª pessoa (goes).',
                        retryMsg: 'Lembre-se da regra da 3ª pessoa do singular (He/She/It): go → goes.',
                        options: [
                            { title: 'She go to school', desc: 'Faltou flexionar o verbo para "She".' },
                            { title: 'She goes to school', desc: 'Na 3ª pessoa do singular, "go" recebe "-es".' },
                            { title: 'She going to school', desc: '-ing indica ação contínua, não rotina no Simple Present.' }
                        ]
                    }
                });
            }
        },

        // FASE 5 (Resposta correta: 3)
        {
            phase: 5,
            title: 'Present Continuous: A Câmera ao Vivo da Praça',
            desc: 'Capture as ações acontecendo agora mesmo usando a estrutura [am/is/are + verbo com -ing].',
            type: 'custom',
            render: function(containerId) {
                window.createEngPlatformGame({
                    containerId,
                    phase: 5,
                    tag: 'PRESENT CONTINUOUS',
                    headerTitle: 'Câmera ao Vivo: O Que Está Acontecendo Agora?',
                    themeIcon: '📹',
                    missionText: 'Colete a ação com -ing que está acontecendo ao vivo e leve para a CÂMERA!',
                    rounds: [
                        {
                            badge: '🏃‍♂️',
                            tabLabel: 'Ao Vivo 1',
                            promptHTML: 'Cena 🏃‍♂️: "He <span class="text-sky-300">is</span> [ _______ ] now."',
                            solvedHTML: '"<span class="text-emerald-300">He is running now.</span>"',
                            goalTitle: 'CÂMERA TV',
                            items: [{ label: 'run' }, { label: 'running' }, { label: 'ran' }],
                            answer: 'running',
                            initialHint: 'Ação acontecendo AGORA precisa do verbo com -ing!',
                            successTip: 'Boa! "He is running" = Ele está correndo agora.',
                            hintOnWrong: 'No Present Continuous, o verbo principal termina em -ing!'
                        },
                        {
                            badge: '📖',
                            tabLabel: 'Ao Vivo 2',
                            promptHTML: 'Cena 📖: "They <span class="text-sky-300">are</span> [ _______ ] books."',
                            solvedHTML: '"<span class="text-emerald-300">They are reading books.</span>"',
                            goalTitle: 'CÂMERA TV',
                            items: [{ label: 'reading' }, { label: 'reads' }, { label: 'readed' }],
                            answer: 'reading',
                            initialHint: 'Pegue o verbo com -ing para completar "They are ___".',
                            successTip: 'Excelente! Sujeito + am/is/are + verbo com -ing.',
                            hintOnWrong: 'Procure a palavra terminada em -ing!'
                        }
                    ],
                    quiz: {
                        question: 'Como escrevemos no Present Continuous que "Eles estão lendo livros agora"?',
                        correct: 3,
                        successMsg: '🎉 Perfeito! They (sujeito) + are (to be) + reading (verbo + ing).',
                        retryMsg: 'Confira se o verbo auxiliar "are" e o sufixo "-ing" estão presentes.',
                        options: [
                            { title: 'They is reading books now', desc: 'Para "They" (plural), usamos "are", não "is".' },
                            { title: 'They reading books now', desc: 'Faltou o verbo auxiliar "are".' },
                            { title: 'They are reading books now', desc: 'Estrutura completa do Present Continuous.' }
                        ]
                    }
                });
            }
        },

        // FASE 6 (Resposta correta: 1)
        {
            phase: 6,
            title: 'Modo Imperativo e Direções: O Guia da Cidade',
            desc: 'Ajude o turista a encontrar o caminho correto coletando os comandos de direção em inglês.',
            type: 'custom',
            render: function(containerId) {
                window.createEngPlatformGame({
                    containerId,
                    phase: 6,
                    tag: 'IMPERATIVE & DIRECTIONS',
                    headerTitle: 'O Guia da Cidade: Comandos de Direção',
                    themeIcon: '🧭',
                    missionText: 'Leia a seta de direção desejada, pegue o comando em inglês certo e entregue no GPS!',
                    rounds: [
                        {
                            badge: '⬆️',
                            tabLabel: 'Seta: Seguir Reto',
                            promptHTML: 'Direção ⬆️ (Seguir em frente): [ ___________ ]',
                            solvedHTML: '⬆️ = <span class="text-emerald-300">Go straight</span> (Siga em frente)',
                            goalTitle: 'GPS CIDADE',
                            items: [{ label: 'Go straight' }, { label: 'Turn left' }, { label: 'Stop now' }],
                            answer: 'Go straight',
                            initialHint: 'Qual comando significa "seguir em frente / reto"?',
                            successTip: 'Perfeito! "Go straight" indica seguir em frente.',
                            hintOnWrong: '"Straight" significa reto / em frente!'
                        },
                        {
                            badge: '➡️',
                            tabLabel: 'Seta: Direita',
                            promptHTML: 'Direção ➡️ (Virar à direita): [ ___________ ]',
                            solvedHTML: '➡️ = <span class="text-emerald-300">Turn right</span> (Vire à direita)',
                            goalTitle: 'GPS CIDADE',
                            items: [{ label: 'Turn left' }, { label: 'Turn right' }, { label: 'Go back' }],
                            answer: 'Turn right',
                            initialHint: 'Pegue o comando para virar à direita (➡️)!',
                            successTip: 'Muito bem! "Left" = esquerda e "Right" = direita.',
                            hintOnWrong: 'Cuidado para não confundir "left" (esquerda) com "right" (direita)!'
                        }
                    ],
                    quiz: {
                        question: 'Se um turista pergunta como chegar à biblioteca e você diz "Go straight and turn right", o que ele deve fazer?',
                        correct: 1,
                        successMsg: '🎉 Exato! Usamos o modo imperativo (Go, Turn) para orientar direções.',
                        retryMsg: 'Relembre: "Go straight" = seguir reto e "Turn right" = virar à direita.',
                        options: [
                            { title: 'Seguir em frente e virar à direita', desc: '"Go straight" (reto) + "Turn right" (direita).' },
                            { title: 'Voltar para trás e virar à esquerda', desc: 'Os sentidos estão invertidos.' },
                            { title: 'Parar no mesmo lugar', desc: 'Parar seria "Stop".' }
                        ]
                    }
                });
            }
        },

        // FASE 7 (Resposta correta: 3)
        {
            phase: 7,
            title: 'Verbos Modais (Can, Must, Should): O Protocolo da Base',
            desc: 'Colete o verbo modal adequado para cada regra de habilidade, recomendação ou obrigação.',
            type: 'custom',
            render: function(containerId) {
                window.createEngPlatformGame({
                    containerId,
                    phase: 7,
                    tag: 'MODAL VERBS',
                    headerTitle: 'Protocolo da Base: Can, Should e Must',
                    themeIcon: '🛡️',
                    missionText: 'Escolha entre habilidade (can), conselho (should) e obrigação (must) e entregue no PAINEL!',
                    rounds: [
                        {
                            badge: '💡',
                            tabLabel: 'Conselho (Should)',
                            promptHTML: 'Dica ecológica: "You [ ______ ] save water."',
                            solvedHTML: '"<span class="text-emerald-300">You should save water.</span>" (Você deveria)',
                            goalTitle: 'PAINEL BASE',
                            items: [{ label: 'can' }, { label: 'should' }, { label: 'must' }],
                            answer: 'should',
                            initialHint: 'Para dar um bom conselho ou recomendação, usamos "should".',
                            successTip: 'Isso! "Should" expressa recomendação / conselho.',
                            hintOnWrong: 'Procure o modal de conselho/recomendação ("should")!'
                        },
                        {
                            badge: '⚠️',
                            tabLabel: 'Obrigação (Must)',
                            promptHTML: 'Regra rígida: "You [ ______ ] wear a helmet."',
                            solvedHTML: '"<span class="text-emerald-300">You must wear a helmet.</span>" (Você deve)',
                            goalTitle: 'PAINEL BASE',
                            items: [{ label: 'can' }, { label: 'should' }, { label: 'must' }],
                            answer: 'must',
                            initialHint: 'Em área de risco, usar capacete é OBRIGAÇÃO ("must")!',
                            successTip: 'Perfeito! "Must" indica obrigação e dever essencial.',
                            hintOnWrong: 'Quando é regra obrigatória de segurança, usamos "must"!'
                        }
                    ],
                    quiz: {
                        question: 'Qual verbo modal expressa uma regra obrigatória de segurança ("Você DEVE usar capacete")?',
                        correct: 3,
                        successMsg: '🎉 Muito bem! Must expressa obrigação e segurança.',
                        retryMsg: 'Relembre: CAN = habilidade, SHOULD = conselho, MUST = obrigação.',
                        options: [
                            { title: 'Can (You can wear a helmet)', desc: '"Can" indica apenas possibilidade ou capacidade.' },
                            { title: 'Should (You should wear a helmet)', desc: '"Should" é apenas uma sugestão leve.' },
                            { title: 'Must (You must wear a helmet)', desc: '"Must" indica dever obrigatório.' }
                        ]
                    }
                });
            }
        },

        // FASE 8 (Resposta correta: 1)
        {
            phase: 8,
            title: 'Simple Past: A Máquina do Tempo das Invenções',
            desc: 'Viaje pelo passado e colete os verbos regulares (-ed) e irregulares para destravar as invenções históricas.',
            type: 'custom',
            render: function(containerId) {
                window.createEngPlatformGame({
                    containerId,
                    phase: 8,
                    tag: 'SIMPLE PAST',
                    headerTitle: 'A Máquina do Tempo: Regulares e Irregulares',
                    themeIcon: '⏳',
                    missionText: 'Pegue o verbo no passado (Simple Past) que completa o fato histórico e ative a MÁQUINA!',
                    rounds: [
                        {
                            badge: '☎️',
                            tabLabel: '1876 (Regular)',
                            promptHTML: '1876: "Bell [ _________ ] the telephone."',
                            solvedHTML: '"<span class="text-emerald-300">Bell invented the telephone.</span>"',
                            goalTitle: 'MÁQUINA 1876',
                            items: [{ label: 'invented' }, { label: 'inventing' }, { label: 'invents' }],
                            answer: 'invented',
                            initialHint: '"Invent" é verbo regular: no passado recebe -ed!',
                            successTip: 'Boa! Verbos regulares ganham -ed no passado (invented).',
                            hintOnWrong: 'Procure o verbo terminado em -ed!'
                        },
                        {
                            badge: '🚀',
                            tabLabel: '1969 (Irregular)',
                            promptHTML: '1969: "Astronauts [ _____ ] to the Moon."',
                            solvedHTML: '"<span class="text-emerald-300">Astronauts went to the Moon.</span>"',
                            goalTitle: 'MÁQUINA 1969',
                            items: [{ label: 'goed' }, { label: 'went' }, { label: 'going' }],
                            answer: 'went',
                            initialHint: '"Go" é irregular! Seu passado NÃO tem -ed.',
                            successTip: 'Perfeito! O passado irregular de "go" é "went".',
                            hintOnWrong: 'Não existe "goed"! O passado de "go" é "went".'
                        }
                    ],
                    quiz: {
                        question: 'Qual alternativa mostra corretamente o passado de um verbo regular e de um verbo irregular?',
                        correct: 1,
                        successMsg: '🎉 Perfeito! Regulares ganham -ed (invented) e irregulares têm forma própria (went).',
                        retryMsg: 'Lembre-se: "go" é irregular (went) e "invent" é regular (invented).',
                        options: [
                            { title: 'invented (regular) e went (irregular)', desc: '"invent" recebe -ed; "go" muda para "went".' },
                            { title: 'goed (regular) e invent (irregular)', desc: '"go" é irregular (seu passado é "went").' },
                            { title: 'inventing e going', desc: 'Terminação -ing indica ação contínua, não passado.' }
                        ]
                    }
                });
            }
        },

        // FASE 9 (Resposta correta: 2)
        {
            phase: 9,
            title: 'Comparativos e Superlativos: O Laboratório de Recordes',
            desc: 'Colete os graus dos adjetivos (faster than vs. the fastest) para classificar os veículos na pista.',
            type: 'custom',
            render: function(containerId) {
                window.createEngPlatformGame({
                    containerId,
                    phase: 9,
                    tag: 'COMPARATIVES & SUPERLATIVES',
                    headerTitle: 'Pista de Recordes: faster than vs. the fastest',
                    themeIcon: '🏎️',
                    missionText: 'Colete a expressão de comparação ou superlativo correta e entregue no PÓDIO!',
                    rounds: [
                        {
                            badge: '🚗',
                            tabLabel: 'Comparar 2',
                            promptHTML: '2 veículos: "A car is [ ___________ ] a bike."',
                            solvedHTML: '"<span class="text-emerald-300">A car is faster than a bike.</span>"',
                            goalTitle: 'PÓDIO',
                            items: [{ label: 'faster than' }, { label: 'the fastest' }, { label: 'fast' }],
                            answer: 'faster than',
                            initialHint: 'Comparando 2 itens (carro x bicicleta), usamos -er + than!',
                            successTip: 'Isso! "Faster than" = mais rápido que.',
                            hintOnWrong: 'Para comparar 2 coisas, usamos "faster than"!'
                        },
                        {
                            badge: '🚄',
                            tabLabel: 'Recorde Geral',
                            promptHTML: 'Recorde de todos: "The bullet train is [ ___________ ]."',
                            solvedHTML: '"<span class="text-emerald-300">The bullet train is the fastest.</span>"',
                            goalTitle: 'PÓDIO',
                            items: [{ label: 'faster than' }, { label: 'the fastest' }, { label: 'slower' }],
                            answer: 'the fastest',
                            initialHint: 'Para o recorde máximo de todos, usamos "the + -est"!',
                            successTip: 'Excelente! "The fastest" = o mais rápido de todos.',
                            hintOnWrong: 'Sem um segundo item para comparar, usamos o superlativo "the fastest"!'
                        }
                    ],
                    quiz: {
                        question: 'Como dizemos em inglês que o trem-bala é "o mais rápido" de todos os veículos?',
                        correct: 2,
                        successMsg: '🎉 Excelente! "The fastest" indica o topo absoluto do grupo.',
                        retryMsg: 'Use "the + adjetivo + -est" para formar o superlativo (the fastest).',
                        options: [
                            { title: 'The bullet train is faster than', desc: '"faster than" exige um segundo elemento na frase.' },
                            { title: 'The bullet train is the fastest', desc: 'Superlativo: "the + adjetivo + -est".' },
                            { title: 'The bullet train is fast', desc: '"fast" é apenas o grau normal, sem superlativo.' }
                        ]
                    }
                });
            }
        },

        // FASE 10 (Resposta correta: 2)
        {
            phase: 10,
            title: 'Conectores Lógicos (Linking Words): A Ponte de Ideias',
            desc: 'Colete a viga conectora certa (and, but, because, so) para unir as duas metades da frase e fechar a ponte.',
            type: 'custom',
            render: function(containerId) {
                window.createEngPlatformGame({
                    containerId,
                    phase: 10,
                    tag: 'LINKING WORDS',
                    headerTitle: 'A Ponte de Ideias: and, but, because, so',
                    themeIcon: '🌉',
                    missionText: 'Leia as duas partes da frase, pegue o conector lógico correto e feche a PONTE!',
                    rounds: [
                        {
                            badge: '➕',
                            tabLabel: 'Soma (and)',
                            promptHTML: '"I study English [ _____ ] I practice daily."',
                            solvedHTML: '"I study English <span class="text-emerald-300">and</span> I practice daily."',
                            goalTitle: 'PONTE',
                            items: [{ label: 'and' }, { label: 'but' }, { label: 'because' }],
                            answer: 'and',
                            initialHint: 'As duas ideias se somam! Pegue o conector de adição ("e").',
                            successTip: 'Perfeito! "And" soma duas ideias afirmativas.',
                            hintOnWrong: 'Aqui queremos somar ideias: use "and" (e)!'
                        },
                        {
                            badge: '⚡',
                            tabLabel: 'Oposição (but)',
                            promptHTML: '"I like coffee, [ _____ ] I prefer tea."',
                            solvedHTML: '"I like coffee, <span class="text-emerald-300">but</span> I prefer tea."',
                            goalTitle: 'PONTE',
                            items: [{ label: 'because' }, { label: 'but' }, { label: 'so' }],
                            answer: 'but',
                            initialHint: 'Gosta de café, MAS prefere chá (ideias opostas)!',
                            successTip: 'Excelente! "But" (mas) conecta ideias contrastantes.',
                            hintOnWrong: 'Quando há contraste ou oposição, usamos "but" (mas)!'
                        },
                        {
                            badge: '💡',
                            tabLabel: 'Motivo (because)',
                            promptHTML: '"She is happy [ _________ ] she passed."',
                            solvedHTML: '"She is happy <span class="text-emerald-300">because</span> she passed."',
                            goalTitle: 'PONTE',
                            items: [{ label: 'because' }, { label: 'but' }, { label: 'and' }],
                            answer: 'because',
                            initialHint: 'Ela está feliz PORQUE passou na prova (motivo/causa)!',
                            successTip: 'Sensacional! "Because" (porque) explica a causa.',
                            hintOnWrong: 'Para explicar o motivo/causa, usamos "because"!'
                        }
                    ],
                    quiz: {
                        question: 'Qual conector completa corretamente a ideia de contraste: "I like coffee, ___ I prefer tea"?',
                        correct: 2,
                        successMsg: '🎉 Parabéns! Você completou todas as 10 fases de Língua Inglesa!',
                        retryMsg: 'Lembre-se: para ligar ideias opostas (café x chá), usamos "but" (mas).',
                        options: [
                            { title: 'because (porque)', desc: '"because" explica uma causa, não uma oposição.' },
                            { title: 'but (mas)', desc: '"but" liga ideias opostas ou contrastantes.' },
                            { title: 'so (então)', desc: '"so" indica consequência lógica.' }
                        ]
                    }
                });
            }
        }
    ],
    '2em': [],
    '3em': []
};

// =========================================================================
// GATILHO AUTOMÁTICO DE RENDERIZAÇÃO DAS 10 FASES DE LÍNGUA INGLESA
// =========================================================================
(function autoAttachEnglishPhase() {
    const checkAndRenderEnglish = () => {
        const gameModal = document.getElementById('gameSimModal');
        const playground = document.getElementById('gamePlayground');

        if (!gameModal || gameModal.classList.contains('hidden') || !playground) return;

        const phaseTitle = document.getElementById('gameModalTitle')?.textContent || '';
        const phases = window.phasesDatabase?.['ingles']?.['1em'];
        if (!phases) return;

        const matchers = [
            { idx: 0, keys: ['Cognato', 'Scanner'] },
            { idx: 1, keys: ['Multimod', 'Infográfico', 'Ambiental'] },
            { idx: 2, keys: ['To Be', 'Passaporte'] },
            { idx: 3, keys: ['Simple Present', 'Relógio'] },
            { idx: 4, keys: ['Present Continuous', 'Praça', 'Câmera'] },
            { idx: 5, keys: ['Imperativo', 'Direções', 'Cidade'] },
            { idx: 6, keys: ['Moda', 'Protocolo'] },
            { idx: 7, keys: ['Simple Past', 'Máquina do Tempo'] },
            { idx: 8, keys: ['Comparativo', 'Superlativo', 'Recordes'] },
            { idx: 9, keys: ['Conector', 'Linking', 'Ponte'] }
        ];

        for (const m of matchers) {
            if (m.keys.some(k => phaseTitle.includes(k))) {
                const phaseNum = m.idx + 1;
                if (!playground.querySelector(`#engCanvas-${phaseNum}`)) {
                    phases[m.idx].render('gamePlayground');
                }
                break;
            }
        }
    };

    const observer = new MutationObserver(checkAndRenderEnglish);

    if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            observer.observe(document.body, { childList: true, subtree: true, attributes: true });
        });
    }
})();