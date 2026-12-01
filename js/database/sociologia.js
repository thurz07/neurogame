// SOCIOLOGIA - 1º ANO ENSINO MÉDIO (Currículo de Pernambuco / BNCC)
// Banco completo de 10 fases lúdicas de plataforma com personagem explorador (TEA-friendly)
window.phasesDatabase = window.phasesDatabase || {};

// =========================================================================
// MOTOR DE JOGO DE PLATAFORMA COMPARTILHADO PARA AS 10 FASES DE SOCIOLOGIA
// =========================================================================
window.createSocPlatformGame = function(config) {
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
            <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#1a0f2e] text-slate-100 flex flex-col gap-4 select-none border border-purple-900/50">
                <!-- Cabeçalho -->
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-purple-900/40 pb-3">
                    <div>
                        <span class="text-[11px] font-bold text-purple-300 uppercase tracking-widest block">SOCIOLOGIA • FASE ${config.phase} • ${config.tag}</span>
                        <h2 class="text-base sm:text-lg font-extrabold text-slate-50">${config.headerTitle}</h2>
                    </div>
                    <button type="button" id="socResetBtn-${config.phase}" class="px-3 py-1.5 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-700 text-xs font-bold text-purple-200 cursor-pointer flex items-center gap-1.5">
                        <i class="fa-solid fa-rotate-left"></i> Reiniciar Fase
                    </button>
                </div>

                <!-- Guia Lúdico -->
                <div class="bg-[#120a20] border border-purple-400/35 rounded-xl p-3 flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/50 flex items-center justify-center text-purple-300 shrink-0 text-lg">
                        ${config.themeIcon}
                    </div>
                    <div class="text-xs leading-relaxed text-slate-200">
                        <strong class="text-purple-300 block mb-0.5">MISSÃO DO SOCIÓLOGO (SETAS ← ↑ → OU BOTÕES):</strong>
                        ${config.missionText}
                    </div>
                </div>

                <!-- Arena Interativa de Plataforma -->
                <div class="bg-[#0f071a] border-2 border-[#431e73] rounded-2xl p-4 flex flex-col gap-3">
                    <!-- Seletor de Missões / Rodadas -->
                    <div class="flex flex-wrap items-center justify-between gap-2 bg-[#1a0f2e] p-3 rounded-xl border border-purple-900/40">
                        <div class="flex flex-wrap gap-1.5" id="socRoundTabs-${config.phase}">
                            ${config.rounds.map((item, idx) => `
                                <button type="button" data-ridx="${idx}"
                                        class="soc-round-btn px-3 py-1.5 rounded-xl border ${idx === roundIdx ? 'border-purple-400 bg-purple-500/20 text-purple-200' : 'border-slate-800 bg-slate-900 text-slate-400'} font-extrabold text-xs cursor-pointer">
                                    ${completedRounds.has(idx) ? '✅' : item.badge} ${item.tabLabel}
                                </button>
                            `).join('')}
                        </div>
                        <div id="socPromptBanner-${config.phase}" class="text-xs sm:text-sm font-mono font-extrabold text-white">
                            ${r.promptHTML}
                        </div>
                    </div>

                    <!-- Canvas do Jogo -->
                    <canvas id="socCanvas-${config.phase}" width="580" height="225" class="w-full h-56 rounded-xl bg-[#090412] border border-purple-950"></canvas>

                    <!-- Controles Táteis + Feedback em Tempo Real -->
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex gap-2">
                            <button type="button" id="btnLeft-${config.phase}"
                                    class="px-4 py-2.5 rounded-xl bg-purple-950 active:bg-purple-500 active:text-slate-950 border border-purple-700 text-xs font-extrabold cursor-pointer">⬅️ Andar</button>
                            <button type="button" id="btnJump-${config.phase}"
                                    class="px-4 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 text-xs font-extrabold cursor-pointer">⬆️ Pular</button>
                            <button type="button" id="btnRight-${config.phase}"
                                    class="px-4 py-2.5 rounded-xl bg-purple-950 active:bg-purple-500 active:text-slate-950 border border-purple-700 text-xs font-extrabold cursor-pointer">➡️ Andar</button>
                        </div>
                        <div id="socStatus-${config.phase}" class="text-xs font-semibold text-purple-200">
                            ${r.initialHint}
                        </div>
                    </div>
                </div>

                <!-- Desafio Final de Fixação -->
                <div class="bg-[#0f071a] p-4 rounded-2xl border border-purple-950 space-y-3">
                    <div class="text-center">
                        <span class="text-[10px] font-bold uppercase tracking-widest text-amber-300 block mb-1">DESAFIO FINAL DA FASE ${config.phase}</span>
                        <h3 class="text-sm font-bold text-slate-100">${config.quiz.question}</h3>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        ${config.quiz.options.map((opt, idx) => `
                            <button type="button" data-opt="${idx + 1}" id="socOpt-${config.phase}-${idx + 1}"
                                    class="soc-quiz-btn p-3.5 rounded-xl border-2 border-slate-800 bg-[#1a0f2e] hover:border-purple-400 transition-all text-left cursor-pointer">
                                <span class="text-xs font-bold text-purple-300 block mb-0.5">${opt.title}</span>
                                <span class="text-[11px] text-slate-300">${opt.desc}</span>
                            </button>
                        `).join('')}
                    </div>

                    <div class="flex flex-col items-center gap-2">
                        <div id="socQuizFb-${config.phase}" class="min-h-[24px] text-center text-xs font-semibold"></div>
                        <div id="socDoneRow-${config.phase}" class="flex items-center gap-3 hidden">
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
        const canvas = container.querySelector(`#socCanvas-${config.phase}`);
        const ctx = canvas.getContext('2d');

        container.querySelectorAll('.soc-round-btn').forEach(btn => {
            btn.onclick = () => {
                roundIdx = Number(btn.getAttribute('data-ridx'));
                resetBotPosition();
                buildUI();
            };
        });

        container.querySelector(`#socResetBtn-${config.phase}`).onclick = () => {
            roundIdx = 0;
            completedRounds.clear();
            resetBotPosition();
            buildUI();
        };

        const bLeft = container.querySelector(`#btnLeft-${config.phase}`);
        const bRight = container.querySelector(`#btnRight-${config.phase}`);
        const bJump = container.querySelector(`#btnJump-${config.phase}`);

        bLeft.onmousedown = bLeft.ontouchstart = (e) => { e.preventDefault(); keys.left = true; };
        bLeft.onmouseup = bLeft.onmouseleave = bLeft.ontouchend = () => { keys.left = false; };

        bRight.onmousedown = bRight.ontouchstart = (e) => { e.preventDefault(); keys.right = true; };
        bRight.onmouseup = bRight.onmouseleave = bRight.ontouchend = () => { keys.right = false; };

        bJump.onclick = () => jumpBot();

        if (window._socActiveKeyDown) document.removeEventListener('keydown', window._socActiveKeyDown);
        if (window._socActiveKeyUp) document.removeEventListener('keyup', window._socActiveKeyUp);

        window._socActiveKeyDown = function(e) {
            if (!document.getElementById(`socCanvas-${config.phase}`)) return;
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); keys.left = true; }
            if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); keys.right = true; }
            if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') { e.preventDefault(); jumpBot(); }
        };
        window._socActiveKeyUp = function(e) {
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
            if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
        };

        document.addEventListener('keydown', window._socActiveKeyDown);
        document.addEventListener('keyup', window._socActiveKeyUp);

        container.querySelectorAll('.soc-quiz-btn').forEach(btn => {
            btn.onclick = () => {
                const chosen = Number(btn.getAttribute('data-opt'));
                const fb = container.querySelector(`#socQuizFb-${config.phase}`);
                const doneRow = container.querySelector(`#socDoneRow-${config.phase}`);
                const retryBtn = container.querySelector(`#btnRetryQuiz-${config.phase}`);
                doneRow.classList.remove('hidden');

                container.querySelectorAll('.soc-quiz-btn').forEach(b => {
                    const num = Number(b.getAttribute('data-opt'));
                    b.className = num === chosen
                        ? "soc-quiz-btn p-3.5 rounded-xl border-2 border-purple-400 bg-purple-950/50 transition-all text-left cursor-pointer"
                        : "soc-quiz-btn p-3.5 rounded-xl border-2 border-slate-800 bg-[#1a0f2e] opacity-65 transition-all text-left cursor-pointer";
                });

                if (chosen === config.quiz.correct) {
                    fb.className = "min-h-[24px] text-center text-xs font-bold text-emerald-300";
                    fb.textContent = config.quiz.successMsg;
                    retryBtn.classList.add('hidden');
                    if (window.gameProgress) window.gameProgress.completePhase('sociologia', '1em', config.phase);
                } else {
                    fb.className = "min-h-[24px] text-center text-xs font-bold text-amber-300";
                    fb.textContent = config.quiz.retryMsg;
                    retryBtn.classList.remove('hidden');
                }
            };
        });

        container.querySelector(`#btnRetryQuiz-${config.phase}`).onclick = () => {
            container.querySelector(`#socQuizFb-${config.phase}`).textContent = '';
            container.querySelector(`#socDoneRow-${config.phase}`).classList.add('hidden');
            container.querySelectorAll('.soc-quiz-btn').forEach(b => {
                b.className = "soc-quiz-btn p-3.5 rounded-xl border-2 border-slate-800 bg-[#1a0f2e] hover:border-purple-400 transition-all text-left cursor-pointer";
            });
        };

        if (animId) cancelAnimationFrame(animId);

        function loop() {
            const activeCanvas = document.getElementById(`socCanvas-${config.phase}`);
            if (!activeCanvas) return;

            const r = config.rounds[roundIdx];
            const isSolved = completedRounds.has(roundIdx);
            const statusEl = container.querySelector(`#socStatus-${config.phase}`);
            const bannerEl = container.querySelector(`#socPromptBanner-${config.phase}`);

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

            r.items.forEach((item, i) => {
                const ix = 135 + i * 115;
                const iy = i % 2 === 0 ? 105 : 75;
                if (Math.hypot(bot.x - ix, (bot.y - 22) - iy) < 35) {
                    if (bot.carrying !== item.label) {
                        bot.carrying = item.label;
                        spawnParticles(ix, iy, '#c084fc');
                        statusEl.className = "text-xs font-semibold text-purple-200";
                        statusEl.textContent = `Conceito "${item.label}" coletado! Leve até ${r.goalTitle} à direita.`;
                    }
                }
            });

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

                    const tabBtn = container.querySelector(`.soc-round-btn[data-ridx="${roundIdx}"]`);
                    if (tabBtn) tabBtn.innerHTML = `✅ ${r.tabLabel}`;
                } else {
                    const wrongPicked = bot.carrying;
                    bot.carrying = null;
                    spawnParticles(goalX, goalY, '#fbbf24');
                    statusEl.className = "text-xs font-semibold text-amber-300";
                    statusEl.textContent = `"${wrongPicked}" não encaixa aqui! ${r.hintOnWrong}`;
                }
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = 'rgba(192, 132, 252, 0.2)';
            for (let s = 0; s < 12; s++) {
                ctx.fillRect((s * 53 + 20) % 560, (s * 29 + 15) % 120, 2, 2);
            }

            ctx.fillStyle = '#24103b';
            ctx.fillRect(0, groundY, canvas.width, 35);
            ctx.strokeStyle = '#c084fc';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, groundY);
            ctx.lineTo(canvas.width, groundY);
            ctx.stroke();

            ctx.fillStyle = isSolved ? '#064e3b' : '#1c0c30';
            ctx.strokeStyle = isSolved ? '#34d399' : '#c084fc';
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

            r.items.forEach((item, i) => {
                if (bot.carrying === item.label) return;
                const ix = 135 + i * 115;
                const floatOffset = Math.sin(Date.now() / 320 + i) * 3;
                const iy = (i % 2 === 0 ? 105 : 75) + floatOffset;

                ctx.fillStyle = '#3b1c5f';
                ctx.fillRect(ix - 34, iy + 20, 68, 5);

                ctx.fillStyle = '#1c0c30';
                ctx.strokeStyle = '#fbbf24';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(ix - 38, iy - 16, 76, 32, 8);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 11px monospace';
                ctx.fillText(item.label, ix, iy + 4);
            });

            particles.forEach((pt, idx) => {
                pt.x += pt.vx;
                pt.y += pt.vy;
                pt.life--;
                ctx.fillStyle = pt.color;
                ctx.fillRect(pt.x, pt.y, 4, 4);
                if (pt.life <= 0) particles.splice(idx, 1);
            });

            const legSwing = Math.sin(bot.walkStep) * 6;
            const armSwing = Math.cos(bot.walkStep) * 5;

            ctx.strokeStyle = '#c084fc';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(bot.x - 4, bot.y - 12);
            ctx.lineTo(bot.x - 4 - legSwing, bot.y);
            ctx.moveTo(bot.x + 4, bot.y - 12);
            ctx.lineTo(bot.x + 4 + legSwing, bot.y);
            ctx.stroke();

            ctx.strokeStyle = '#e879f9';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(bot.x - 9, bot.y - 26);
            ctx.lineTo(bot.x - 13, bot.y - 16 + armSwing);
            ctx.moveTo(bot.x + 9, bot.y - 26);
            ctx.lineTo(bot.x + 13, bot.y - 16 - armSwing);
            ctx.stroke();

            ctx.fillStyle = '#9333ea';
            ctx.beginPath();
            ctx.roundRect(bot.x - 9, bot.y - 31, 18, 20, 4);
            ctx.fill();

            ctx.fillStyle = '#c084fc';
            ctx.beginPath();
            ctx.arc(bot.x, bot.y - 41, 10, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            ctx.fillRect(bot.x + (bot.facing * 2) - 2, bot.y - 44, 6, 4);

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
// BANCO DAS 10 FASES DE SOCIOLOGIA (1º EM - CURRÍCULO DE PERNAMBUCO)
// =========================================================================
window.phasesDatabase['sociologia'] = {
    '1em': [
        // FASE 1 (Resposta correta: 2)
        {
            phase: 1,
            title: 'O Surgimento da Sociologia: Senso Comum vs. Ciência',
            desc: 'Colete os conceitos de estranhamento e desnaturalização para separar o senso comum do conhecimento científico.',
            type: 'custom',
            render: function(containerId) {
                window.createSocPlatformGame({
                    containerId,
                    phase: 1,
                    tag: 'SOCIOLOGIA & SENSO COMUM',
                    headerTitle: 'Laboratório Social: Desnaturalização e Estranhamento',
                    themeIcon: '🔬',
                    missionText: 'Pule para pegar o conceito sociológico correto que explica a ruptura com o senso comum e leve ao TERMINAL!',
                    rounds: [
                        {
                            badge: '🧐',
                            tabLabel: 'Conceito 1',
                            promptHTML: 'Questão: Questionar o que parece óbvio na vida social é o processo de [ ________ ]',
                            solvedHTML: 'Processo de <span class="text-emerald-300">desnaturalização</span>',
                            goalTitle: 'TERMINAL',
                            items: [{ label: 'senso comum' }, { label: 'desnaturalização' }, { label: 'dogmatismo' }],
                            answer: 'desnaturalização',
                            initialHint: 'O que revela que fatos sociais são construções históricas e não "naturais"?',
                            successTip: 'Perfeito! A desnaturalização questiona aquilo que é tomado como dado absoluto.',
                            hintOnWrong: 'Procure o termo que rompe com a ideia de que a sociedade é "natural"!'
                        },
                        {
                            badge: '⚡',
                            tabLabel: 'Conceito 2',
                            promptHTML: 'Olhar para o cotidiano como se fosse a primeira vez é o [ ________ ]',
                            solvedHTML: 'O <span class="text-emerald-300">estranhamento</span>',
                            goalTitle: 'TERMINAL',
                            items: [{ label: 'estranhamento' }, { label: 'preconceito' }, { label: 'etnocentrismo' }],
                            answer: 'estranhamento',
                            initialHint: 'O olhar sociológico exige olhar o familiar com olhos novos.',
                            successTip: 'Excelente! O estranhamento nos afasta do senso comum.',
                            hintOnWrong: 'O termo sociológico para encarar o cotidiano com lentes críticas é estranhamento!'
                        }
                    ],
                    quiz: {
                        question: 'Qual é a principal contribuição do surgimento da Sociologia no século XIX em relação ao senso comum?',
                        correct: 2,
                        successMsg: '🎉 Correto! A Sociologia usa métodos científicos para analisar criticamente a realidade social.',
                        retryMsg: 'Lembre-se que a Sociologia substitui explicações dogmáticas por investigação sistemática.',
                        options: [
                            { title: 'Aceitar todas as opiniões do cotidiano como verdades absolutas', desc: 'Isso é senso comum acrítico.' },
                            { title: 'Investigar cientificamente as causas e estruturas das relações sociais', desc: 'A Sociologia sistematiza dados e conceitos sobre a sociedade.' },
                            { title: 'Eliminar completamente o estudo da história humana', desc: 'A Sociologia dialoga fortemente com a história e a política.' }
                        ]
                    }
                });
            }
        },

        // FASE 2 (Resposta correta: 1)
        {
            phase: 2,
            title: 'Indivíduo e Sociedade: Socialização e Sociabilidade',
            desc: 'Ande pela praça social e colete os agentes de socialização primária e secundária.',
            type: 'custom',
            render: function(containerId) {
                window.createSocPlatformGame({
                    containerId,
                    phase: 2,
                    tag: 'SOCIALIZAÇÃO',
                    headerTitle: 'Rede Social: Socialização Primária e Secundária',
                    themeIcon: '👥',
                    missionText: 'Colete o agente responsável pela socialização primária (infância/família) e leve ao MAPA!',
                    rounds: [
                        {
                            badge: '👶',
                            tabLabel: 'Primária',
                            promptHTML: 'Base da infância: [ ________ ]',
                            solvedHTML: 'Agente primário = <span class="text-emerald-300">Família</span>',
                            goalTitle: 'MAPA SOCIAL',
                            items: [{ label: 'Família' }, { label: 'Sindicato' }, { label: 'Empresa' }],
                            answer: 'Família',
                            initialHint: 'Qual instituição marca a socialização primária do indivíduo?',
                            successTip: 'Ótimo! A família é o principal núcleo de socialização primária.',
                            hintOnWrong: 'A socialização primária ocorre nos primeiros anos, tendo a família como base.'
                        },
                        {
                            badge: '🏫',
                            tabLabel: 'Secundária',
                            promptHTML: 'Integração ampliada: [ ________ ]',
                            solvedHTML: 'Agente secundário = <span class="text-emerald-300">Escola</span>',
                            goalTitle: 'MAPA SOCIAL',
                            items: [{ label: 'Escola' }, { label: 'Bebê' }, { label: 'Recém-nascido' }],
                            answer: 'Escola',
                            initialHint: 'Instituição que amplia a socialização para além do núcleo familiar.',
                            successTip: 'Perfeito! A escola e os grupos de amigos integram a socialização secundária.',
                            hintOnWrong: 'Procure a instituição educativa de socialização secundária.'
                        }
                    ],
                    quiz: {
                        question: 'Qual é a diferença fundamental entre socialização primária e socialização secundária?',
                        correct: 1,
                        successMsg: '🎉 Excelente! A primária ocorre na infância (família) e a secundária introduz papéis em instituições sociais.',
                        retryMsg: 'Pense em como a família molda os primeiros anos e a escola/trabalho expandem a inserção social.',
                        options: [
                            { title: 'A primária ocorre na infância (família) e a secundária em instituições como a escola', desc: 'Definição clássica da sociologia da socialização.' },
                            { title: 'A primária ocorre apenas na velhice e a secundária no nascimento', desc: 'Inverte totalmente a ordem cronológica da vida.' },
                            { title: 'Não há nenhuma diferença entre os dois conceitos', desc: 'São fases e âmbitos distintos da integração social.' }
                        ]
                    }
                });
            }
        },

        // FASE 3 (Resposta correta: 3)
        {
            phase: 3,
            title: 'As Três Fontes Clássicas: Durkheim, Marx e Weber',
            desc: 'Associe cada clássico da Sociologia ao seu respectivo objeto central de estudo.',
            type: 'custom',
            render: function(containerId) {
                window.createSocPlatformGame({
                    containerId,
                    phase: 3,
                    tag: 'TEóricos CLÁSSICOS',
                    headerTitle: 'Panteão Clássico: Durkheim, Marx e Weber',
                    themeIcon: '🏛️',
                    missionText: 'Colete o conceito central de Émile Durkheim e leve ao MONUMENTO!',
                    rounds: [
                        {
                            badge: '📊',
                            tabLabel: 'Durkheim',
                            promptHTML: 'Émile Durkheim estuda os [ ________ ]',
                            solvedHTML: 'Durkheim = <span class="text-emerald-300">Fatos sociais</span>',
                            goalTitle: 'MONUMENTO',
                            items: [{ label: 'Fatos sociais' }, { label: 'Luta de classes' }, { label: 'Ação social' }],
                            answer: 'Fatos sociais',
                            initialHint: 'O objeto de estudo de Durkheim que possui coercitividade e exterioridade.',
                            successTip: 'Isso aí! Durkheim definiu o fato social como objeto da Sociologia.',
                            hintOnWrong: 'Durkheim cunhou o conceito de fato social.'
                        },
                        {
                            badge: '⚒️',
                            tabLabel: 'Marx',
                            promptHTML: 'Karl Marx analisa as [ ________ ]',
                            solvedHTML: 'Marx = <span class="text-emerald-300">Classes sociais</span>',
                            goalTitle: 'MONUMENTO',
                            items: [{ label: 'Classes sociais' }, { label: 'Anomia social' }, { label: 'Tipo ideal' }],
                            answer: 'Classes sociais',
                            initialHint: 'O eixo central da análise materialista histórica de Marx.',
                            successTip: 'Perfeito! Marx focou nas classes sociais e na luta de classes.',
                            hintOnWrong: 'Marx estuda o capitalismo através das classes sociais.'
                        },
                        {
                            badge: '🎯',
                            tabLabel: 'Weber',
                            promptHTML: 'Max Weber foca na [ ________ ]',
                            solvedHTML: 'Weber = <span class="text-emerald-300">Ação social</span>',
                            goalTitle: 'MONUMENTO',
                            items: [{ label: 'Ação social' }, { label: 'Mais-valia' }, { label: 'Solidariedade' }],
                            answer: 'Ação social',
                            initialHint: 'A conduta dotada de sentido atribuído pelo agente.',
                            successTip: 'Show! Weber colocou a ação social e o sentido no centro da análise.',
                            hintOnWrong: 'Weber investiga a ação social e o sentido dado pelo indivíduo.'
                        }
                    ],
                    quiz: {
                        question: 'Como se relacionam Durkheim, Marx e Weber na fundação da Sociologia científica?',
                        correct: 3,
                        successMsg: '🎉 Perfeito! Cada um trouxe uma perspectiva teórica basilar para compreender a modernidade.',
                        retryMsg: 'Relembre: Durkheim (fatos sociais), Marx (classes sociais) e Weber (ação social).',
                        options: [
                            { title: 'Todos defendiam exatamente as mesmas ideias sem divergências', desc: 'Eles possuíam métodos e visões epistemológicas distintas.' },
                            { title: 'Eles rejeitavam qualquer estudo empírico da sociedade', desc: 'Eles fundamentaram metodologias empíricas e analíticas.' },
                            { title: 'Cada um desenvolveu bases teóricas próprias (fatos sociais, classes e ação social)', desc: 'Três pilares clássicos da Sociologia.' }
                        ]
                    }
                });
            }
        },

        // FASE 4 (Resposta correta: 1)
        {
            phase: 4,
            title: 'Cultura, Etnocentrismo e Relativismo Cultural',
            desc: 'Supere o etnocentrismo coletando a postura do relativismo cultural e da alteridade.',
            type: 'custom',
            render: function(containerId) {
                window.createSocPlatformGame({
                    containerId,
                    phase: 4,
                    tag: 'CULTURA & ETNOCENTRISMO',
                    headerTitle: 'Portal Antropológico: Superando o Etnocentrismo',
                    themeIcon: '🌐',
                    missionText: 'Colete o conceito que combate julgar outras culturas a partir da sua própria e leve ao PORTAL!',
                    rounds: [
                        {
                            badge: '❌',
                            tabLabel: 'Etnocentrismo',
                            promptHTML: 'Julgar outra cultura com base na sua: [ ________ ]',
                            solvedHTML: 'Visão preconceituosa = <span class="text-emerald-300">Etnocentrismo</span>',
                            goalTitle: 'PORTAL',
                            items: [{ label: 'Etnocentrismo' }, { label: 'Relativismo' }, { label: 'Alteridade' }],
                            answer: 'Etnocentrismo',
                            initialHint: 'Postura que coloca a própria cultura como padrão superior.',
                            successTip: 'Isso! O etnocentrismo hierarquiza culturas de forma preconceituosa.',
                            hintOnWrong: 'O nome dado a essa visão centrada na própria etnia é etnocentrismo.'
                        },
                        {
                            badge: '🤝',
                            tabLabel: 'Relativismo',
                            promptHTML: 'Compreender cada cultura em seu contexto: [ ________ ]',
                            solvedHTML: 'Postura crítica = <span class="text-emerald-300">Relativismo cultural</span>',
                            goalTitle: 'PORTAL',
                            items: [{ label: 'Relativismo cultural' }, { label: 'Etnocentrismo' }, { label: 'Dogmatismo' }],
                            answer: 'Relativismo cultural',
                            initialHint: 'A ferramenta antropológica para combater o preconceito cultural.',
                            successTip: 'Excelente! O relativismo cultural promove o respeito à diversidade.',
                            hintOnWrong: 'Procure o termo relativismo cultural.'
                        }
                    ],
                    quiz: {
                        question: 'O que o relativismo cultural nos ensina ao analisar hábitos de outros povos e comunidades?',
                        correct: 1,
                        successMsg: '🎉 Correto! Evita julgamentos precipitados e promove a alteridade e o respeito.',
                        retryMsg: 'Pense em como o relativismo evita hierarquizar culturas.',
                        options: [
                            { title: 'A compreender as práticas dentro do seu próprio contexto histórico e social', desc: 'Abordagem antropológica essencial.' },
                            { title: 'A impor regras universais baseadas em uma única cultura', desc: 'Isso seria etnocentrismo.' },
                            { title: 'A desconsiderar os direitos humanos fundamentais', desc: 'O relativismo dialoga com a ética e a dignidade humana.' }
                        ]
                    }
                });
            }
        },

        // FASE 5 (Resposta correta: 2)
        {
            phase: 5,
            title: 'Desigualdade Social no Brasil: Colonização e Patriarcalismo',
            desc: 'Colete os pilares históricos estruturantes da desigualdade social no Brasil.',
            type: 'custom',
            render: function(containerId) {
                window.createSocPlatformGame({
                    containerId,
                    phase: 5,
                    tag: 'DESIGUALDADE NO BRASIL',
                    headerTitle: 'Raízes do Brasil: Colonização e Patriarcalismo',
                    themeIcon: '⚖️',
                    missionText: 'Colete a estrutura herdada do período colonial que marcou a desigualdade brasileira e leve ao ARQUIVO!',
                    rounds: [
                        {
                            badge: '📜',
                            tabLabel: 'Herança',
                            promptHTML: 'Estrutura de exploração histórica: [ ________ ]',
                            solvedHTML: 'Base histórica = <span class="text-emerald-300">Patriarcalismo</span>',
                            goalTitle: 'ARQUIVO',
                            items: [{ label: 'Meritocracia pura' }, { label: 'Patriarcalismo' }, { label: 'Igualdade plena' }],
                            answer: 'Patriarcalismo',
                            initialHint: 'Estrutura social centrada na figura de poder do "pater" (pai/senhor).',
                            successTip: 'Perfeito! O patriarcalismo moldou as relações sociais e de gênero no Brasil.',
                            hintOnWrong: 'Procure o conceito de patriarcalismo.'
                        },
                        {
                            badge: '🇧🇷',
                            tabLabel: 'Raiz Social',
                            promptHTML: 'Desigualdade estruturada desde a [ ________ ]',
                            solvedHTML: 'Raiz da desigualdade = <span class="text-emerald-300">Colonização</span>',
                            goalTitle: 'ARQUIVO',
                            items: [{ label: 'Colonização' }, { label: 'Globalização digital' }, { label: 'Revolução 4.0' }],
                            answer: 'Colonização',
                            initialHint: 'Processo histórico de exploração que gerou assimetrias profundas.',
                            successTip: 'Excelente! A colonização e o colonialismo estruturaram as desigualdades.',
                            hintOnWrong: 'A base da nossa formação desigual remonta à colonização.'
                        }
                    ],
                    quiz: {
                        question: 'De que maneira a colonização e o patriarcalismo influenciam a desigualdade social no Brasil contemporâneo?',
                        correct: 2,
                        successMsg: '🎉 Perfeito! Elas deixaram marcas profundas na distribuição de renda, terra e poder.',
                        retryMsg: 'Analise como estruturas do passado continuam reproduzindo assimetrias.',
                        options: [
                            { title: 'São fatos superados que não geram mais reflexos atuais', desc: 'Falsto, suas marcas estruturais persistem.' },
                            { title: 'Conduziram a uma sociedade totalmente igualitária e sem conflitos', desc: 'O Brasil é marcado por altas taxas de desigualdade.' },
                            { title: 'Deixaram heranças estruturais de concentração de terras, renda e assimetrias de gênero', desc: 'Visão sociológica crítica das raízes históricas.' }
                        ]
                    }
                });
            }
        },

        // FASE 6 (Resposta correta: 3)
        {
            phase: 6,
            title: 'Relações Étnico-Raciais e Comunidades Tradicionais',
            desc: 'Valorize a diversidade e os direitos dos povos indígenas, quilombolas e comunidades tradicionais.',
            type: 'custom',
            render: function(containerId) {
                window.createSocPlatformGame({
                    containerId,
                    phase: 6,
                    tag: 'COMUNIDADES TRADICIONAIS',
                    headerTitle: 'Patrimônio Vivo: Povos Indígenas e Quilombolas',
                    themeIcon: '🌿',
                    missionText: 'Colete o termo que designa as comunidades negras rurais de resistência e leve ao MEMORIAL!',
                    rounds: [
                        {
                            badge: '🛖',
                            tabLabel: 'Quilombolas',
                            promptHTML: 'Resistência histórica negra: [ ________ ]',
                            solvedHTML: 'Comunidade tradicional = <span class="text-emerald-300">Quilombolas</span>',
                            goalTitle: 'MEMORIAL',
                            items: [{ label: 'Quilombolas' }, { label: 'Metrópoles' }, { label: 'Corporações' }],
                            answer: 'Quilombolas',
                            initialHint: 'Grupos formados por descendentes de escravizados com ancestralidade negra.',
                            successTip: 'Isso! Os quilombolas são fundamentais para a diversidade étnico-racial brasileira.',
                            hintOnWrong: 'O termo correto é quilombolas.'
                        },
                        {
                            badge: '🏹',
                            tabLabel: 'Indígenas',
                            promptHTML: 'Povos originários do território: [ ________ ]',
                            solvedHTML: 'Povos originários = <span class="text-emerald-300">Indígenas</span>',
                            goalTitle: 'MEMORIAL',
                            items: [{ label: 'Indígenas' }, { label: 'Turistas' }, { label: 'Imigrantes' }],
                            answer: 'Indígenas',
                            initialHint: 'Primeiros habitantes do território brasileiro.',
                            successTip: 'Excelente! Os povos indígenas possuem direitos originários garantidos.',
                            hintOnWrong: 'Procure a palavra indígenas.'
                        }
                    ],
                    quiz: {
                        question: 'Qual é a importância sociológica do reconhecimento de comunidades quilombolas e indígenas no Brasil?',
                        correct: 3,
                        successMsg: '🎉 Correto! Garante reparação histórica, demarcação de terras e preservação cultural.',
                        retryMsg: 'Pense na luta contra o racismo estrutural e pela garantia de direitos originários.',
                        options: [
                            { title: 'Apenas para fins turísticos e comerciais', desc: 'Reduz culturas seculares a mercadoria.' },
                            { title: 'Não possuem relevância para a sociologia moderna', desc: 'São centrais para a análise das desigualdades étnico-raciais.' },
                            { title: 'Garantir direitos territoriais, reparação histórica e preservação da diversidade cultural', desc: 'Reconhecimento fundamental na Constituição e na Sociologia.' }
                        ]
                    }
                });
            }
        },

        // FASE 7 (Resposta correta: 1)
        {
            phase: 7,
            title: 'Movimentos Sociais e Protagonismo Político',
            desc: 'Explore os tipos de movimentos sociais (urbanos, ambientais, de classe e identitários) na luta por direitos.',
            type: 'custom',
            render: function(containerId) {
                window.createSocPlatformGame({
                    containerId,
                    phase: 7,
                    tag: 'MOVIMENTOS SOCIAIS',
                    headerTitle: 'Praça Cívica: Ação Coletiva e Movimentos Sociais',
                    themeIcon: '✊',
                    missionText: 'Colete o conceito que define a ação coletiva organizada por direitos e leve à TRIBUNA!',
                    rounds: [
                        {
                            badge: '🚩',
                            tabLabel: 'Ação Coletiva',
                            promptHTML: 'Lutas organizadas por direitos: [ ________ ]',
                            solvedHTML: 'Ação coletiva = <span class="text-emerald-300">Movimento social</span>',
                            goalTitle: 'TRIBUNA',
                            items: [{ label: 'Movimento social' }, { label: 'Apatia política' }, { label: 'Isolamento' }],
                            answer: 'Movimento social',
                            initialHint: 'Grupo organizado com objetivos políticos, sociais e culturais comuns.',
                            successTip: 'Perfeito! Os movimentos sociais transformam a realidade através da mobilização.',
                            hintOnWrong: 'O termo que define essa luta coletiva é movimento social.'
                        },
                        {
                            badge: '🌍',
                            tabLabel: 'Ambientalismo',
                            promptHTML: 'Defesa ecológica e climática: [ ________ ]',
                            solvedHTML: 'Luta ecológica = <span class="text-emerald-300">Ambientalismo</span>',
                            goalTitle: 'TRIBUNA',
                            items: [{ label: 'Ambientalismo' }, { label: 'Desmatamento' }, { label: 'Poluição' }],
                            answer: 'Ambientalismo',
                            initialHint: 'Movimento contemporâneo focado na sustentabilidade.',
                            successTip: 'Excelente! O movimento ambientalista é essencial na justiça socioambiental.',
                            hintOnWrong: 'Procure o termo ambientalismo.'
                        }
                    ],
                    quiz: {
                        question: 'Qual é o papel histórico dos movimentos sociais na consolidação da democracia e dos direitos?',
                        correct: 1,
                        successMsg: '🎉 Muito bem! Eles pressionam o Estado e ampliam a conquista de direitos civis, políticos e sociais.',
                        retryMsg: 'Relembre como conquistas trabalhistas, feministas e antirracistas nasceram de mobilizações.',
                        options: [
                            { title: 'Pressionar o Estado e a sociedade civil para a conquista e ampliação de direitos', desc: 'Função transformadora dos movimentos sociais.' },
                            { title: 'Manter a ordem sem nenhuma alteração nas leis', desc: 'Os movimentos buscam justamente mudanças e justiça.' },
                            { title: 'Destruir as instituições democráticas sem propósito', desc: 'Eles fortalecem a participação cidadã.' }
                        ]
                    }
                });
            }
        },

        // FASE 8 (Resposta correta: 2)
        {
            phase: 8,
            title: 'Migrações, Direitos Humanos e Xenofobia',
            desc: 'Analise os fluxos migratórios e combata a xenofobia à luz dos Direitos Humanos.',
            type: 'custom',
            render: function(containerId) {
                window.createSocPlatformGame({
                    containerId,
                    phase: 8,
                    tag: 'MIGRAÇÕES & DIREITOS',
                    headerTitle: 'Fronteiras Globais: Migrantes e Refugiados',
                    themeIcon: '✈️',
                    missionText: 'Colete o conceito que define o medo ou aversão a estrangeiros e leve à ALFÂNDEGA!',
                    rounds: [
                        {
                            badge: '🚫',
                            tabLabel: 'Xenofobia',
                            promptHTML: 'Aversão a estrangeiros: [ ________ ]',
                            solvedHTML: 'Preconceito global = <span class="text-emerald-300">Xenofobia</span>',
                            goalTitle: 'ALFÂNDEGA',
                            items: [{ label: 'Xenofobia' }, { label: 'Hospitalidade' }, { label: 'Integração' }],
                            answer: 'Xenofobia',
                            initialHint: 'Atitude discriminatória contra pessoas de outros países.',
                            successTip: 'Isso! A xenofobia é uma violação dos direitos humanos dos migrantes.',
                            hintOnWrong: 'O termo para aversão a estrangeiros é xenofobia.'
                        },
                        {
                            badge: '🛡️',
                            tabLabel: 'Refugiados',
                            promptHTML: 'Deslocados por perseguição ou guerra: [ ________ ]',
                            solvedHTML: 'Proteção humanitária = <span class="text-emerald-300">Refugiados</span>',
                            goalTitle: 'ALFÂNDEGA',
                            items: [{ label: 'Refugiados' }, { label: 'Turistas' }, { label: 'Investidores' }],
                            answer: 'Refugiados',
                            initialHint: 'Pessoas que buscam asilo devido a conflitos ou violações de direitos.',
                            successTip: 'Perfeito! Refugiados possuem proteção jurídica internacional específica.',
                            hintOnWrong: 'Procure o termo refugiados.'
                        }
                    ],
                    quiz: {
                        question: 'Como a Sociologia analisa o fenômeno das migrações e o desafio da xenofobia no mundo contemporâneo?',
                        correct: 2,
                        successMsg: '🎉 Correto! Examina as causas socioeconômicas/políticas e defende os Direitos Humanos universais.',
                        retryMsg: 'Pense em como as migrações exigem acolhimento humanitário e superação de preconceitos.',
                        options: [
                            { title: 'Como um crime que deve ser banido sem exceção', desc: 'Migrar é um direito humano básico.' },
                            { title: 'Como um processo social complexo que exige políticas de acolhimento e combate à xenofobia', desc: 'Visão sociológica e humanitária correta.' },
                            { title: 'Como um evento irrelevante sem impacto cultural', desc: 'As migrações transformam profundamente as sociedades.' }
                        ]
                    }
                });
            }
        },

        // FASE 9 (Resposta correta: 3)
        {
            phase: 9,
            title: 'Sociologia Contemporânea: Bourdieu (Habitus e Capital)',
            desc: 'Compreenda a reprodução social através dos conceitos de capital cultural, campo e habitus de Pierre Bourdieu.',
            type: 'custom',
            render: function(containerId) {
                window.createSocPlatformGame({
                    containerId,
                    phase: 9,
                    tag: 'PIERRE BOURDIEU',
                    headerTitle: 'Laboratório Bourdieu: Habitus e Capital Cultural',
                    themeIcon: '🎓',
                    missionText: 'Colete o conceito de Bourdieu que designa os esquemas de percepção e ação incorporados e leve ao LABORATÓRIO!',
                    rounds: [
                        {
                            badge: '🧠',
                            tabLabel: 'Habitus',
                            promptHTML: 'Disposições duráveis e incorporadas: [ ________ ]',
                            solvedHTML: 'Esquema social = <span class="text-emerald-300">Habitus</span>',
                            goalTitle: 'LABORATÓRIO',
                            items: [{ label: 'Habitus' }, { label: 'Mais-valia' }, { label: 'Fato social' }],
                            answer: 'Habitus',
                            initialHint: 'O modo como agimos e percebemos o mundo moldado pela nossa origem social.',
                            successTip: 'Excelente! O habitus orienta nossas práticas cotidianas.',
                            hintOnWrong: 'O conceito cunhado por Bourdieu é habitus.'
                        },
                        {
                            badge: '📚',
                            tabLabel: 'Capital Cultural',
                            promptHTML: 'Sabores, diplomas e saberes valorizados: [ ________ ]',
                            solvedHTML: 'Ativo legítimo = <span class="text-emerald-300">Capital cultural</span>',
                            goalTitle: 'LABORATÓRIO',
                            items: [{ label: 'Capital cultural' }, { label: 'Capital físico' }, { label: 'Moeda corrente' }],
                            answer: 'Capital cultural',
                            initialHint: 'Conhecimentos e bens culturais que conferem distinção social.',
                            successTip: 'Perfeito! O capital cultural influencia o sucesso escolar e social.',
                            hintOnWrong: 'Procure o termo capital cultural.'
                        }
                    ],
                    quiz: {
                        question: 'O que Pierre Bourdieu quis explicar com os conceitos de "habitus" e "capital cultural"?',
                        correct: 3,
                        successMsg: '🎉 Perfeito! Como as desigualdades sociais se reproduzem sutilmente através da cultura e da educação.',
                        retryMsg: 'Relembre que Bourdieu mostra que o sucesso não depende apenas de esforço, mas de recursos culturais.',
                        options: [
                            { title: 'Que todas as pessoas possuem exatamente os mesmos recursos sociais', desc: 'Bourdieu demonstra justamente o oposto (desigualdade de capitais).' },
                            { title: 'Que a economia não tem nenhuma relação com a cultura', desc: 'Ele relaciona capitais econômicos, culturais e sociais.' },
                            { title: 'Como a cultura e a educação atuam na reprodução das desigualdades sociais', desc: 'Síntese magistral da sociologia de Bourdieu.' }
                        ]
                    }
                });
            }
        },

        // FASE 10 (Resposta correta: 2)
        {
            phase: 10,
            title: 'Modernidade Líquida: Zygmunt Bauman',
            desc: 'Navegue pelo mundo instável e acelerado da modernidade líquida de Zygmunt Bauman.',
            type: 'custom',
            render: function(containerId) {
                window.createSocPlatformGame({
                    containerId,
                    phase: 10,
                    tag: 'MODERNIDADE LÍQUIDA',
                    headerTitle: 'Terminal Bauman: Vínculos e Instabilidade',
                    themeIcon: '💧',
                    missionText: 'Colete o termo cunhado por Bauman para a sociedade da incerteza e leve ao TERMINAL FINAL!',
                    rounds: [
                        {
                            badge: '⚡',
                            tabLabel: 'Fluidez',
                            promptHTML: 'Sociedade da incerteza e laços frágeis: [ ________ ]',
                            solvedHTML: 'Conceito central = <span class="text-emerald-300">Modernidade líquida</span>',
                            goalTitle: 'TERMINAL FINAL',
                            items: [{ label: 'Modernidade líquida' }, { label: 'Sociedade industrial' }, { label: 'Feudalismo rígido' }],
                            answer: 'Modernidade líquida',
                            initialHint: 'Onde tudo derrete rápido e as relações humanas tornam-se efêmeras.',
                            successTip: 'Sensacional! A modernidade líquida retrata a fragilidade dos vínculos atuais.',
                            hintOnWrong: 'O termo criado por Bauman é modernidade líquida.'
                        },
                        {
                            badge: '📱',
                            tabLabel: 'Consumo',
                            promptHTML: 'Relações pautadas na lógica de [ ________ ]',
                            solvedHTML: 'Lógica vigente = <span class="text-emerald-300">Descartabilidade</span>',
                            goalTitle: 'TERMINAL FINAL',
                            items: [{ label: 'Descartabilidade' }, { label: 'Eternidade' }, { label: 'Imutabilidade' }],
                            answer: 'Descartabilidade',
                            hint: 'Tudo vira produto a ser consumido e descartado rapidamente.',
                            successTip: 'Perfeito! A descartabilidade marca as relações na liquidez.',
                            hintOnWrong: 'Procure o termo descartabilidade.'
                        }
                    ],
                    quiz: {
                        question: 'Qual é a principal característica da "Modernidade Líquida" descrita por Zygmunt Bauman?',
                        correct: 2,
                        successMsg: '🎉 Parabéns! Você completou todas as 10 fases de Sociologia do 1º ano!',
                        retryMsg: 'Lembre-se: na modernidade líquida, os vínculos, empregos e identidades perdem a solidez.',
                        options: [
                            { title: 'A solidez e imutabilidade eterna de todas as tradições sociais', desc: 'Isso descreveria sociedades tradicionais ou a solidez moderna antiga.' },
                            { title: 'A fragilidade dos laços humanos, a incerteza e a rapidez nas relações e no consumo', desc: 'Definição exata da modernidade líquida de Bauman.' },
                            { title: 'O fim absoluto de qualquer tecnologia ou comunicação digital', desc: 'Bauman analisa justamente o impacto da hiperconectividade e do consumo.' }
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
// GATILHO AUTOMÁTICO DE RENDERIZAÇÃO DAS 10 FASES DE SOCIOLOGIA
// =========================================================================
(function autoAttachSociologyPhase() {
    const checkAndRenderSociology = () => {
        const gameModal = document.getElementById('gameSimModal');
        const playground = document.getElementById('gamePlayground');

        if (!gameModal || gameModal.classList.contains('hidden') || !playground) return;

        const phaseTitle = document.getElementById('gameModalTitle')?.textContent || '';
        const phases = window.phasesDatabase?.['sociologia']?.['1em'];
        if (!phases) return;

        const matchers = [
            { idx: 0, keys: ['Surgimento', 'Senso Comum', 'Desnaturalização'] },
            { idx: 1, keys: ['Indivíduo', 'Socialização', 'Sociabilidade'] },
            { idx: 2, keys: ['Clássico', 'Durkheim', 'Marx', 'Weber'] },
            { idx: 3, keys: ['Cultura', 'Etnocentrismo', 'Relativismo'] },
            { idx: 4, keys: ['Desigualdade', 'Colonização', 'Patriarcalismo'] },
            { idx: 5, keys: ['Étnico-Raciais', 'Comunidades Tradicionais', 'Quilombolas'] },
            { idx: 6, keys: ['Movimentos Sociais', 'Protagonismo'] },
            { idx: 7, keys: ['Migrações', 'Xenofobia', 'Direitos Humanos'] },
            { idx: 8, keys: ['Bourdieu', 'Habitus', 'Capital'] },
            { idx: 9, keys: ['Modernidade Líquida', 'Bauman'] }
        ];

        for (const m of matchers) {
            if (m.keys.some(k => phaseTitle.includes(k))) {
                const phaseNum = m.idx + 1;
                if (!playground.querySelector(`#socCanvas-${phaseNum}`)) {
                    phases[m.idx].render('gamePlayground');
                }
                break;
            }
        }
    };

    const observer = new MutationObserver(checkAndRenderSociology);

    if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            observer.observe(document.body, { childList: true, subtree: true, attributes: true });
        });
    }
})();