// MATEMÁTICA - 1º ANO ENSINO MÉDIO (Currículo de Pernambuco / BNCC)
// 10 Jogos Interativos: Boneco animado + Clicar e Arrastar + Questionamento Final em Todas as Fases
window.phasesDatabase = window.phasesDatabase || {};

(function () {
    const MG = window.MG = {};
    const T = [
        'Notação Científica: O Corredor das Potências de 10',
        'Educação Financeira: A Corrida dos Dois Cofres',
        'Progressão Aritmética: A Ponte dos Degraus Iguais',
        'Progressão Geométrica: O Elevador Multiplicador',
        'Teorema de Pitágoras: A Tirolesa do Triângulo',
        'Sistemas Lineares: O Encontro nos Trilhos',
        'Análise Combinatória: O Guarda-Roupa do Festival',
        'Probabilidade: A Trilha das Bolinhas Coloridas',
        'Geometria Espacial: A Eclusa do Canal',
        'Gráficos e Porcentagem: O Painel da Feira'
    ];

    // =====================================================================
    // MOTOR COMUM (PADRÃO FÍSICA + CAIXAS DE QUESTIONAMENTO FINAL)
    // =====================================================================
    MG.el = id => document.getElementById('gamePlayground') || (typeof id === 'string' ? document.getElementById(id) : id);

    MG.css = () => {
        if (document.getElementById('mgStyle')) return;
        const s = document.createElement('style');
        s.id = 'mgStyle';
        s.textContent = `
        .mg-card{min-width:56px;min-height:48px;padding:.5rem .85rem;border-radius:.85rem;background:#162740;border:2px solid #38bdf8;color:#f8fafc;font-weight:800;font-size:.95rem;cursor:grab;touch-action:none;display:inline-flex;align-items:center;justify-content:center;user-select:none;-webkit-user-select:none;transition:transform .1s, background .15s}
        .mg-card:hover{background:#1e3a5f}
        .mg-card.mg-sel{background:#0284c7;border-color:#fde047;box-shadow:0 0 0 4px rgba(253,224,71,.35)}
        .mg-zone{border:2px dashed rgba(56,189,248,.6);border-radius:1rem;padding:.75rem;background:rgba(12,74,110,.2);transition:background .15s, border-color .15s;min-height:56px}
        .mg-zone.mg-hover{background:rgba(56,189,248,.28);border-color:#fde047}
        .mg-ghost{position:fixed;z-index:9999;pointer-events:none;opacity:.92;transform:translate(-50%,-50%) scale(1.05)}
        .mg-btn{padding:.55rem 1.1rem;border-radius:.8rem;font-weight:800;font-size:.85rem;cursor:pointer;min-height:44px;transition:all .15s}
        .mg-btn:disabled{opacity:.35;cursor:not-allowed}`;
        document.head.appendChild(s);
    };

    MG.say = (w, t, k) => {
        const m = w.querySelector('#mgMsg');
        if (!m) return;
        m.className = 'min-h-[28px] text-center text-sm font-bold px-2 ' + (k === 'ok' ? 'text-emerald-300' : k === 'hint' ? 'text-sky-200' : 'text-amber-300');
        m.innerHTML = t;
    };

    // Conclui a fase diretamente (usado após responder ao questionamento final)
    MG.completeNow = (w, n, msg) => {
        MG.say(w, msg, 'ok');
        const l = w.querySelector('#mgLearn');
        if (w._learn) {
            l.innerHTML = '<strong class="text-emerald-300">📘 O que você aprendeu:</strong> ' + w._learn;
            l.classList.remove('hidden');
        }
        w.querySelector('#mgDone').classList.remove('hidden');
        if (window.gameProgress) window.gameProgress.completePhase('matematica', '1em', n);
    };

    // Questionamento obrigatório ao final da fase (padrão Física)
    MG.finish = (w, n, msg) => {
        const fq = w._finalQ;
        if (fq) {
            w._lock = true;
            MG.ask(w, fq.q, fq.opts, fq.ok, fq.hint, () => {
                w._lock = false;
                MG.completeNow(w, n, msg);
            }, '🏁 Questionamento Final');
        } else {
            MG.completeNow(w, n, msg);
        }
    };

    // Caixa dinâmica de pergunta para o usuário acertar ou errar
    MG.ask = (w, q, opts, okIdx, hint, onOk, badge) => {
        const b = w.querySelector('#mgAsk');
        b.classList.remove('hidden');
        b.innerHTML = `
            <div class="text-center text-xs font-extrabold uppercase tracking-wider text-amber-300 mb-1">${badge || '🤔 Desafio de Raciocínio'}</div>
            <div class="text-center text-sm font-extrabold text-amber-100 mb-3">${q}</div>
            <div class="flex flex-wrap justify-center gap-2.5">
                ${opts.map((o, i) => `<button type="button" data-o="${i}" class="mg-btn bg-[#0d1d33] border-2 border-slate-600 hover:border-sky-400 text-slate-100 font-mono">${o}</button>`).join('')}
            </div>`;
        MG.say(w, 'Responda à pergunta abaixo para validar e avançar!', 'hint');
        b.querySelectorAll('[data-o]').forEach(btn => {
            btn.onclick = () => {
                if (+btn.dataset.o === okIdx) {
                    btn.classList.remove('border-slate-600', 'hover:border-sky-400');
                    btn.classList.add('border-emerald-400', 'bg-emerald-500/20', 'text-emerald-200');
                    b.querySelectorAll('[data-o]').forEach(x => x.disabled = true);
                    setTimeout(() => {
                        b.classList.add('hidden');
                        onOk();
                    }, 650);
                } else {
                    btn.disabled = true;
                    btn.classList.add('border-rose-500/60', 'text-rose-300');
                    MG.say(w, 'Quase! ' + hint, 'try');
                }
            };
        });
    };

    MG.loop = (w, fn) => {
        let last = performance.now(), t = 0;
        const tick = now => {
            if (!w.isConnected) return;
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now; t += dt;
            fn(t, dt);
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    MG.txt = (c, t, x, y, col, sz, al) => {
        c.fillStyle = col;
        c.font = `bold ${sz || 12}px sans-serif`;
        c.textAlign = al || 'center';
        c.fillText(t, x, y);
    };

    MG.person = (c, x, gy, s, ph, o = {}) => {
        const sw = Math.sin(ph), bob = Math.abs(Math.cos(ph)) * 2 * (ph ? 1 : 0);
        c.save();
        c.translate(x, gy - bob * s);
        c.scale((o.dir || 1) * s, s);
        c.lineCap = 'round';
        c.strokeStyle = o.pantsColor || '#94a3b8'; c.lineWidth = 6;
        c.beginPath();
        c.moveTo(0, -30); c.lineTo(sw * 13, 0);
        c.moveTo(0, -30); c.lineTo(-sw * 13, 0);
        c.stroke();
        c.strokeStyle = o.color || '#38bdf8'; c.lineWidth = 11;
        c.beginPath(); c.moveTo(0, -30); c.lineTo(0, -50); c.stroke();
        c.strokeStyle = '#fcd9b6'; c.lineWidth = 4.5;
        c.beginPath();
        if (o.up) {
            c.moveTo(0, -48); c.lineTo(9, -72);
            c.moveTo(0, -48); c.lineTo(-7, -70);
        } else {
            c.moveTo(0, -48); c.lineTo(-sw * 11, -31);
            c.moveTo(0, -48); c.lineTo(sw * 11, -31);
        }
        c.stroke();
        c.fillStyle = '#fcd9b6'; c.beginPath(); c.arc(0, -61, 10, 0, 7); c.fill();
        c.fillStyle = '#0f172a'; c.beginPath(); c.arc(4, -62, 1.8, 0, 7); c.fill();
        c.restore();
    };

    const cvh = (n, h) => `<canvas id="cv${n}" width="640" height="${h}" class="w-full rounded-xl bg-[#060f1c] border border-slate-800" style="touch-action:none"></canvas>`;
    const chip = (id, lbl, val, col) => `<div class="bg-[#0d1d33] p-2 rounded-xl border border-slate-800 text-center"><span class="text-[11px] text-slate-400 block">${lbl}</span><strong id="${id}" class="text-lg font-mono ${col || 'text-sky-300'}">${val}</strong></div>`;
    const btn = (id, txt, cls) => `<button id="${id}" type="button" class="mg-btn ${cls || 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'}">${txt}</button>`;

    // Sistema híbrido: Arrastar e Soltar OU Clicar na peça e Clicar na zona
    MG.dnd = (w, onDrop) => {
        let sel = null, st = null, ghost = null;
        const unsel = () => { if (sel) sel.classList.remove('mg-sel'); sel = null; };
        const zoneAt = (x, y) => { const e = document.elementFromPoint(x, y); return e && e.closest('[data-drop]'); };
        const clr = () => w.querySelectorAll('.mg-hover').forEach(z => z.classList.remove('mg-hover'));

        w.addEventListener('pointerdown', e => {
            const it = e.target.closest('[data-drag]');
            if (!it || w._lock) return;
            st = { it, x: e.clientX, y: e.clientY, moved: false };
            try { it.setPointerCapture(e.pointerId); } catch (_) {}
        });
        w.addEventListener('pointermove', e => {
            if (!st) return;
            if (!st.moved && Math.hypot(e.clientX - st.x, e.clientY - st.y) > 7) {
                st.moved = true;
                ghost = st.it.cloneNode(true);
                ghost.classList.add('mg-ghost');
                ghost.removeAttribute('data-drag');
                document.body.appendChild(ghost);
                st.it.style.opacity = '0.35';
            }
            if (ghost) {
                ghost.style.left = e.clientX + 'px';
                ghost.style.top = e.clientY + 'px';
                clr();
                const z = zoneAt(e.clientX, e.clientY);
                if (z) z.classList.add('mg-hover');
            }
        });
        const end = e => {
            if (!st) return;
            const { it, moved } = st;
            st = null; clr();
            if (ghost) { ghost.remove(); ghost = null; }
            it.style.opacity = '';
            if (moved) {
                unsel();
                if (e.type === 'pointerup') {
                    const z = zoneAt(e.clientX, e.clientY);
                    if (z && !w._lock) onDrop(it, z);
                }
            } else if (sel === it) {
                unsel();
            } else {
                unsel();
                sel = it;
                it.classList.add('mg-sel');
                MG.say(w, 'Peça selecionada! Agora toque ou clique no espaço onde ela encaixa.', 'hint');
            }
        };
        w.addEventListener('pointerup', end);
        w.addEventListener('pointercancel', end);
        w.addEventListener('click', e => {
            if (e.target.closest('[data-drag]')) return;
            const z = e.target.closest('[data-drop]');
            if (z && sel && !w._lock) {
                const it = sel;
                unsel();
                onDrop(it, z);
            }
        });
    };

    // Moldura padrão idêntica à de Física (DICA DA IA MATEMÁTICA + Questionamento Final)
    MG.run = (id, o, setup) => {
        const c = MG.el(id);
        if (!c) return;
        MG.css();
        MG.again = () => MG.run(id, o, setup);
        c.innerHTML = `
        <div class="p-4 sm:p-5 max-w-4xl mx-auto rounded-2xl bg-[#0d1d33] text-slate-100 flex flex-col gap-3.5 select-none border border-slate-800">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                    <span class="text-[11px] font-bold text-sky-300 uppercase tracking-widest block">MATEMÁTICA • FASE ${o.n} • ${o.tag}</span>
                    <h2 class="text-base sm:text-lg font-extrabold text-slate-50">${o.title}</h2>
                </div>
                <div class="flex items-center gap-2">
                    <button id="mgHintBtn" type="button" class="mg-btn bg-sky-500/15 border border-sky-400/50 text-sky-200">💡 Dica</button>
                    <button type="button" onclick="MG.again()" class="mg-btn bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200"><i class="fa-solid fa-rotate-left"></i> Recomeçar</button>
                </div>
            </div>
            <div class="bg-[#091526] border border-sky-400/35 rounded-xl p-3 flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/50 flex items-center justify-center text-xl shrink-0">🤖</div>
                <div class="text-xs leading-relaxed text-slate-200"><strong class="text-sky-300 block mb-0.5">DICA DA IA MATEMÁTICA:</strong>${o.tip}</div>
            </div>
            <div class="bg-[#081322] border-2 border-[#1e4373] rounded-2xl p-4 flex flex-col gap-3.5">${o.body}</div>
            <div id="mgMsg" aria-live="polite" class="min-h-[28px] text-center text-sm font-bold text-sky-200">Pode começar no seu ritmo. Você não perde nada se errar!</div>
            <div id="mgAsk" class="hidden bg-[#091526] border-2 border-amber-400/50 rounded-2xl p-4"></div>
            <div id="mgLearn" class="hidden text-xs leading-relaxed text-slate-200 bg-emerald-500/10 border border-emerald-400/40 rounded-xl p-3.5"></div>
            <div id="mgDone" class="hidden"><div class="flex flex-wrap justify-center gap-3">
                <button type="button" onclick="MG.again()" class="mg-btn bg-amber-500/20 border border-amber-500/50 text-amber-300">Jogar de novo</button>
                <button type="button" onclick="if(typeof closeGameModal === 'function') closeGameModal();" class="mg-btn bg-emerald-500 hover:bg-emerald-400 text-slate-950">Concluir Fase ${o.n} ✓</button>
            </div></div>
        </div>`;
        const w = c.firstElementChild;
        w._learn = o.learn;
        w._finalQ = o.finalQ;
        w.querySelector('#mgHintBtn').onclick = () => MG.say(w, '💡 ' + o.hint, 'hint');
        setup(w);
    };

    // =====================================================================
    // BANCO DE FASES DE MATEMÁTICA - 1º ANO ENSINO MÉDIO
    // =====================================================================
    window.phasesDatabase['matematica'] = {
        '1em': [
            // =============================================================
            // FASE 1: NOTAÇÃO CIENTÍFICA
            // =============================================================
            {
                phase: 1,
                title: T[0],
                desc: 'Arraste a potência de 10 correta para destrancar cada porta, fazer o boneco avançar e responder ao questionamento final.',
                type: 'custom',
                render: function (id) {
                    const DOORS = [
                        {
                            label: 'Distância Recife–Caruaru', raw: '130.000 m', prefix: '1,3 ×', ans: '10⁵', icon: '🛣️',
                            q: 'Se a distância dobrasse para 260.000 m, como ficaria em notação científica?',
                            opts: ['2,6 × 10⁵ m', '26 × 10⁵ m', '2,6 × 10⁶ m'], ok: 0,
                            qHint: 'A vírgula continua andando 5 casas para a esquerda.'
                        },
                        {
                            label: 'Tamanho de uma bactéria', raw: '0,000002 m', prefix: '2 ×', ans: '10⁻⁶', icon: '🦠',
                            q: 'Por que o expoente do 10 ficou negativo (−6) nesse caso?',
                            opts: ['Porque o número é menor que 1', 'Porque o número é negativo', 'Porque a bactéria não existe'], ok: 0,
                            qHint: 'Números decimais muito pequenos (0,00...) têm expoente negativo na base 10.'
                        }
                    ];
                    const CARDS = ['10⁵', '10⁻⁶', '10⁶', '10⁻³'];

                    MG.run(id, {
                        n: 1, tag: 'NOTAÇÃO CIENTÍFICA', icon: '🔬', title: T[0],
                        tip: 'Arraste a potência de 10 que move a vírgula até formar o número original.',
                        hint: 'Conte quantas casas a vírgula andou: para a esquerda é positivo; para a direita (0,00...) é negativo.',
                        learn: 'Notação científica escreve números muito grandes ou pequenos como a × 10ⁿ (com 1 ≤ a < 10).',
                        finalQ: {
                            q: 'Qual destes números está escrito corretamente na forma padrão de notação científica (1 ≤ a < 10)?',
                            opts: ['4,5 × 10⁷', '45 × 10⁶', '0,45 × 10⁸'],
                            ok: 0,
                            hint: 'O número antes da potência de 10 precisa ser maior ou igual a 1 e menor que 10.'
                        },
                        body: cvh(1, 200) + `
                              <div class="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0d1d33] p-3 rounded-xl border border-slate-800">
                                  <div id="n1Info" class="text-xs font-bold text-amber-300"></div>
                                  <div data-drop="door" class="mg-zone flex items-center justify-center gap-2 px-4 min-w-[200px]">
                                      <span id="n1Pref" class="font-mono text-base font-extrabold text-sky-300">1,3 ×</span>
                                      <span class="text-xs text-slate-400">[ Solte aqui ]</span>
                                  </div>
                              </div>
                              <div class="flex flex-wrap justify-center gap-2.5">${CARDS.map(c => `<div data-drag data-val="${c}" class="mg-card font-mono">${c}</div>`).join('')}</div>`
                    }, w => {
                        const cv = w.querySelector('#cv1'), cx = cv.getContext('2d');
                        let r = 0, px = 65, tx = 65, open = [false, false];
                        const doorX = [250, 460];

                        const upd = () => {
                            const d = DOORS[Math.min(r, 1)];
                            w.querySelector('#n1Info').innerHTML = `${d.icon} ${d.label}: <span class="text-white font-mono text-sm">${d.raw}</span>`;
                            w.querySelector('#n1Pref').textContent = d.prefix;
                        };
                        upd();

                        MG.dnd(w, (it, z) => {
                            if (z.dataset.drop !== 'door' || w._lock) return;
                            const val = it.dataset.val, d = DOORS[r];
                            if (val === d.ans) {
                                open[r] = true;
                                tx = doorX[r] + 55;
                                w._lock = true;
                                MG.say(w, `🔓 Porta destrancada! ${d.raw} = ${d.prefix} ${d.ans}.`, 'ok');
                                MG.ask(w, d.q, d.opts, d.ok, d.qHint, () => {
                                    w._lock = false;
                                    r++;
                                    if (r < DOORS.length) {
                                        upd();
                                        MG.say(w, 'Agora destranque a próxima porta!', 'hint');
                                    } else {
                                        MG.finish(w, 1, '🎉 Excelente! Você dominou a notação científica!');
                                    }
                                });
                            } else {
                                MG.say(w, `✕ ${d.prefix} ${val} não dá ${d.raw}. Conte quantas casas a vírgula andou!`, 'try');
                            }
                        });

                        MG.loop(w, (t, dt) => {
                            const mv = Math.abs(tx - px) > 1;
                            if (mv) px += Math.sign(tx - px) * Math.min(Math.abs(tx - px), 150 * dt);

                            cx.clearRect(0, 0, 640, 200);
                            cx.fillStyle = '#1e293b'; cx.fillRect(0, 165, 640, 35);

                            DOORS.forEach((d, i) => {
                                const dx = doorX[i];
                                cx.fillStyle = open[i] ? 'rgba(52,211,153,0.18)' : '#0f233c';
                                cx.strokeStyle = open[i] ? '#34d399' : (i === r ? '#fbbf24' : '#475569');
                                cx.lineWidth = 3;
                                cx.fillRect(dx - 26, 55, 52, 110);
                                cx.strokeRect(dx - 26, 55, 52, 110);
                                MG.txt(cx, open[i] ? 'ABERTA' : d.ans, dx, 45, open[i] ? '#6ee7b7' : '#94a3b8', 11);
                                cx.font = '26px sans-serif'; cx.fillText(d.icon, dx, 115);
                            });

                            MG.person(cx, px, 165, 0.95, mv ? t * 11 : 0, { up: r >= 2, color: '#38bdf8' });
                        });
                    });
                }
            },

            // =============================================================
            // FASE 2: EDUCAÇÃO FINANCEIRA (JUROS SIMPLES VS COMPOSTOS)
            // =============================================================
            {
                phase: 2,
                title: T[1],
                desc: 'Avance os meses nos dois cofres, observe os bonecos subirem e responda ao questionamento final sobre juros.',
                type: 'custom',
                render: function (id) {
                    MG.run(id, {
                        n: 2, tag: 'EDUCAÇÃO FINANCEIRA', icon: '💰', title: T[1],
                        tip: 'Arraste <strong>+1 Mês</strong> para comparar o cofre azul (+R$ 20 fixo) com o dourado (+20% acumulado).',
                        hint: 'Nos juros compostos os 20% são calculados sobre o valor acumulado do mês anterior, não apenas sobre os R$ 100 iniciais.',
                        learn: 'Juros simples crescem de forma constante (soma fixa). Juros compostos crescem sobre o montante acumulado (efeito bola de neve).',
                        finalQ: {
                            q: 'Se uma dívida no cartão de crédito cobra juros compostos altos e não é paga, o que acontece com o valor ao longo dos meses?',
                            opts: ['Cresce cada vez mais rápido (juros sobre juros)', 'Aumenta sempre o mesmo valor fixo por mês', 'Fica congelado após o 2º mês'],
                            ok: 0,
                            hint: 'Nos juros compostos, a porcentagem incide sobre a dívida já aumentada do mês anterior.'
                        },
                        body: cvh(2, 215) + `
                              <div class="grid grid-cols-3 gap-2">${chip('f2M', 'Mês Atual', '0')}${chip('f2S', 'Cofre Simples (Azul)', 'R$ 100', 'text-sky-300')}${chip('f2C', 'Cofre Composto (Ouro)', 'R$ 100', 'text-amber-300')}</div>
                              <div class="flex flex-wrap items-center justify-center gap-3">
                                  <div data-drag class="mg-card">⏱️ +1 Mês</div>
                                  <div data-drop="clock" class="mg-zone flex items-center justify-center px-6 text-xs font-bold text-sky-200">⬇ Solte aqui para avançar 1 mês</div>
                              </div>`
                    }, w => {
                        const cv = w.querySelector('#cv2'), cx = cv.getContext('2d');
                        let m = 0, asked1 = false, asked2 = false;
                        const valS = k => 100 + 20 * k;
                        const valC = k => Math.round(100 * Math.pow(1.2, k));
                        let yS = 185, yC = 185;

                        const advance = () => {
                            if (m >= 6 || w._lock) return;
                            m++;
                            const s = valS(m), c = valC(m);
                            w.querySelector('#f2M').textContent = m + 'º mês';
                            w.querySelector('#f2S').textContent = 'R$ ' + s;
                            w.querySelector('#f2C').textContent = 'R$ ' + c;

                            if (m === 3 && !asked1) {
                                asked1 = true;
                                w._lock = true;
                                MG.ask(w, 'No 3º mês, por que o Cofre Composto (R$ 173) já está na frente do Simples (R$ 160)?',
                                    ['Porque rende juros sobre juros', 'Porque começou com mais dinheiro', 'Porque a taxa mudou para 50%'], 0,
                                    'Nos juros compostos, os 20% incidem sobre o saldo acumulado do mês anterior.', () => {
                                        w._lock = false;
                                        MG.say(w, 'Agora avance até o 5º mês para ver a diferença aumentar!', 'hint');
                                    });
                            } else if (m === 5 && !asked2) {
                                asked2 = true;
                                w._lock = true;
                                MG.ask(w, 'Se deixarmos por 10 meses, qual cofre terá um crescimento muito mais rápido?',
                                    ['Juros Simples (linha reta)', 'Juros Compostos (curva)', 'Os dois empatam novamente'], 1,
                                    'Observe no gráfico como a coluna dourada acelera a cada mês.', () => {
                                        w._lock = false;
                                        MG.finish(w, 2, '🎉 Perfeito! Você entendeu a diferença entre juros simples e compostos!');
                                    });
                            } else {
                                MG.say(w, `Mês ${m}: Simples = R$ ${s} | Composto = R$ ${c}. Continue avançando!`, 'hint');
                            }
                        };

                        MG.dnd(w, (it, z) => { if (z.dataset.drop === 'clock') advance(); });

                        MG.loop(w, (t, dt) => {
                            const tgtYS = 185 - (valS(m) - 100) * 0.9;
                            const tgtYC = 185 - (valC(m) - 100) * 0.9;
                            const mvS = Math.abs(tgtYS - yS) > 1, mvC = Math.abs(tgtYC - yC) > 1;
                            if (mvS) yS += Math.sign(tgtYS - yS) * Math.min(Math.abs(tgtYS - yS), 90 * dt);
                            if (mvC) yC += Math.sign(tgtYC - yC) * Math.min(Math.abs(tgtYC - yC), 90 * dt);

                            cx.clearRect(0, 0, 640, 215);
                            cx.fillStyle = '#0284c7'; cx.fillRect(140, yS, 110, 200 - yS);
                            MG.txt(cx, 'JUROS SIMPLES', 195, 210, '#7dd3fc', 11);
                            MG.txt(cx, 'R$ ' + valS(m), 195, yS - 64, '#7dd3fc', 14);
                            MG.person(cx, 195, yS, 0.82, mvS ? t * 12 : 0, { color: '#38bdf8' });

                            cx.fillStyle = '#d97706'; cx.fillRect(390, yC, 110, 200 - yC);
                            MG.txt(cx, 'JUROS COMPOSTOS', 445, 210, '#fde68a', 11);
                            MG.txt(cx, 'R$ ' + valC(m), 445, yC - 64, '#fde68a', 14);
                            MG.person(cx, 445, yC, 0.82, mvC ? t * 12 : 0, { color: '#fbbf24', up: valC(m) > valS(m) });
                        });
                    });
                }
            },

            // =============================================================
            // FASE 3: PROGRESSÃO ARITMÉTICA (A PONTE DOS DEGRAUS IGUAIS)
            // =============================================================
            {
                phase: 3,
                title: T[2],
                desc: 'Complete os degraus da PA para o boneco atravessar e responda ao questionamento final sobre a razão.',
                type: 'custom',
                render: function (id) {
                    const LEVELS = [
                        {
                            seq: [2, 5, null, 11, null], ans: [8, 14], cards: [7, 8, 10, 14],
                            q: 'Nessa ponte (2, 5, 8, 11, 14), qual seria o 6º degrau se continuássemos?',
                            opts: ['16', '17', '18'], ok: 1, qHint: 'A razão é +3. Some 14 + 3.'
                        },
                        {
                            seq: [20, 16, null, null, 4], ans: [12, 8], cards: [14, 12, 10, 8],
                            q: 'Nessa segunda ponte (20, 16, 12, 8, 4), quanto vale a razão r?',
                            opts: ['r = +4', 'r = −4', 'r = 2'], ok: 1, qHint: 'Os números estão diminuindo de 4 em 4.'
                        }
                    ];

                    MG.run(id, {
                        n: 3, tag: 'PROGRESSÃO ARITMÉTICA (PA)', icon: '🌉', title: T[2],
                        tip: 'Descubra de quanto em quanto os degraus pulam e arraste os números que faltam na ponte.',
                        hint: 'Calcule a diferença entre dois degraus vizinhos para descobrir a razão da PA.',
                        learn: 'Na Progressão Aritmética (PA), cada termo é obtido somando sempre a mesma constante (razão r) ao termo anterior.',
                        finalQ: {
                            q: 'Em uma Progressão Aritmética onde o 1º termo é 10 e a razão é r = 5, qual é o 4º termo?',
                            opts: ['25 (10, 15, 20, 25)', '30 (10, 15, 25, 30)', '20 (10, 15, 20)'],
                            ok: 0,
                            hint: 'Comece no 10 e some 5 três vezes para chegar ao 4º termo.'
                        },
                        body: cvh(3, 200) + `
                              <div id="paSlots" class="grid grid-cols-5 gap-2"></div>
                              <div id="paCards" class="flex flex-wrap justify-center gap-2.5 pt-1"></div>`
                    }, w => {
                        const cv = w.querySelector('#cv3'), cx = cv.getContext('2d');
                        let r = 0, curSeq = [], px = 45, tx = 45;

                        const renderUI = () => {
                            const lv = LEVELS[r];
                            curSeq = [...lv.seq];
                            px = 45; tx = 45;
                            w.querySelector('#paSlots').innerHTML = curSeq.map((v, i) =>
                                v !== null
                                    ? `<div class="bg-[#0d1d33] border-2 border-slate-700 rounded-xl p-2 text-center font-mono font-extrabold text-sky-300 text-lg">${v}</div>`
                                    : `<div data-drop="${i}" class="mg-zone flex items-center justify-center font-mono text-xs text-amber-300 font-bold">?</div>`
                            ).join('');
                            w.querySelector('#paCards').innerHTML = lv.cards.map(c =>
                                `<div data-drag data-v="${c}" class="mg-card font-mono">${c}</div>`
                            ).join('');
                            MG.say(w, `🎯 Etapa ${r + 1}/2: Preencha os espaços vazios da ponte!`, 'hint');
                        };

                        MG.dnd(w, (it, z) => {
                            if (w._lock) return;
                            const idx = +z.dataset.drop, val = +it.dataset.v, lv = LEVELS[r];
                            const full = r === 0 ? [2, 5, 8, 11, 14] : [20, 16, 12, 8, 4];
                            if (val === full[idx]) {
                                curSeq[idx] = val;
                                z.removeAttribute('data-drop');
                                z.className = 'bg-emerald-500/20 border-2 border-emerald-400 rounded-xl p-2 text-center font-mono font-extrabold text-emerald-200 text-lg';
                                z.textContent = val;
                                it.remove();

                                if (!curSeq.includes(null)) {
                                    tx = 585;
                                    w._lock = true;
                                    MG.say(w, '🌉 Ponte completa! O boneco atravessou!', 'ok');
                                    MG.ask(w, lv.q, lv.opts, lv.ok, lv.qHint, () => {
                                        w._lock = false;
                                        r++;
                                        if (r < LEVELS.length) renderUI();
                                        else MG.finish(w, 3, '🎉 Parabéns! Você completou as pontes da Progressão Aritmética!');
                                    });
                                } else {
                                    MG.say(w, `✓ Bloco ${val} encaixado! Falta só mais um degrau.`, 'ok');
                                }
                            } else {
                                MG.say(w, `✕ O bloco ${val} quebra o ritmo da escada. Veja a diferença entre os vizinhos!`, 'try');
                            }
                        });
                        renderUI();

                        MG.loop(w, (t, dt) => {
                            const mv = Math.abs(tx - px) > 1;
                            if (mv) px += Math.sign(tx - px) * Math.min(Math.abs(tx - px), 210 * dt);

                            cx.clearRect(0, 0, 640, 200);
                            cx.fillStyle = '#1e293b'; cx.fillRect(0, 140, 90, 60); cx.fillRect(550, 140, 90, 60);
                            cx.font = '26px sans-serif'; cx.fillText('🚩', 585, 135);

                            curSeq.forEach((v, i) => {
                                const bx = 115 + i * 86;
                                if (v !== null) {
                                    cx.fillStyle = '#0284c7'; cx.fillRect(bx, 140, 68, 22);
                                    MG.txt(cx, v, bx + 34, 156, '#fff', 14);
                                } else {
                                    cx.strokeStyle = '#fbbf24'; cx.setLineDash([5, 5]); cx.lineWidth = 2;
                                    cx.strokeRect(bx, 140, 68, 22); cx.setLineDash([]);
                                    MG.txt(cx, '?', bx + 34, 156, '#fde68a', 14);
                                }
                            });
                            MG.person(cx, px, 140, 0.9, mv ? t * 13 : 0, { up: px > 560, color: '#34d399' });
                        });
                    });
                }
            },

            // =============================================================
            // FASE 4: PROGRESSÃO GEOMÉTRICA (O ELEVADOR MULTIPLICADOR)
            // =============================================================
            {
                phase: 4,
                title: T[3],
                desc: 'Arraste a engrenagem multiplicadora (razão q) para levar o boneco ao andar alvo e responda ao questionamento final.',
                type: 'custom',
                render: function (id) {
                    const LEVELS = [
                        {
                            a1: 2, steps: 3, target: 16, ans: 2, text: 'Térreo = 2. Após <strong>3 multiplicações</strong>, chegue no andar <strong>16</strong>.',
                            q: 'Se o elevador desse mais 1 passo com razão q = 2, qual seria o próximo número após 16?',
                            opts: ['18', '24', '32'], ok: 2, qHint: 'Na PG multiplicamos pela razão: 16 × 2.'
                        },
                        {
                            a1: 3, steps: 3, target: 81, ans: 3, text: 'Térreo = 3. Após <strong>3 multiplicações</strong>, chegue no andar <strong>81</strong>.',
                            q: 'Qual é a principal diferença entre uma PA e uma PG?',
                            opts: ['Na PA soma-se a razão; na PG multiplica-se', 'Na PG sempre diminui', 'Não existe diferença'], ok: 0, qHint: 'Lembre-se da ponte (soma) e do elevador (multiplicação).'
                        }
                    ];

                    MG.run(id, {
                        n: 4, tag: 'PROGRESSÃO GEOMÉTRICA (PG)', icon: '🛗', title: T[3],
                        tip: 'Escolha a engrenagem multiplicadora (razão q) que leva o elevador até o andar da meta.',
                        hint: 'Multiplique o número inicial pela engrenagem o número de vezes indicado (ex: 2 × 2 × 2 × 2 = 16).',
                        learn: 'Na Progressão Geométrica (PG), cada termo é o anterior multiplicado pela razão q: aₙ = a₁ · qⁿ⁻¹.',
                        finalQ: {
                            q: 'Uma bactéria se divide em 2 a cada hora (PG de razão q = 2). Começando com 1 bactéria, quantas existirão após 4 horas?',
                            opts: ['16 bactérias (1 → 2 → 4 → 8 → 16)', '8 bactérias (1 × 2 × 4)', '10 bactérias'],
                            ok: 0,
                            hint: 'Dobre a quantidade 4 vezes seguidas: 1 × 2 × 2 × 2 × 2.'
                        },
                        body: cvh(4, 200) + `
                              <div class="flex justify-center"><div data-drop="motor" class="mg-zone px-6 text-xs font-bold text-amber-300">⚙️ Solte a engrenagem (razão q) aqui</div></div>
                              <div class="flex justify-center gap-3">${[2, 3, 4].map(q => `<div data-drag data-q="${q}" class="mg-card font-mono">× ${q}</div>`).join('')}</div>`
                    }, w => {
                        const cv = w.querySelector('#cv4'), cx = cv.getContext('2d');
                        let r = 0, floorIdx = 0, tgtFloor = 0, curQ = null;

                        const setGoal = () => {
                            floorIdx = 0; tgtFloor = 0; curQ = null;
                            MG.say(w, `🎯 Etapa ${r + 1}/2: ${LEVELS[r].text}`, 'hint');
                        };
                        setGoal();

                        MG.dnd(w, (it, z) => {
                            if (z.dataset.drop !== 'motor' || w._lock) return;
                            const q = +it.dataset.q, lv = LEVELS[r];
                            curQ = q; tgtFloor = lv.steps;
                            const finalVal = lv.a1 * Math.pow(q, lv.steps);

                            if (q === lv.ans) {
                                w._lock = true;
                                MG.say(w, `🛗 Razão q = ${q} perfeita! Chegou exatamente no ${finalVal}!`, 'ok');
                                MG.ask(w, lv.q, lv.opts, lv.ok, lv.qHint, () => {
                                    w._lock = false;
                                    r++;
                                    if (r < LEVELS.length) setGoal();
                                    else MG.finish(w, 4, '🎉 Muito bem! Você dominou a Progressão Geométrica!');
                                });
                            } else {
                                MG.say(w, `Com ×${q}, o elevador vai para ${finalVal} (o alvo é ${lv.target}). Tente outra engrenagem!`, 'try');
                                setTimeout(() => { if (!w._lock) { tgtFloor = 0; curQ = null; } }, 1300);
                            }
                        });

                        MG.loop(w, (t, dt) => {
                            const lv = LEVELS[Math.min(r, 1)];
                            if (Math.abs(tgtFloor - floorIdx) > 0.01) floorIdx += Math.sign(tgtFloor - floorIdx) * Math.min(Math.abs(tgtFloor - floorIdx), 2.2 * dt);

                            cx.clearRect(0, 0, 640, 200);
                            for (let i = 0; i <= lv.steps; i++) {
                                const y = 180 - i * (145 / lv.steps);
                                cx.strokeStyle = i === lv.steps ? '#34d399' : '#334155';
                                cx.lineWidth = i === lv.steps ? 3 : 1.5;
                                cx.beginPath(); cx.moveTo(180, y); cx.lineTo(460, y); cx.stroke();
                                const val = curQ ? lv.a1 * Math.pow(curQ, i) : (i === 0 ? lv.a1 : (i === lv.steps ? lv.target : '?'));
                                MG.txt(cx, `Passo ${i}: ${val}`, 515, y + 4, i === lv.steps ? '#6ee7b7' : '#94a3b8', 12, 'left');
                            }
                            const ey = 180 - floorIdx * (145 / lv.steps);
                            cx.fillStyle = '#0284c7'; cx.fillRect(260, ey, 120, 10);
                            MG.person(cx, 320, ey, 0.78, Math.abs(tgtFloor - floorIdx) > 0.05 ? t * 10 : 0, { color: '#fbbf24', up: Math.round(floorIdx) === lv.steps && curQ === lv.ans });
                        });
                    });
                }
            },

            // =============================================================
            // FASE 5: TEOREMA DE PITÁGORAS (A TIROLESA DO TRIÂNGULO)
            // =============================================================
            {
                phase: 5,
                title: T[4],
                desc: 'Calcule a hipotenusa, engate o cabo da tirolesa e responda ao questionamento final sobre triângulos retângulos.',
                type: 'custom',
                render: function (id) {
                    const LEVELS = [
                        {
                            a: 3, b: 4, c: 5, cables: [4, 5, 6, 7],
                            q: 'No triângulo retângulo, qual é o nome do maior lado (o cabo da tirolesa)?',
                            opts: ['Hipotenusa', 'Cateto oposto', 'Perímetro'], ok: 0, qHint: 'É o lado que fica oposto ao ângulo reto de 90°.'
                        },
                        {
                            a: 6, b: 8, c: 10, cables: [9, 10, 12, 14],
                            q: 'Se um triângulo retângulo tem catetos 5 m e 12 m, quanto mede a hipotenusa?',
                            opts: ['13 m (pois 25 + 144 = 169)', '17 m (pois 5 + 12 = 17)', '15 m'], ok: 0, qHint: 'Calcule 5² + 12² = 25 + 144 = 169 e tire a raiz.'
                        }
                    ];

                    MG.run(id, {
                        n: 5, tag: 'TEOREMA DE PITÁGORAS', icon: '🧗', title: T[4],
                        tip: 'Use <strong>a² + b² = c²</strong> para achar o tamanho exato do cabo da tirolesa.',
                        hint: 'Eleve os dois lados ao quadrado, some os resultados e tire a raiz quadrada (ex: 3² + 4² = 25 → √25 = 5).',
                        learn: 'Teorema de Pitágoras: em todo triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos catetos (c² = a² + b²).',
                        finalQ: {
                            q: 'O Teorema de Pitágoras (c² = a² + b²) pode ser aplicado em qual tipo de triângulo?',
                            opts: ['Apenas em triângulos retângulos (com ângulo de 90°)', 'Em qualquer triângulo sem exceção', 'Apenas em triângulos com os 3 lados iguais'],
                            ok: 0,
                            hint: 'Observe o quadradinho do ângulo reto (90°) no canto entre a torre e o chão.'
                        },
                        body: cvh(5, 210) + `
                              <div class="flex justify-center"><div data-drop="zip" class="mg-zone px-8 text-xs font-bold text-amber-300">🔗 Solte o cabo de aço exato aqui</div></div>
                              <div id="p5Cards" class="flex flex-wrap justify-center gap-3"></div>`
                    }, w => {
                        const cv = w.querySelector('#cv5'), cx = cv.getContext('2d');
                        let r = 0, slide = null, cableOk = false;

                        const load = () => {
                            slide = null; cableOk = false;
                            const lv = LEVELS[r];
                            w.querySelector('#p5Cards').innerHTML = lv.cables.map(v =>
                                `<div data-drag data-c="${v}" class="mg-card font-mono">Cabo ${v} m</div>`
                            ).join('');
                            MG.say(w, `🎯 Etapa ${r + 1}/2: Torre = <strong>${lv.a} m</strong> e Chão = <strong>${lv.b} m</strong>. Qual o tamanho do cabo?`, 'hint');
                        };

                        MG.dnd(w, (it, z) => {
                            if (z.dataset.drop !== 'zip' || w._lock) return;
                            const c = +it.dataset.c, lv = LEVELS[r];
                            if (c === lv.c) {
                                cableOk = true; slide = 0; w._lock = true;
                                MG.say(w, `🧗 Cabo de ${c} m engatado! ${lv.a}² + ${lv.b}² = ${c}²!`, 'ok');
                                MG.ask(w, lv.q, lv.opts, lv.ok, lv.qHint, () => {
                                    w._lock = false;
                                    r++;
                                    if (r < LEVELS.length) load();
                                    else MG.finish(w, 5, '🎉 Excelente! Você domina o Teorema de Pitágoras!');
                                });
                            } else {
                                MG.say(w, c < lv.c ? `✕ O cabo de ${c} m é curto demais!` : `✕ O cabo de ${c} m ficou frouxo! Use a² + b² = c².`, 'try');
                            }
                        });
                        load();

                        MG.loop(w, (t, dt) => {
                            const lv = LEVELS[Math.min(r, 1)];
                            if (slide !== null && slide < 1) slide = Math.min(1, slide + dt * 0.9);

                            cx.clearRect(0, 0, 640, 210);
                            const x0 = 140, y0 = 180, topY = 45, endX = 500;

                            cx.strokeStyle = '#fbbf24'; cx.lineWidth = 4;
                            cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(endX, y0); cx.stroke();
                            MG.txt(cx, `Chão (b) = ${lv.b} m`, (x0 + endX) / 2, y0 + 20, '#fde68a', 13);

                            cx.strokeStyle = '#34d399'; cx.lineWidth = 5;
                            cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x0, topY); cx.stroke();
                            MG.txt(cx, `Torre (a) = ${lv.a} m`, x0 - 65, (y0 + topY) / 2, '#6ee7b7', 13);

                            cx.strokeStyle = '#94a3b8'; cx.lineWidth = 2; cx.strokeRect(x0, y0 - 16, 16, 16);

                            cx.strokeStyle = cableOk ? '#38bdf8' : 'rgba(148,163,184,0.45)';
                            if (!cableOk) cx.setLineDash([6, 6]);
                            cx.lineWidth = 4;
                            cx.beginPath(); cx.moveTo(x0, topY); cx.lineTo(endX, y0); cx.stroke();
                            cx.setLineDash([]);
                            MG.txt(cx, cableOk ? `Cabo (c) = ${lv.c} m` : 'Cabo (c) = ? m', (x0 + endX) / 2 + 30, (topY + y0) / 2 - 12, '#7dd3fc', 13);

                            const p = slide !== null ? slide : 0;
                            MG.person(cx, x0 + (endX - x0) * p, topY + (y0 - topY) * p, 0.8, 0, { up: p > 0 && p < 1, color: '#f97316' });
                        });
                    });
                }
            },

            // =============================================================
            // FASE 6: SISTEMAS LINEARES (O ENCONTRO NOS TRILHOS)
            // =============================================================
            {
                phase: 6,
                title: T[5],
                desc: 'Cruze as duas retas na estação alvo e responda ao questionamento final sobre sistemas lineares.',
                type: 'custom',
                render: function (id) {
                    const LEVELS = [
                        {
                            target: [3, 4], text: 'Faça os trilhos se cruzarem na estação <strong>(3, 4)</strong> e aperte Liberar.',
                            q: 'Se duas retas no plano cartesiano são paralelas e nunca se cruzam, quantas soluções o sistema tem?',
                            opts: ['Nenhuma solução (sistema impossível)', 'Infinitas soluções', 'Duas soluções'], ok: 0, qHint: 'A solução é o ponto de encontro; sem encontro, não há solução.'
                        },
                        {
                            target: [2, 5], text: 'Agora cruze os trilhos exatamente na estação <strong>(2, 5)</strong>.',
                            q: 'O par (x = 2, y = 5) é solução de qual sistema abaixo?',
                            opts: ['x + y = 7  e  y − x = 3', 'x + y = 5  e  y − x = 2', 'x + y = 10  e  y = x'], ok: 0, qHint: 'Substitua x por 2 e y por 5: 2 + 5 = 7 e 5 − 2 = 3.'
                        }
                    ];

                    MG.run(id, {
                        n: 6, tag: 'SISTEMAS DE EQUAÇÕES 2×2', icon: '🚂', title: T[5],
                        tip: 'Use os botões <strong>+</strong> e <strong>−</strong> até as duas linhas se cruzarem bem em cima da estação amarela.',
                        hint: 'A solução do sistema é o ponto (x, y) onde as duas linhas se cruzam.',
                        learn: 'Resolver um sistema linear 2×2 significa encontrar o par ordenado (x, y) que satisfaz as duas equações simultaneamente.',
                        finalQ: {
                            q: 'Dois ingressos e uma pipoca custam R$ 25 (2x + y = 25). Um ingresso e uma pipoca custam R$ 15 (x + y = 15). Quanto custa 1 ingresso (x)?',
                            opts: ['R$ 10 (pois a diferença é 1 ingresso = R$ 10)', 'R$ 5', 'R$ 15'],
                            ok: 0,
                            hint: 'Subtraia as duas situações: (2x + y) − (x + y) = 25 − 15.'
                        },
                        body: cvh(6, 210) + `
                              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <div class="bg-[#0d1d33] p-2.5 rounded-xl border border-sky-500/40 flex items-center justify-between">
                                      <span id="s6Eq1" class="font-mono text-xs font-bold text-sky-300">Azul: y = x + 0</span>
                                      <div class="flex gap-1.5">${btn('s6B1m', '−', 'bg-slate-800 text-white')}${btn('s6B1p', '+', 'bg-sky-500 text-slate-950')}</div>
                                  </div>
                                  <div class="bg-[#0d1d33] p-2.5 rounded-xl border border-amber-500/40 flex items-center justify-between">
                                      <span id="s6Eq2" class="font-mono text-xs font-bold text-amber-300">Laranja: y = −x + 6</span>
                                      <div class="flex gap-1.5">${btn('s6B2m', '−', 'bg-slate-800 text-white')}${btn('s6B2p', '+', 'bg-amber-500 text-slate-950')}</div>
                                  </div>
                              </div>
                              <div class="flex justify-center">${btn('s6Go', '🚂 Liberar os Trens')}</div>`
                    }, w => {
                        const cv = w.querySelector('#cv6'), cx = cv.getContext('2d');
                        let r = 0, b1 = 0, b2 = 6, anim = null;

                        const upd = () => {
                            w.querySelector('#s6Eq1').textContent = `Azul: y = x ${b1 >= 0 ? '+ ' + b1 : '− ' + Math.abs(b1)}`;
                            w.querySelector('#s6Eq2').textContent = `Laranja: y = −x + ${b2}`;
                        };
                        upd();

                        w.querySelector('#s6B1m').onclick = () => { if (!w._lock) { b1 = Math.max(-2, b1 - 1); upd(); } };
                        w.querySelector('#s6B1p').onclick = () => { if (!w._lock) { b1 = Math.min(5, b1 + 1); upd(); } };
                        w.querySelector('#s6B2m').onclick = () => { if (!w._lock) { b2 = Math.max(4, b2 - 1); upd(); } };
                        w.querySelector('#s6B2p').onclick = () => { if (!w._lock) { b2 = Math.min(10, b2 + 1); upd(); } };

                        const goal = () => {
                            anim = null;
                            MG.say(w, `🎯 Etapa ${r + 1}/2: ${LEVELS[r].text}`, 'hint');
                        };
                        goal();

                        w.querySelector('#s6Go').onclick = () => {
                            if (w._lock || anim !== null) return;
                            const ix = (b2 - b1) / 2, iy = ix + b1, lv = LEVELS[r];
                            const [tx, ty] = lv.target;
                            anim = 0;
                            if (ix === tx && iy === ty) {
                                w._lock = true;
                                MG.say(w, `🚂 Encontro perfeito na estação (${tx}, ${ty})!`, 'ok');
                                MG.ask(w, lv.q, lv.opts, lv.ok, lv.qHint, () => {
                                    w._lock = false;
                                    r++;
                                    if (r < LEVELS.length) goal();
                                    else MG.finish(w, 6, '🎉 Show! Você resolveu os sistemas lineares graficamente!');
                                });
                            } else {
                                MG.say(w, `Os trilhos cruzaram em (${ix}, ${iy}), mas a estação está em (${tx}, ${ty}). Ajuste!`, 'try');
                                setTimeout(() => { anim = null; }, 1200);
                            }
                        };

                        MG.loop(w, (t, dt) => {
                            if (anim !== null && anim < 1) anim = Math.min(1, anim + dt * 1.1);
                            const ox = 150, oy = 180, sc = 26;
                            const X = x => ox + x * sc, Y = y => oy - y * sc;

                            cx.clearRect(0, 0, 640, 210);
                            cx.strokeStyle = '#1e293b'; cx.lineWidth = 1;
                            for (let gx = 0; gx <= 10; gx++) { cx.beginPath(); cx.moveTo(X(gx), 15); cx.lineTo(X(gx), 190); cx.stroke(); }
                            for (let gy = 0; gy <= 6; gy++) { cx.beginPath(); cx.moveTo(130, Y(gy)); cx.lineTo(460, Y(gy)); cx.stroke(); }

                            cx.strokeStyle = '#64748b'; cx.lineWidth = 2;
                            cx.beginPath(); cx.moveTo(130, oy); cx.lineTo(460, oy); cx.moveTo(ox, 15); cx.lineTo(ox, 190); cx.stroke();

                            cx.strokeStyle = '#38bdf8'; cx.lineWidth = 3.5;
                            cx.beginPath(); cx.moveTo(X(0), Y(b1)); cx.lineTo(X(7), Y(7 + b1)); cx.stroke();

                            cx.strokeStyle = '#fb923c'; cx.lineWidth = 3.5;
                            cx.beginPath(); cx.moveTo(X(0), Y(b2)); cx.lineTo(X(7), Y(-7 + b2)); cx.stroke();

                            const [tx, ty] = LEVELS[Math.min(r, 1)].target;
                            cx.fillStyle = '#fbbf24'; cx.beginPath(); cx.arc(X(tx), Y(ty), 8, 0, 7); cx.fill();
                            MG.txt(cx, `Estação (${tx}, ${ty})`, X(tx) + 52, Y(ty) - 8, '#fde68a', 11);

                            const ix = (b2 - b1) / 2;
                            const p = anim !== null ? anim : 0;
                            MG.person(cx, X(ix * p), Y(b1 + ix * p), 0.55, p > 0 ? t * 10 : 0, { color: '#38bdf8' });
                            MG.person(cx, X(6 - (6 - ix) * p), Y((b2 - 6) + (6 - ix) * p), 0.55, p > 0 ? t * 10 : 0, { color: '#fb923c', dir: -1 });
                        });
                    });
                }
            },

            // =============================================================
            // FASE 7: ANÁLISE COMBINATÓRIA (O GUARDA-ROUPA DO FESTIVAL)
            // =============================================================
            {
                phase: 7,
                title: T[6],
                desc: 'Monte combinações reais de camisas e calças, veja todos os looks formados na vitrine e responda ao questionamento final.',
                type: 'custom',
                render: function (id) {
                    const SHIRT_LIST = [
                        { name: 'Azul', hex: '#38bdf8' },
                        { name: 'Verde', hex: '#34d399' },
                        { name: 'Roxa', hex: '#a78bfa' },
                        { name: 'Coral', hex: '#fb7185' }
                    ];
                    const PANTS_LIST = [
                        { name: 'Dourada', hex: '#fbbf24' },
                        { name: 'Branca', hex: '#e2e8f0' },
                        { name: 'Laranja', hex: '#fb923c' }
                    ];
                    const LEVELS = [
                        {
                            target: 6,
                            text: 'Monte um guarda-roupa com exatamente <strong>6 combinações diferentes</strong> (ex: 3 camisas × 2 calças ou 2 camisas × 3 calças).',
                            q: 'Se adicionássemos 2 tipos de tênis às 6 combinações de roupa, quantos visuais teríamos?',
                            opts: ['8 visuais (6 + 2)', '12 visuais (6 × 2)', '10 visuais'], ok: 1,
                            qHint: 'Pelo princípio multiplicativo, multiplicamos todas as etapas de escolha: 6 × 2.'
                        },
                        {
                            target: 12,
                            text: 'Agora combine as peças para gerar todas as <strong>12 combinações possíveis</strong> (4 camisas × 3 calças)!',
                            q: 'Quantas senhas de 2 dígitos podemos formar usando apenas os algarismos {1, 2, 3} (podendo repetir)?',
                            opts: ['6 senhas (3 + 3)', '9 senhas (3 × 3)', '12 senhas'], ok: 1,
                            qHint: 'São 3 opções para o 1º dígito e 3 opções para o 2º dígito: 3 × 3.'
                        }
                    ];

                    MG.run(id, {
                        n: 7, tag: 'PRINCÍPIO MULTIPLICATIVO', icon: '👕', title: T[6],
                        tip: 'Arraste camisas e calças para as araras até que <strong>Camisas × Calças</strong> atinja o total de looks pedido.',
                        hint: 'Cada camisa nova combina com TODAS as calças já penduradas (Total = Camisas × Calças).',
                        learn: 'Princípio Fundamental da Contagem: se uma decisão tem m opções e outra tem n opções, o total de combinações é m × n.',
                        finalQ: {
                            q: 'Uma lanchonete oferece 4 sabores de salgado e 3 tipos de suco. De quantas maneiras diferentes um cliente pode pedir 1 salgado e 1 suco?',
                            opts: ['12 maneiras (4 × 3)', '7 maneiras (4 + 3)', '16 maneiras (4 × 4)'],
                            ok: 0,
                            hint: 'Multiplique as opções de salgado pelas opções de suco: 4 × 3.'
                        },
                        body: cvh(7, 215) + `
                              <div class="grid grid-cols-3 gap-2">${chip('c7A', 'Camisas', '1', 'text-sky-300')}${chip('c7B', 'Calças', '1', 'text-amber-300')}${chip('c7Tot', 'Looks Formados (×)', '1 / 6', 'text-emerald-300')}</div>
                              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <div data-drop="shirt" class="mg-zone flex flex-col items-center justify-center gap-1">
                                      <span class="text-xs font-extrabold text-sky-200">👕 Arara de Camisas (máx. 4)</span>
                                      <div id="c7ShirtTags" class="flex flex-wrap justify-center gap-1 text-[11px]"></div>
                                  </div>
                                  <div data-drop="pants" class="mg-zone flex flex-col items-center justify-center gap-1">
                                      <span class="text-xs font-extrabold text-amber-200">👖 Arara de Calças (máx. 3)</span>
                                      <div id="c7PantsTags" class="flex flex-wrap justify-center gap-1 text-[11px]"></div>
                                  </div>
                              </div>
                              <div class="flex flex-wrap items-center justify-center gap-3">
                                  <div data-drag data-t="shirt" class="mg-card">👕 +1 Camisa</div>
                                  <div data-drag data-t="pants" class="mg-card">👖 +1 Calça</div>
                                  ${btn('c7Reset', 'Limpar Araras', 'bg-slate-800 text-slate-200')}
                              </div>`
                    }, w => {
                        const cv = w.querySelector('#cv7'), cx = cv.getContext('2d');
                        let r = 0, shirts = 1, pants = 1;

                        const renderTags = () => {
                            w.querySelector('#c7ShirtTags').innerHTML = SHIRT_LIST.slice(0, shirts)
                                .map(s => `<span class="px-2 py-0.5 rounded-md font-bold text-slate-950" style="background:${s.hex}">${s.name}</span>`).join('');
                            w.querySelector('#c7PantsTags').innerHTML = PANTS_LIST.slice(0, pants)
                                .map(p => `<span class="px-2 py-0.5 rounded-md font-bold text-slate-950" style="background:${p.hex}">${p.name}</span>`).join('');
                        };

                        const upd = () => {
                            const lv = LEVELS[r];
                            const tot = shirts * pants;
                            w.querySelector('#c7A').textContent = shirts;
                            w.querySelector('#c7B').textContent = pants;
                            w.querySelector('#c7Tot').textContent = `${tot} / ${lv.target}`;
                            renderTags();

                            if (!w._lock && tot === lv.target) {
                                w._lock = true;
                                MG.say(w, `🎉 Exato! ${shirts} camisas × ${pants} calças = ${tot} looks diferentes na vitrine!`, 'ok');
                                MG.ask(w, lv.q, lv.opts, lv.ok, lv.qHint, () => {
                                    w._lock = false;
                                    r++;
                                    if (r < LEVELS.length) {
                                        shirts = 1; pants = 1; upd();
                                        MG.say(w, `🎯 Etapa ${r + 1}/2: ${LEVELS[r].text}`, 'hint');
                                    } else {
                                        MG.finish(w, 7, '🎉 Perfeito! Você dominou o Princípio Multiplicativo!');
                                    }
                                });
                            } else if (!w._lock && tot > lv.target) {
                                MG.say(w, `Ops! ${shirts} × ${pants} = ${tot} passou da meta (${lv.target}). Clique em "Limpar Araras" para tentar outra combinação!`, 'try');
                            } else if (!w._lock) {
                                MG.say(w, `Você já formou ${tot} look(s). Continue adicionando peças até chegar em ${lv.target}!`, 'hint');
                            }
                        };

                        w.querySelector('#c7Reset').onclick = () => { if (!w._lock) { shirts = 1; pants = 1; upd(); } };

                        MG.dnd(w, (it, z) => {
                            if (w._lock) return;
                            if (it.dataset.t === 'shirt' && z.dataset.drop === 'shirt') {
                                if (shirts >= 4) return MG.say(w, 'A arara de camisas já está cheia (4 camisas)!', 'try');
                                shirts++; upd();
                            } else if (it.dataset.t === 'pants' && z.dataset.drop === 'pants') {
                                if (pants >= 3) return MG.say(w, 'A arara de calças já está cheia (3 calças)!', 'try');
                                pants++; upd();
                            } else {
                                MG.say(w, 'Solte camisas na arara da esquerda e calças na arara da direita!', 'try');
                            }
                        });

                        renderTags();
                        MG.say(w, `🎯 Etapa 1/2: ${LEVELS[0].text}`, 'hint');

                        MG.loop(w, (t) => {
                            const lv = LEVELS[Math.min(r, 1)];
                            const combos = [];
                            for (let i = 0; i < shirts; i++) {
                                for (let j = 0; j < pants; j++) {
                                    combos.push({ s: SHIRT_LIST[i], p: PANTS_LIST[j] });
                                }
                            }

                            cx.clearRect(0, 0, 640, 215);

                            cx.fillStyle = '#0d1d33';
                            cx.strokeStyle = '#1e3a5f';
                            cx.lineWidth = 2;
                            cx.fillRect(16, 16, 155, 182);
                            cx.strokeRect(16, 16, 155, 182);
                            MG.txt(cx, 'PROVADOR', 93, 35, '#7dd3fc', 11);

                            const activeCombo = combos[Math.floor(t * 1.4) % combos.length];
                            MG.person(cx, 93, 145, 1.05, t * 5, {
                                color: activeCombo.s.hex,
                                pantsColor: activeCombo.p.hex,
                                up: combos.length === lv.target
                            });
                            MG.txt(cx, `${activeCombo.s.name} + ${activeCombo.p.name}`, 93, 175, '#f8fafc', 11);
                            MG.txt(cx, `Meta: ${lv.target} looks`, 93, 191, '#fde68a', 11);

                            MG.txt(cx, `VITRINE DE COMBINAÇÕES (${shirts} × ${pants} = ${combos.length})`, 405, 30, '#fde68a', 12);

                            const cols = 4, boxW = 104, boxH = 48, startX = 190, startY = 44;
                            for (let k = 0; k < 12; k++) {
                                const col = k % cols, row = Math.floor(k / cols);
                                const bx = startX + col * (boxW + 8);
                                const by = startY + row * (boxH + 8);

                                if (k < combos.length) {
                                    const cb = combos[k];
                                    const isCur = cb === activeCombo;
                                    cx.fillStyle = isCur ? 'rgba(56,189,248,0.22)' : '#0d1d33';
                                    cx.strokeStyle = isCur ? '#fde047' : '#334155';
                                    cx.lineWidth = isCur ? 2.2 : 1.5;
                                    cx.fillRect(bx, by, boxW, boxH);
                                    cx.strokeRect(bx, by, boxW, boxH);

                                    cx.fillStyle = cb.s.hex;
                                    cx.beginPath(); cx.arc(bx + 20, by + 18, 7, 0, 7); cx.fill();
                                    cx.fillStyle = cb.p.hex;
                                    cx.beginPath(); cx.arc(bx + 20, by + 34, 7, 0, 7); cx.fill();

                                    MG.txt(cx, `#${k + 1} ${cb.s.name}`, bx + 34, by + 21, '#f8fafc', 10, 'left');
                                    MG.txt(cx, `+ ${cb.p.name}`, bx + 34, by + 36, '#cbd5e1', 10, 'left');
                                } else {
                                    cx.strokeStyle = 'rgba(71,85,105,0.4)';
                                    cx.setLineDash([4, 4]);
                                    cx.strokeRect(bx, by, boxW, boxH);
                                    cx.setLineDash([]);
                                }
                            }
                        });
                    });
                }
            },

            // =============================================================
            // FASE 8: PROBABILIDADE (A TRILHA DAS BOLINHAS COLORIDAS)
            // =============================================================
            {
                phase: 8,
                title: T[7],
                desc: 'Monte a urna com as probabilidades certas, faça o boneco avançar e responda ao questionamento final.',
                type: 'custom',
                render: function (id) {
                    const LEVELS = [
                        {
                            green: 3, red: 1, text: 'Coloque 4 bolinhas na urna para ter <strong>75% de chance</strong> de sair verde.',
                            q: 'Se uma urna tem 3 bolinhas verdes e 1 vermelha (total 4), qual é a fração da chance de sair vermelha?',
                            opts: ['1/4 (ou 25%)', '1/3 (ou 33%)', '3/4 (ou 75%)'], ok: 0, qHint: 'São 1 vermelha em um total de 4 bolinhas.'
                        },
                        {
                            green: 1, red: 3, text: 'Agora deixe apenas <strong>25% de chance</strong> de sair verde (em 4 bolinhas).',
                            q: 'Ao lançar um dado comum de 6 lados, qual é a probabilidade de sair um número par?',
                            opts: ['3/6 = 50%', '1/6 ≈ 16%', '2/6 ≈ 33%'], ok: 0, qHint: 'Os números pares do dado são {2, 4, 6}, ou seja, 3 de 6 lados.'
                        }
                    ];

                    MG.run(id, {
                        n: 8, tag: 'PROBABILIDADE', icon: '🎲', title: T[7],
                        tip: 'Coloque 4 bolinhas na urna respeitando a porcentagem de verdes pedida e clique em <strong>Sortear</strong>.',
                        hint: 'Probabilidade = (bolinhas verdes) ÷ (total de bolinhas na urna).',
                        learn: 'A probabilidade mede a chance de um evento acontecer: P = casos favoráveis ÷ total de casos possíveis.',
                        finalQ: {
                            q: 'Em uma caixa há 2 bolas azuis e 8 bolas amarelas (total 10). Se retirarmos uma bola sem olhar, qual a chance de ela ser azul?',
                            opts: ['20% (2 em 10)', '2% (2 em 100)', '50% (metade)'],
                            ok: 0,
                            hint: 'Divida as 2 bolas azuis pelo total de 10 bolas: 2 ÷ 10 = 0,20 = 20%.'
                        },
                        body: cvh(8, 185) + `
                              <div class="grid grid-cols-3 gap-2">${chip('p8G', 'Verdes', '0', 'text-emerald-300')}${chip('p8R', 'Vermelhas', '0', 'text-rose-300')}${chip('p8Pct', 'Chance de Verde', '0%', 'text-amber-300')}</div>
                              <div class="flex flex-wrap items-center justify-center gap-3">
                                  <div data-drag data-c="g" class="mg-card">🟢 Verde</div>
                                  <div data-drag data-c="r" class="mg-card">🔴 Vermelha</div>
                                  <div data-drop="urn" class="mg-zone px-6 text-xs font-bold text-sky-200">⬇ Solte na Urna (4)</div>
                                  ${btn('p8Clear', 'Esvaziar', 'bg-slate-800 text-slate-200')}
                                  ${btn('p8Roll', '🎲 Sortear')}
                              </div>`
                    }, w => {
                        const cv = w.querySelector('#cv8'), cx = cv.getContext('2d');
                        let r = 0, balls = [], px = 80, tx = 80;

                        const upd = () => {
                            const g = balls.filter(b => b === 'g').length;
                            const rd = balls.filter(b => b === 'r').length;
                            const pct = balls.length ? Math.round((g / balls.length) * 100) : 0;
                            w.querySelector('#p8G').textContent = g;
                            w.querySelector('#p8R').textContent = rd;
                            w.querySelector('#p8Pct').textContent = pct + '%';
                        };

                        w.querySelector('#p8Clear').onclick = () => { if (!w._lock) { balls = []; upd(); } };

                        MG.dnd(w, (it, z) => {
                            if (z.dataset.drop !== 'urn' || w._lock) return;
                            if (balls.length >= 4) return MG.say(w, 'A urna já tem 4 bolinhas! Aperte Sortear ou Esvaziar.', 'try');
                            balls.push(it.dataset.c); upd();
                        });

                        const goal = () => {
                            balls = []; upd(); px = 80; tx = 80;
                            MG.say(w, `🎯 Etapa ${r + 1}/2: ${LEVELS[r].text}`, 'hint');
                        };
                        goal();

                        w.querySelector('#p8Roll').onclick = () => {
                            if (w._lock) return;
                            const g = balls.filter(b => b === 'g').length;
                            const rd = balls.filter(b => b === 'r').length;
                            const lv = LEVELS[r];
                            if (g === lv.green && rd === lv.red) {
                                tx = 540; w._lock = true;
                                MG.say(w, `🎲 Probabilidade calibrada! O boneco avançou!`, 'ok');
                                MG.ask(w, lv.q, lv.opts, lv.ok, lv.qHint, () => {
                                    w._lock = false;
                                    r++;
                                    if (r < LEVELS.length) goal();
                                    else MG.finish(w, 8, '🎉 Parabéns! Você dominou os cálculos de probabilidade!');
                                });
                            } else {
                                MG.say(w, `Você colocou ${g} verde(s) e ${rd} vermelha(s). Ajuste para cumprir a porcentagem pedida!`, 'try');
                            }
                        };

                        MG.loop(w, (t, dt) => {
                            const mv = Math.abs(tx - px) > 1;
                            if (mv) px += Math.sign(tx - px) * Math.min(Math.abs(tx - px), 220 * dt);

                            cx.clearRect(0, 0, 640, 185);
                            cx.fillStyle = '#1e293b'; cx.fillRect(50, 150, 540, 22);
                            cx.font = '24px sans-serif'; cx.fillText('🏁', 555, 145);
                            cx.strokeStyle = '#38bdf8'; cx.lineWidth = 3; cx.strokeRect(230, 18, 180, 52);
                            balls.forEach((b, i) => {
                                cx.fillStyle = b === 'g' ? '#34d399' : '#f43f5e';
                                cx.beginPath(); cx.arc(262 + i * 38, 44, 13, 0, 7); cx.fill();
                            });
                            MG.person(cx, px, 150, 0.88, mv ? t * 12 : 0, { up: px > 520, color: '#34d399' });
                        });
                    });
                }
            },

            // =============================================================
            // FASE 9: GEOMETRIA ESPACIAL (A ECLUSA DO CANAL)
            // =============================================================
            {
                phase: 9,
                title: T[8],
                desc: 'Calcule o volume dos tanques, encha a eclusa para o barquinho navegar e responda ao questionamento final.',
                type: 'custom',
                render: function (id) {
                    const LEVELS = [
                        {
                            target: 12, tanks: ['2m × 2m × 2m', '3m × 2m × 2m', '4m × 2m × 2m'], vols: [8, 12, 16],
                            q: 'Sabendo que 1 m³ equivale a 1.000 litros, quantos litros de água encheram essa eclusa de 12 m³?',
                            opts: ['12.000 litros', '1.200 litros', '120 litros'], ok: 0, qHint: 'Multiplique 12 m³ × 1.000.'
                        },
                        {
                            target: 24, tanks: ['3m × 3m × 2m', '4m × 3m × 2m', '5m × 3m × 2m'], vols: [18, 24, 30],
                            q: 'Se dobrarmos apenas a altura de um bloco retangular, o que acontece com o seu volume?',
                            opts: ['O volume também dobra', 'O volume fica 8 vezes maior', 'O volume não muda'], ok: 0, qHint: 'V = comprimento × largura × altura. Dobrando um fator, o produto dobra.'
                        }
                    ];

                    MG.run(id, {
                        n: 9, tag: 'VOLUME DE PRISMAS', icon: '🚢', title: T[8],
                        tip: 'Multiplique as 3 medidas (<strong>C × L × A</strong>) e arraste o tanque com o volume exato para encher a eclusa.',
                        hint: 'Multiplique as três medidas escritas na ficha do tanque para achar o volume em m³.',
                        learn: 'Volume de um prisma retangular (bloco): V = a × b × c. Cada 1 m³ corresponde a 1.000 litros.',
                        finalQ: {
                            q: 'Uma caixa d’água tem formato de bloco retangular com 2 m de comprimento, 1,5 m de largura e 1 m de altura. Quantos litros cabem nela?',
                            opts: ['3.000 litros (3 m³)', '4.500 litros (4,5 m³)', '300 litros'],
                            ok: 0,
                            hint: 'Calcule o volume em m³: 2 × 1,5 × 1 = 3 m³. Depois multiplique por 1.000.'
                        },
                        body: cvh(9, 200) + `
                              <div class="flex justify-center"><div data-drop="lock" class="mg-zone px-8 text-xs font-bold text-sky-200">💧 Solte o tanque com o volume exato aqui</div></div>
                              <div id="v9Cards" class="flex flex-wrap justify-center gap-3"></div>`
                    }, w => {
                        const cv = w.querySelector('#cv9'), cx = cv.getContext('2d');
                        let r = 0, waterH = 15, tgtH = 15, boatX = 240, tgtBoatX = 240;

                        const load = () => {
                            waterH = 15; tgtH = 15; boatX = 240; tgtBoatX = 240;
                            const lv = LEVELS[r];
                            w.querySelector('#v9Cards').innerHTML = lv.tanks.map((txt, i) =>
                                `<div data-drag data-vol="${lv.vols[i]}" class="mg-card font-mono">${txt}</div>`
                            ).join('');
                            MG.say(w, `🎯 Etapa ${r + 1}/2: A eclusa precisa de <strong>${lv.target} m³</strong> de água para o barco sair!`, 'hint');
                        };

                        MG.dnd(w, (it, z) => {
                            if (z.dataset.drop !== 'lock' || w._lock) return;
                            const v = +it.dataset.vol, lv = LEVELS[r];
                            if (v === lv.target) {
                                tgtH = 105; w._lock = true;
                                setTimeout(() => { tgtBoatX = 560; }, 800);
                                MG.say(w, `💧 Volume exato de ${v} m³! O barco subiu e navegou!`, 'ok');
                                MG.ask(w, lv.q, lv.opts, lv.ok, lv.qHint, () => {
                                    w._lock = false;
                                    r++;
                                    if (r < LEVELS.length) load();
                                    else MG.finish(w, 9, '🎉 Excelente! Você domina o cálculo de volumes!');
                                });
                            } else {
                                MG.say(w, v < lv.target ? `✕ Esse tanque tem só ${v} m³: faltou água!` : `✕ Esse tanque tem ${v} m³: transbordou!`, 'try');
                            }
                        });
                        load();

                        MG.loop(w, (t, dt) => {
                            if (Math.abs(tgtH - waterH) > 0.5) waterH += Math.sign(tgtH - waterH) * Math.min(Math.abs(tgtH - waterH), 95 * dt);
                            if (Math.abs(tgtBoatX - boatX) > 1) boatX += Math.sign(tgtBoatX - boatX) * Math.min(Math.abs(tgtBoatX - boatX), 180 * dt);

                            cx.clearRect(0, 0, 640, 200);
                            cx.fillStyle = '#0284c7'; cx.fillRect(360, 75, 280, 105);
                            cx.fillStyle = '#1e293b'; cx.fillRect(0, 180, 640, 20);
                            cx.fillRect(110, 55, 20, 125);

                            const wy = 180 - waterH;
                            cx.fillStyle = 'rgba(56,189,248,0.55)';
                            cx.fillRect(130, wy, 230, waterH);
                            MG.txt(cx, `Meta: ${LEVELS[Math.min(r, 1)].target} m³`, 245, 40, '#fde68a', 14);

                            cx.fillStyle = '#d97706';
                            cx.beginPath(); cx.moveTo(boatX - 35, wy - 12); cx.lineTo(boatX + 35, wy - 12); cx.lineTo(boatX + 24, wy + 2); cx.lineTo(boatX - 24, wy + 2); cx.fill();
                            MG.person(cx, boatX, wy - 12, 0.72, 0, { color: '#34d399', up: boatX > 360 });
                        });
                    });
                }
            },

            // =============================================================
            // FASE 10: GRÁFICOS E PORCENTAGEM (O PAINEL DA FEIRA)
            // =============================================================
            {
                phase: 10,
                title: T[9],
                desc: 'Complete o gráfico de setores com as porcentagens certas e responda ao questionamento final de leitura de dados.',
                type: 'custom',
                render: function (id) {
                    const LEVELS = [
                        {
                            total: 100, items: [{ name: 'Acerola', q: 50, pct: '50%', col: '#f43f5e' }, { name: 'Caju', q: 30, pct: '30%', col: '#fbbf24' }, { name: 'Goiaba', q: 20, pct: '20%', col: '#34d399' }],
                            q: 'Em qualquer gráfico de pizza (setores) completo, quanto dá a soma de todas as porcentagens?',
                            opts: ['100%', '50%', '360%'], ok: 0, qHint: 'O círculo inteiro sempre representa o todo (100%).'
                        },
                        {
                            total: 200, items: [{ name: 'Manga', q: 100, pct: '50%', col: '#fbbf24' }, { name: 'Maracujá', q: 50, pct: '25%', col: '#38bdf8' }, { name: 'Graviola', q: 50, pct: '25%', col: '#34d399' }],
                            q: 'Se 25% das vendas correspondem a 50 sucos, quanto vale 10% desse mesmo total de 200 sucos?',
                            opts: ['20 sucos', '10 sucos', '25 sucos'], ok: 0, qHint: '10% é a décima parte de 200 (200 ÷ 10).'
                        }
                    ];
                    const CARDS = ['50%', '30%', '25%', '20%', '10%'];

                    MG.run(id, {
                        n: 10, tag: 'GRÁFICOS E PORCENTAGEM', icon: '📊', title: T[9],
                        tip: 'Calcule quanto cada quantidade representa do total e arraste a porcentagem (%) certa para cada sabor.',
                        hint: 'Porcentagem = (quantidade do sabor ÷ total vendido) × 100.',
                        learn: 'Gráficos de setores mostram a proporção de cada parte em relação ao todo (100%).',
                        finalQ: {
                            q: 'Em uma pesquisa com 400 estudantes, 30% responderam que preferem Matemática. Quantos estudantes representam esses 30%?',
                            opts: ['120 estudantes (0,30 × 400)', '30 estudantes', '150 estudantes'],
                            ok: 0,
                            hint: '10% de 400 é 40. Como 30% é três vezes 10%, faça 3 × 40.'
                        },
                        body: cvh(10, 185) + `
                              <div id="g10Rows" class="grid grid-cols-1 sm:grid-cols-3 gap-2.5"></div>
                              <div class="flex flex-wrap justify-center gap-2.5">${CARDS.map(c => `<div data-drag data-p="${c}" class="mg-card font-mono">${c}</div>`).join('')}</div>`
                    }, w => {
                        const cv = w.querySelector('#cv10'), cx = cv.getContext('2d');
                        let r = 0, solved = [false, false, false], walkX = 60;

                        const load = () => {
                            solved = [false, false, false];
                            const lv = LEVELS[r];
                            w.querySelector('#g10Rows').innerHTML = lv.items.map((it, i) => `
                                <div class="bg-[#0d1d33] p-2.5 rounded-xl border border-slate-800 flex flex-col items-center gap-1.5">
                                    <span class="text-xs font-extrabold" style="color:${it.col}">${it.name}: ${it.q} de ${lv.total}</span>
                                    <div data-drop="${i}" class="mg-zone w-full text-center text-xs text-slate-300 font-mono">Solte %</div>
                                </div>
                            `).join('');
                            MG.say(w, `🎯 Etapa ${r + 1}/2: Total = <strong>${lv.total} sucos</strong>. Complete as fatias do gráfico!`, 'hint');
                        };

                        MG.dnd(w, (it, z) => {
                            if (w._lock) return;
                            const idx = +z.dataset.drop, val = it.dataset.p, lv = LEVELS[r], item = lv.items[idx];
                            if (val === item.pct) {
                                solved[idx] = true;
                                z.removeAttribute('data-drop');
                                z.className = 'w-full py-2 rounded-lg bg-emerald-500/20 border border-emerald-400 text-center font-mono font-extrabold text-emerald-200 text-sm';
                                z.textContent = val + ' ✓';

                                if (solved.every(Boolean)) {
                                    w._lock = true;
                                    MG.say(w, '📊 Gráfico fechado em 100%!', 'ok');
                                    MG.ask(w, lv.q, lv.opts, lv.ok, lv.qHint, () => {
                                        w._lock = false;
                                        r++;
                                        if (r < LEVELS.length) load();
                                        else MG.finish(w, 10, '🎉 Parabéns! Você concluiu todas as 10 fases de Matemática!');
                                    });
                                } else {
                                    MG.say(w, `✓ ${item.name} = ${val}! Complete os outros sabores.`, 'ok');
                                }
                            } else {
                                MG.say(w, `✕ ${item.q} de ${lv.total} não dá ${val}. Divida a parte pelo total!`, 'try');
                            }
                        });
                        load();

                        MG.loop(w, (t, dt) => {
                            const lv = LEVELS[Math.min(r, 1)];
                            const doneCount = solved.filter(Boolean).length;
                            const targetX = 80 + doneCount * 140;
                            const mv = Math.abs(targetX - walkX) > 1;
                            if (mv) walkX += Math.sign(targetX - walkX) * Math.min(Math.abs(targetX - walkX), 150 * dt);

                            cx.clearRect(0, 0, 640, 185);
                            let ang = -Math.PI / 2;
                            lv.items.forEach((it, i) => {
                                const slice = (it.q / lv.total) * Math.PI * 2;
                                cx.beginPath(); cx.moveTo(140, 90); cx.arc(140, 90, 64, ang, ang + slice); cx.closePath();
                                cx.fillStyle = solved[i] ? it.col : 'rgba(51,65,85,0.4)';
                                cx.fill(); cx.strokeStyle = '#060f1c'; cx.lineWidth = 2; cx.stroke();
                                ang += slice;
                            });
                            MG.txt(cx, `Total: ${lv.total}`, 140, 174, '#94a3b8', 11);

                            cx.fillStyle = '#1e293b'; cx.fillRect(250, 150, 350, 22);
                            MG.person(cx, 230 + walkX * 0.65, 150, 0.85, mv ? t * 11 : 0, { up: doneCount === 3, color: '#fbbf24' });
                        });
                    });
                }
            }
        ],
        '2em': [],
        '3em': []
    };
})();
// =========================================================================
// GATILHO AUTOMÁTICO DE RENDERIZAÇÃO DAS FASES DE MATEMÁTICA
// =========================================================================
(function autoAttachMathPhase() {
    function tryRenderMath() {
        const gameModal = document.getElementById('gameSimModal');
        const playground = document.getElementById('gamePlayground');
        if (!gameModal || gameModal.classList.contains('hidden') || !playground) return;

        // Garante que NÃO vai rodar se o título ou o subtítulo for de Química
        const modalText = (gameModal.innerText || '').toLowerCase();
        if (modalText.includes('química') || modalText.includes('quimica') || modalText.includes('caminho do cientista')) return;

        const phaseTitle = document.getElementById('gameModalTitle')?.textContent || '';
        const P = window.phasesDatabase?.['matematica']?.['1em'];
        if (!P) return;

        const map = [
            { keys: ['Notação Científica', 'Corredor das Potências'], id: '#cv1', idx: 0 },
            { keys: ['Educação Financeira', 'Corrida dos Dois Cofres'], id: '#cv2', idx: 1 },
            { keys: ['Progressão Aritmética', 'Ponte dos Degraus'], id: '#cv3', idx: 2 },
            { keys: ['Progressão Geométrica', 'Elevador Multiplicador'], id: '#cv4', idx: 3 },
            { keys: ['Teorema de Pitágoras', 'Tirolesa do Triângulo'], id: '#cv5', idx: 4 },
            { keys: ['Sistemas Lineares', 'Encontro nos Trilhos'], id: '#cv6', idx: 5 },
            { keys: ['Análise Combinatória', 'Guarda-Roupa do Festival'], id: '#cv7', idx: 6 },
            { keys: ['Probabilidade', 'Trilha das Bolinhas'], id: '#cv8', idx: 7 },
            { keys: ['Geometria Espacial', 'Eclusa do Canal'], id: '#cv9', idx: 8 },
            { keys: ['Gráficos e Porcentagem', 'Painel da Feira'], id: '#cv10', idx: 9 }
        ];

        for (const item of map) {
            if (item.keys.some(k => phaseTitle.includes(k)) && !playground.querySelector(item.id)) {
                P[item.idx].render('gamePlayground');
                break;
            }
        }
    }

    const initObserver = () => {
        const gameModal = document.getElementById('gameSimModal');
        if (!gameModal) return;
        const observer = new MutationObserver(tryRenderMath);
        observer.observe(gameModal, { attributes: true, attributeFilter: ['class'] });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initObserver);
    } else {
        initObserver();
    }
})();