// LÍNGUA PORTUGUESA - 1º ANO ENSINO MÉDIO (Organizador Curricular Trimestral PE 2026 / BNCC)
// Banco completo de 10 fases lúdicas de plataforma com personagem explorador (TEA-friendly)
window.phasesDatabase = window.phasesDatabase || {};

// =========================================================================
// MOTOR DE JOGO DE PLATAFORMA COMPARTILHADO PARA AS 10 FASES DE PORTUGUÊS
// =========================================================================
window.createPortPlatformGame = function(config) {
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
            <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#111827] text-slate-100 flex flex-col gap-4 select-none border border-slate-800">
                <!-- Cabeçalho -->
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                        <span class="text-[11px] font-bold text-amber-300 uppercase tracking-widest block">LÍNGUA PORTUGUESA • FASE ${config.phase} • ${config.tag}</span>
                        <h2 class="text-base sm:text-lg font-extrabold text-slate-50">${config.headerTitle}</h2>
                    </div>
                    <button type="button" id="portResetBtn-${config.phase}" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-200 cursor-pointer flex items-center gap-1.5">
                        <i class="fa-solid fa-rotate-left"></i> Reiniciar Fase
                    </button>
                </div>

                <!-- Guia Lúdico -->
                <div class="bg-[#0b111e] border border-amber-400/35 rounded-xl p-3 flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/50 flex items-center justify-center text-amber-300 shrink-0 text-lg">
                        ${config.themeIcon}
                    </div>
                    <div class="text-xs leading-relaxed text-slate-200">
                        <strong class="text-amber-300 block mb-0.5">MISSÃO DO EXPLORADOR (SETAS ← ↑ → OU BOTÕES):</strong>
                        ${config.missionText}
                    </div>
                </div>

                <!-- Arena Interativa de Plataforma -->
                <div class="bg-[#0a0f1c] border-2 border-amber-500/30 rounded-2xl p-4 flex flex-col gap-3">
                    <!-- Seletor de Missões / Rodadas -->
                    <div class="flex flex-wrap items-center justify-between gap-2 bg-[#111827] p-3 rounded-xl border border-slate-800">
                        <div class="flex flex-wrap gap-1.5" id="portRoundTabs-${config.phase}">
                            ${config.rounds.map((item, idx) => `
                                <button type="button" data-ridx="${idx}"
                                        class="port-round-btn px-3 py-1.5 rounded-xl border ${idx === roundIdx ? 'border-amber-400 bg-amber-500/20 text-amber-200' : 'border-slate-700 bg-slate-900 text-slate-400'} font-extrabold text-xs cursor-pointer">
                                    ${completedRounds.has(idx) ? '✅' : item.badge} ${item.tabLabel}
                                </button>
                            `).join('')}
                        </div>
                        <div id="portPromptBanner-${config.phase}" class="text-xs sm:text-sm font-mono font-extrabold text-white">
                            ${r.promptHTML}
                        </div>
                    </div>

                    <!-- Canvas do Jogo -->
                    <canvas id="portCanvas-${config.phase}" width="580" height="225" class="w-full h-56 rounded-xl bg-[#070b14] border border-slate-800"></canvas>

                    <!-- Controles Táteis + Feedback em Tempo Real -->
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex gap-2">
                            <button type="button" id="portBtnLeft-${config.phase}"
                                    class="px-4 py-2.5 rounded-xl bg-slate-800 active:bg-amber-400 active:text-slate-950 border border-slate-600 text-xs font-extrabold cursor-pointer">⬅️ Andar</button>
                            <button type="button" id="portBtnJump-${config.phase}"
                                    class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold cursor-pointer">⬆️ Pular</button>
                            <button type="button" id="portBtnRight-${config.phase}"
                                    class="px-4 py-2.5 rounded-xl bg-slate-800 active:bg-amber-400 active:text-slate-950 border border-slate-600 text-xs font-extrabold cursor-pointer">➡️ Andar</button>
                        </div>
                        <div id="portStatus-${config.phase}" class="text-xs font-semibold text-amber-200">
                            ${r.initialHint}
                        </div>
                    </div>
                </div>

                <!-- Desafio Final de Fixação -->
                <div class="bg-[#0a0f1c] p-4 rounded-2xl border border-slate-800 space-y-3">
                    <div class="text-center">
                        <span class="text-[10px] font-bold uppercase tracking-widest text-emerald-300 block mb-1">DESAFIO FINAL DA FASE ${config.phase}</span>
                        <h3 class="text-sm font-bold text-slate-100">${config.quiz.question}</h3>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        ${config.quiz.options.map((opt, idx) => `
                            <button type="button" data-opt="${idx + 1}" id="portOpt-${config.phase}-${idx + 1}"
                                    class="port-quiz-btn p-3.5 rounded-xl border-2 border-slate-700 bg-[#111827] hover:border-amber-400 transition-all text-left cursor-pointer">
                                <span class="text-xs font-bold text-amber-300 block mb-0.5">${opt.title}</span>
                                <span class="text-[11px] text-slate-300">${opt.desc}</span>
                            </button>
                        `).join('')}
                    </div>

                    <div class="flex flex-col items-center gap-2">
                        <div id="portQuizFb-${config.phase}" class="min-h-[24px] text-center text-xs font-semibold"></div>
                        <div id="portDoneRow-${config.phase}" class="flex items-center gap-3 hidden">
                            <button type="button" id="portBtnRetryQuiz-${config.phase}" class="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/50 text-amber-300 text-xs font-bold cursor-pointer">Tentar Novamente</button>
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
        const canvas = container.querySelector(`#portCanvas-${config.phase}`);
        const ctx = canvas.getContext('2d');

        // Botões de rodada
        container.querySelectorAll('.port-round-btn').forEach(btn => {
            btn.onclick = () => {
                roundIdx = Number(btn.getAttribute('data-ridx'));
                resetBotPosition();
                buildUI();
            };
        });

        // Reiniciar fase
        container.querySelector(`#portResetBtn-${config.phase}`).onclick = () => {
            roundIdx = 0;
            completedRounds.clear();
            resetBotPosition();
            buildUI();
        };

        // Controles táteis
        const bLeft = container.querySelector(`#portBtnLeft-${config.phase}`);
        const bRight = container.querySelector(`#portBtnRight-${config.phase}`);
        const bJump = container.querySelector(`#portBtnJump-${config.phase}`);

        bLeft.onmousedown = bLeft.ontouchstart = (e) => { e.preventDefault(); keys.left = true; };
        bLeft.onmouseup = bLeft.onmouseleave = bLeft.ontouchend = () => { keys.left = false; };

        bRight.onmousedown = bRight.ontouchstart = (e) => { e.preventDefault(); keys.right = true; };
        bRight.onmouseup = bRight.onmouseleave = bRight.ontouchend = () => { keys.right = false; };

        bJump.onclick = () => jumpBot();

        // Controles de teclado globais
        if (window._portActiveKeyDown) document.removeEventListener('keydown', window._portActiveKeyDown);
        if (window._portActiveKeyUp) document.removeEventListener('keyup', window._portActiveKeyUp);

        window._portActiveKeyDown = function(e) {
            if (!document.getElementById(`portCanvas-${config.phase}`)) return;
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); keys.left = true; }
            if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); keys.right = true; }
            if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') { e.preventDefault(); jumpBot(); }
        };
        window._portActiveKeyUp = function(e) {
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
            if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
        };

        document.addEventListener('keydown', window._portActiveKeyDown);
        document.addEventListener('keyup', window._portActiveKeyUp);

        // Quiz buttons
        container.querySelectorAll('.port-quiz-btn').forEach(btn => {
            btn.onclick = () => {
                const chosen = Number(btn.getAttribute('data-opt'));
                const fb = container.querySelector(`#portQuizFb-${config.phase}`);
                const doneRow = container.querySelector(`#portDoneRow-${config.phase}`);
                const retryBtn = container.querySelector(`#portBtnRetryQuiz-${config.phase}`);
                doneRow.classList.remove('hidden');

                container.querySelectorAll('.port-quiz-btn').forEach(b => {
                    const num = Number(b.getAttribute('data-opt'));
                    b.className = num === chosen
                        ? "port-quiz-btn p-3.5 rounded-xl border-2 border-amber-400 bg-amber-950/40 transition-all text-left cursor-pointer"
                        : "port-quiz-btn p-3.5 rounded-xl border-2 border-slate-700 bg-[#111827] opacity-65 transition-all text-left cursor-pointer";
                });

                if (chosen === config.quiz.correct) {
                    fb.className = "min-h-[24px] text-center text-xs font-bold text-emerald-300";
                    fb.textContent = config.quiz.successMsg;
                    retryBtn.classList.add('hidden');
                    if (window.gameProgress) window.gameProgress.completePhase('portugues', '1em', config.phase);
                } else {
                    fb.className = "min-h-[24px] text-center text-xs font-bold text-amber-300";
                    fb.textContent = config.quiz.retryMsg;
                    retryBtn.classList.remove('hidden');
                }
            };
        });

        container.querySelector(`#portBtnRetryQuiz-${config.phase}`).onclick = () => {
            container.querySelector(`#portQuizFb-${config.phase}`).textContent = '';
            container.querySelector(`#portDoneRow-${config.phase}`).classList.add('hidden');
            container.querySelectorAll('.port-quiz-btn').forEach(b => {
                b.className = "port-quiz-btn p-3.5 rounded-xl border-2 border-slate-700 bg-[#111827] hover:border-amber-400 transition-all text-left cursor-pointer";
            });
        };

        // Loop principal de animação e física
        if (animId) cancelAnimationFrame(animId);

        function loop() {
            const activeCanvas = document.getElementById(`portCanvas-${config.phase}`);
            if (!activeCanvas) return;

            const r = config.rounds[roundIdx];
            const isSolved = completedRounds.has(roundIdx);
            const statusEl = container.querySelector(`#portStatus-${config.phase}`);
            const bannerEl = container.querySelector(`#portPromptBanner-${config.phase}`);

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
                if (Math.hypot(bot.x - ix, (bot.y - 22) - iy) < 36) {
                    if (bot.carrying !== item.label) {
                        bot.carrying = item.label;
                        spawnParticles(ix, iy, '#fbbf24');
                        statusEl.className = "text-xs font-semibold text-amber-200";
                        statusEl.textContent = `Conceito "${item.label}" coletado! Leve até ${r.goalTitle} à direita.`;
                    }
                }
            });

            // Colisão com a zona de entrega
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

                    const tabBtn = container.querySelector(`.port-round-btn[data-ridx="${roundIdx}"]`);
                    if (tabBtn) tabBtn.innerHTML = `✅ ${r.tabLabel}`;
                } else {
                    const wrongPicked = bot.carrying;
                    bot.carrying = null;
                    spawnParticles(goalX, goalY, '#f87171');
                    statusEl.className = "text-xs font-semibold text-rose-300";
                    statusEl.textContent = `"${wrongPicked}" não encaixa aqui! ${r.hintOnWrong}`;
                }
            }

            // Renderização do cenário
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Detalhes decorativos de fundo
            ctx.fillStyle = 'rgba(251, 191, 36, 0.18)';
            for (let s = 0; s < 12; s++) {
                ctx.fillRect((s * 53 + 20) % 560, (s * 29 + 15) % 120, 2, 2);
            }

            // Chão temático
            ctx.fillStyle = '#1e1b2e';
            ctx.fillRect(0, groundY, canvas.width, 35);
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, groundY);
            ctx.lineTo(canvas.width, groundY);
            ctx.stroke();

            // Zona de Entrega (Terminal / Leitor Literário)
            ctx.fillStyle = isSolved ? '#064e3b' : '#1f2937';
            ctx.strokeStyle = isSolved ? '#34d399' : '#fbbf24';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.roundRect(goalX - 50, goalY - 34, 100, 72, 12);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#f8fafc';
            ctx.font = 'bold 10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(isSolved ? 'VALIDADO ✓' : r.goalTitle, goalX, goalY - 10);
            ctx.fillStyle = isSolved ? '#6ee7b7' : '#fbbf24';
            ctx.font = 'bold 11px monospace';
            ctx.fillText(isSolved ? r.answer : '[ ??? ]', goalX, goalY + 12);

            // Itens flutuantes nas plataformas
            r.items.forEach((item, i) => {
                if (bot.carrying === item.label) return;
                const ix = 135 + i * 115;
                const floatOffset = Math.sin(Date.now() / 320 + i) * 3;
                const iy = (i % 2 === 0 ? 105 : 75) + floatOffset;

                // Mini plataforma
                ctx.fillStyle = '#374151';
                ctx.fillRect(ix - 38, iy + 20, 76, 5);

                // Cápsula do item
                ctx.fillStyle = '#1f2937';
                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(ix - 42, iy - 16, 84, 32, 8);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 11px monospace';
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

            // Desenho do Bonequinho Explorador (Tema Literário/Jornalístico)
            const legSwing = Math.sin(bot.walkStep) * 6;
            const armSwing = Math.cos(bot.walkStep) * 5;

            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(bot.x - 4, bot.y - 12);
            ctx.lineTo(bot.x - 4 - legSwing, bot.y);
            ctx.moveTo(bot.x + 4, bot.y - 12);
            ctx.lineTo(bot.x + 4 + legSwing, bot.y);
            ctx.stroke();

            ctx.strokeStyle = '#fde68a';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(bot.x - 9, bot.y - 26);
            ctx.lineTo(bot.x - 13, bot.y - 16 + armSwing);
            ctx.moveTo(bot.x + 9, bot.y - 26);
            ctx.lineTo(bot.x + 13, bot.y - 16 - armSwing);
            ctx.stroke();

            ctx.fillStyle = '#d97706';
            ctx.beginPath();
            ctx.roundRect(bot.x - 9, bot.y - 31, 18, 20, 4);
            ctx.fill();

            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(bot.x, bot.y - 41, 10, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            ctx.fillRect(bot.x + (bot.facing * 2) - 2, bot.y - 44, 6, 4);

            // Item carregado acima da cabeça
            if (bot.carrying) {
                ctx.fillStyle = '#0f172a';
                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(bot.x - 44, bot.y - 78, 88, 22, 6);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#7dd3fc';
                ctx.font = 'bold 10px monospace';
                ctx.fillText(bot.carrying, bot.x, bot.y - 63);
            }

            animId = requestAnimationFrame(loop);
        }

        animId = requestAnimationFrame(loop);
    }

    buildUI();
};

// =========================================================================
// BANCO DAS 10 FASES DE LÍNGUA PORTUGUESA (1º EM - ORGANIZADOR PE 2026)
// =========================================================================
window.phasesDatabase['portugues'] = {
    '1em': [
        // FASE 1 (EM13LGG101LP01PE / EM13CO14 - Campo Jornalístico-Midiático & Letramento Informacional)
        {
            phase: 1,
            title: 'Discurso Jornalístico e Checagem: A Redação Digital',
            desc: 'Analise condições de produção, autoria, sensacionalismo e confiabilidade das informações no meio digital.',
            type: 'custom',
            render: function(containerId) {
                window.createPortPlatformGame({
                    containerId,
                    phase: 1,
                    tag: 'CAMPO JORNALÍSTICO-MIDIÁTICO',
                    headerTitle: 'Redação Digital: Curadoria e Checagem de Fatos',
                    themeIcon: '📰',
                    missionText: 'Analise cada manchete, pule para coletar o selo correto de avaliação discursiva e leve ao PAINEL!',
                    rounds: [
                        {
                            badge: '🚨',
                            tabLabel: 'Manchete 1',
                            promptHTML: '"URGENTE!! Chás milagrosos curam tudo em 2h! Compartilhe!"',
                            solvedHTML: 'Diagnóstico: <span class="text-emerald-300">Sensacionalismo</span> (Sem fonte)',
                            goalTitle: 'PAINEL CHECAGEM',
                            items: [{ label: 'Sensacionalismo' }, { label: 'Dado científico' }, { label: 'Nota oficial' }],
                            answer: 'Sensacionalismo',
                            initialHint: 'Observe o excesso de exclamações, o apelo emocional e a falta de autoria.',
                            successTip: 'Exato! Apelos urgentes sem autoria verificável caracterizam desinformação/clickbait.',
                            hintOnWrong: 'Textos com promessas milagrosas e sem fonte não são científicos!'
                        },
                        {
                            badge: '📊',
                            tabLabel: 'Manchete 2',
                            promptHTML: '"Segundo o IBGE (2025), acesso à internet cresceu no Nordeste."',
                            solvedHTML: 'Diagnóstico: <span class="text-emerald-300">Fonte confiável</span> (Dado público)',
                            goalTitle: 'PAINEL CHECAGEM',
                            items: [{ label: 'Boato anônimo' }, { label: 'Fonte confiável' }, { label: 'Opinião pessoal' }],
                            answer: 'Fonte confiável',
                            initialHint: 'A notícia cita instituição oficial e recorte temporal. Pegue o selo!',
                            successTip: 'Muito bem! Citação de dados institucionais e autoria garante confiabilidade.',
                            hintOnWrong: 'O IBGE é um órgão oficial de pesquisa, não boato!'
                        },
                        {
                            badge: '✍️',
                            tabLabel: 'Manchete 3',
                            promptHTML: '"Para mim, o transporte público deveria ser gratuito aos domingos."',
                            solvedHTML: 'Diagnóstico: <span class="text-emerald-300">Opinião / Tese</span> (Subjetivo)',
                            goalTitle: 'PAINEL CHECAGEM',
                            items: [{ label: 'Fato comprovado' }, { label: 'Opinião / Tese' }, { label: 'Notícia neutra' }],
                            answer: 'Opinião / Tese',
                            initialHint: 'A expressão "Para mim" e o verbo "deveria" marcam posicionamento.',
                            successTip: 'Perfeito! Saber distinguir fato de opinião é essencial na leitura crítica.',
                            hintOnWrong: 'Repare na marca subjetiva "Para mim" no início da frase!'
                        }
                    ],
                    quiz: {
                        question: 'Ao avaliar a confiabilidade de uma informação digital (EM13CO14), qual critério é fundamental verificar primeiro?',
                        correct: 2,
                        successMsg: '🎉 Perfeito! Autoria, fonte e propósito comunicativo são pilares da checagem.',
                        retryMsg: 'Lembre-se: quantidade de curtidas não garante veracidade. Verifique autoria e fontes!',
                        options: [
                            { title: 'O número de curtidas e compartilhamentos', desc: 'Posts virais também podem conter desinformação.' },
                            { title: 'A autoria, a fonte citada e o propósito da mensagem', desc: 'Identifica quem produziu, com que evidências e com qual intenção.' },
                            { title: 'Apenas o uso de letras maiúsculas no título', desc: 'Caixa alta costuma indicar apelo emocional, não credibilidade.' }
                        ]
                    }
                });
            }
        },

        // FASE 2 (EM13LGG101LP04PE - Efeitos de Humor e Ironia)
        {
            phase: 2,
            title: 'Humor, Ironia e Criticidade: O Laboratório de Sentidos',
            desc: 'Identifique marcas linguísticas, semânticas e discursivas responsáveis pela ironia e crítica social.',
            type: 'custom',
            render: function(containerId) {
                window.createPortPlatformGame({
                    containerId,
                    phase: 2,
                    tag: 'HUMOR E IRONIA',
                    headerTitle: 'Laboratório de Sentidos: Literal vs. Irônico',
                    themeIcon: '🎭',
                    missionText: 'Leia o enunciado contextualizado, colete o efeito de sentido predominante e entregue no DECODIFICADOR!',
                    rounds: [
                        {
                            badge: '☔',
                            tabLabel: 'Cena 1: Chuva',
                            promptHTML: 'Debaixo de temporal, sem guarda-chuva: "Que dia lindo para passear!"',
                            solvedHTML: 'Efeito: <span class="text-emerald-300">Ironia situacional</span> (Oposto)',
                            goalTitle: 'DECODIFICADOR',
                            items: [{ label: 'Ironia situacional' }, { label: 'Elogio literal' }, { label: 'Ordem direta' }],
                            answer: 'Ironia situacional',
                            initialHint: 'O falante afirma o oposto do que o contexto mostra. Pegue o efeito!',
                            successTip: 'Isso! A ironia nasce do contraste entre o dito e o contexto real.',
                            hintOnWrong: 'Ele não está elogiando o temporal literalmente!'
                        },
                        {
                            badge: '📱',
                            tabLabel: 'Cena 2: Tirinha',
                            promptHTML: 'Charge: "Conectados 24h na rede, mas sem conversar dentro de casa."',
                            solvedHTML: 'Efeito: <span class="text-emerald-300">Crítica social</span> (Paradoxo)',
                            goalTitle: 'DECODIFICADOR',
                            items: [{ label: 'Manual técnico' }, { label: 'Crítica social' }, { label: 'Receita médica' }],
                            answer: 'Crítica social',
                            initialHint: 'O contraste entre "conectados" e "sem conversar" gera qual intenção?',
                            successTip: 'Excelente! Charges e tirinhas usam o humor e a contradição para criticar hábitos.',
                            hintOnWrong: 'Observe a oposição crítica entre conexão virtual e distanciamento familiar!'
                        }
                    ],
                    quiz: {
                        question: 'Como o efeito de ironia é construído em textos verbais e multimodais?',
                        correct: 1,
                        successMsg: '🎉 Correto! A ironia depende da relação crítica entre o texto e o contexto.',
                        retryMsg: 'Pense em como o sentido real contraria o sentido literal das palavras.',
                        options: [
                            { title: 'Pelo contraste intencional entre o sentido literal e o contexto', desc: 'O interlocutor percebe a crítica ou o humor pela quebra de expectativa.' },
                            { title: 'Pela repetição exata de definições do dicionário', desc: 'Definições literais buscam objetividade, não ironia.' },
                            { title: 'Pela ausência completa de contexto comunicativo', desc: 'Sem contexto, a ironia não pode ser inferida.' }
                        ]
                    }
                });
            }
        },

        // FASE 3 (EM13LGG201LP20PE - Funções da Linguagem)
        {
            phase: 3,
            title: 'Funções da Linguagem: A Central de Comunicação',
            desc: 'Reconheça o foco de cada ato comunicativo: emotiva, conativa, referencial, poética, fática ou metalinguística.',
            type: 'custom',
            render: function(containerId) {
                window.createPortPlatformGame({
                    containerId,
                    phase: 3,
                    tag: 'FUNÇÕES DA LINGUAGEM',
                    headerTitle: 'Central de Comunicação: Qual é o Foco da Mensagem?',
                    themeIcon: '📡',
                    missionText: 'Identifique a função da linguagem predominante em cada trecho, colete a cápsula e leve à ANTENA!',
                    rounds: [
                        {
                            badge: '📢',
                            tabLabel: 'Trecho 1: Campanha',
                            promptHTML: '"Doe sangue, salve vidas! Procure o hemocentro hoje."',
                            solvedHTML: 'Função: <span class="text-emerald-300">Conativa / Apelativa</span> (Leitor)',
                            goalTitle: 'ANTENA',
                            items: [{ label: 'Conativa / Apelativa' }, { label: 'Metalinguística' }, { label: 'Fática' }],
                            answer: 'Conativa / Apelativa',
                            initialHint: 'Verbos no imperativo ("Doe", "Procure") focam no receptor!',
                            successTip: 'Perfeito! A função conativa busca convencer ou orientar o interlocutor.',
                            hintOnWrong: 'Quando o texto tenta convencer o leitor com imperativos, é função conativa!'
                        },
                        {
                            badge: '📖',
                            tabLabel: 'Trecho 2: Dicionário',
                            promptHTML: '"Verbo é a palavra que exprime ação, estado ou fenômeno."',
                            solvedHTML: 'Função: <span class="text-emerald-300">Metalinguística</span> (Código)',
                            goalTitle: 'ANTENA',
                            items: [{ label: 'Emotiva' }, { label: 'Metalinguística' }, { label: 'Fática' }],
                            answer: 'Metalinguística',
                            initialHint: 'A língua está explicando a própria língua (o código)!',
                            successTip: 'Muito bem! Código explicando o próprio código = função metalinguística.',
                            hintOnWrong: 'Quando o português define uma classe gramatical do português, temos metalinguagem!'
                        },
                        {
                            badge: '☎️',
                            tabLabel: 'Trecho 3: Contato',
                            promptHTML: '"Alô? Está me ouvindo bem? Oi, bom dia!"',
                            solvedHTML: 'Função: <span class="text-emerald-300">Fática</span> (Canal)',
                            goalTitle: 'ANTENA',
                            items: [{ label: 'Referencial' }, { label: 'Poética' }, { label: 'Fática' }],
                            answer: 'Fática',
                            initialHint: 'Expressões usadas para abrir, testar ou manter o canal de contato!',
                            successTip: 'Show! Testar o canal de comunicação é marca da função fática.',
                            hintOnWrong: '"Alô?" e "Está me ouvindo?" testam o canal de comunicação!'
                        }
                    ],
                    quiz: {
                        question: 'Em um poema que explora rimas, ritmo e sonoridade das palavras, qual função da linguagem ganha destaque?',
                        correct: 3,
                        successMsg: '🎉 Excelente! A função poética valoriza a elaboração estética da própria mensagem.',
                        retryMsg: 'Relembre: foco na estética e construção da mensagem = função poética.',
                        options: [
                            { title: 'Função Fática', desc: 'Foca apenas em testar o canal de comunicação.' },
                            { title: 'Função Referencial', desc: 'Prioriza a informação objetiva e denotativa.' },
                            { title: 'Função Poética', desc: 'Centra-se na elaboração estética, sonora e expressiva da mensagem.' }
                        ]
                    }
                });
            }
        },

        // FASE 4 (EM13LGG201LP20PE - Figuras de Linguagem e Expressividade)
        {
            phase: 4,
            title: 'Figuras de Linguagem: A Oficina Poética',
            desc: 'Explore recursos estilísticos como metáfora, hipérbole e personificação na construção de sentidos figurados.',
            type: 'custom',
            render: function(containerId) {
                window.createPortPlatformGame({
                    containerId,
                    phase: 4,
                    tag: 'ESTILÍSTICA E LITERATURA',
                    headerTitle: 'Oficina Poética: Metáfora, Hipérbole e Personificação',
                    themeIcon: '✒️',
                    missionText: 'Leia o verso ou expressão figurada, colete a figura de linguagem correspondente e entregue no LIVRO!',
                    rounds: [
                        {
                            badge: '🔥',
                            tabLabel: 'Verso 1',
                            promptHTML: '"Meu coração é um balde despejado." (Fernando Pessoa)',
                            solvedHTML: 'Recurso: <span class="text-emerald-300">Metáfora</span> (Comparação implícita)',
                            goalTitle: 'LIVRO POÉTICO',
                            items: [{ label: 'Metáfora' }, { label: 'Pleonasmo' }, { label: 'Eufemismo' }],
                            answer: 'Metáfora',
                            initialHint: 'Há uma comparação subjetiva sem usar conectivo como "tal qual".',
                            successTip: 'Perfeito! A metáfora aproxima dois elementos por semelhança subjetiva.',
                            hintOnWrong: 'Não há atenuação (eufemismo) nem repetição (pleonasmo), mas comparação implícita!'
                        },
                        {
                            badge: '🌊',
                            tabLabel: 'Verso 2',
                            promptHTML: '"Chorei rios de lágrimas esperando o resultado."',
                            solvedHTML: 'Recurso: <span class="text-emerald-300">Hipérbole</span> (Exagero expressivo)',
                            goalTitle: 'LIVRO POÉTICO',
                            items: [{ label: 'Antítese' }, { label: 'Hipérbole' }, { label: 'Ironia' }],
                            answer: 'Hipérbole',
                            initialHint: '"Rios de lágrimas" expressa intensidade por meio de exagero.',
                            successTip: 'Isso mesmo! A hipérbole intensifica a ideia pelo exagero intencional.',
                            hintOnWrong: 'Chorar "rios" é um exagero expressivo!'
                        },
                        {
                            badge: '🍃',
                            tabLabel: 'Verso 3',
                            promptHTML: '"O vento sussurrava segredos nas folhas do sertão."',
                            solvedHTML: 'Recurso: <span class="text-emerald-300">Personificação</span> (Prosopopeia)',
                            goalTitle: 'LIVRO POÉTICO',
                            items: [{ label: 'Personificação' }, { label: 'Hipérbole' }, { label: 'Metonímia' }],
                            answer: 'Personificação',
                            initialHint: 'Atribuir ação humana ("sussurrar segredos") ao vento!',
                            successTip: 'Excelente! Atribuir ações humanas a seres inanimados é personificação/prosopopeia.',
                            hintOnWrong: 'O vento ganhou uma característica humana: sussurrar segredos!'
                        }
                    ],
                    quiz: {
                        question: 'Qual figura de linguagem ocorre quando aproximamos palavras de sentidos opostos, como em "O amor é fogo que arde sem se ver / é ferida que dói e não se sente"?',
                        correct: 2,
                        successMsg: '🎉 Muito bem! A oposição de ideias/termos caracteriza a antítese (e o paradoxo).',
                        retryMsg: 'Observe o contraste entre "arde / sem se ver" e "dói / não se sente".',
                        options: [
                            { title: 'Onomatopeia', desc: 'Imitação escrita de sons e ruídos.' },
                            { title: 'Antítese / Paradoxo', desc: 'Aproximação de ideias opostas ou contraditórias para gerar tensão poética.' },
                            { title: 'Aliteração', desc: 'Repetição intencional de sons consonantais.' }
                        ]
                    }
                });
            }
        },

        // FASE 5 (EM13LGG201LP20PE / EM13LP20PEa - Gêneros Literários e Culturas Juvenis)
        {
            phase: 5,
            title: 'Gêneros Literários e Slams: O Palco Cultural',
            desc: 'Diferencie especificidades da crônica, do conto, do poema e das batalhas de poesia falada (slam).',
            type: 'custom',
            render: function(containerId) {
                window.createPortPlatformGame({
                    containerId,
                    phase: 5,
                    tag: 'LETRAMENTO LITERÁRIO',
                    headerTitle: 'Palco Cultural: Crônica, Conto e Slam Juvenil',
                    themeIcon: '🎤',
                    missionText: 'Leia a característica literária, pegue o gênero correspondente e entregue no MICROFONE!',
                    rounds: [
                        {
                            badge: '☕',
                            tabLabel: 'Gênero 1',
                            promptHTML: 'Narrativa breve inspirada em fatos do cotidiano urbano e atual.',
                            solvedHTML: 'Gênero: <span class="text-emerald-300">Crônica</span> (Cotidiano)',
                            goalTitle: 'PALCO',
                            items: [{ label: 'Crônica' }, { label: 'Epopeia' }, { label: 'Bula' }],
                            answer: 'Crônica',
                            initialHint: 'Texto curto, leve ou reflexivo sobre cenas do dia a dia.',
                            successTip: 'Boa! A crônica transforma acontecimentos banais do cotidiano em literatura.',
                            hintOnWrong: 'O gênero que retrata o dia a dia de forma breve é a crônica!'
                        },
                        {
                            badge: '✊',
                            tabLabel: 'Gênero 2',
                            promptHTML: 'Poesia falada competitiva com crítica social e performance oral.',
                            solvedHTML: 'Gênero: <span class="text-emerald-300">Slam poético</span> (Oralidade)',
                            goalTitle: 'PALCO',
                            items: [{ label: 'Editorial' }, { label: 'Slam poético' }, { label: 'Relatório' }],
                            answer: 'Slam poético',
                            initialHint: 'Manifestação literária das culturas juvenis que une poesia e voz!',
                            successTip: 'Excelente! O slam valoriza a oralidade, o protagonismo juvenil e os Direitos Humanos.',
                            hintOnWrong: 'Procure a batalha de poesia falada das culturas juvenis!'
                        }
                    ],
                    quiz: {
                        question: 'Segundo o currículo de Língua Portuguesa, qual é o papel social de práticas como saraus e batalhas de slam?',
                        correct: 1,
                        successMsg: '🎉 Perfeito! A arte literária atua como expressão cultural, resistência e reflexão social.',
                        retryMsg: 'Pense no caráter coletivo, crítico e expressivo dos saraus e slams.',
                        options: [
                            { title: 'Compartilhar vivências, denunciar problemas e promover reflexão social', desc: 'A literatura juvenil articula estética, identidade e cidadania.' },
                            { title: 'Substituir completamente a leitura de livros impressos', desc: 'As práticas orais ampliam e dialogam com a leitura literária.' },
                            { title: 'Restringir a poesia apenas a regras métricas antigas', desc: 'O slam valoriza a liberdade expressiva e a oralidade contemporânea.' }
                        ]
                    }
                });
            }
        },

        // FASE 6 (EM13LGG301LP26PE - Coerência e Coesão Textual)
        {
            phase: 6,
            title: 'Coerência e Coesão: A Arquitetura do Texto',
            desc: 'Garanta unidade temática, progressão e articulação lógica escolhendo os conectores adequados.',
            type: 'custom',
            render: function(containerId) {
                window.createPortPlatformGame({
                    containerId,
                    phase: 6,
                    tag: 'TEXTUALIDADE E COESÃO',
                    headerTitle: 'Arquitetura do Texto: Conectivos e Progressão',
                    themeIcon: '🧱',
                    missionText: 'Observe a relação de sentido entre as orações, pegue o conectivo adequado e feche o BLOCO!',
                    rounds: [
                        {
                            badge: '⚖️',
                            tabLabel: 'Relação: Concessão',
                            promptHTML: '"[ _________ ] chovesse forte, os estudantes foram ao sarau."',
                            solvedHTML: '"<span class="text-emerald-300">Embora</span> chovesse forte, foram ao sarau."',
                            goalTitle: 'BLOCO TEXTUAL',
                            items: [{ label: 'Embora' }, { label: 'Portanto' }, { label: 'Porque' }],
                            answer: 'Embora',
                            initialHint: 'Há uma ressalva/quebra de expectativa (chuva x ida ao sarau).',
                            successTip: 'Perfeito! "Embora" introduz uma concessão sem impedir a ação principal.',
                            hintOnWrong: '"Portanto" indica conclusão; aqui temos uma oposição/concessão!'
                        },
                        {
                            badge: '🎯',
                            tabLabel: 'Relação: Conclusão',
                            promptHTML: '"Os dados foram checados; [ _________ ], a notícia é segura."',
                            solvedHTML: '"...checados; <span class="text-emerald-300">portanto</span>, a notícia é segura."',
                            goalTitle: 'BLOCO TEXTUAL',
                            items: [{ label: 'Contudo' }, { label: 'Portanto' }, { label: 'Caso' }],
                            answer: 'Portanto',
                            initialHint: 'A segunda oração apresenta a consequência lógica da primeira!',
                            successTip: 'Muito bem! "Portanto" articula conclusão de forma coesa.',
                            hintOnWrong: 'Procure o conectivo conclusivo ("logo", "portanto")!'
                        }
                    ],
                    quiz: {
                        question: 'O que garante que um texto tenha COERÊNCIA além do uso correto de conectivos?',
                        correct: 3,
                        successMsg: '🎉 Exato! Unidade temática, progressão e não contradição sustentam o sentido global.',
                        retryMsg: 'Relembre os critérios de coerência: unidade temática, progressão e não contradição.',
                        options: [
                            { title: 'Apenas o tamanho longo dos parágrafos', desc: 'Textos longos sem progressão podem ser incoerentes.' },
                            { title: 'O uso de palavras difíceis sem relação com o tema', desc: 'Fugir do tema quebra a unidade temática.' },
                            { title: 'Unidade temática, relevância informativa, progressão e não contradição', desc: 'Garantem que as ideias avancem com lógica e clareza.' }
                        ]
                    }
                });
            }
        },

        // FASE 7 (EM13LGG402LP36PE / EM13LP10PE - Variação Linguística e Combate ao Preconceito)
        {
            phase: 7,
            title: 'Variação Linguística: O Mapa Vivo do Português',
            desc: 'Compreenda as dimensões regional, histórica, social e etária da língua e combata o preconceito linguístico.',
            type: 'custom',
            render: function(containerId) {
                window.createPortPlatformGame({
                    containerId,
                    phase: 7,
                    tag: 'VARIAÇÃO LINGUÍSTICA',
                    headerTitle: 'O Mapa Vivo do Português: Dimensões da Variação',
                    themeIcon: '🗺️',
                    missionText: 'Identifique o tipo de variação linguística de cada exemplo, pegue o selo e entregue no MAPA!',
                    rounds: [
                        {
                            badge: '🌽',
                            tabLabel: 'Exemplo 1: Regional',
                            promptHTML: '"Macaxeira" (Nordeste), "Aipim" (Sudeste) e "Mandioca" (Centro-Oeste).',
                            solvedHTML: 'Dimensão: <span class="text-emerald-300">Variação regional</span> (Diatópica)',
                            goalTitle: 'MAPA BRASIL',
                            items: [{ label: 'Variação regional' }, { label: 'Variação histórica' }, { label: 'Erro gramatical' }],
                            answer: 'Variação regional',
                            initialHint: 'Palavras diferentes para o mesmo alimento conforme o lugar do Brasil.',
                            successTip: 'Isso! A variação regional reflete a riqueza cultural de cada território.',
                            hintOnWrong: 'Não é erro gramatical, mas diferença lexical entre regiões!'
                        },
                        {
                            badge: '📜',
                            tabLabel: 'Exemplo 2: Histórica',
                            promptHTML: '"Vossa Mercê" → "Vosmicê" → "Você" → "Vc".',
                            solvedHTML: 'Dimensão: <span class="text-emerald-300">Variação histórica</span> (Diacrônica)',
                            goalTitle: 'MAPA BRASIL',
                            items: [{ label: 'Variação técnica' }, { label: 'Variação histórica' }, { label: 'Gíria jurídica' }],
                            answer: 'Variação histórica',
                            initialHint: 'Transformação da palavra ao longo dos séculos!',
                            successTip: 'Perfeito! A língua é viva e se transforma historicamente no tempo.',
                            hintOnWrong: 'Observe a evolução temporal da forma de tratamento ao longo do tempo!'
                        }
                    ],
                    quiz: {
                        question: 'Por que a Sociolinguística afirma que o "preconceito linguístico" é um julgamento social e não científico?',
                        correct: 2,
                        successMsg: '🎉 Excelente! Toda variedade possui regras próprias e cumpre função comunicativa.',
                        retryMsg: 'Lembre-se: a língua é heterogênea e nenhuma variedade é inferior à outra.',
                        options: [
                            { title: 'Porque só existe uma única forma correta de falar no Brasil inteiro', desc: 'A língua portuguesa apresenta múltiplas variedades legítimas.' },
                            { title: 'Porque toda variedade linguística é funcional e estigmatizar falantes discrimina sua origem social/regional', desc: 'O preconceito linguístico transforma diferenças culturais em exclusão social.' },
                            { title: 'Porque as gírias são proibidas pela Constituição', desc: 'Não há proibição; trata-se de adequação ao contexto.' }
                        ]
                    }
                });
            }
        },

        // FASE 8 (EM13LGG402LP37PE - Adequação Linguística e Registro)
        {
            phase: 8,
            title: 'Adequação ao Contexto: O Estúdio de Registros',
            desc: 'Ajuste o nível de formalidade (norma-padrão ou registro informal) ao gênero textual e ao interlocutor.',
            type: 'custom',
            render: function(containerId) {
                window.createPortPlatformGame({
                    containerId,
                    phase: 8,
                    tag: 'ADEQUAÇÃO COMUNICATIVA',
                    headerTitle: 'Estúdio de Registros: Formal x Informal',
                    themeIcon: '🎚️',
                    missionText: 'Analise a situação comunicativa, colete o registro mais adequado e ajuste o PAINEL!',
                    rounds: [
                        {
                            badge: '🏛️',
                            tabLabel: 'Situação 1: Ofício',
                            promptHTML: 'Solicitação oficial de reforma da quadra enviada à Secretaria de Educação.',
                            solvedHTML: 'Registro: <span class="text-emerald-300">Norma-padrão formal</span>',
                            goalTitle: 'PAINEL ESTÚDIO',
                            items: [{ label: 'Norma-padrão formal' }, { label: 'Gíria de rede social' }, { label: 'Abreviações digitais' }],
                            answer: 'Norma-padrão formal',
                            initialHint: 'Documento institucional dirigido a órgão público exige formalidade.',
                            successTip: 'Boa! Gêneros oficiais pedem impessoalidade e norma-padrão.',
                            hintOnWrong: 'Um ofício oficial não deve usar gírias ou abreviações de chat!'
                        },
                        {
                            badge: '💬',
                            tabLabel: 'Situação 2: Mensagem',
                            promptHTML: 'Áudio rápido no grupo da turma combinando o ensaio do sarau.',
                            solvedHTML: 'Registro: <span class="text-emerald-300">Coloquial espontâneo</span>',
                            goalTitle: 'PAINEL ESTÚDIO',
                            items: [{ label: 'Juridiquês arcaico' }, { label: 'Coloquial espontâneo' }, { label: 'Ata notarial' }],
                            answer: 'Coloquial espontâneo',
                            initialHint: 'Interação próxima entre colegas em ambiente digital cotidiano.',
                            successTip: 'Perfeito! Adequar o registro significa escolher a linguagem certa para cada situação.',
                            hintOnWrong: 'Entre colegas de turma, o registro coloquial é natural e adequado!'
                        }
                    ],
                    quiz: {
                        question: 'O conceito de "adequação linguística" ensina que um falante competente é aquele que:',
                        correct: 1,
                        successMsg: '🎉 Perfeito! Competência comunicativa é saber transitar entre diferentes registros.',
                        retryMsg: 'Pense em como mudamos nossa fala conforme o gênero, o público e o propósito.',
                        options: [
                            { title: 'Adapta seu estilo e variedade linguística ao interlocutor, ao gênero e à situação', desc: 'Usa a norma-padrão quando exigida e registros informais em contextos cotidianos.' },
                            { title: 'Fala exatamente igual em uma entrevista de emprego e na praia com amigos', desc: 'Desconsiderar o contexto pode gerar inadequação comunicativa.' },
                            { title: 'Corrige agressivamente os colegas em conversas informais', desc: 'Isso caracteriza preconceito linguístico, não adequação.' }
                        ]
                    }
                });
            }
        },

        // FASE 9 (EM13LP32 / EM13CO21 - Textos Multissemióticos, Gráficos e Infográficos)
        {
            phase: 9,
            title: 'Leitura de Infográficos e Dados: O Observatório Digital',
            desc: 'Integre linguagem verbal, visual e numérica para interpretar gráficos, tabelas e infográficos com precisão.',
            type: 'custom',
            render: function(containerId) {
                window.createPortPlatformGame({
                    containerId,
                    phase: 9,
                    tag: 'TEXTOS MULTISSEMIÓTICOS',
                    headerTitle: 'Observatório Digital: Leitura de Gráficos e Infográficos',
                    themeIcon: '📈',
                    missionText: 'Combine os elementos visuais e verbais de pesquisa, colete a leitura correta e leve ao TERMINAL!',
                    rounds: [
                        {
                            badge: '📊',
                            tabLabel: 'Elemento 1: Legenda',
                            promptHTML: 'Gráfico de barras sobre leitura juvenil sem legenda de cores nem fonte.',
                            solvedHTML: 'Diagnóstico: <span class="text-emerald-300">Dado incompleto</span> (Sem legenda)',
                            goalTitle: 'TERMINAL DADOS',
                            items: [{ label: 'Dado incompleto' }, { label: 'Pesquisa validada' }, { label: 'Poema lírico' }],
                            answer: 'Dado incompleto',
                            initialHint: 'Sem legenda e sem fonte, não é possível interpretar os percentuais com rigor.',
                            successTip: 'Isso! Todo gráfico confiável precisa de título, legenda, eixos e fonte.',
                            hintOnWrong: 'Sem legenda, as barras não informam o que cada cor representa!'
                        },
                        {
                            badge: '🗺️',
                            tabLabel: 'Elemento 2: Infográfico',
                            promptHTML: 'Combinação de ícones, setas de fluxo e textos curtos explicando um processo.',
                            solvedHTML: 'Gênero: <span class="text-emerald-300">Infográfico</span> (Multissemiótico)',
                            goalTitle: 'TERMINAL DADOS',
                            items: [{ label: 'Soneto clássico' }, { label: 'Infográfico' }, { label: 'Crônica esportiva' }],
                            answer: 'Infográfico',
                            initialHint: 'Gênero multissemiótico que sintetiza ideias complexas visualmente!',
                            successTip: 'Excelente! O infográfico articula imagem e texto para clareza informativa.',
                            hintOnWrong: 'O gênero que une ícones, diagramas e texto explicativo é o infográfico!'
                        }
                    ],
                    quiz: {
                        question: 'Ao selecionar dados de diferentes fontes para uma pesquisa escolar (EM13LP32), o que devemos fazer se dois gráficos apresentarem números divergentes?',
                        correct: 2,
                        successMsg: '🎉 Excelente! Comparar metodologia, ano de coleta e confiabilidade das fontes é essencial.',
                        retryMsg: 'Não basta escolher qualquer número: compare datas, metodologia e fontes.',
                        options: [
                            { title: 'Inventar uma média qualquer sem citar nenhuma fonte', desc: 'Isso compromete a ética e o rigor da pesquisa.' },
                            { title: 'Comparar os contextos de produção, anos de coleta e confiabilidade das instituições', desc: 'Explica o motivo da diferença e garante rigor científico.' },
                            { title: 'Copiar apenas o gráfico mais colorido', desc: 'A estética não substitui a verificação metodológica.' }
                        ]
                    }
                });
            }
        },

        // FASE 10 (EM13LGG305LP33PE - Argumentação, Ética e Intervenção Social)
        {
            phase: 10,
            title: 'Argumentação e Intervenção Social: A Assembleia Cidadã',
            desc: 'Construa pontos de vista fundamentados, éticos e empáticos para propor intervenções em problemas reais.',
            type: 'custom',
            render: function(containerId) {
                window.createPortPlatformGame({
                    containerId,
                    phase: 10,
                    tag: 'ARGUMENTAÇÃO E CIDADANIA',
                    headerTitle: 'Assembleia Cidadã: Tese, Argumento e Intervenção',
                    themeIcon: '⚖️',
                    missionText: 'Colete a peça argumentativa ética e fundamentada para completar a proposta na TRIBUNA!',
                    rounds: [
                        {
                            badge: '💡',
                            tabLabel: 'Etapa 1: Evidência',
                            promptHTML: 'Para defender bibliotecas comunitárias, o melhor respaldo é:',
                            solvedHTML: 'Respaldo: <span class="text-emerald-300">Dados de leitura</span> (Evidência)',
                            goalTitle: 'TRIBUNA',
                            items: [{ label: 'Dados de leitura' }, { label: 'Ataque pessoal' }, { label: 'Achismo sem base' }],
                            answer: 'Dados de leitura',
                            initialHint: 'Um argumento consistente apoia-se em fatos, pesquisas ou exemplos reais.',
                            successTip: 'Perfeito! Argumentos sólidos usam evidências e respeitam os interlocutores.',
                            hintOnWrong: 'Ataques pessoais e achismos enfraquecem a argumentação ética!'
                        },
                        {
                            badge: '🤝',
                            tabLabel: 'Etapa 2: Intervenção',
                            promptHTML: 'Proposta de ação escolar contra o cyberbullying:',
                            solvedHTML: 'Ação: <span class="text-emerald-300">Oficinas e acolhimento</span> (Ético)',
                            goalTitle: 'TRIBUNA',
                            items: [{ label: 'Expor alunos na rede' }, { label: 'Oficinas e acolhimento' }, { label: 'Ignorar denúncias' }],
                            answer: 'Oficinas e acolhimento',
                            initialHint: 'Toda intervenção social deve respeitar os Direitos Humanos e a empatia!',
                            successTip: 'Sensacional! Intervenções cidadãs articulam prevenção, diálogo e direitos.',
                            hintOnWrong: 'Expor pessoas viola a ética e os Direitos Humanos!'
                        }
                    ],
                    quiz: {
                        question: 'Quais elementos tornam uma proposta de intervenção social completa, ética e eficaz?',
                        correct: 2,
                        successMsg: '🎉 Parabéns! Você concluiu todas as 10 fases de Língua Portuguesa do 1º Ano!',
                        retryMsg: 'Lembre-se: uma boa intervenção define agente, ação, meio e finalidade com respeito aos Direitos Humanos.',
                        options: [
                            { title: 'Apenas reclamar do problema sem apontar responsáveis ou caminhos', desc: 'A reclamação isolada não constitui proposta de intervenção.' },
                            { title: 'Definir ação concreta, agentes responsáveis, meios de execução e respeito aos Direitos Humanos', desc: 'Une viabilidade prática, argumentação crítica e compromisso ético.' },
                            { title: 'Usar linguagem ofensiva para vencer o debate', desc: 'O trato cordial e empático é requisito ético da argumentação.' }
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
// GATILHO AUTOMÁTICO DE RENDERIZAÇÃO DAS 10 FASES DE LÍNGUA PORTUGUESA
// =========================================================================
(function autoAttachPortuguesePhase() {
    const checkAndRenderPortuguese = () => {
        const gameModal = document.getElementById('gameSimModal');
        const playground = document.getElementById('gamePlayground');

        if (!gameModal || gameModal.classList.contains('hidden') || !playground) return;

        // PROTEÇÃO: Se o modal aberto for de Química, ignora o script de Português
        const modalText = (gameModal.innerText || '').toLowerCase();
        if (modalText.includes('química') || modalText.includes('quimica') || modalText.includes('reator') || modalText.includes('usina ecoquímica')) return;

        const phaseTitle = document.getElementById('gameModalTitle')?.textContent || '';
        const phases = window.phasesDatabase?.['portugues']?.['1em'];
        if (!phases) return;

        // Matchers mais específicos para evitar conflitos com Química
        const matchers = [
            { idx: 0, keys: ['Redação Digital', 'Checagem de Fatos'] },
            { idx: 1, keys: ['Laboratório de Sentidos', 'Humor e Ironia'] },
            { idx: 2, keys: ['Central de Comunicação', 'Funções da Linguagem'] },
            { idx: 3, keys: ['Oficina Poética', 'Figuras de Linguagem'] },
            { idx: 4, keys: ['Palco Cultural', 'Slam'] },
            { idx: 5, keys: ['Arquitetura do Texto', 'Coerência'] },
            { idx: 6, keys: ['Mapa Vivo', 'Variação Linguística'] },
            { idx: 7, keys: ['Estúdio de Registros', 'Adequação'] },
            { idx: 8, keys: ['Observatório Digital', 'Multissemióticos'] },
            { idx: 9, keys: ['Assembleia Cidadã', 'Argumentação'] }
        ];

        for (const m of matchers) {
            if (m.keys.some(k => phaseTitle.includes(k))) {
                const phaseNum = m.idx + 1;
                if (!playground.querySelector(`#portCanvas-${phaseNum}`)) {
                    phases[m.idx].render('gamePlayground');
                }
                break;
            }
        }
    };

    const observer = new MutationObserver(checkAndRenderPortuguese);

    if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            observer.observe(document.body, { childList: true, subtree: true, attributes: true });
        });
    }
})();