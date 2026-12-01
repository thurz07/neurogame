// BIOLOGIA
// =========================================================================
// 10 fases lúdicas de Biologia (1º ano EM) pensadas para estudantes
// neurodivergentes (TDAH, TEA, dislexia, discalculia...):
//  • Estrutura previsível: todas as fases seguem o mesmo layout
//    (Missão → Passo a passo → Atividade → Dica → Pergunta final).
//  • Um passo de cada vez, com indicador "Passo X de Y".
//  • Sem cronômetro, sem pontos perdidos, tentativas ilimitadas.
//  • Erros recebem retorno gentil ("Quase lá!") com explicação.
//  • Barra de acessibilidade: Ouvir (leitura em voz alta), Letra maior,
//    Leitura fácil (fonte e espaçamento para dislexia) e Modo calmo
//    (desliga animações e brilhos).
//  • Tudo funciona com toque, mouse ou teclado (Tab + Enter).
// =========================================================================
window.phasesDatabase = window.phasesDatabase || {};

// =========================================================================
// BIOKIT: peças reaproveitadas por todas as fases de Biologia
// =========================================================================
(function bioKitSetup() {
    if (window.BioKit) return;

    const PREF_KEY = 'bioA11yPrefs';
    const prefs = { big: false, dys: false, calm: false };
    try {
        const saved = JSON.parse(localStorage.getItem(PREF_KEY) || 'null');
        if (saved) Object.assign(prefs, saved);
    } catch (e) { /* armazenamento indisponível: segue com o padrão */ }
    const savePrefs = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) {} };

    function injectStyles() {
        if (document.getElementById('bioKitStyles')) return;
        const st = document.createElement('style');
        st.id = 'bioKitStyles';
        st.textContent = `
            .bio-root button:focus-visible, .bio-root [tabindex]:focus-visible { outline: 3px solid #fbbf24; outline-offset: 2px; }
            .bio-root.bio-big .text-\\[10px\\] { font-size: 13px !important; }
            .bio-root.bio-big .text-\\[11px\\] { font-size: 14px !important; }
            .bio-root.bio-big .text-xs { font-size: 15px !important; line-height: 1.55 !important; }
            .bio-root.bio-big .text-sm { font-size: 17px !important; }
            .bio-root.bio-big .text-base { font-size: 19px !important; }
            .bio-root.bio-big .text-lg { font-size: 21px !important; }
            .bio-root.bio-big .text-xl { font-size: 24px !important; }
            .bio-root.bio-dys { font-family: Verdana, Tahoma, 'Segoe UI', Arial, sans-serif !important; letter-spacing: .035em; word-spacing: .12em; }
            .bio-root.bio-dys p, .bio-root.bio-dys li, .bio-root.bio-dys span { line-height: 1.8; }
            .bio-root.bio-dys em { font-style: normal; text-decoration: underline; }
            .bio-root.bio-calm *, .bio-root.bio-calm *::before, .bio-root.bio-calm *::after { animation: none !important; transition: none !important; }
            .bio-pop { animation: bioPop .35s ease-out; }
            @keyframes bioPop { 0% { transform: scale(.94); opacity: .4; } 100% { transform: scale(1); opacity: 1; } }
            .bio-pulse { animation: bioPulse 2s ease-in-out infinite; }
            @keyframes bioPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(52,211,153,.45); } 50% { box-shadow: 0 0 0 6px rgba(52,211,153,0); } }
            .bio-ring { animation: bioRing 2.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
            @keyframes bioRing { 0%,100% { opacity: .9; } 50% { opacity: .35; } }
            .bio-canvas { width: 100%; height: auto; display: block; touch-action: manipulation; border-radius: 12px; }
            .bio-root .bio-tool[aria-pressed="true"] { background: rgba(16,185,129,.18); border-color: #34d399; color: #6ee7b7; }
            @media (prefers-reduced-motion: reduce) { .bio-root *, .bio-root *::before, .bio-root *::after { animation: none !important; transition: none !important; } }
        `;
        document.head.appendChild(st);
    }

    // ------------------------------------------------------------------
    // Utilidades
    // ------------------------------------------------------------------
    const shuffle = (arr) => {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    };
    const calm = () => prefs.calm || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const stripHtml = (html) => { const d = document.createElement('div'); d.innerHTML = html; return (d.textContent || '').replace(/\s+/g, ' ').trim(); };

    function speak(text) {
        try {
            const ss = window.speechSynthesis;
            if (!ss) return false;
            ss.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'pt-BR';
            u.rate = 0.92;
            const voices = ss.getVoices();
            const v = voices.find(v => /pt[-_]BR/i.test(v.lang)) || voices.find(v => /^pt/i.test(v.lang));
            if (v) u.voice = v;
            ss.speak(u);
            return true;
        } catch (e) { return false; }
    }
    function stopSpeak() { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} }

    // Canvas nítido em telas de alta densidade. Retorna o contexto já escalado
    // para trabalhar em "pixels lógicos" (W x H).
    function setupCanvas(cv, W, H) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
        const ctx = cv.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return ctx;
    }
    function pointer(cv, e, W, H) {
        const r = cv.getBoundingClientRect();
        const p = e.touches ? e.touches[0] : e;
        return { x: (p.clientX - r.left) * (W / r.width), y: (p.clientY - r.top) * (H / r.height) };
    }
    function rr(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }
    function complete(phase) {
        if (window.gameProgress && typeof window.gameProgress.completePhase === 'function') {
            window.gameProgress.completePhase('biologia', '1em', phase);
        }
    }

    // Caixa de retorno padronizada (ícone + cor + texto: nunca só a cor)
    function feedbackBox(tone, title, body) {
        const tones = {
            ok:   { box: 'bg-emerald-950/50 border-emerald-500/40', t: 'text-emerald-300', icon: 'fa-circle-check' },
            warn: { box: 'bg-amber-950/40 border-amber-500/40',   t: 'text-amber-300',   icon: 'fa-lightbulb' },
            info: { box: 'bg-sky-950/40 border-sky-500/40',       t: 'text-sky-300',     icon: 'fa-circle-info' }
        }[tone] || {};
        return `<div class="bio-pop p-3.5 rounded-xl border ${tones.box} text-xs space-y-1.5 text-left">
                    <div class="font-bold ${tones.t} flex items-center gap-2"><i class="fa-solid ${tones.icon}"></i> ${title}</div>
                    ${body ? `<p class="text-slate-200 leading-relaxed">${body}</p>` : ''}
                </div>`;
    }

    // ------------------------------------------------------------------
    // Moldura comum de todas as fases
    // cfg = { phase, icon, title, intro, steps: [], hint }
    // ------------------------------------------------------------------
    function shell(container, cfg) {
        injectStyles();
        stopSpeak();

        const stepsHtml = cfg.steps.map((s, i) => `
            <li data-step="${i}" class="bio-step flex items-start gap-2.5 p-2 rounded-lg border border-transparent transition-all">
                <span class="bio-step-num w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[11px] font-extrabold bg-slate-800 text-slate-400 border border-slate-600">${i + 1}</span>
                <span class="text-xs text-slate-300 leading-relaxed pt-0.5">${s}</span>
            </li>`).join('');

        const toolBtn = (key, icon, label) => `
            <button type="button" data-a11y="${key}" ${key !== 'read' ? `aria-pressed="${prefs[key] ? 'true' : 'false'}"` : ''}
                class="bio-tool px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-900/60 hover:border-emerald-400 text-slate-300 text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-all">
                <i class="fa-solid ${icon}"></i> <span>${label}</span>
            </button>`;

        container.innerHTML = `
            <div data-bio-phase="${cfg.phase}" class="bio-root p-4 sm:p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none relative">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <span class="text-xs font-bold text-emerald-400 uppercase tracking-widest">Biologia • Fase ${cfg.phase}</span>
                    <div class="flex flex-wrap gap-1.5" role="toolbar" aria-label="Ferramentas de acessibilidade">
                        ${toolBtn('read', 'fa-volume-high', 'Ouvir')}
                        ${toolBtn('big', 'fa-text-height', 'Letra maior')}
                        ${toolBtn('dys', 'fa-font', 'Leitura fácil')}
                        ${toolBtn('calm', 'fa-leaf', 'Modo calmo')}
                    </div>
                </div>

                <div class="bg-[#06101e] border border-emerald-900/50 rounded-xl p-4 flex items-center gap-4">
                    <div class="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-400 flex items-center justify-center text-emerald-400 text-2xl shrink-0 glow-accent">
                        <i class="fa-solid ${cfg.icon}"></i>
                    </div>
                    <div>
                        <h2 class="text-xl font-bold text-emerald-400">${cfg.title}</h2>
                        <p class="text-xs text-slate-300 leading-relaxed">${cfg.intro}</p>
                    </div>
                </div>

                <div class="bg-[#06101e] border border-slate-800 rounded-xl p-3">
                    <div class="flex items-center justify-between px-1 pb-1.5">
                        <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider"><i class="fa-solid fa-list-check"></i> Seu caminho</span>
                        <span data-bio="progress" class="text-[11px] font-bold text-emerald-300"></span>
                    </div>
                    <ol class="grid gap-1 sm:grid-cols-2">${stepsHtml}</ol>
                </div>

                <div data-bio="stage" class="flex flex-col gap-4"></div>

                <div class="flex flex-col gap-2">
                    <button type="button" data-bio="hintBtn" class="self-start px-3 py-2 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-xs font-bold flex items-center gap-2 cursor-pointer transition-all">
                        <i class="fa-solid fa-lightbulb"></i> Preciso de uma dica
                    </button>
                    <div data-bio="hint" class="hidden"></div>
                </div>

                <div data-bio="quiz" class="hidden"></div>
            </div>`;

        const root = container.querySelector('.bio-root');
        const q = (k) => root.querySelector(`[data-bio="${k}"]`);
        const stage = q('stage'), quizBox = q('quiz'), hintBox = q('hint'), progress = q('progress');
        let hintText = cfg.hint || 'Vá com calma: leia o passo destacado em verde e faça uma coisa de cada vez.';
        let current = 0;

        const applyPrefs = () => {
            root.classList.toggle('bio-big', prefs.big);
            root.classList.toggle('bio-dys', prefs.dys);
            root.classList.toggle('bio-calm', prefs.calm);
            root.querySelectorAll('[data-a11y]').forEach(b => {
                const k = b.getAttribute('data-a11y');
                if (k !== 'read') b.setAttribute('aria-pressed', prefs[k] ? 'true' : 'false');
            });
        };
        applyPrefs();

        root.querySelectorAll('[data-a11y]').forEach(b => b.addEventListener('click', () => {
            const k = b.getAttribute('data-a11y');
            if (k === 'read') {
                const stepTxt = cfg.steps[Math.min(current, cfg.steps.length - 1)];
                const quizVisible = !quizBox.classList.contains('hidden');
                const quizQ = quizVisible ? (quizBox.querySelector('[data-bio="question"]') || {}).textContent || '' : '';
                const ok = speak(`${cfg.title}. ${stripHtml(cfg.intro)}. Passo ${Math.min(current + 1, cfg.steps.length)}: ${stripHtml(stepTxt)}. ${quizQ}`);
                if (!ok) { hintBox.classList.remove('hidden'); hintBox.innerHTML = feedbackBox('info', 'Leitura em voz alta indisponível', 'Seu navegador não oferece voz. Use a opção "Letra maior" ou "Leitura fácil".'); }
                return;
            }
            prefs[k] = !prefs[k];
            savePrefs();
            applyPrefs();
        }));

        q('hintBtn').addEventListener('click', () => {
            const open = hintBox.classList.contains('hidden');
            hintBox.classList.toggle('hidden', !open);
            if (open) hintBox.innerHTML = feedbackBox('warn', 'Dica', hintText);
        });

        const api = {
            root, stage, quizBox,
            calm,
            step(i) {
                current = i;
                root.querySelectorAll('.bio-step').forEach((li, idx) => {
                    const num = li.querySelector('.bio-step-num');
                    li.className = 'bio-step flex items-start gap-2.5 p-2 rounded-lg border transition-all ' +
                        (idx === i ? 'border-emerald-500/60 bg-emerald-950/40' : 'border-transparent') + (idx > i ? ' opacity-60' : '');
                    if (idx < i) {
                        num.className = 'bio-step-num w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[11px] font-extrabold bg-emerald-500 text-[#06101e] border border-emerald-400';
                        num.innerHTML = '<i class="fa-solid fa-check"></i>';
                    } else {
                        num.className = 'bio-step-num w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[11px] font-extrabold border ' +
                            (idx === i ? 'bg-emerald-950 text-emerald-300 border-emerald-400 bio-pulse' : 'bg-slate-800 text-slate-400 border-slate-600');
                        num.textContent = idx + 1;
                    }
                });
                progress.textContent = i >= cfg.steps.length ? 'Tudo pronto! ⭐' : `Passo ${i + 1} de ${cfg.steps.length}`;
                hintBox.classList.add('hidden');
            },
            setHint(text) { hintText = text; if (!hintBox.classList.contains('hidden')) hintBox.innerHTML = feedbackBox('warn', 'Dica', hintText); },
            scrollTo(el) { try { el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) {} },
            quiz(qcfg) { renderQuiz(api, cfg, qcfg); }
        };
        api.step(0);
        return api;
    }

    // ------------------------------------------------------------------
    // Pergunta final (sem penalidade; o aluno tenta até acertar)
    // qcfg = { question, options: [{ t, sub, ok, why }], success }
    // ------------------------------------------------------------------
    function renderQuiz(api, cfg, qcfg) {
        const box = api.quizBox;
        api.step(cfg.steps.length - 1);
        api.setHint(qcfg.hint || 'Leia cada alternativa devagar. Lembre do que você viu na atividade logo acima.');
        box.classList.remove('hidden');
        box.innerHTML = `
            <div class="bio-pop bg-[#06101e] p-5 rounded-2xl border border-slate-800 space-y-4">
                <div class="text-center space-y-1">
                    <span class="text-[11px] font-bold text-emerald-400 uppercase tracking-wider"><i class="fa-solid fa-circle-question"></i> Pergunta final</span>
                    <h3 data-bio="question" class="text-sm font-bold text-slate-100">${qcfg.question}</h3>
                    <p class="text-[11px] text-slate-400">Sem pressa e sem perder pontos: você pode tentar quantas vezes precisar.</p>
                </div>
                <div class="grid gap-3 ${qcfg.options.length > 3 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}">
                    ${qcfg.options.map((o, i) => `
                        <button type="button" data-opt="${i}" class="p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-emerald-400 transition-all text-left flex flex-col gap-1 cursor-pointer">
                            <span class="text-xs font-bold text-emerald-300 flex items-start gap-2"><span class="shrink-0 w-5 h-5 rounded-md bg-slate-800 border border-slate-600 text-[10px] flex items-center justify-center">${String.fromCharCode(65 + i)}</span><span>${o.t}</span></span>
                            ${o.sub ? `<span class="text-[11px] text-slate-400 pl-7">${o.sub}</span>` : ''}
                        </button>`).join('')}
                </div>
                <div data-bio="qfb" class="flex flex-col items-center gap-3"></div>
            </div>`;
        api.scrollTo(box);

        const fb = box.querySelector('[data-bio="qfb"]');
        let solved = false;
        box.querySelectorAll('[data-opt]').forEach(btn => btn.addEventListener('click', () => {
            if (solved) return;
            const o = qcfg.options[+btn.getAttribute('data-opt')];
            if (o.ok) {
                solved = true;
                box.querySelectorAll('[data-opt]').forEach(b => {
                    if (b === btn) b.className = 'p-4 rounded-xl border-2 border-emerald-400 bg-emerald-950/50 transition-all text-left flex flex-col gap-1 cursor-default glow-accent';
                    else b.className = 'p-4 rounded-xl border-2 border-slate-700 bg-[#0b192e] transition-all text-left flex flex-col gap-1 cursor-default opacity-50';
                });
                btn.querySelector('span').insertAdjacentHTML('beforeend', ' <i class="fa-solid fa-check text-emerald-400"></i>');
                fb.innerHTML = feedbackBox('ok', '🎉 Isso mesmo! ' + (qcfg.success || 'Fase concluída!'), o.why) + `
                    <div class="flex flex-wrap justify-center gap-3">
                        <button type="button" data-bio="finish" class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06101e] text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer">
                            <i class="fa-solid fa-circle-check"></i> Concluir Fase ${cfg.phase}
                        </button>
                    </div>`;
                api.step(cfg.steps.length);
                complete(cfg.phase);
                fb.querySelector('[data-bio="finish"]').addEventListener('click', () => {
                    stopSpeak();
                    if (typeof window.closeGameModal === 'function') window.closeGameModal();
                });
            } else {
                btn.className = 'p-4 rounded-xl border-2 border-amber-500/60 bg-amber-950/20 transition-all text-left flex flex-col gap-1 cursor-pointer opacity-70';
                if (!btn.querySelector('.fa-xmark')) btn.querySelector('span').insertAdjacentHTML('beforeend', ' <i class="fa-solid fa-xmark text-amber-400"></i>');
                fb.innerHTML = feedbackBox('warn', 'Quase lá! Essa não é a melhor resposta.', o.why + ' <strong>Tente outra alternativa.</strong>');
            }
            api.scrollTo(fb);
        }));
    }

    // ------------------------------------------------------------------
    // Jogo de ORDENAR: toque num cartão e ele vai para o próximo espaço vazio.
    // cfg = { title, items: [{ label, icon, sub }] (já na ordem certa), hint, onDone }
    // ------------------------------------------------------------------
    function orderGame(el, cfg) {
        const n = cfg.items.length;
        const slots = new Array(n).fill(null);
        const locked = new Array(n).fill(false);
        let pool = shuffle([...Array(n).keys()]);
        if (pool.every((v, i) => v === i)) pool.reverse();
        let message = '';

        const card = (idx, extra) => {
            const it = cfg.items[idx];
            return `<span class="flex items-center gap-2">${it.icon ? `<span class="text-lg shrink-0">${it.icon}</span>` : ''}<span class="flex flex-col"><span class="text-xs font-bold">${it.label}</span>${it.sub ? `<span class="text-[11px] text-slate-400 font-normal">${it.sub}</span>` : ''}</span>${extra || ''}</span>`;
        };

        function render() {
            const full = slots.every(s => s !== null);
            el.innerHTML = `
                <div class="bg-[#06101e] border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div class="text-sm font-bold text-slate-200 flex items-center gap-2"><i class="fa-solid fa-arrow-down-1-9 text-emerald-400"></i> ${cfg.title}</div>
                    <p class="text-[11px] text-slate-400">Toque em um cartão de baixo: ele vai para o próximo espaço livre. Toque de novo nele (em cima) para devolver.</p>
                    <ol class="grid gap-2 ${n > 6 ? 'sm:grid-cols-2' : ''}">
                        ${slots.map((s, i) => `
                            <li><button type="button" data-slot="${i}" ${s === null || locked[i] ? 'disabled' : ''} class="w-full min-h-[48px] p-2.5 rounded-xl border-2 ${locked[i] ? 'border-emerald-500/70 bg-emerald-950/40 text-emerald-100' : s === null ? 'border-dashed border-slate-700 text-slate-600' : 'border-sky-500/60 bg-sky-950/30 text-slate-100 hover:border-sky-300 cursor-pointer'} text-left flex items-center gap-3 transition-all">
                                <span class="w-7 h-7 shrink-0 rounded-full ${locked[i] ? 'bg-emerald-500 text-[#06101e]' : 'bg-slate-800 text-slate-300'} text-xs font-extrabold flex items-center justify-center">${locked[i] ? '<i class="fa-solid fa-check"></i>' : i + 1}</span>
                                ${s === null ? `<span class="text-[11px]">${cfg.slotLabel ? cfg.slotLabel(i) : 'espaço vazio'}</span>` : card(s)}
                            </button></li>`).join('')}
                    </ol>
                    ${pool.length ? `<div class="border-t border-slate-800 pt-3">
                        <div class="text-[11px] font-bold text-slate-400 mb-2">Cartões para encaixar (${pool.length})</div>
                        <div class="grid gap-2 sm:grid-cols-2">
                            ${pool.map(idx => `<button type="button" data-pool="${idx}" class="p-2.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-emerald-400 text-slate-100 text-left cursor-pointer transition-all">${card(idx)}</button>`).join('')}
                        </div></div>` : ''}
                    <div class="flex flex-wrap items-center gap-2">
                        <button type="button" data-act="check" ${full ? '' : 'disabled'} class="px-4 py-2.5 rounded-xl ${full ? 'bg-emerald-500 hover:bg-emerald-400 text-[#06101e] cursor-pointer' : 'bg-slate-800 text-slate-500 cursor-not-allowed'} text-xs font-extrabold flex items-center gap-2 transition-all"><i class="fa-solid fa-magnifying-glass"></i> Conferir ordem</button>
                        <button type="button" data-act="clear" class="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 text-xs font-bold flex items-center gap-2 cursor-pointer"><i class="fa-solid fa-rotate-left"></i> Recomeçar</button>
                    </div>
                    <div data-bio="ofb">${message}</div>
                </div>`;

            el.querySelectorAll('[data-pool]').forEach(b => b.addEventListener('click', () => {
                const idx = +b.getAttribute('data-pool');
                const free = slots.indexOf(null);
                if (free < 0) return;
                slots[free] = idx;
                pool = pool.filter(p => p !== idx);
                message = '';
                render();
                const nb = el.querySelector(pool.length ? '[data-pool]' : '[data-act="check"]');
                if (nb) nb.focus({ preventScroll: true });
            }));
            el.querySelectorAll('[data-slot]').forEach(b => b.addEventListener('click', () => {
                const i = +b.getAttribute('data-slot');
                if (slots[i] === null || locked[i]) return;
                pool.push(slots[i]);
                slots[i] = null;
                message = '';
                render();
            }));
            el.querySelector('[data-act="clear"]').addEventListener('click', () => {
                for (let i = 0; i < n; i++) if (!locked[i] && slots[i] !== null) { pool.push(slots[i]); slots[i] = null; }
                message = '';
                render();
            });
            const chk = el.querySelector('[data-act="check"]');
            chk.addEventListener('click', () => {
                let right = 0;
                for (let i = 0; i < n; i++) {
                    if (slots[i] === i) { locked[i] = true; right++; }
                    else if (slots[i] !== null) { pool.push(slots[i]); slots[i] = null; }
                }
                if (right === n) {
                    message = feedbackBox('ok', 'Ordem perfeita! ⭐', cfg.successText || '');
                    render();
                    el.querySelectorAll('button').forEach(b => { if (b.getAttribute('data-act') !== null) b.disabled = true; });
                    if (cfg.onDone) cfg.onDone();
                } else {
                    message = feedbackBox('warn', `Você acertou ${right} de ${n} posições! 👏`, `Os cartões certos ficaram presos com ✓. Os outros voltaram para baixo: tente de novo. ${cfg.hint || ''}`);
                    render();
                }
            });
        }
        render();
    }

    // ------------------------------------------------------------------
    // Jogo de CLASSIFICAR: um cartão por vez (menos sobrecarga visual).
    // cfg = { title, bins: [{ id, label, icon, sub }], items: [{ t, icon, bin, why, hint }], onDone }
    // ------------------------------------------------------------------
    function sortGame(el, cfg) {
        const items = cfg.shuffle === false ? cfg.items.slice() : shuffle(cfg.items);
        let k = 0;
        const placed = {};
        cfg.bins.forEach(b => placed[b.id] = []);

        function render(state) {
            const it = items[k];
            const done = k >= items.length;
            el.innerHTML = `
                <div class="bg-[#06101e] border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="text-sm font-bold text-slate-200 flex items-center gap-2"><i class="fa-solid fa-layer-group text-emerald-400"></i> ${cfg.title}</div>
                        <span class="text-[11px] font-bold text-slate-400">Cartão ${Math.min(k + 1, items.length)} de ${items.length}</span>
                    </div>
                    <div class="h-2 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-emerald-500 transition-all" style="width:${(k / items.length) * 100}%"></div></div>
                    ${done ? feedbackBox('ok', 'Todos os cartões foram organizados! ⭐', cfg.successText || '') : `
                    <div class="bio-pop mx-auto max-w-md p-4 rounded-2xl border-2 border-sky-500/50 bg-sky-950/30 text-center space-y-1">
                        ${it.icon ? `<div class="text-4xl" aria-hidden="true">${it.icon}</div>` : ''}
                        <div class="text-sm font-bold text-slate-100">${it.t}</div>
                        <div class="text-[11px] text-slate-400">Em qual grupo este cartão se encaixa?</div>
                    </div>
                    <div class="grid gap-2 ${cfg.bins.length <= 2 ? 'grid-cols-2' : cfg.bins.length === 3 ? 'sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3'}">
                        ${cfg.bins.map(b => `
                            <button type="button" data-bin="${b.id}" ${state && state.locked ? 'disabled' : ''} class="p-3 rounded-xl border-2 ${state && state.wrong && state.wrong.includes(b.id) ? 'border-amber-500/60 opacity-50' : 'border-slate-700 hover:border-emerald-400'} bg-[#0b192e] text-left flex items-start gap-2 cursor-pointer transition-all">
                                <span class="text-xl shrink-0">${b.icon || ''}</span>
                                <span class="flex flex-col"><span class="text-xs font-bold text-emerald-300">${b.label} ${state && state.wrong && state.wrong.includes(b.id) ? '<i class="fa-solid fa-xmark text-amber-400"></i>' : ''}</span>${b.sub ? `<span class="text-[10px] text-slate-400">${b.sub}</span>` : ''}</span>
                            </button>`).join('')}
                    </div>`}
                    <div data-bio="sfb" class="flex flex-col gap-2">${state && state.msg ? state.msg : ''}</div>
                    <div class="flex flex-wrap gap-1.5 border-t border-slate-800 pt-3">
                        ${cfg.bins.map(b => `<span class="text-[10px] px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">${b.icon || ''} ${b.label}: <strong class="text-emerald-300">${placed[b.id].length}</strong></span>`).join('')}
                    </div>
                </div>`;

            if (done) return;
            el.querySelectorAll('[data-bin]').forEach(btn => btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-bin');
                if (id === it.bin) {
                    placed[id].push(it.t);
                    const bin = cfg.bins.find(b => b.id === id);
                    render({
                        locked: true,
                        msg: feedbackBox('ok', `Isso! Vai para: ${bin.label}`, it.why) +
                             `<button type="button" data-act="next" class="self-center px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06101e] text-xs font-extrabold flex items-center gap-2 cursor-pointer">${k + 1 < items.length ? 'Próximo cartão' : 'Terminar'} <i class="fa-solid fa-arrow-right"></i></button>`
                    });
                    const nx = el.querySelector('[data-act="next"]');
                    nx.focus({ preventScroll: true });
                    nx.addEventListener('click', () => {
                        k++;
                        render();
                        if (k >= items.length && cfg.onDone) cfg.onDone();
                    });
                } else {
                    const wrong = ((state && state.wrong) || []).concat(id);
                    render({ wrong, msg: feedbackBox('warn', 'Ainda não. Tente outro grupo!', it.hint || 'Leia o cartão de novo, com calma, e pense na ideia principal dele.') });
                }
            }));
        }
        render();
    }

    window.BioKit = { prefs, shell, speak, stopSpeak, shuffle, calm, setupCanvas, pointer, rr, complete, feedbackBox, orderGame, sortGame };
})();

window.phasesDatabase['biologia'] = {
    '1em': [
        // =========================================================================
        // FASE 1: MÉTODO CIENTÍFICO (O MISTÉRIO DA PLANTA MURCHA)
        // =========================================================================
        {
            phase: 1,
            title: 'O Método Científico em Ação',
            desc: 'Vire detetive da ciência: encontre pistas no quarto, organize as etapas do método científico e teste sua hipótese regando a planta.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.BioKit;

                const ui = K.shell(container, {
                    phase: 1,
                    icon: 'fa-magnifying-glass',
                    title: 'Detetive da Ciência: a Planta Murcha',
                    intro: 'A planta da Bia murchou! Cientistas não chutam respostas: eles <strong>observam, perguntam, testam e concluem</strong>. Vamos fazer igual.',
                    steps: [
                        'Observe a cena e toque nas <strong>4 pistas</strong> (círculos brilhantes).',
                        'Coloque as etapas do <strong>método científico</strong> na ordem certa.',
                        'Faça o <strong>experimento</strong>: regue a planta e veja o resultado.',
                        'Responda a <strong>pergunta final</strong>.'
                    ],
                    hint: 'Procure os círculos brilhantes na imagem. Você pode tocar neles ou usar a tecla Tab e depois Enter.'
                });

                const clues = [
                    { id: 'soil',  x: 318, y: 205, r: 26, title: 'Terra do vaso', text: 'A terra está <strong>seca e rachada</strong>.' },
                    { id: 'leaf',  x: 290, y: 140, r: 26, title: 'Folhas', text: 'As folhas estão <strong>caídas e amareladas</strong>.' },
                    { id: 'can',   x: 492, y: 196, r: 26, title: 'Regador', text: 'O regador está <strong>vazio</strong>.' },
                    { id: 'cal',   x: 540, y: 70,  r: 30, title: 'Calendário', text: 'Anotação: <strong>"última rega: há 10 dias"</strong>.' }
                ];
                const found = new Set();

                ui.stage.innerHTML = `
                    <div class="grid gap-4 md:grid-cols-[1fr_230px]">
                        <div class="relative bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3">
                            <svg data-bio="scene" viewBox="0 0 640 260" class="w-full h-auto rounded-xl" role="img" aria-label="Quarto com uma planta murcha em um vaso">
                                <rect width="640" height="260" fill="#1b2d45"/>
                                <rect y="225" width="640" height="35" fill="#3b2a1e"/>
                                <!-- janela -->
                                <rect x="40" y="30" width="150" height="120" rx="6" fill="#7dd3fc" opacity=".25" stroke="#94a3b8" stroke-width="4"/>
                                <line x1="115" y1="30" x2="115" y2="150" stroke="#94a3b8" stroke-width="4"/>
                                <line x1="40" y1="90" x2="190" y2="90" stroke="#94a3b8" stroke-width="4"/>
                                <circle cx="78" cy="60" r="16" fill="#fde047" opacity=".85"/>
                                <!-- mesa -->
                                <rect x="200" y="225" width="360" height="10" fill="#7c4a2a"/>
                                <rect x="215" y="235" width="10" height="25" fill="#5b371f"/><rect x="535" y="235" width="10" height="25" fill="#5b371f"/>
                                <!-- vaso -->
                                <path d="M280 190 L356 190 L346 225 L290 225 Z" fill="#c2410c"/>
                                <rect x="276" y="184" width="84" height="10" rx="3" fill="#ea580c"/>
                                <g data-bio="soil"><ellipse cx="318" cy="189" rx="38" ry="5" fill="#a16207"/>
                                    <path d="M296 189 l6 -2 M318 190 l5 -3 l4 3 M336 189 l5 -2" stroke="#713f12" stroke-width="1.5" fill="none"/></g>
                                <!-- planta murcha -->
                                <g data-bio="plantSad">
                                    <path d="M318 188 C318 160 314 140 300 128 C290 120 282 126 280 138" stroke="#84843a" stroke-width="5" fill="none" stroke-linecap="round"/>
                                    <path d="M280 138 C268 140 262 156 270 166 C276 158 282 148 280 138 Z" fill="#a3a33a"/>
                                    <path d="M310 150 C326 152 338 166 334 178 C326 170 314 162 310 150 Z" fill="#b5a642"/>
                                    <path d="M300 128 C292 116 276 118 272 126 C282 130 292 132 300 128 Z" fill="#a3a33a"/>
                                </g>
                                <!-- planta saudável (aparece depois de regar) -->
                                <g data-bio="plantHappy" style="display:none">
                                    <path d="M318 188 C318 160 318 130 320 92" stroke="#16a34a" stroke-width="5" fill="none" stroke-linecap="round"/>
                                    <path d="M319 150 C300 140 286 146 282 156 C298 160 310 158 319 150 Z" fill="#22c55e"/>
                                    <path d="M319 130 C338 118 352 124 356 134 C340 138 328 138 319 130 Z" fill="#22c55e"/>
                                    <path d="M320 98 C306 84 310 72 320 66 C330 72 334 84 320 98 Z" fill="#4ade80"/>
                                    <circle cx="320" cy="70" r="5" fill="#f472b6"/>
                                </g>
                                <g data-bio="drops" style="display:none" fill="#38bdf8">
                                    <circle cx="300" cy="170" r="3"/><circle cx="312" cy="160" r="3"/><circle cx="326" cy="172" r="3"/><circle cx="338" cy="162" r="3"/>
                                </g>
                                <!-- regador -->
                                <g>
                                    <rect x="470" y="186" width="46" height="38" rx="6" fill="#64748b"/>
                                    <path d="M470 196 L446 176" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
                                    <path d="M516 194 C532 194 532 214 516 214" stroke="#64748b" stroke-width="5" fill="none"/>
                                </g>
                                <!-- calendário -->
                                <rect x="505" y="35" width="72" height="72" rx="6" fill="#f8fafc"/>
                                <rect x="505" y="35" width="72" height="18" rx="6" fill="#ef4444"/>
                                <text x="541" y="85" text-anchor="middle" font-size="26" font-weight="bold" fill="#0f172a">10</text>
                                <text x="541" y="100" text-anchor="middle" font-size="9" fill="#475569">dias sem rega</text>
                                <!-- pistas clicáveis -->
                                ${clues.map(c => `
                                    <g data-clue="${c.id}" role="button" tabindex="0" aria-label="Pista: ${c.title}" style="cursor:pointer">
                                        <circle cx="${c.x}" cy="${c.y}" r="${c.r}" fill="rgba(52,211,153,.08)" stroke="#34d399" stroke-width="3" stroke-dasharray="6 5" class="bio-ring"/>
                                        <g data-ok style="display:none">
                                            <circle cx="${c.x + c.r - 6}" cy="${c.y - c.r + 6}" r="10" fill="#10b981"/>
                                            <path d="M${c.x + c.r - 11} ${c.y - c.r + 6} l4 4 l7 -8" stroke="#06101e" stroke-width="3" fill="none"/>
                                        </g>
                                    </g>`).join('')}
                            </svg>
                            <div class="flex flex-wrap justify-center gap-2 pt-3">
                                <button type="button" data-bio="water" disabled class="px-5 py-3 rounded-xl bg-slate-800 text-slate-500 text-xs font-extrabold flex items-center gap-2 cursor-not-allowed transition-all">
                                    <i class="fa-solid fa-droplet"></i> Regar a planta (experimento)
                                </button>
                            </div>
                        </div>
                        <div class="bg-[#06101e] border border-slate-800 rounded-2xl p-3 space-y-2">
                            <div class="text-xs font-bold text-amber-300 flex items-center gap-2"><i class="fa-solid fa-book"></i> Caderno do cientista</div>
                            <div class="text-[11px] text-slate-400">Pistas encontradas: <strong data-bio="count" class="text-emerald-300">0</strong> de 4</div>
                            <ul data-bio="notes" class="space-y-1.5 text-[11px] text-slate-300"></ul>
                        </div>
                    </div>
                    <div data-bio="order"></div>
                    <div data-bio="result"></div>`;

                const st = ui.stage;
                const notes = st.querySelector('[data-bio="notes"]');
                const waterBtn = st.querySelector('[data-bio="water"]');

                const pick = (g) => {
                    const id = g.getAttribute('data-clue');
                    if (found.has(id)) return;
                    found.add(id);
                    const c = clues.find(c => c.id === id);
                    g.querySelector('[data-ok]').style.display = '';
                    g.querySelector('circle').setAttribute('stroke', '#10b981');
                    g.querySelector('circle').setAttribute('stroke-dasharray', '');
                    g.querySelector('circle').classList.remove('bio-ring');
                    notes.insertAdjacentHTML('beforeend', `<li class="bio-pop flex gap-2 p-2 rounded-lg bg-slate-900 border border-slate-700"><i class="fa-solid fa-eye text-emerald-400 mt-0.5"></i><span><strong>${c.title}:</strong> ${c.text}</span></li>`);
                    st.querySelector('[data-bio="count"]').textContent = found.size;
                    if (found.size === clues.length) startOrder();
                };
                st.querySelectorAll('[data-clue]').forEach(g => {
                    g.addEventListener('click', () => pick(g));
                    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g); } });
                });

                function startOrder() {
                    notes.insertAdjacentHTML('beforeend', `<li class="bio-pop p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-200">✅ Isso tudo é <strong>OBSERVAÇÃO</strong>: o primeiro passo da ciência!</li>`);
                    ui.step(1);
                    ui.setHint('Pense em uma história: primeiro você <strong>vê</strong> algo, depois <strong>pergunta</strong>, aí <strong>imagina uma explicação</strong>, <strong>testa</strong>, <strong>olha os resultados</strong> e só no fim <strong>conclui</strong>.');
                    const orderEl = st.querySelector('[data-bio="order"]');
                    K.orderGame(orderEl, {
                        title: 'Monte o método científico da planta murcha',
                        items: [
                            { icon: '👀', label: 'Observação', sub: 'A planta está murcha e a terra está seca.' },
                            { icon: '❓', label: 'Pergunta (problema)', sub: 'Por que a planta murchou?' },
                            { icon: '💡', label: 'Hipótese', sub: 'Talvez ela tenha murchado por falta de água.' },
                            { icon: '🧪', label: 'Experimento', sub: 'Regar a planta e acompanhar o que acontece.' },
                            { icon: '📊', label: 'Análise dos resultados', sub: 'Comparar como a planta estava antes e depois.' },
                            { icon: '✅', label: 'Conclusão', sub: 'A hipótese é aceita ou recusada.' }
                        ],
                        hint: 'A hipótese vem antes do experimento, porque o experimento serve para testá-la.',
                        successText: 'Você montou o caminho que os cientistas usam para responder perguntas. Agora vamos testar a hipótese de verdade!',
                        onDone: () => {
                            ui.step(2);
                            ui.setHint('Toque no botão azul "Regar a planta", embaixo da imagem.');
                            waterBtn.disabled = false;
                            waterBtn.className = 'px-5 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#06101e] text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-all bio-pulse';
                            ui.scrollTo(waterBtn);
                        }
                    });
                    ui.scrollTo(orderEl);
                }

                waterBtn.addEventListener('click', () => {
                    waterBtn.disabled = true;
                    waterBtn.className = 'px-5 py-3 rounded-xl bg-slate-800 text-slate-400 text-xs font-extrabold flex items-center gap-2 cursor-default';
                    waterBtn.innerHTML = '<i class="fa-solid fa-hourglass-half"></i> Esperando alguns dias...';
                    const drops = st.querySelector('[data-bio="drops"]');
                    drops.style.display = '';
                    const soil = st.querySelector('[data-bio="soil"] ellipse');
                    setTimeout(() => {
                        soil.setAttribute('fill', '#57381f');
                        drops.style.display = 'none';
                        st.querySelector('[data-bio="plantSad"]').style.display = 'none';
                        st.querySelector('[data-bio="plantHappy"]').style.display = '';
                        waterBtn.innerHTML = '<i class="fa-solid fa-seedling"></i> A planta se recuperou!';
                        const res = st.querySelector('[data-bio="result"]');
                        res.innerHTML = K.feedbackBox('ok', 'Resultado do experimento: a planta voltou a ficar de pé e verde!',
                            '<strong>Análise:</strong> depois de receber água, a planta se recuperou. <strong>Conclusão:</strong> a hipótese "faltou água" foi <strong>confirmada</strong>. Um cientista de verdade ainda repetiria o teste com outras plantas para ter mais certeza.');
                        ui.quiz({
                            question: 'Qual destas frases é uma HIPÓTESE?',
                            options: [
                                { t: '"A planta está murcha."', ok: false, why: 'Isso é uma <strong>observação</strong>: algo que você viu com os seus sentidos.' },
                                { t: '"Talvez a planta tenha murchado porque ficou sem água."', ok: true, why: 'A hipótese é uma <strong>explicação provisória</strong> que pode ser <strong>testada</strong> com um experimento — exatamente o que você fez ao regar a planta.' },
                                { t: '"Por que a planta murchou?"', ok: false, why: 'Isso é a <strong>pergunta (problema)</strong>. A hipótese é a possível resposta para ela.' }
                            ],
                            success: 'Você pensou como um cientista!'
                        });
                    }, K.calm() ? 300 : 1400);
                });
            }
        },

        // =========================================================================
        // FASE 2: HIPÓTESE, VARIÁVEIS E TEORIA (O TESTE JUSTO DO FEIJÃO)
        // =========================================================================
        {
            phase: 2,
            title: 'Hipóteses e Teorias: o Teste Justo das Variáveis',
            desc: 'Monte um experimento justo com dois vasos de feijão, acompanhe o crescimento dia a dia e aprenda a diferença entre observação, hipótese e teoria.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.BioKit;

                const ui = K.shell(container, {
                    phase: 2,
                    icon: 'fa-flask',
                    title: 'O Teste Justo do Feijão',
                    intro: 'Hipótese da turma: <strong>"O feijão precisa de luz para crescer saudável."</strong> Para testar, um bom experimento muda <strong>só uma coisa</strong> de cada vez.',
                    steps: [
                        'Configure os <strong>vasos A e B</strong> para testar só a <strong>luz</strong>.',
                        'Passe os <strong>dias</strong> e observe o crescimento.',
                        'Separe frases em <strong>Observação, Hipótese ou Teoria</strong>.',
                        'Responda a <strong>pergunta final</strong>.'
                    ],
                    hint: 'Para descobrir se a LUZ importa, um vaso fica com luz e o outro no escuro. A ÁGUA precisa ser igual nos dois.'
                });

                const pots = { A: { light: true, water: 'normal' }, B: { light: true, water: 'normal' } };
                let day = 0, running = false;
                const MAXDAY = 10;

                const potCard = (id) => `
                    <div class="bg-[#06101e] border border-slate-800 rounded-2xl p-3 space-y-2" data-pot="${id}">
                        <div class="text-sm font-extrabold text-slate-100">Vaso ${id}</div>
                        <div class="text-[11px] font-bold text-slate-400">Luz</div>
                        <div class="grid grid-cols-2 gap-2">
                            <button type="button" data-set="light" data-val="1" class="p-2 rounded-xl border-2 text-xs font-bold cursor-pointer transition-all">☀️ Com luz</button>
                            <button type="button" data-set="light" data-val="0" class="p-2 rounded-xl border-2 text-xs font-bold cursor-pointer transition-all">🌑 No escuro</button>
                        </div>
                        <div class="text-[11px] font-bold text-slate-400">Água por dia</div>
                        <div class="grid grid-cols-2 gap-2">
                            <button type="button" data-set="water" data-val="pouca" class="p-2 rounded-xl border-2 text-xs font-bold cursor-pointer transition-all">💧 Pouca</button>
                            <button type="button" data-set="water" data-val="normal" class="p-2 rounded-xl border-2 text-xs font-bold cursor-pointer transition-all">💧💧 Normal</button>
                        </div>
                    </div>`;

                ui.stage.innerHTML = `
                    <div data-bio="setup" class="grid gap-3 sm:grid-cols-2">${potCard('A')}${potCard('B')}</div>
                    <div class="flex flex-wrap justify-center gap-2">
                        <button type="button" data-bio="mount" class="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06101e] text-xs font-extrabold flex items-center gap-2 cursor-pointer"><i class="fa-solid fa-flask-vial"></i> Montar experimento</button>
                    </div>
                    <div data-bio="mfb"></div>
                    <div data-bio="lab" class="hidden relative bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 space-y-3">
                        <div class="flex flex-wrap justify-between items-center gap-2 text-[11px] font-mono text-slate-400 px-1">
                            <span>DIA <strong data-bio="day" class="text-emerald-300">0</strong> de ${MAXDAY}</span>
                            <span>A: <strong data-bio="hA" class="text-sky-300">0</strong> cm • B: <strong data-bio="hB" class="text-sky-300">0</strong> cm</span>
                        </div>
                        <canvas data-bio="cv" class="bio-canvas bg-[#0a1424]"></canvas>
                        <div class="flex flex-wrap justify-center gap-2">
                            <button type="button" data-bio="next" class="px-5 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#06101e] text-xs font-extrabold flex items-center gap-2 cursor-pointer"><i class="fa-solid fa-sun"></i> Passar 1 dia</button>
                            <button type="button" data-bio="all" class="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-bold flex items-center gap-2 cursor-pointer"><i class="fa-solid fa-forward"></i> Ir até o dia ${MAXDAY}</button>
                        </div>
                    </div>
                    <div data-bio="labfb"></div>
                    <div data-bio="sort"></div>`;

                const st = ui.stage;
                const W = 640, H = 240;
                const cv = st.querySelector('[data-bio="cv"]');
                const ctx = K.setupCanvas(cv, W, H);

                function paintSetup() {
                    st.querySelectorAll('[data-pot]').forEach(card => {
                        const id = card.getAttribute('data-pot');
                        card.querySelectorAll('[data-set]').forEach(b => {
                            const key = b.getAttribute('data-set');
                            const val = b.getAttribute('data-val');
                            const on = key === 'light' ? (pots[id].light === (val === '1')) : pots[id].water === val;
                            b.setAttribute('aria-pressed', on ? 'true' : 'false');
                            b.className = 'p-2 rounded-xl border-2 text-xs font-bold cursor-pointer transition-all ' +
                                (on ? 'border-emerald-400 bg-emerald-950/50 text-emerald-200' : 'border-slate-700 bg-[#0b192e] text-slate-400 hover:border-slate-500');
                            if (on && !b.textContent.includes('✓')) b.insertAdjacentText('beforeend', ' ✓');
                            if (!on) b.textContent = b.textContent.replace(' ✓', '');
                        });
                    });
                }
                st.querySelectorAll('[data-pot] [data-set]').forEach(b => b.addEventListener('click', () => {
                    if (running) return;
                    const id = b.closest('[data-pot]').getAttribute('data-pot');
                    const key = b.getAttribute('data-set');
                    const val = b.getAttribute('data-val');
                    if (key === 'light') pots[id].light = val === '1'; else pots[id].water = val;
                    paintSetup();
                    st.querySelector('[data-bio="mfb"]').innerHTML = '';
                }));
                paintSetup();

                st.querySelector('[data-bio="mount"]').addEventListener('click', () => {
                    const fb = st.querySelector('[data-bio="mfb"]');
                    const sameLight = pots.A.light === pots.B.light;
                    const sameWater = pots.A.water === pots.B.water;
                    if (sameLight && sameWater) {
                        fb.innerHTML = K.feedbackBox('warn', 'Os dois vasos estão iguais.', 'Se nada muda, não dá para descobrir nada! Deixe <strong>um vaso com luz</strong> e <strong>o outro no escuro</strong>.');
                    } else if (sameLight) {
                        fb.innerHTML = K.feedbackBox('warn', 'Você está testando a água, não a luz.', 'Nossa hipótese fala de <strong>luz</strong>. Deixe a água igual e mude só a luz.');
                    } else if (!sameWater) {
                        fb.innerHTML = K.feedbackBox('warn', 'Você mudou DUAS coisas ao mesmo tempo (luz e água).', 'Se os vasos crescerem diferente, não saberemos se foi por causa da luz ou da água. Num <strong>teste justo</strong>, só a <strong>variável testada</strong> muda; o resto fica igual.');
                    } else {
                        running = true;
                        fb.innerHTML = K.feedbackBox('ok', 'Teste justo montado! 👏', `A <strong>variável independente</strong> (o que você mudou) é a <strong>luz</strong>. A água ficou igual: ela é uma <strong>variável controlada</strong>. O vaso com luz funciona como <strong>grupo controle</strong> (condição normal), e o vaso no escuro é o <strong>grupo experimental</strong>.`);
                        st.querySelector('[data-bio="setup"]').classList.add('opacity-60');
                        st.querySelector('[data-bio="mount"]').disabled = true;
                        st.querySelector('[data-bio="mount"]').className = 'px-5 py-3 rounded-xl bg-slate-800 text-slate-500 text-xs font-extrabold flex items-center gap-2 cursor-default';
                        st.querySelector('[data-bio="lab"]').classList.remove('hidden');
                        ui.step(1);
                        ui.setHint('Toque em "Passar 1 dia" várias vezes e compare a cor e o tamanho dos dois feijões.');
                        draw();
                        ui.scrollTo(st.querySelector('[data-bio="lab"]'));
                    }
                });

                // crescimento (cm) de cada vaso por dia
                const growth = (p, d) => {
                    if (d < 2) return 0;
                    const w = p.water === 'normal' ? 1 : 0.65;
                    const t = d - 1;
                    return p.light ? +(t * 1.5 * w).toFixed(1) : +(t * 1.1 * w).toFixed(1); // no escuro estica, mas fica fraco e amarelo
                };

                function drawPlant(cx, p, d) {
                    const base = 196;
                    ctx.fillStyle = '#7c2d12';
                    K.rr(ctx, cx - 50, base, 100, 34, 8); ctx.fill();
                    ctx.fillStyle = '#5b2a10'; ctx.fillRect(cx - 54, base - 4, 108, 10);
                    ctx.fillStyle = '#3f2a1a'; ctx.fillRect(cx - 48, base - 2, 96, 5);
                    if (d === 0) {
                        ctx.fillStyle = '#e7d3a8'; ctx.beginPath(); ctx.ellipse(cx, base - 2, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
                        return;
                    }
                    const h = growth(p, d) * 9;
                    const stem = p.light ? '#16a34a' : '#d9d99a';
                    const leaf = p.light ? '#22c55e' : '#eeeeb0';
                    if (d === 1 || h === 0) {
                        ctx.strokeStyle = stem; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, base); ctx.quadraticCurveTo(cx + 6, base - 8, cx + 2, base - 12); ctx.stroke();
                        return;
                    }
                    ctx.strokeStyle = stem; ctx.lineWidth = p.light ? 5 : 2.5; ctx.lineCap = 'round';
                    ctx.beginPath(); ctx.moveTo(cx, base); ctx.quadraticCurveTo(cx + (p.light ? 4 : 10), base - h / 2, cx, base - h); ctx.stroke();
                    const leafSize = p.light ? Math.min(22, 6 + d * 1.8) : Math.min(7, 3 + d * 0.4);
                    const pairs = Math.max(1, Math.floor(h / 45));
                    for (let i = 1; i <= pairs; i++) {
                        const y = base - (h * i) / (pairs + 0.3);
                        ctx.fillStyle = leaf;
                        ctx.beginPath(); ctx.ellipse(cx - leafSize * 0.8, y, leafSize, leafSize * 0.45, -0.4, 0, Math.PI * 2); ctx.fill();
                        ctx.beginPath(); ctx.ellipse(cx + leafSize * 0.8, y - 4, leafSize, leafSize * 0.45, 0.4, 0, Math.PI * 2); ctx.fill();
                    }
                    ctx.fillStyle = leaf;
                    ctx.beginPath(); ctx.ellipse(cx, base - h - 4, leafSize * 0.6, leafSize * 0.35, 0, 0, Math.PI * 2); ctx.fill();
                }

                function draw() {
                    ctx.clearRect(0, 0, W, H);
                    // lado A
                    [['A', 170], ['B', 470]].forEach(([id, cx]) => {
                        const p = pots[id];
                        ctx.fillStyle = p.light ? 'rgba(253,224,71,.10)' : 'rgba(2,6,23,.85)';
                        K.rr(ctx, cx - 140, 10, 280, 222, 14); ctx.fill();
                        if (p.light) {
                            ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(cx + 100, 40, 16, 0, Math.PI * 2); ctx.fill();
                            ctx.strokeStyle = 'rgba(253,224,71,.5)'; ctx.lineWidth = 2;
                            for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(cx + 100 + Math.cos(a) * 21, 40 + Math.sin(a) * 21); ctx.lineTo(cx + 100 + Math.cos(a) * 28, 40 + Math.sin(a) * 28); ctx.stroke(); }
                        } else {
                            ctx.fillStyle = '#334155'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'right'; ctx.fillText('🌑 caixa fechada', cx + 125, 30);
                        }
                        ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'left';
                        ctx.fillText(`Vaso ${id}`, cx - 125, 32);
                        ctx.font = '11px sans-serif'; ctx.fillStyle = '#94a3b8';
                        ctx.fillText(`${p.light ? 'com luz' : 'no escuro'} • água ${p.water}`, cx - 125, 48);
                        drawPlant(cx, p, day);
                    });
                    st.querySelector('[data-bio="day"]').textContent = day;
                    st.querySelector('[data-bio="hA"]').textContent = growth(pots.A, day).toString().replace('.', ',');
                    st.querySelector('[data-bio="hB"]').textContent = growth(pots.B, day).toString().replace('.', ',');
                }

                const advance = (n) => {
                    if (day >= MAXDAY) return;
                    day = Math.min(MAXDAY, day + n);
                    draw();
                    if (day >= MAXDAY) finishLab();
                };
                st.querySelector('[data-bio="next"]').addEventListener('click', () => advance(1));
                st.querySelector('[data-bio="all"]').addEventListener('click', () => advance(MAXDAY));

                function finishLab() {
                    st.querySelectorAll('[data-bio="next"],[data-bio="all"]').forEach(b => { b.disabled = true; b.classList.add('opacity-50'); b.classList.remove('cursor-pointer'); });
                    const lit = pots.A.light ? 'A' : 'B', dark = lit === 'A' ? 'B' : 'A';
                    st.querySelector('[data-bio="labfb"]').innerHTML = K.feedbackBox('info', 'O que aconteceu em 10 dias?',
                        `O feijão do <strong>vaso ${lit}</strong> (com luz) ficou <strong>verde, firme e com folhas grandes</strong>. O do <strong>vaso ${dark}</strong> (no escuro) ficou <strong>fino, amarelado e com folhas minúsculas</strong>: sem luz ele não produz clorofila nem faz fotossíntese direito. <strong>Conclusão:</strong> os dados <strong>apoiam</strong> a hipótese!`);
                    ui.step(2);
                    ui.setHint('<strong>Observação</strong> = algo que vimos ou medimos. <strong>Hipótese</strong> = explicação provisória para testar (muitas vezes começa com "talvez" ou "se... então"). <strong>Teoria</strong> = explicação ampla, testada muitas vezes e aceita pela ciência.');
                    const sortEl = st.querySelector('[data-bio="sort"]');
                    K.sortGame(sortEl, {
                        title: 'Observação, Hipótese ou Teoria?',
                        bins: [
                            { id: 'obs', label: 'Observação', icon: '👀', sub: 'algo visto ou medido' },
                            { id: 'hip', label: 'Hipótese', icon: '💡', sub: 'explicação para testar' },
                            { id: 'teo', label: 'Teoria', icon: '🏛️', sub: 'explicação ampla e muito testada' }
                        ],
                        items: [
                            { t: 'O feijão do escuro ficou amarelado.', icon: '🌱', bin: 'obs', why: 'É algo que você <strong>viu</strong> no experimento.' },
                            { t: 'O feijão com luz cresceu 13,5 cm.', icon: '📏', bin: 'obs', why: 'É uma <strong>medida</strong>: um dado observado.' },
                            { t: 'Se a planta não receber luz, então ela produzirá menos clorofila.', icon: '🤔', bin: 'hip', why: 'É uma explicação que ainda pode ser <strong>testada</strong> (formato "se... então").', hint: 'Essa frase faz uma previsão que pode ser testada.' },
                            { t: 'Talvez as formigas sejam atraídas pelo açúcar.', icon: '🐜', bin: 'hip', why: 'O "talvez" mostra que é uma <strong>explicação provisória</strong>, que precisa de teste.' },
                            { t: 'Teoria Celular: todos os seres vivos são formados por células.', icon: '🔬', bin: 'teo', why: 'Foi testada milhares de vezes e explica muitos fatos: é uma <strong>teoria científica</strong>.', hint: 'Essa ideia já foi confirmada por muitíssimos estudos.' },
                            { t: 'Teoria da Evolução: as espécies se modificam ao longo do tempo.', icon: '🦕', bin: 'teo', why: 'É sustentada por fósseis, DNA e observações: uma <strong>teoria</strong> sólida, não um "achismo".', hint: 'Essa explicação é apoiada por montanhas de evidências.' }
                        ],
                        successText: 'Repare: na ciência, "teoria" NÃO é um palpite. É o nível mais forte de explicação!',
                        onDone: () => ui.quiz({
                            question: 'Qual é a diferença entre HIPÓTESE e TEORIA na ciência?',
                            options: [
                                { t: 'Teoria é só um palpite, sem provas.', ok: false, why: 'No dia a dia usamos "teoria" como palpite, mas na ciência é o contrário: uma teoria é apoiada por <strong>muitas evidências</strong>.' },
                                { t: 'Hipótese é uma explicação provisória a ser testada; teoria é uma explicação ampla, apoiada por muitos testes e evidências.', ok: true, why: 'Exato! Hipóteses são testadas em experimentos (como o do feijão). Quando um conjunto de ideias é confirmado muitas e muitas vezes, ele forma uma <strong>teoria</strong>, como a Teoria Celular e a Teoria da Evolução.' },
                                { t: 'Hipótese e teoria são a mesma coisa.', ok: false, why: 'Não são: a hipótese ainda vai ser testada, já a teoria foi testada muitas vezes.' }
                            ],
                            success: 'Você domina o vocabulário da ciência!'
                        })
                    });
                    ui.scrollTo(sortEl);
                }
            }
        },

        // =========================================================================
        // FASE 3: ORIGEM DO UNIVERSO (VIAGEM DO BIG BANG)
        // =========================================================================
        {
            phase: 3,
            title: 'A Viagem do Big Bang: Origem do Universo',
            desc: 'Viaje pela linha do tempo do Universo, do Big Bang até a Terra, organize os acontecimentos e descubra as evidências científicas.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.BioKit;

                const ui = K.shell(container, {
                    phase: 3,
                    icon: 'fa-meteor',
                    title: 'Máquina do Tempo Cósmica',
                    intro: 'A teoria mais aceita para a origem do Universo é o <strong>Big Bang</strong>: há cerca de <strong>13,8 bilhões de anos</strong>, tudo estava concentrado num ponto muito quente e denso, que começou a se <strong>expandir</strong>.',
                    steps: [
                        'Use <strong>"Avançar no tempo"</strong> e visite as <strong>6 paradas</strong> da viagem.',
                        'Coloque os acontecimentos em <strong>ordem</strong>.',
                        'Responda a <strong>pergunta final</strong>.'
                    ],
                    hint: 'Toque em "Avançar no tempo" e leia o cartão de cada parada. Não tem pressa!'
                });

                const stops = [
                    { icon: '💥', name: 'Big Bang', when: 'há 13,8 bilhões de anos', text: 'Toda a matéria e energia estavam num ponto minúsculo e quentíssimo, que começou a se expandir. Não foi uma explosão "no" espaço: foi o próprio espaço crescendo.' },
                    { icon: '⚛️', name: 'Primeiros átomos', when: '≈ 380 mil anos depois', text: 'O Universo esfriou o suficiente para formar os primeiros átomos, principalmente <strong>hidrogênio e hélio</strong>. A luz dessa época ainda chega até nós: é a <strong>radiação cósmica de fundo</strong>.' },
                    { icon: '⭐', name: 'Primeiras estrelas', when: '≈ 200 milhões de anos depois', text: 'A gravidade juntou nuvens de gás e acendeu as primeiras estrelas. Dentro delas foram fabricados elementos como <strong>carbono, oxigênio e ferro</strong> — os mesmos que formam o nosso corpo!' },
                    { icon: '🌌', name: 'Galáxias', when: '≈ 1 bilhão de anos depois', text: 'Bilhões de estrelas se agruparam em <strong>galáxias</strong>. A nossa se chama <strong>Via Láctea</strong>.' },
                    { icon: '☀️', name: 'Sistema Solar', when: 'há 4,6 bilhões de anos', text: 'Uma nuvem de gás e poeira girou e formou o <strong>Sol</strong> no centro e os planetas ao redor.' },
                    { icon: '🌍', name: 'Terra com vida', when: 'há ≈ 3,8 bilhões de anos', text: 'A Terra se formou há cerca de 4,5 bilhões de anos e, depois de esfriar, surgiram os <strong>primeiros seres vivos</strong> nos oceanos.' }
                ];
                const visited = new Set([0]);
                let idx = 0, t0 = performance.now();

                ui.stage.innerHTML = `
                    <div class="relative bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 space-y-3">
                        <canvas data-bio="cv" class="bio-canvas bg-black" aria-label="Animação do Universo"></canvas>
                        <div class="flex items-center gap-2 px-1">
                            <span class="text-[10px] font-mono text-slate-500 shrink-0">INÍCIO</span>
                            <div class="flex-1 grid grid-cols-6 gap-1" data-bio="dots">
                                ${stops.map((s, i) => `<button type="button" data-go="${i}" aria-label="Parada ${i + 1}: ${s.name}" class="h-8 rounded-lg border text-sm cursor-pointer transition-all">${s.icon}</button>`).join('')}
                            </div>
                            <span class="text-[10px] font-mono text-slate-500 shrink-0">HOJE</span>
                        </div>
                        <div data-bio="card"></div>
                        <div class="flex flex-wrap justify-center gap-2">
                            <button type="button" data-bio="prev" class="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-bold flex items-center gap-2 cursor-pointer"><i class="fa-solid fa-backward"></i> Voltar</button>
                            <button type="button" data-bio="next" class="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06101e] text-xs font-extrabold flex items-center gap-2 cursor-pointer">Avançar no tempo <i class="fa-solid fa-forward"></i></button>
                        </div>
                    </div>
                    <div data-bio="order"></div>`;

                const st = ui.stage;
                const W = 640, H = 260;
                const cv = st.querySelector('[data-bio="cv"]');
                const ctx = K.setupCanvas(cv, W, H);

                // estrelas/partículas fixas (posições sorteadas uma vez)
                const rnd = (a, b) => a + Math.random() * (b - a);
                const parts = Array.from({ length: 160 }, () => ({ a: rnd(0, Math.PI * 2), d: rnd(0.05, 1), s: rnd(0.6, 2), hue: rnd(0, 1), tw: rnd(0, 6) }));
                const bg = Array.from({ length: 120 }, () => ({ x: rnd(0, W), y: rnd(0, H), s: rnd(0.4, 1.4), tw: rnd(0, 6) }));

                function paintUi() {
                    st.querySelectorAll('[data-go]').forEach(b => {
                        const i = +b.getAttribute('data-go');
                        b.className = 'h-8 rounded-lg border text-sm cursor-pointer transition-all ' +
                            (i === idx ? 'border-emerald-400 bg-emerald-950/60 scale-105' : visited.has(i) ? 'border-emerald-700 bg-emerald-950/20' : 'border-slate-700 bg-slate-900 opacity-60');
                    });
                    const s = stops[idx];
                    st.querySelector('[data-bio="card"]').innerHTML = `
                        <div class="bio-pop flex gap-3 items-start p-3 rounded-xl bg-[#0b192e] border border-slate-700">
                            <div class="text-3xl shrink-0">${s.icon}</div>
                            <div>
                                <div class="text-sm font-extrabold text-emerald-300">Parada ${idx + 1} de 6: ${s.name}</div>
                                <div class="text-[11px] font-bold text-amber-300">${s.when}</div>
                                <p class="text-xs text-slate-300 leading-relaxed mt-1">${s.text}</p>
                            </div>
                        </div>`;
                    st.querySelector('[data-bio="prev"]').disabled = idx === 0;
                    st.querySelector('[data-bio="prev"]').classList.toggle('opacity-40', idx === 0);
                }
                const go = (i) => {
                    idx = Math.max(0, Math.min(stops.length - 1, i));
                    visited.add(idx);
                    t0 = performance.now();
                    paintUi();
                    if (visited.size === stops.length && !st.querySelector('[data-bio="order"]').innerHTML) startOrder();
                };
                st.querySelector('[data-bio="next"]').addEventListener('click', () => go(idx + 1));
                st.querySelector('[data-bio="prev"]').addEventListener('click', () => go(idx - 1));
                st.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(+b.getAttribute('data-go'))));
                paintUi();

                function glow(x, y, r, c) {
                    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
                    g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)');
                    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
                }

                function draw(now) {
                    const calm = K.calm();
                    const t = calm ? 1.5 : (now - t0) / 1000;
                    const T = calm ? 0 : now / 1000;
                    const cx = W / 2, cy = H / 2;
                    ctx.fillStyle = '#02030a'; ctx.fillRect(0, 0, W, H);
                    if (idx >= 2) bg.forEach(b => { ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.25 * Math.sin(T * 1.2 + b.tw)})`; ctx.fillRect(b.x, b.y, b.s, b.s); });

                    if (idx === 0) {
                        const k = Math.min(1, t / 2.5);
                        glow(cx, cy, 20 + k * 120, 'rgba(255,240,200,.9)');
                        parts.forEach(p => {
                            const d = p.d * k * 300;
                            ctx.fillStyle = `hsla(${30 + p.hue * 30},100%,70%,${1 - k * 0.5})`;
                            ctx.beginPath(); ctx.arc(cx + Math.cos(p.a) * d, cy + Math.sin(p.a) * d * 0.7, p.s, 0, Math.PI * 2); ctx.fill();
                        });
                    } else if (idx === 1) {
                        parts.forEach((p, i) => {
                            const x = cx + Math.cos(p.a) * p.d * 320, y = cy + Math.sin(p.a) * p.d * 130;
                            ctx.fillStyle = i % 4 === 0 ? '#fca5a5' : '#93c5fd';
                            ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
                            if (i % 4 !== 0) { ctx.strokeStyle = 'rgba(147,197,253,.35)'; ctx.beginPath(); ctx.arc(x, y, 7, T * 2 + i, T * 2 + i + 1.5); ctx.stroke(); }
                        });
                        ctx.fillStyle = '#e2e8f0'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
                        ctx.fillText('🔵 hidrogênio   🔴 hélio', 14, H - 14);
                    } else if (idx === 2) {
                        [[160, 90, 1], [420, 70, 0.8], [520, 180, 1.2], [260, 190, 0.9], [340, 130, 1.4]].forEach(([x, y, s], i) => {
                            glow(x, y, 30 * s + 4 * Math.sin(T * 2 + i), 'rgba(191,219,254,.9)');
                            ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 4 * s, 0, Math.PI * 2); ctx.fill();
                        });
                    } else if (idx === 3) {
                        [[200, 120, 1, '200,170,255'], [470, 140, 0.8, '255,200,170']].forEach(([gx, gy, s, rgb], gi) => {
                            glow(gx, gy, 30 * s, `rgba(${rgb},.9)`);
                            for (let arm = 0; arm < 2; arm++) for (let j = 0; j < 70; j++) {
                                const r = j * 1.4 * s, a = j * 0.09 + arm * Math.PI + T * 0.15 * (gi ? -1 : 1);
                                ctx.fillStyle = `rgba(${rgb},${0.9 - j / 90})`;
                                ctx.fillRect(gx + Math.cos(a) * r, gy + Math.sin(a) * r * 0.55, 1.8, 1.8);
                            }
                        });
                        ctx.fillStyle = '#e2e8f0'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
                        ctx.fillText('Via Láctea (uma entre bilhões de galáxias)', 120, 230);
                    } else if (idx === 4) {
                        glow(cx, cy, 60, 'rgba(253,224,71,.95)');
                        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.fill();
                        [[50, '#a8a29e', 3], [75, '#fbbf24', 5], [105, '#38bdf8', 6], [135, '#f87171', 4], [180, '#fdba74', 11], [230, '#fde68a', 9]].forEach(([r, c, s], i) => {
                            ctx.strokeStyle = 'rgba(148,163,184,.25)'; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.4, 0, 0, Math.PI * 2); ctx.stroke();
                            const a = T * (0.9 / (i + 1)) + i;
                            ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.4, s, 0, Math.PI * 2); ctx.fill();
                        });
                        ctx.fillStyle = '#e2e8f0'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
                        ctx.fillText('A Terra é o 3º planeta (azul)', 14, H - 14);
                    } else {
                        const ex = cx, ey = cy, R = 90;
                        glow(ex, ey, R + 25, 'rgba(56,189,248,.35)');
                        ctx.fillStyle = '#1d4ed8'; ctx.beginPath(); ctx.arc(ex, ey, R, 0, Math.PI * 2); ctx.fill();
                        ctx.save(); ctx.beginPath(); ctx.arc(ex, ey, R, 0, Math.PI * 2); ctx.clip();
                        ctx.fillStyle = '#16a34a';
                        const off = (T * 12) % 260;
                        [[-40, -30, 38, 26], [30, 20, 30, 40], [70, -40, 26, 18], [-70, 40, 22, 16]].forEach(([dx, dy, rx, ry]) => {
                            for (const k of [0, -260]) { ctx.beginPath(); ctx.ellipse(ex + ((dx + off + k + 130) % 260) - 130 + (k ? 0 : 0), ey + dy, rx, ry, 0.3, 0, Math.PI * 2); ctx.fill(); }
                        });
                        ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(ex - R, ey - R, R * 2, 12); ctx.fillRect(ex - R, ey + R - 12, R * 2, 12);
                        ctx.restore();
                        ctx.font = '22px sans-serif'; ctx.textAlign = 'center';
                        ctx.fillText('🦠', ex - 170, ey + 10); ctx.fillText('🌊', ex + 170, ey + 10);
                    }
                    ctx.fillStyle = 'rgba(2,6,23,.7)'; K.rr(ctx, 10, 10, 210, 26, 8); ctx.fill();
                    ctx.fillStyle = '#6ee7b7'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
                    ctx.fillText(`${stops[idx].icon} ${stops[idx].name}`, 18, 28);
                }
                const loop = (now) => {
                    if (!cv.isConnected) return;
                    draw(now);
                    requestAnimationFrame(loop);
                };
                requestAnimationFrame(loop);

                function startOrder() {
                    ui.step(1);
                    ui.setHint('Comece pelo que aconteceu PRIMEIRO (o mais antigo). Você pode voltar à máquina do tempo para conferir.');
                    const el = st.querySelector('[data-bio="order"]');
                    K.orderGame(el, {
                        title: 'Do mais antigo (1) para o mais recente',
                        items: [
                            { icon: '💥', label: 'Big Bang: o Universo começa a se expandir' },
                            { icon: '⚛️', label: 'Formam-se os primeiros átomos' },
                            { icon: '⭐', label: 'Acendem as primeiras estrelas' },
                            { icon: '☀️', label: 'Nascem o Sol e os planetas' },
                            { icon: '🦠', label: 'Surgem os primeiros seres vivos na Terra' }
                        ],
                        hint: 'Lembre: os átomos vêm antes das estrelas, porque as estrelas são feitas de átomos.',
                        successText: 'Repare como a vida é uma "novidade" recente na história do Universo!',
                        onDone: () => ui.quiz({
                            question: 'Qual destas observações é uma EVIDÊNCIA científica que apoia a teoria do Big Bang?',
                            options: [
                                { t: 'As galáxias estão se afastando umas das outras: o Universo está em expansão.', ok: true, why: 'Edwin Hubble observou que as galáxias se afastam, como pontos num balão que enche. Voltando o "filme" no tempo, tudo estaria junto num ponto. Outra evidência forte é a <strong>radiação cósmica de fundo</strong>, o "eco" de luz daquela época.' },
                                { t: 'O Sol gira em torno da Terra.', ok: false, why: 'Isso não é verdade: a Terra é que gira em torno do Sol. E não tem relação com a origem do Universo.' },
                                { t: 'O Universo sempre foi do mesmo tamanho e nunca mudou.', ok: false, why: 'Esse era o modelo do "Universo estático", que foi descartado justamente porque observamos o Universo se expandindo.' }
                            ],
                            success: 'Viagem cósmica completa!'
                        })
                    });
                    ui.scrollTo(el);
                }
            }
        },

        // =========================================================================
        // FASE 4: ORIGEM DA TERRA (CONSTRUA A TERRA PRIMITIVA)
        // =========================================================================
        {
            phase: 4,
            title: 'Construa a Terra Primitiva',
            desc: 'Escolha a ordem dos acontecimentos que formaram nosso planeta, identifique as camadas da Terra e descubra como era a atmosfera primitiva.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.BioKit;

                const ui = K.shell(container, {
                    phase: 4,
                    icon: 'fa-earth-americas',
                    title: 'Oficina de Planetas',
                    intro: 'Há cerca de <strong>4,5 bilhões de anos</strong>, a Terra começou a se formar a partir da poeira e das rochas que giravam ao redor do Sol jovem. Você vai montar essa história!',
                    steps: [
                        'Escolha <strong>o que acontece em seguida</strong> (6 etapas).',
                        'Toque nas <strong>camadas da Terra</strong> pedidas.',
                        'Responda a <strong>pergunta final</strong>.'
                    ],
                    hint: 'Pense em um bolo: primeiro juntamos os ingredientes, depois vai ao forno (fica quente) e só depois ele esfria.'
                });

                const events = [
                    { key: 'acrecao', icon: '🪨', label: 'Poeira e rochas se juntam pela gravidade', info: '<strong>Acreção:</strong> pedaços de rocha e poeira colidiram e grudaram, formando um planeta cada vez maior.' },
                    { key: 'magma', icon: '☄️', label: 'Bombardeio de meteoros deixa o planeta derretido', info: 'Os choques geraram tanto calor que a superfície virou um <strong>oceano de magma</strong> (rocha derretida).' },
                    { key: 'camadas', icon: '🧲', label: 'Materiais pesados afundam e formam camadas', info: 'O <strong>ferro e o níquel</strong>, mais pesados, afundaram e formaram o <strong>núcleo</strong>. Os materiais leves ficaram por cima (manto e crosta).' },
                    { key: 'crosta', icon: '🧊', label: 'A superfície esfria e forma a crosta', info: 'Com o tempo, a superfície perdeu calor e endureceu, formando a <strong>crosta</strong> de rocha.' },
                    { key: 'gases', icon: '🌋', label: 'Vulcões soltam gases e formam a atmosfera', info: 'Os vulcões liberaram <strong>vapor d\'água, gás carbônico (CO₂), metano (CH₄), amônia (NH₃) e hidrogênio (H₂)</strong>. Quase não havia <strong>oxigênio (O₂)</strong>!' },
                    { key: 'oceanos', icon: '🌧️', label: 'Chuvas longas formam os oceanos', info: 'O vapor esfriou, virou chuva por milhões de anos e encheu as partes baixas: nasceram os <strong>oceanos</strong>, o berço da vida.' }
                ];
                const distractors = [
                    { key: 'x1', icon: '🦖', label: 'Surgem os dinossauros', info: '' },
                    { key: 'x2', icon: '🌳', label: 'Crescem as primeiras florestas', info: '' },
                    { key: 'x3', icon: '🧍', label: 'Aparecem os seres humanos', info: '' }
                ];
                let stage = 0; // quantos eventos já aconteceram
                let stageT = performance.now();

                ui.stage.innerHTML = `
                    <div class="grid gap-4 md:grid-cols-[1fr_260px]">
                        <div class="bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 space-y-2">
                            <canvas data-bio="cv" class="bio-canvas bg-black" aria-label="Planeta em formação"></canvas>
                            <div data-bio="choices" class="space-y-2"></div>
                            <div data-bio="cfb"></div>
                        </div>
                        <div class="bg-[#06101e] border border-slate-800 rounded-2xl p-3 space-y-2">
                            <div class="text-xs font-bold text-amber-300 flex items-center gap-2"><i class="fa-solid fa-timeline"></i> Linha do tempo da Terra</div>
                            <ol data-bio="log" class="space-y-1.5 text-[11px] text-slate-300"></ol>
                        </div>
                    </div>`;

                const st = ui.stage;
                const W = 520, H = 300;
                const cv = st.querySelector('[data-bio="cv"]');
                const ctx = K.setupCanvas(cv, W, H);
                const cx = W / 2, cy = H / 2, R = 105;
                const rocks = Array.from({ length: 70 }, () => ({ a: Math.random() * 6.28, d: 140 + Math.random() * 120, s: 2 + Math.random() * 4 }));
                let layerMode = false, layerTarget = 0, layerFlash = null;
                const layers = [
                    { key: 'nucleo', name: 'NÚCLEO', where: 'centro', r0: 0, r1: 0.38, color: '#f59e0b', info: 'Feito principalmente de <strong>ferro e níquel</strong>, muito quente.' },
                    { key: 'manto', name: 'MANTO', where: 'meio', r0: 0.38, r1: 0.9, color: '#dc2626', info: 'Rocha quente e pastosa que se movimenta lentamente.' },
                    { key: 'crosta', name: 'CROSTA', where: 'superfície', r0: 0.9, r1: 1.0, color: '#78716c', info: 'Camada fina e sólida onde vivemos (continentes e fundo dos oceanos).' }
                ];
                const order = [2, 1, 0]; // pede crosta, manto, núcleo
                const layerDone = new Set();

                function draw(now) {
                    const calm = K.calm();
                    const T = calm ? 0 : now / 1000;
                    const k = calm ? 1 : Math.min(1, (now - stageT) / 1200);
                    ctx.fillStyle = '#020617'; ctx.fillRect(0, 0, W, H);
                    for (let i = 0; i < 50; i++) { ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect((i * 97) % W, (i * 53) % H, 1.2, 1.2); }
                    // sol jovem
                    const g = ctx.createRadialGradient(-20, 30, 0, -20, 30, 120); g.addColorStop(0, 'rgba(253,224,71,.8)'); g.addColorStop(1, 'rgba(253,224,71,0)');
                    ctx.fillStyle = g; ctx.fillRect(0, 0, 140, 160);

                    if (stage === 0) {
                        rocks.forEach((r, i) => {
                            const a = r.a + T * 0.2;
                            ctx.fillStyle = i % 3 ? '#a8a29e' : '#78716c';
                            ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r.d, cy + Math.sin(a) * r.d * 0.5, r.s, 0, 6.28); ctx.fill();
                        });
                        ctx.fillStyle = '#cbd5e1'; ctx.font = '13px sans-serif'; ctx.textAlign = 'center';
                        ctx.fillText('Disco de poeira e rochas ao redor do Sol jovem', cx, H - 14);
                        return;
                    }
                    const pr = stage === 1 ? R * (0.4 + 0.6 * k) : R;
                    if (stage === 1) rocks.forEach((r, i) => {
                        const d = r.d * (1 - k) + pr * 0.8 * k;
                        ctx.fillStyle = '#a8a29e'; ctx.globalAlpha = 1 - k;
                        ctx.beginPath(); ctx.arc(cx + Math.cos(r.a) * d, cy + Math.sin(r.a) * d * 0.6, r.s, 0, 6.28); ctx.fill();
                        ctx.globalAlpha = 1;
                    });

                    if (layerMode || stage === 3) {
                        // corte mostrando as camadas
                        for (let i = 2; i >= 0; i--) {
                            const L = layers[i];
                            ctx.fillStyle = (layerMode && layerFlash === i) ? '#fde68a' : L.color;
                            ctx.beginPath(); ctx.arc(cx, cy, R * L.r1, 0, 6.28); ctx.fill();
                        }
                        if (layerMode) {
                            ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
                            layers.forEach((L, i) => {
                                if (!layerDone.has(i)) return;
                                const y = i === 0 ? cy + 4 : i === 1 ? cy - R * 0.64 : cy - R - 10;
                                ctx.fillStyle = 'rgba(2,6,23,.8)'; K.rr(ctx, cx - 40, y - 13, 80, 18, 6); ctx.fill();
                                ctx.fillStyle = '#fff'; ctx.fillText('✓ ' + L.name, cx, y);
                            });
                        }
                        if (stage === 3 && !layerMode) {
                            ctx.fillStyle = '#e2e8f0'; ctx.font = '13px sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('O ferro afunda para o centro ⬇️', cx, H - 14);
                        }
                        return;
                    }

                    // planeta
                    let base = '#57534e';
                    if (stage === 2) base = '#ea580c';
                    if (stage >= 4) base = '#57534e';
                    ctx.fillStyle = base; ctx.beginPath(); ctx.arc(cx, cy, pr, 0, 6.28); ctx.fill();
                    if (stage === 2) {
                        for (let i = 0; i < 14; i++) {
                            const a = i * 0.45 + T * 0.3;
                            ctx.fillStyle = `rgba(253,224,71,${0.4 + 0.3 * Math.sin(T * 2 + i)})`;
                            ctx.beginPath(); ctx.arc(cx + Math.cos(a) * pr * 0.6, cy + Math.sin(a * 1.3) * pr * 0.6, 10 + (i % 4) * 4, 0, 6.28); ctx.fill();
                        }
                        // meteoros chegando
                        for (let i = 0; i < 4; i++) {
                            const p = ((T * 0.5 + i / 4) % 1);
                            const sx = W - 30 - p * (W / 2 - 60), sy = 20 + i * 18 + p * (cy - 40);
                            ctx.strokeStyle = 'rgba(253,186,116,.8)'; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 26, sy - 12); ctx.stroke();
                            ctx.fillStyle = '#fdba74'; ctx.beginPath(); ctx.arc(sx, sy, 3, 0, 6.28); ctx.fill();
                        }
                    }
                    if (stage >= 4) {
                        ctx.strokeStyle = '#292524'; ctx.lineWidth = 2;
                        for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(cx - pr + i * 30, cy - 50 + i * 12); ctx.lineTo(cx - pr + i * 30 + 40, cy - 30 + i * 9); ctx.stroke(); }
                        ctx.fillStyle = '#dc2626';
                        [[-40, -30], [30, 40], [60, -50]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 6, 0, 6.28); ctx.fill(); });
                    }
                    if (stage >= 6) {
                        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, pr, 0, 6.28); ctx.clip();
                        ctx.fillStyle = '#1d4ed8';
                        ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
                        ctx.fillStyle = '#57534e';
                        [[-40, -30, 34, 22], [40, 30, 26, 30], [55, -55, 18, 12]].forEach(([dx, dy, rx, ry]) => { ctx.beginPath(); ctx.ellipse(cx + dx, cy + dy, rx, ry, 0.4, 0, 6.28); ctx.fill(); });
                        ctx.restore();
                    }
                    if (stage >= 5) {
                        // atmosfera com gases
                        ctx.strokeStyle = 'rgba(253,230,138,.35)'; ctx.lineWidth = 14;
                        ctx.beginPath(); ctx.arc(cx, cy, pr + 10, 0, 6.28); ctx.stroke();
                        ctx.font = 'bold 11px sans-serif'; ctx.fillStyle = '#fde68a'; ctx.textAlign = 'center';
                        ['H₂O', 'CO₂', 'CH₄', 'NH₃', 'H₂'].forEach((gname, i) => {
                            const a = i * 1.26 + T * 0.15;
                            ctx.fillText(gname, cx + Math.cos(a) * (pr + 32), cy + Math.sin(a) * (pr + 32) + 4);
                        });
                    }
                    if (stage === 6) {
                        ctx.strokeStyle = 'rgba(125,211,252,.7)'; ctx.lineWidth = 1.5;
                        for (let i = 0; i < 18; i++) {
                            const x = 30 + i * 26, y0 = ((T * 80 + i * 37) % 60);
                            ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x - 3, y0 + 9); ctx.stroke();
                        }
                    }
                }
                const loop = (now) => { if (!cv.isConnected) return; draw(now); requestAnimationFrame(loop); };
                requestAnimationFrame(loop);

                function renderChoices() {
                    const box = st.querySelector('[data-bio="choices"]');
                    if (stage >= events.length) { box.innerHTML = ''; return; }
                    const correct = events[stage];
                    const pool = events.slice(stage + 1).concat(distractors);
                    const opts = K.shuffle([correct].concat(K.shuffle(pool).slice(0, 2)));
                    box.innerHTML = `
                        <div class="text-xs font-bold text-slate-200 text-center">Etapa ${stage + 1} de 6 — O que acontece agora?</div>
                        <div class="grid gap-2 sm:grid-cols-3">
                            ${opts.map(o => `<button type="button" data-ev="${o.key}" class="p-3 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-emerald-400 text-left text-xs font-bold text-slate-100 flex items-center gap-2 cursor-pointer transition-all"><span class="text-xl">${o.icon}</span><span>${o.label}</span></button>`).join('')}
                        </div>`;
                    box.querySelectorAll('[data-ev]').forEach(b => b.addEventListener('click', () => choose(b.getAttribute('data-ev'), b)));
                }

                function choose(key, btn) {
                    const fb = st.querySelector('[data-bio="cfb"]');
                    if (key === events[stage].key) {
                        const ev = events[stage];
                        st.querySelector('[data-bio="log"]').insertAdjacentHTML('beforeend', `<li class="bio-pop flex gap-2 p-2 rounded-lg bg-slate-900 border border-slate-700"><span>${ev.icon}</span><span><strong>${stage + 1}.</strong> ${ev.info}</span></li>`);
                        stage++;
                        stageT = performance.now();
                        fb.innerHTML = '';
                        renderChoices();
                        if (stage >= events.length) startLayers();
                    } else {
                        btn.disabled = true;
                        btn.className = 'p-3 rounded-xl border-2 border-amber-500/50 bg-amber-950/20 text-left text-xs font-bold text-slate-400 flex items-center gap-2 opacity-60';
                        const isLater = events.some(e => e.key === key);
                        fb.innerHTML = K.feedbackBox('warn', isLater ? 'Isso acontece, mas um pouco depois!' : 'Ainda é cedo demais para isso!',
                            isLater ? 'Pense no que precisa acontecer ANTES. Escolha outra opção.' : 'Seres vivos só surgiram muito, muito depois. Primeiro o planeta precisa se formar e esfriar.');
                    }
                }
                renderChoices();

                function startLayers() {
                    ui.step(1);
                    ui.setHint('O <strong>núcleo</strong> fica no centro, o <strong>manto</strong> no meio e a <strong>crosta</strong> é a casquinha de fora. Você pode tocar no desenho ou nos botões.');
                    const fb = st.querySelector('[data-bio="cfb"]');
                    fb.innerHTML = K.feedbackBox('ok', 'A Terra está formada! 🌍', 'Olhe os oceanos e a atmosfera. Quando quiser, vamos "cortar" o planeta ao meio para ver por dentro.') +
                        `<div class="flex justify-center pt-2"><button type="button" data-bio="cut" class="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06101e] text-xs font-extrabold flex items-center gap-2 cursor-pointer"><i class="fa-solid fa-scissors"></i> Ver a Terra por dentro</button></div>`;
                    fb.querySelector('[data-bio="cut"]').addEventListener('click', () => {
                        layerMode = true;
                        fb.innerHTML = '';
                        renderLayerAsk();
                    });
                }
                function renderLayerAsk() {
                    const box = st.querySelector('[data-bio="choices"]');
                    if (layerTarget >= order.length) { box.innerHTML = ''; return; }
                    const L = layers[order[layerTarget]];
                    box.innerHTML = `
                        <div class="text-xs font-bold text-slate-200 text-center">Toque na camada: <span class="text-amber-300 text-sm">${L.name}</span></div>
                        <div class="grid grid-cols-3 gap-2">
                            ${layers.map((l, i) => `<button type="button" data-ly="${i}" class="p-2 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-emerald-400 text-xs font-bold text-slate-200 cursor-pointer">${i === 0 ? '⚫ Centro' : i === 1 ? '🔴 Meio' : '🟤 Parte de fora'}</button>`).join('')}
                        </div>`;
                    box.querySelectorAll('[data-ly]').forEach(b => b.addEventListener('click', () => pickLayer(+b.getAttribute('data-ly'))));
                }
                function pickLayer(i) {
                    if (!layerMode || layerTarget >= order.length) return;
                    const want = order[layerTarget];
                    const fb = st.querySelector('[data-bio="cfb"]');
                    if (i === want) {
                        layerDone.add(i);
                        layerFlash = i; setTimeout(() => { layerFlash = null; }, 500);
                        fb.innerHTML = K.feedbackBox('ok', `Isso! Esse é o ${layers[i].name}.`, layers[i].info);
                        layerTarget++;
                        renderLayerAsk();
                        if (layerTarget >= order.length) {
                            ui.quiz({
                                question: 'Qual gás quase NÃO existia na atmosfera da Terra primitiva?',
                                options: [
                                    { t: 'Oxigênio (O₂)', ok: true, why: 'A atmosfera primitiva tinha vapor d\'água, CO₂, metano, amônia e hidrogênio, mas quase nada de O₂. O oxigênio só se acumulou muito depois, produzido por seres que faziam <strong>fotossíntese</strong> (você verá isso na Fase 7).' },
                                    { t: 'Vapor d\'água (H₂O)', ok: false, why: 'Havia muito vapor d\'água vindo dos vulcões — foi ele que virou chuva e formou os oceanos.' },
                                    { t: 'Metano (CH₄)', ok: false, why: 'O metano estava presente na atmosfera primitiva, liberado pelos vulcões.' },
                                    { t: 'Amônia (NH₃)', ok: false, why: 'A amônia era um dos gases da atmosfera primitiva.' }
                                ],
                                success: 'Você construiu um planeta!'
                            });
                        }
                    } else {
                        fb.innerHTML = K.feedbackBox('warn', `Essa camada é o ${layers[i].name}.`, `Procure o <strong>${layers[want].name}</strong>: ele fica no(a) <strong>${layers[want].where}</strong> do planeta.`);
                    }
                }
                cv.addEventListener('click', (e) => {
                    if (!layerMode) return;
                    const p = K.pointer(cv, e, W, H);
                    const d = Math.hypot(p.x - cx, p.y - cy) / R;
                    if (d > 1.05) return;
                    const i = layers.findIndex(L => d >= L.r0 && d < L.r1 + (L.key === 'crosta' ? 0.05 : 0));
                    if (i >= 0) pickLayer(i);
                });
            }
        },

        // =========================================================================
        // FASE 5: ABIOGÊNESE x BIOGÊNESE (O EXPERIMENTO DE REDI)
        // =========================================================================
        {
            phase: 5,
            title: 'Abiogênese x Biogênese: o Experimento de Redi',
            desc: 'Repita o famoso experimento de Francesco Redi com frascos de carne, acompanhe as moscas dia a dia e descubra se a vida pode surgir do nada.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.BioKit;

                const ui = K.shell(container, {
                    phase: 5,
                    icon: 'fa-jar',
                    title: 'O Mistério das Larvas na Carne',
                    intro: 'Antigamente, muitos acreditavam na <strong>abiogênese</strong> (geração espontânea): a vida surgiria sozinha da matéria sem vida, como larvas "nascendo" da carne podre. Em 1668, <strong>Francesco Redi</strong> resolveu testar isso.',
                    steps: [
                        'Passe os dias e compare o <strong>frasco aberto</strong> com o <strong>frasco com gaze</strong>.',
                        'Separe as ideias em <strong>Abiogênese</strong> ou <strong>Biogênese</strong>.',
                        'Responda a <strong>pergunta final</strong>.'
                    ],
                    hint: 'Toque em "Passar 1 dia" e observe onde as moscas conseguem pousar. A gaze é um tecido fininho que deixa o ar passar, mas não as moscas.'
                });

                const MAXD = 6;
                let day = 0;
                const diary = [
                    ['Os dois frascos recebem carne fresca. Um fica aberto e o outro é coberto com gaze.', ''],
                    ['Moscas pousam na carne do frasco aberto.', 'Moscas pousam na gaze, mas não alcançam a carne.'],
                    ['Aparecem pontinhos brancos na carne: são <strong>ovos de mosca</strong>!', 'Alguns ovos ficam <strong>em cima da gaze</strong>. A carne continua sem ovos.'],
                    ['A carne começa a apodrecer.', 'A carne também apodrece (o ar passa pela gaze).'],
                    ['Dos ovos nascem <strong>larvas</strong> (bichinhos brancos) na carne.', 'Nenhuma larva na carne! 🧐'],
                    ['As larvas crescem e viram <strong>pupas</strong>.', 'Ainda nenhuma larva na carne.'],
                    ['Das pupas saem <strong>moscas novas</strong>!', 'Carne podre, mas <strong>sem larvas e sem moscas novas</strong>.']
                ];

                ui.stage.innerHTML = `
                    <div class="bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 space-y-3">
                        <div class="flex justify-between text-[11px] font-mono text-slate-400 px-1"><span>DIA <strong data-bio="day" class="text-emerald-300">0</strong> de ${MAXD}</span><span>🔬 Laboratório de Redi • 1668</span></div>
                        <canvas data-bio="cv" class="bio-canvas bg-[#1e293b]" aria-label="Dois frascos com carne: um aberto e outro coberto com gaze"></canvas>
                        <div class="flex justify-center">
                            <button type="button" data-bio="next" class="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06101e] text-xs font-extrabold flex items-center gap-2 cursor-pointer"><i class="fa-solid fa-sun"></i> Passar 1 dia</button>
                        </div>
                    </div>
                    <div class="grid gap-3 sm:grid-cols-2">
                        <div class="bg-[#06101e] border border-slate-800 rounded-2xl p-3"><div class="text-xs font-bold text-rose-300 mb-2">📓 Frasco ABERTO</div><ul data-bio="dA" class="space-y-1 text-[11px] text-slate-300"></ul></div>
                        <div class="bg-[#06101e] border border-slate-800 rounded-2xl p-3"><div class="text-xs font-bold text-sky-300 mb-2">📓 Frasco com GAZE</div><ul data-bio="dB" class="space-y-1 text-[11px] text-slate-300"></ul></div>
                    </div>
                    <div data-bio="res"></div>
                    <div data-bio="sort"></div>`;

                const st = ui.stage;
                const W = 640, H = 250;
                const cv = st.querySelector('[data-bio="cv"]');
                const ctx = K.setupCanvas(cv, W, H);
                const jars = [{ x: 170, open: true }, { x: 470, open: false }];
                const flies = Array.from({ length: 6 }, (_, i) => ({ jar: i % 2, ph: Math.random() * 6, sp: 0.7 + Math.random() * 0.6 }));

                function writeDiary() {
                    const [a, b] = diary[day];
                    st.querySelector('[data-bio="dA"]').insertAdjacentHTML('beforeend', `<li class="bio-pop"><strong>Dia ${day}:</strong> ${a}</li>`);
                    st.querySelector('[data-bio="dB"]').insertAdjacentHTML('beforeend', `<li class="bio-pop"><strong>Dia ${day}:</strong> ${b || a}</li>`);
                    st.querySelector('[data-bio="day"]').textContent = day;
                }
                writeDiary();

                function drawFly(x, y, T, s = 1) {
                    ctx.fillStyle = 'rgba(226,232,240,.6)';
                    const flap = Math.sin(T * 40) * 2;
                    ctx.beginPath(); ctx.ellipse(x - 3 * s, y - 3 * s - flap, 4 * s, 2.5 * s, -0.5, 0, 6.28); ctx.fill();
                    ctx.beginPath(); ctx.ellipse(x + 3 * s, y - 3 * s - flap, 4 * s, 2.5 * s, 0.5, 0, 6.28); ctx.fill();
                    ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.ellipse(x, y, 4 * s, 3 * s, 0, 0, 6.28); ctx.fill();
                    ctx.fillStyle = '#b91c1c'; ctx.beginPath(); ctx.arc(x + 4 * s, y - 1, 1.6 * s, 0, 6.28); ctx.fill();
                }

                function draw(now) {
                    const calm = K.calm();
                    const T = calm ? 0 : now / 1000;
                    ctx.clearRect(0, 0, W, H);
                    ctx.fillStyle = '#7c4a2a'; ctx.fillRect(0, 214, W, 36);
                    jars.forEach((j, ji) => {
                        const top = 70, bot = 212, w = 150;
                        // carne
                        const rot = Math.min(1, day / 5);
                        ctx.fillStyle = `rgb(${190 - rot * 70},${60 + rot * 30},${70 - rot * 20})`;
                        ctx.beginPath(); ctx.ellipse(j.x, bot - 22, 50, 18, 0, 0, 6.28); ctx.fill();
                        ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(j.x - 12, bot - 28, 14, 5, 0, 0, 6.28); ctx.fill();
                        // ovos, larvas, pupas (só no aberto)
                        if (j.open) {
                            if (day >= 2 && day < 5) for (let i = 0; i < 10; i++) { ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.ellipse(j.x - 30 + i * 6.5, bot - 26 + (i % 3) * 4, 2, 1.2, 0, 0, 6.28); ctx.fill(); }
                            if (day >= 4 && day < 6) for (let i = 0; i < 6; i++) {
                                const lx = j.x - 30 + i * 12, ly = bot - 22 + (i % 2) * 6, wig = Math.sin(T * 4 + i) * 3;
                                ctx.strokeStyle = day === 5 ? '#92400e' : '#fef3c7'; ctx.lineWidth = day === 5 ? 6 : 4; ctx.lineCap = 'round';
                                ctx.beginPath(); ctx.moveTo(lx, ly); ctx.quadraticCurveTo(lx + 5, ly + wig, lx + 10, ly); ctx.stroke();
                            }
                        } else if (day >= 2) {
                            for (let i = 0; i < 6; i++) { ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.ellipse(j.x - 25 + i * 9, top + 2, 2, 1.2, 0, 0, 6.28); ctx.fill(); }
                        }
                        // vidro
                        ctx.strokeStyle = 'rgba(186,230,253,.8)'; ctx.lineWidth = 3;
                        ctx.fillStyle = 'rgba(186,230,253,.08)';
                        K.rr(ctx, j.x - w / 2, top, w, bot - top, 14); ctx.fill(); ctx.stroke();
                        if (!j.open) {
                            ctx.fillStyle = 'rgba(241,245,249,.55)'; ctx.fillRect(j.x - w / 2 - 4, top - 6, w + 8, 10);
                            ctx.strokeStyle = 'rgba(100,116,139,.8)'; ctx.lineWidth = 1;
                            for (let gx = j.x - w / 2; gx < j.x + w / 2; gx += 6) { ctx.beginPath(); ctx.moveTo(gx, top - 6); ctx.lineTo(gx, top + 4); ctx.stroke(); }
                        }
                        ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
                        ctx.fillText(j.open ? 'Frasco ABERTO' : 'Frasco com GAZE', j.x, 34);
                    });
                    // moscas
                    if (day >= 1) flies.forEach((f, i) => {
                        const j = jars[f.jar];
                        const t = T * f.sp + f.ph;
                        let x = j.x + Math.cos(t) * 70, y = 48 + Math.sin(t * 1.7) * 14;
                        if (i < 2 && Math.sin(t * 0.5) > 0.3) { // às vezes pousam
                            if (j.open) { x = j.x - 20 + i * 40; y = 212 - 40; }
                            else { x = j.x - 20 + i * 40; y = 60; }
                        }
                        drawFly(x, y, T);
                    });
                    if (day >= 6) for (let i = 0; i < 4; i++) {
                        const t = T * 1.2 + i * 1.6;
                        drawFly(jars[0].x + Math.cos(t) * 45, 130 + Math.sin(t * 1.3) * 30, T, 0.9);
                    }
                }
                const loop = (now) => { if (!cv.isConnected) return; draw(now); requestAnimationFrame(loop); };
                requestAnimationFrame(loop);

                const nextBtn = st.querySelector('[data-bio="next"]');
                nextBtn.addEventListener('click', () => {
                    if (day >= MAXD) return;
                    day++;
                    writeDiary();
                    if (day >= MAXD) {
                        nextBtn.disabled = true;
                        nextBtn.className = 'px-5 py-3 rounded-xl bg-slate-800 text-slate-500 text-xs font-extrabold flex items-center gap-2 cursor-default';
                        nextBtn.innerHTML = '<i class="fa-solid fa-check"></i> Experimento concluído';
                        finish();
                    }
                });

                function finish() {
                    st.querySelector('[data-bio="res"]').innerHTML = K.feedbackBox('info', 'Conclusão de Redi',
                        'As larvas só apareceram onde as <strong>moscas conseguiram pôr ovos</strong>. A carne podre não "criou" vida! Isso apoia a <strong>biogênese</strong>: todo ser vivo vem de outro ser vivo. Mais tarde, <strong>Louis Pasteur</strong> (1862), com seus frascos de <strong>"pescoço de cisne"</strong>, mostrou o mesmo para os micróbios, derrubando de vez a abiogênese.');
                    ui.step(1);
                    ui.setHint('<strong>Abiogênese</strong> = vida surgindo de coisa sem vida. <strong>Biogênese</strong> = vida vindo de outra vida (ovos, sementes, células...).');
                    const el = st.querySelector('[data-bio="sort"]');
                    K.sortGame(el, {
                        title: 'Que ideia é essa?',
                        bins: [
                            { id: 'abio', label: 'Abiogênese', icon: '🪄', sub: 'vida surge da matéria sem vida' },
                            { id: 'bio', label: 'Biogênese', icon: '🥚', sub: 'vida vem de outro ser vivo' }
                        ],
                        items: [
                            { t: 'Larvas nascem sozinhas da carne podre.', icon: '🥩', bin: 'abio', why: 'Era a crença da geração espontânea, que Redi derrubou.' },
                            { t: 'Receita antiga: camisa suja + grãos de trigo num canto escuro "produzem" ratos.', icon: '🐀', bin: 'abio', why: 'Essa "receita" (de Van Helmont) é um exemplo clássico de abiogênese. Os ratos, na verdade, vinham de fora, atraídos pela comida!' },
                            { t: 'As larvas vêm de ovos colocados pelas moscas.', icon: '🪰', bin: 'bio', why: 'Foi o que o experimento de Redi mostrou: vida vem de vida.' },
                            { t: 'Pasteur ferveu caldo num frasco "pescoço de cisne" e nenhum micróbio apareceu.', icon: '🧪', bin: 'bio', why: 'O pescoço curvo segurava os micróbios do ar. Sem contato com eles, o caldo ficou limpo: os micróbios não surgem do nada.' },
                            { t: 'Uma "força vital" do ar transforma matéria sem vida em seres vivos.', icon: '💨', bin: 'abio', why: 'A "força vital" era o argumento dos defensores da abiogênese, como Needham.' },
                            { t: 'Todo ser vivo se origina de outro ser vivo preexistente.', icon: '🔁', bin: 'bio', why: 'Essa é a definição da biogênese, aceita pela ciência até hoje.' }
                        ],
                        onDone: () => ui.quiz({
                            question: 'O que o experimento de Redi mostrou?',
                            options: [
                                { t: 'Que a carne podre cria larvas sozinha.', ok: false, why: 'A carne do frasco com gaze apodreceu, mas não teve larvas. Então a carne não cria larvas.' },
                                { t: 'Que as larvas só surgiram onde as moscas puderam pôr ovos, apoiando a biogênese.', ok: true, why: 'Exato! A gaze impediu as moscas de chegar à carne e, sem ovos, não houve larvas. A vida veio de outra vida.' },
                                { t: 'Que a gaze produz moscas.', ok: false, why: 'A gaze só servia de barreira. As moscas vieram de fora, voando.' }
                            ],
                            success: 'Você repetiu um experimento histórico!'
                        })
                    });
                    ui.scrollTo(el);
                }
            }
        },

        // =========================================================================
        // FASE 6: ORIGEM DA VIDA — EVOLUÇÃO QUÍMICA (EXPERIMENTO DE MILLER)
        // =========================================================================
        {
            phase: 6,
            title: 'Origem da Vida: o Experimento de Miller',
            desc: 'Monte o aparelho de Miller e Urey: escolha os gases da Terra primitiva, ligue o calor e as faíscas e veja surgirem moléculas orgânicas.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.BioKit;

                const ui = K.shell(container, {
                    phase: 6,
                    icon: 'fa-bolt',
                    title: 'A Sopa Primordial no Laboratório',
                    intro: 'Os cientistas <strong>Oparin e Haldane</strong> propuseram que, na Terra primitiva, gases simples + energia (raios, calor) formaram moléculas orgânicas nos oceanos: a <strong>evolução química</strong>. Em 1953, <strong>Stanley Miller e Harold Urey</strong> testaram essa hipótese.',
                    steps: [
                        'Coloque no balão os <strong>3 gases</strong> da atmosfera primitiva.',
                        'Ligue o <strong>aquecimento</strong> e as <strong>faíscas elétricas</strong>.',
                        'Rode o experimento e veja o <strong>resultado</strong>.',
                        'Responda a <strong>pergunta final</strong>.'
                    ],
                    hint: 'Lembre da Fase 4: a atmosfera primitiva tinha metano, amônia, hidrogênio e vapor d\'água, mas quase NENHUM oxigênio. O vapor d\'água já vem do frasco com água.'
                });

                const gases = [
                    { id: 'CH4', label: 'Metano', f: 'CH₄', ok: true, color: '#fbbf24' },
                    { id: 'NH3', label: 'Amônia', f: 'NH₃', ok: true, color: '#a78bfa' },
                    { id: 'H2', label: 'Hidrogênio', f: 'H₂', ok: true, color: '#f8fafc' },
                    { id: 'O2', label: 'Oxigênio', f: 'O₂', ok: false, color: '#f87171' }
                ];
                const added = new Set();
                let heat = false, spark = false, running = false, progress = 0, done = false;
                const products = [];

                ui.stage.innerHTML = `
                    <div class="grid gap-4 md:grid-cols-[1fr_240px]">
                        <div class="bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 space-y-2">
                            <canvas data-bio="cv" class="bio-canvas bg-[#0a1424]" aria-label="Aparelho de Miller e Urey"></canvas>
                            <div class="h-3 rounded-full bg-slate-800 overflow-hidden" aria-label="Progresso do experimento"><div data-bio="bar" class="h-full bg-gradient-to-r from-amber-500 to-emerald-400" style="width:0%"></div></div>
                            <div class="text-center text-[11px] font-mono text-slate-400" data-bio="status">Aparelho desligado</div>
                        </div>
                        <div class="bg-[#06101e] border border-slate-800 rounded-2xl p-3 space-y-3">
                            <div>
                                <div class="text-xs font-bold text-amber-300 mb-2"><i class="fa-solid fa-wind"></i> Gases (balão de cima)</div>
                                <div class="grid grid-cols-2 gap-2">
                                    ${gases.map(g => `<button type="button" data-gas="${g.id}" class="p-2 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-emerald-400 text-left cursor-pointer transition-all"><span class="block text-sm font-extrabold" style="color:${g.color}">${g.f}</span><span class="text-[10px] text-slate-400">${g.label}</span></button>`).join('')}
                                </div>
                            </div>
                            <div>
                                <div class="text-xs font-bold text-amber-300 mb-2"><i class="fa-solid fa-plug"></i> Energia</div>
                                <div class="grid gap-2">
                                    <button type="button" data-bio="heat" disabled class="p-2.5 rounded-xl border-2 border-slate-800 bg-slate-900 text-slate-600 text-xs font-bold text-left flex items-center gap-2"><i class="fa-solid fa-fire"></i> Aquecer a água (oceano)</button>
                                    <button type="button" data-bio="spark" disabled class="p-2.5 rounded-xl border-2 border-slate-800 bg-slate-900 text-slate-600 text-xs font-bold text-left flex items-center gap-2"><i class="fa-solid fa-bolt"></i> Faíscas (imitam raios)</button>
                                    <button type="button" data-bio="run" disabled class="p-2.5 rounded-xl border-2 border-slate-800 bg-slate-900 text-slate-600 text-xs font-extrabold text-left flex items-center gap-2"><i class="fa-solid fa-play"></i> Rodar o experimento</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div data-bio="fb"></div>`;

                const st = ui.stage;
                const W = 600, H = 300;
                const cv = st.querySelector('[data-bio="cv"]');
                const ctx = K.setupCanvas(cv, W, H);
                const fb = st.querySelector('[data-bio="fb"]');
                const btnOn = 'p-2.5 rounded-xl border-2 border-emerald-500 bg-emerald-950/40 hover:bg-emerald-900/40 text-emerald-200 text-xs font-bold text-left flex items-center gap-2 cursor-pointer transition-all';
                const btnActive = 'p-2.5 rounded-xl border-2 border-amber-400 bg-amber-500/20 text-amber-200 text-xs font-bold text-left flex items-center gap-2 cursor-default';

                // geometria do aparelho
                const flask = { x: 130, y: 225, r: 48 };     // frasco com água (oceano)
                const ball = { x: 420, y: 95, r: 62 };       // balão com gases (atmosfera)
                const trap = { x: 420, y: 255 };             // coletor (onde aparecem as moléculas)
                const path = [[130, 177], [130, 60], [380, 50], [420, 95], [470, 140], [470, 230], [420, 262], [300, 262], [178, 236]];
                const molecules = Array.from({ length: 26 }, (_, i) => ({ s: i / 26, kind: 'gas' }));

                function pointOnPath(s) {
                    const segs = [];
                    let total = 0;
                    for (let i = 0; i < path.length - 1; i++) { const d = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); segs.push(d); total += d; }
                    let d = ((s % 1) + 1) % 1 * total;
                    for (let i = 0; i < segs.length; i++) {
                        if (d <= segs[i]) { const k = d / segs[i]; return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k]; }
                        d -= segs[i];
                    }
                    return path[0];
                }

                function draw(now) {
                    const calm = K.calm();
                    const T = now / 1000;
                    ctx.clearRect(0, 0, W, H);
                    // tubos
                    ctx.strokeStyle = 'rgba(186,230,253,.45)'; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
                    ctx.beginPath(); path.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
                    ctx.strokeStyle = '#0a1424'; ctx.lineWidth = 7;
                    ctx.beginPath(); path.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
                    // condensador
                    ctx.fillStyle = 'rgba(56,189,248,.25)'; K.rr(ctx, 458, 150, 24, 70, 8); ctx.fill();
                    ctx.fillStyle = '#7dd3fc'; ctx.font = '10px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('❄ resfria', 488, 190);
                    // frasco (oceano)
                    ctx.fillStyle = 'rgba(186,230,253,.1)'; ctx.strokeStyle = 'rgba(186,230,253,.8)'; ctx.lineWidth = 3;
                    ctx.beginPath(); ctx.arc(flask.x, flask.y, flask.r, 0, 6.28); ctx.fill(); ctx.stroke();
                    ctx.save(); ctx.beginPath(); ctx.arc(flask.x, flask.y, flask.r - 2, 0, 6.28); ctx.clip();
                    ctx.fillStyle = progress > 0.5 ? `rgba(180,120,60,${0.4 + progress * 0.3})` : 'rgba(56,189,248,.55)';
                    ctx.fillRect(flask.x - 60, flask.y - 8, 120, 70);
                    if (heat) for (let i = 0; i < 6; i++) {
                        const yy = flask.y + 30 - (((calm ? 0.5 : T) * 30 + i * 9) % 40);
                        ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(flask.x - 25 + i * 10, yy, 2.5, 0, 6.28); ctx.fill();
                    }
                    ctx.restore();
                    ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'left';
                    ctx.fillText('ÁGUA (oceano)', flask.x + 54, flask.y - 34);
                    // fogo
                    if (heat) {
                        for (let i = 0; i < 3; i++) {
                            const fl = calm ? 0 : Math.sin(T * 9 + i) * 3;
                            ctx.fillStyle = i === 1 ? '#fde047' : '#f97316';
                            ctx.beginPath(); ctx.moveTo(flask.x - 18 + i * 18 - 7, 292); ctx.quadraticCurveTo(flask.x - 18 + i * 18, 270 + fl, flask.x - 18 + i * 18 + 7, 292); ctx.fill();
                        }
                    }
                    // balão (atmosfera)
                    ctx.fillStyle = 'rgba(186,230,253,.08)'; ctx.strokeStyle = 'rgba(186,230,253,.8)'; ctx.lineWidth = 3;
                    ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, 6.28); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('GASES (atmosfera)', ball.x, ball.y - ball.r - 8);
                    // eletrodos
                    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
                    ctx.beginPath(); ctx.moveTo(ball.x - 80, ball.y); ctx.lineTo(ball.x - 14, ball.y); ctx.moveTo(ball.x + 80, ball.y); ctx.lineTo(ball.x + 14, ball.y); ctx.stroke();
                    if (spark) {
                        // brilho suave, sem piscar rápido (seguro para fotossensibilidade)
                        const seed = calm ? 0 : Math.floor(T * 2);
                        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5; ctx.shadowColor = '#fde047'; ctx.shadowBlur = 10;
                        ctx.beginPath(); ctx.moveTo(ball.x - 14, ball.y);
                        for (let i = 1; i < 6; i++) ctx.lineTo(ball.x - 14 + i * 4.7, ball.y + (((seed * 7 + i * 13) % 11) - 5) * 1.6);
                        ctx.lineTo(ball.x + 14, ball.y); ctx.stroke(); ctx.shadowBlur = 0;
                    }
                    // gases dentro do balão
                    let gi = 0;
                    gases.forEach(g => {
                        if (!added.has(g.id)) return;
                        for (let i = 0; i < 4; i++) {
                            const a = gi * 1.7 + i * 1.57 + (calm ? 0 : T * 0.6);
                            const rr = 22 + ((gi * 9 + i * 7) % 26);
                            ctx.fillStyle = g.color; ctx.font = 'bold 10px sans-serif';
                            ctx.fillText(g.f, ball.x + Math.cos(a) * rr, ball.y + Math.sin(a) * rr + 3);
                        }
                        gi++;
                    });
                    // moléculas circulando
                    if (running || done) molecules.forEach((m, i) => {
                        if (running && !calm) m.s += 0.0012;
                        const [x, y] = pointOnPath(m.s);
                        ctx.fillStyle = m.kind === 'aa' ? '#34d399' : 'rgba(226,232,240,.7)';
                        ctx.beginPath(); ctx.arc(x, y, m.kind === 'aa' ? 3.5 : 2, 0, 6.28); ctx.fill();
                    });
                    // coletor
                    ctx.fillStyle = 'rgba(186,230,253,.1)'; ctx.strokeStyle = 'rgba(186,230,253,.8)'; ctx.lineWidth = 3;
                    K.rr(ctx, trap.x - 24, trap.y - 6, 48, 30, 10); ctx.fill(); ctx.stroke();
                    if (progress > 0) {
                        ctx.fillStyle = `rgba(180,83,9,${Math.min(0.85, progress)})`;
                        K.rr(ctx, trap.x - 21, trap.y + 22 - 24 * progress, 42, 24 * progress, 6); ctx.fill();
                    }
                    ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
                    ctx.fillText('COLETOR', trap.x + 64, trap.y + 14);
                    products.forEach((p, i) => {
                        ctx.fillStyle = '#34d399'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'left';
                        ctx.fillText('🧬 ' + p, 488, 30 + i * 16);
                    });
                }
                const loop = (now) => {
                    if (!cv.isConnected) return;
                    if (running) tickRun();
                    draw(now);
                    requestAnimationFrame(loop);
                };
                requestAnimationFrame(loop);

                const status = (t) => { st.querySelector('[data-bio="status"]').textContent = t; };
                const heatBtn = st.querySelector('[data-bio="heat"]');
                const sparkBtn = st.querySelector('[data-bio="spark"]');
                const runBtn = st.querySelector('[data-bio="run"]');

                st.querySelectorAll('[data-gas]').forEach(b => b.addEventListener('click', () => {
                    if (running || done) return;
                    const g = gases.find(g => g.id === b.getAttribute('data-gas'));
                    if (!g.ok) {
                        fb.innerHTML = K.feedbackBox('warn', 'O oxigênio (O₂) não entra nessa receita!', 'Na Terra primitiva quase não havia O₂. Além disso, o oxigênio estragaria (oxidaria) as moléculas orgânicas que estão se formando. Escolha outro gás.');
                        b.className = 'p-2 rounded-xl border-2 border-amber-500/50 bg-amber-950/20 text-left opacity-50 cursor-not-allowed';
                        return;
                    }
                    if (added.has(g.id)) return;
                    added.add(g.id);
                    b.className = 'p-2 rounded-xl border-2 border-emerald-400 bg-emerald-950/50 text-left cursor-default';
                    b.insertAdjacentHTML('beforeend', ' <i class="fa-solid fa-check text-emerald-400 text-[10px]"></i>');
                    fb.innerHTML = K.feedbackBox('ok', `${g.label} (${g.f}) adicionado!`, `Faltam ${3 - added.size} gás(es).`);
                    if (added.size === 3) {
                        fb.innerHTML = K.feedbackBox('ok', 'Atmosfera primitiva pronta! (CH₄ + NH₃ + H₂ + vapor d\'água)', 'Agora é preciso <strong>energia</strong>, como havia na Terra jovem: calor dos vulcões e raios das tempestades.');
                        ui.step(1);
                        ui.setHint('Ligue os dois botões de energia: primeiro o aquecimento, depois as faíscas.');
                        heatBtn.disabled = false; heatBtn.className = btnOn;
                        status('Gases prontos • aguardando energia');
                    }
                }));
                heatBtn.addEventListener('click', () => {
                    if (heat) return;
                    heat = true; heatBtn.className = btnActive; heatBtn.innerHTML = '<i class="fa-solid fa-fire"></i> Água fervendo ✓ (vapor sobe)';
                    sparkBtn.disabled = false; sparkBtn.className = btnOn;
                    status('Água fervendo • vapor sobe para o balão');
                });
                sparkBtn.addEventListener('click', () => {
                    if (spark) return;
                    spark = true; sparkBtn.className = btnActive; sparkBtn.innerHTML = '<i class="fa-solid fa-bolt"></i> Faíscas ligadas ✓';
                    runBtn.disabled = false; runBtn.className = btnOn + ' bio-pulse';
                    ui.step(2);
                    ui.setHint('Toque em "Rodar o experimento" e observe o coletor (embaixo, à direita) mudar de cor.');
                    status('Tudo ligado • pronto para rodar');
                });
                runBtn.addEventListener('click', () => {
                    if (running || done) return;
                    running = true; runBtn.className = btnActive; runBtn.innerHTML = '<i class="fa-solid fa-spinner"></i> Rodando...';
                });

                const found = ['Glicina', 'Alanina', 'Ácido aspártico', 'Outras moléculas orgânicas'];
                function tickRun() {
                    progress = Math.min(1, progress + (K.calm() ? 0.006 : 0.0025));
                    st.querySelector('[data-bio="bar"]').style.width = (progress * 100).toFixed(0) + '%';
                    const week = Math.ceil(progress * 7);
                    status(`Experimento rodando • dia ${week} de 7`);
                    molecules.forEach((m, i) => { if (i / molecules.length < progress * 0.8) m.kind = 'aa'; });
                    const nProd = Math.floor(progress * found.length + 0.001);
                    while (products.length < nProd) products.push(found[products.length]);
                    if (progress >= 1) {
                        running = false; done = true;
                        runBtn.innerHTML = '<i class="fa-solid fa-check"></i> Experimento concluído';
                        status('Resultado: moléculas orgânicas no coletor!');
                        fb.innerHTML = K.feedbackBox('ok', 'Surgiram AMINOÁCIDOS! 🧬',
                            'Depois de uma semana, a água do coletor ficou marrom-avermelhada. Miller analisou e encontrou <strong>aminoácidos</strong> (como glicina e alanina) — as peças que formam as <strong>proteínas</strong>. Ou seja: a partir de gases simples (<strong>moléculas inorgânicas</strong>) e energia, formaram-se <strong>moléculas orgânicas</strong>, sem nenhum ser vivo!');
                        ui.quiz({
                            question: 'Qual hipótese sobre a origem da vida o experimento de Miller e Urey apoiou?',
                            options: [
                                { t: 'Evolução química (Oparin e Haldane)', sub: 'moléculas orgânicas se formaram a partir de substâncias simples + energia', ok: true, why: 'O experimento mostrou que é possível formar moléculas orgânicas nas condições imaginadas para a Terra primitiva. Isso apoia a ideia de que essas moléculas se acumularam nos oceanos (a "sopa primordial") e, ao longo de milhões de anos, deram origem às primeiras células.' },
                                { t: 'Panspermia', sub: 'a vida teria vindo do espaço, em meteoritos', ok: false, why: 'A panspermia é outra hipótese, que diz que a vida (ou suas moléculas) chegou do espaço. O experimento de Miller não testou isso: tudo aconteceu dentro do aparelho, aqui na Terra.' },
                                { t: 'Geração espontânea (abiogênese)', sub: 'seres vivos completos surgindo da matéria sem vida', ok: false, why: 'Miller não obteve seres vivos, só moléculas. E a geração espontânea de seres completos já tinha sido derrubada por Redi e Pasteur (Fase 5).' }
                            ],
                            success: 'Você recriou a "sopa primordial"!'
                        });
                    }
                }
            }
        },

        // =========================================================================
        // FASE 7: OS PRIMEIROS SERES VIVOS (OCEANO PRIMITIVO)
        // =========================================================================
        {
            phase: 7,
            title: 'Os Primeiros Seres Vivos do Oceano',
            desc: 'Povoe o oceano primitivo na ordem certa (fermentadores, fotossintetizantes e aeróbios) e acompanhe o alimento, o gás carbônico e o oxigênio.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.BioKit;

                const ui = K.shell(container, {
                    phase: 7,
                    icon: 'fa-bacterium',
                    title: 'Aquário do Tempo Profundo',
                    intro: 'Há cerca de 3,8 bilhões de anos surgiram as primeiras células: <strong>procariontes</strong> (células simples, sem núcleo), parecidas com bactérias. Segundo a <strong>hipótese heterotrófica</strong>, elas se alimentavam das moléculas orgânicas da "sopa primordial".',
                    steps: [
                        'Escolha o <strong>primeiro ser vivo</strong> do oceano.',
                        'Quando o alimento acabar, escolha <strong>quem vem depois</strong>.',
                        'Com oxigênio no ar, escolha o <strong>terceiro tipo</strong> de ser vivo.',
                        'Responda a <strong>pergunta final</strong>.'
                    ],
                    hint: 'Olhe os medidores à direita. O que existe no ambiente AGORA? O primeiro ser vivo precisa usar o que já está pronto no oceano.'
                });

                const types = {
                    het: { name: 'Heterótrofos fermentadores', icon: '🟠', color: '#fb923c', desc: 'Comem moléculas orgânicas prontas e soltam CO₂ (fermentação).' },
                    aut: { name: 'Autótrofos fotossintetizantes', icon: '🟢', color: '#4ade80', desc: 'Fabricam o próprio alimento com luz + CO₂ e liberam O₂ (fotossíntese). Ex.: cianobactérias.' },
                    aer: { name: 'Aeróbios', icon: '🔵', color: '#60a5fa', desc: 'Usam O₂ na respiração para tirar muita energia do alimento.' }
                };
                const seq = ['het', 'aut', 'aer'];
                let era = 0;            // quantos grupos já foram colocados
                let waiting = true;     // aguardando escolha
                const M = { food: 100, co2: 25, o2: 0 };
                const cells = [];
                const dots = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), alive: true }));

                ui.stage.innerHTML = `
                    <div class="grid gap-4 md:grid-cols-[1fr_220px]">
                        <div class="bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 space-y-2">
                            <canvas data-bio="cv" class="bio-canvas" aria-label="Oceano primitivo com células"></canvas>
                            <div data-bio="choices"></div>
                        </div>
                        <div class="bg-[#06101e] border border-slate-800 rounded-2xl p-3 space-y-3">
                            <div class="text-xs font-bold text-amber-300"><i class="fa-solid fa-gauge"></i> Medidores do oceano</div>
                            ${[['food', '🍲 Alimento orgânico', 'bg-amber-500'], ['co2', '💨 Gás carbônico (CO₂)', 'bg-slate-400'], ['o2', '🫧 Oxigênio (O₂)', 'bg-sky-400']].map(([k, l, c]) => `
                                <div>
                                    <div class="flex justify-between text-[11px] text-slate-300"><span>${l}</span><span data-m="${k}t" class="font-mono font-bold">0%</span></div>
                                    <div class="h-3 rounded-full bg-slate-800 overflow-hidden"><div data-m="${k}" class="h-full ${c}" style="width:0%"></div></div>
                                </div>`).join('')}
                            <div class="border-t border-slate-800 pt-2 space-y-1" data-bio="legend"></div>
                        </div>
                    </div>
                    <div data-bio="fb"></div>`;

                const st = ui.stage;
                const W = 600, H = 280;
                const cv = st.querySelector('[data-bio="cv"]');
                const ctx = K.setupCanvas(cv, W, H);
                const fb = st.querySelector('[data-bio="fb"]');

                function spawn(type, n, x, y) {
                    for (let i = 0; i < n && cells.length < 60; i++) {
                        cells.push({ type, x: x ?? 40 + Math.random() * (W - 80), y: y ?? 60 + Math.random() * (H - 90), vx: (Math.random() - 0.5) * 30, vy: (Math.random() - 0.5) * 30, e: 0.5, ph: Math.random() * 6 });
                    }
                }

                function renderChoices() {
                    const box = st.querySelector('[data-bio="choices"]');
                    if (!waiting || era >= 3) { box.innerHTML = ''; return; }
                    box.innerHTML = `
                        <div class="text-xs font-bold text-slate-200 text-center mb-2">${era === 0 ? 'Quem foi o PRIMEIRO ser vivo?' : 'Quem aparece AGORA?'}</div>
                        <div class="grid gap-2 sm:grid-cols-3">
                            ${seq.map(k => `<button type="button" data-t="${k}" ${cells.some(c => c.type === k) ? 'disabled' : ''} class="p-3 rounded-xl border-2 ${cells.some(c => c.type === k) ? 'border-slate-800 opacity-40' : 'border-slate-700 hover:border-emerald-400 cursor-pointer'} bg-[#0b192e] text-left transition-all">
                                <span class="block text-xs font-bold text-slate-100">${types[k].icon} ${types[k].name}</span>
                                <span class="block text-[10px] text-slate-400 mt-1">${types[k].desc}</span></button>`).join('')}
                        </div>`;
                    box.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => choose(b.getAttribute('data-t'))));
                }

                const wrongWhy = {
                    0: {
                        aut: 'Existe uma hipótese assim (a <strong>hipótese autotrófica</strong>), mas aqui estamos seguindo a <strong>heterotrófica</strong>: os primeiros seres seriam bem simples e só aproveitariam o alimento que já estava pronto na "sopa". Fabricar alimento exige um "maquinário" mais complexo.',
                        aer: 'Olhe o medidor de <strong>oxigênio: 0%</strong>! Sem O₂ no ambiente, um ser aeróbio não conseguiria respirar.'
                    },
                    1: { aer: 'Ainda não há oxigênio na água (0%). Quem respira O₂ precisa que alguém produza esse gás antes.' }
                };
                function choose(k) {
                    if (k !== seq[era]) {
                        fb.innerHTML = K.feedbackBox('warn', 'Pense mais um pouquinho!', (wrongWhy[era] && wrongWhy[era][k]) || 'Olhe os medidores e pense no que o ambiente oferece agora.');
                        return;
                    }
                    waiting = false;
                    spawn(k, k === 'het' ? 8 : 6);
                    era++;
                    st.querySelector('[data-bio="legend"]').insertAdjacentHTML('beforeend', `<div class="bio-pop text-[11px] text-slate-300">${types[k].icon} ${types[k].name}</div>`);
                    const msgs = {
                        het: ['Os heterótrofos fermentadores estão comendo!', 'Eles se alimentam das moléculas orgânicas prontas. Observe: o <strong>alimento diminui</strong> e o <strong>CO₂ aumenta</strong> (sai da fermentação). Espere o alimento ficar baixo...'],
                        aut: ['Chegaram os fotossintetizantes!', 'Usando a luz do Sol e o CO₂ da água, eles <strong>fabricam o próprio alimento</strong> e soltam <strong>oxigênio (O₂)</strong>. Veja o medidor de O₂ subir!'],
                        aer: ['Os aeróbios apareceram!', 'Eles usam o O₂ para respirar e conseguem <strong>muito mais energia</strong> do alimento. Agora existe um equilíbrio: uns produzem O₂, outros consomem.']
                    }[k];
                    fb.innerHTML = K.feedbackBox('ok', msgs[0], msgs[1]);
                    ui.step(era);
                    renderChoices();
                    if (k === 'het') ui.setHint('Agora é só observar. Quando o alimento ficar baixo, aparecerá uma nova escolha.');
                    if (k === 'aut') ui.setHint('Espere o oxigênio subir. Quando houver bastante O₂, aparecerá a última escolha.');
                }
                renderChoices();

                let last = performance.now();
                let finished = false;
                function update(dt) {
                    const calm = K.calm();
                    const speed = calm ? 0.4 : 1;
                    const nHet = cells.filter(c => c.type === 'het').length;
                    const nAut = cells.filter(c => c.type === 'aut').length;
                    const nAer = cells.filter(c => c.type === 'aer').length;
                    // química do oceano
                    // fermentação só acontece se houver alimento; fotossíntese consome CO₂ e produz alimento + O₂
                    const ferm = nHet * Math.min(1, M.food / 25);
                    const photo = nAut * Math.min(1, M.co2 / 20);
                    const resp = nAer * Math.min(1, M.o2 / 20);
                    M.food = Math.max(0, Math.min(100, M.food - ferm * 0.32 * dt + photo * 0.3 * dt - resp * 0.15 * dt));
                    M.co2 = Math.max(8, Math.min(100, M.co2 + ferm * 0.3 * dt - photo * 0.75 * dt + resp * 0.3 * dt)); // vulcões sempre soltam um pouco
                    M.o2 = Math.max(0, Math.min(100, M.o2 + photo * 0.6 * dt - resp * 0.3 * dt));
                    if (M.food < 8 && era === 1) M.food = 8;
                    // pontos de comida visíveis acompanham o medidor
                    const target = Math.round(dots.length * M.food / 100);
                    let alive = dots.filter(d => d.alive).length;
                    for (const d of dots) { if (alive > target && d.alive) { d.alive = false; alive--; } else if (alive < target && !d.alive) { d.alive = true; alive++; } }
                    // reprodução
                    cells.forEach(c => {
                        c.ph += dt;
                        c.x += c.vx * dt * speed; c.y += c.vy * dt * speed;
                        if (c.x < 12 || c.x > W - 12) c.vx *= -1;
                        if (c.y < 40 || c.y > H - 12) c.vy *= -1;
                        c.x = Math.max(12, Math.min(W - 12, c.x)); c.y = Math.max(40, Math.min(H - 12, c.y));
                        c.e += dt * (c.type === 'het' ? (M.food > 20 ? 0.12 : -0.12) : c.type === 'aut' ? 0.1 : (M.o2 > 20 ? 0.12 : -0.05));
                    });
                    for (let i = cells.length - 1; i >= 0; i--) {
                        const c = cells[i];
                        const cap = { het: 22, aut: 20, aer: 16 }[c.type];
                        if (c.e > 1 && cells.filter(o => o.type === c.type).length < cap) { c.e = 0.5; spawn(c.type, 1, c.x + 8, c.y + 4); }
                        if (c.e < 0 && cells.filter(o => o.type === c.type).length > 5) cells.splice(i, 1);
                        else if (c.e < 0) c.e = 0.2;
                    }
                    // mudanças de era
                    if (!waiting && era === 1 && M.food <= 30) {
                        waiting = true;
                        fb.innerHTML = K.feedbackBox('warn', '⚠️ O alimento pronto está acabando!', 'Os fermentadores comeram quase toda a "sopa". Como a vida pode continuar? Escolha quem aparece agora.');
                        ui.setHint('Se o alimento pronto está acabando, a vida precisa de alguém capaz de <strong>FABRICAR</strong> alimento. E repare: tem muito CO₂ na água!');
                        renderChoices();
                    }
                    if (!waiting && era === 2 && M.o2 >= 45) {
                        waiting = true;
                        fb.innerHTML = K.feedbackBox('info', '🫧 A água e o ar estão cheios de oxigênio!', 'O O₂ liberado pela fotossíntese mudou o planeta. Que novo tipo de ser vivo pode aproveitar esse gás?');
                        ui.setHint('Agora existe O₂ de sobra. Qual tipo de ser vivo usa oxigênio para respirar?');
                        renderChoices();
                    }
                    if (era === 3 && !finished && nAer >= 10) {
                        finished = true;
                        ui.quiz({
                            question: 'Por que o surgimento dos seres fotossintetizantes foi tão importante para a vida na Terra?',
                            options: [
                                { t: 'Porque liberaram oxigênio, permitindo o surgimento dos seres aeróbios.', ok: true, why: 'Exato! As cianobactérias encheram a água e o ar de O₂ (e, mais tarde, formaram a camada de ozônio). Isso permitiu a respiração aeróbia, que libera muito mais energia, e abriu caminho para seres mais complexos, como os <strong>eucariontes</strong> (células com núcleo).' },
                                { t: 'Porque comeram todos os seres fermentadores.', ok: false, why: 'Os fotossintetizantes não comem outros seres: eles fabricam o próprio alimento com luz e CO₂.' },
                                { t: 'Porque aumentaram a quantidade de gás carbônico.', ok: false, why: 'Foi o contrário: a fotossíntese <strong>consome</strong> CO₂ e libera O₂. Olhe de novo os medidores.' }
                            ],
                            success: 'Você contou a história das primeiras células!'
                        });
                    }
                }

                function drawCell(c, T) {
                    const t = types[c.type];
                    const wob = K.calm() ? 0 : Math.sin(T * 3 + c.ph) * 1.2;
                    ctx.fillStyle = t.color + '55'; ctx.strokeStyle = t.color; ctx.lineWidth = 2;
                    ctx.beginPath();
                    if (c.type === 'aut') ctx.ellipse(c.x, c.y, 10 + wob, 6, c.ph, 0, 6.28);
                    else if (c.type === 'aer') ctx.ellipse(c.x, c.y, 7, 7 + wob, 0, 0, 6.28);
                    else ctx.ellipse(c.x, c.y, 8 + wob, 8, 0, 0, 6.28);
                    ctx.fill(); ctx.stroke();
                    ctx.fillStyle = t.color; ctx.beginPath(); ctx.arc(c.x + 1, c.y, 2, 0, 6.28); ctx.fill();
                }

                function draw(now) {
                    const T = now / 1000;
                    const o2k = M.o2 / 100;
                    const sky = ctx.createLinearGradient(0, 0, 0, 40);
                    sky.addColorStop(0, `rgb(${Math.round(150 - o2k * 90)},${Math.round(110 + o2k * 60)},${Math.round(80 + o2k * 150)})`);
                    sky.addColorStop(1, '#1e3a5f');
                    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 40);
                    const sea = ctx.createLinearGradient(0, 40, 0, H);
                    sea.addColorStop(0, `rgb(${Math.round(30 - o2k * 10)},${Math.round(70 + o2k * 40)},${Math.round(90 + o2k * 60)})`);
                    sea.addColorStop(1, '#0b1d33');
                    ctx.fillStyle = sea; ctx.fillRect(0, 40, W, H - 40);
                    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W - 40, 20, 12, 0, 6.28); ctx.fill();
                    if (M.o2 < 20) { ctx.font = '16px sans-serif'; ctx.fillText('🌋', 20, 34); }
                    dots.forEach(d => { if (!d.alive) return; ctx.fillStyle = 'rgba(251,191,36,.75)'; ctx.fillRect(10 + d.x * (W - 20), 48 + d.y * (H - 60), 3, 3); });
                    if (M.o2 > 5) for (let i = 0; i < Math.round(M.o2 / 6); i++) {
                        const y = H - ((T * 25 + i * 47) % (H - 40));
                        ctx.strokeStyle = 'rgba(186,230,253,.6)'; ctx.lineWidth = 1;
                        ctx.beginPath(); ctx.arc(20 + (i * 83) % (W - 40), y, 3, 0, 6.28); ctx.stroke();
                    }
                    cells.forEach(c => drawCell(c, T));
                    ctx.fillStyle = 'rgba(2,6,23,.65)'; K.rr(ctx, 8, 46, 196, 22, 6); ctx.fill();
                    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'left';
                    ctx.fillText(['Oceano primitivo: sem vida', 'Era dos fermentadores', 'Era da fotossíntese', 'Era dos aeróbios'][era], 16, 61);
                    ['food', 'co2', 'o2'].forEach(k => {
                        const v = M[k].toFixed(0) + '%';
                        if (shown[k] === v) return; // só mexe no DOM quando o número muda
                        shown[k] = v;
                        st.querySelector(`[data-m="${k}"]`).style.width = v;
                        st.querySelector(`[data-m="${k}t"]`).textContent = v;
                    });
                }
                const shown = {};

                const loop = (now) => {
                    if (!cv.isConnected) return;
                    const dt = Math.min(0.05, (now - last) / 1000);
                    last = now;
                    if (era > 0) update(dt);
                    draw(now);
                    requestAnimationFrame(loop);
                };
                requestAnimationFrame(loop);
            }
        },

        // =========================================================================
        // FASE 8: DIVERSIFICAÇÃO BIOLÓGICA (SELEÇÃO NATURAL DOS BESOUROS)
        // =========================================================================
        {
            phase: 8,
            title: 'Diversificação da Vida: Seleção Natural',
            desc: 'Seja um pássaro faminto, cace besouros por 3 gerações e veja a seleção natural mudar a população. Depois, organize os seres vivos nos 5 reinos.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.BioKit;

                const ui = K.shell(container, {
                    phase: 8,
                    icon: 'fa-dove',
                    title: 'O Pássaro e os Besouros',
                    intro: 'Desde as primeiras células, a vida se <strong>diversificou</strong> em milhões de espécies. Um dos motores dessa mudança é a <strong>seleção natural</strong>: quem tem características mais vantajosas no ambiente sobrevive e deixa mais filhotes.',
                    steps: [
                        'Você é um pássaro: toque em <strong>12 besouros</strong> por geração (3 gerações).',
                        'Organize os seres vivos nos <strong>5 reinos</strong>.',
                        'Responda a <strong>pergunta final</strong>.'
                    ],
                    hint: 'Não tem tempo! Toque nos besouros que você enxerga primeiro, como um pássaro faria. Se preferir, use o botão "Pássaro automático".'
                });

                const COLORS = {
                    verde:   { fill: '#22c55e', name: 'Verde',   icon: '🟩' },
                    amarelo: { fill: '#facc15', name: 'Amarelo', icon: '🟨' },
                    marrom:  { fill: '#8a5a2e', name: 'Marrom',  icon: '🟫' }
                };
                const EAT = 12, POP = 24, GENS = 3;
                let gen = 1, eaten = 0, beetles = [], history = [], over = false;

                ui.stage.innerHTML = `
                    <div class="grid gap-4 md:grid-cols-[1fr_220px]">
                        <div class="bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 space-y-2">
                            <div class="flex flex-wrap justify-between text-[11px] font-mono text-slate-400 px-1">
                                <span>GERAÇÃO <strong data-bio="gen" class="text-emerald-300">1</strong> de ${GENS}</span>
                                <span>🐦 Besouros comidos: <strong data-bio="eaten" class="text-amber-300">0</strong> de ${EAT}</span>
                            </div>
                            <canvas data-bio="cv" class="bio-canvas" style="cursor:crosshair" aria-label="Solo marrom com besouros de várias cores"></canvas>
                            <div class="flex flex-wrap justify-center gap-2">
                                <button type="button" data-bio="auto" class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-bold flex items-center gap-2 cursor-pointer"><i class="fa-solid fa-robot"></i> Pássaro automático</button>
                            </div>
                        </div>
                        <div class="bg-[#06101e] border border-slate-800 rounded-2xl p-3 space-y-2">
                            <div class="text-xs font-bold text-amber-300"><i class="fa-solid fa-chart-column"></i> População no início de cada geração</div>
                            <div data-bio="chart" class="space-y-2"></div>
                        </div>
                    </div>
                    <div data-bio="fb"></div>
                    <div data-bio="sort"></div>`;

                const st = ui.stage;
                const W = 600, H = 300;
                const cv = st.querySelector('[data-bio="cv"]');
                const ctx = K.setupCanvas(cv, W, H);
                const fb = st.querySelector('[data-bio="fb"]');

                // fundo de solo com textura (desenhado uma vez)
                const soil = Array.from({ length: 900 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 4, c: ['#5b3a1e', '#7a5230', '#4a2f17', '#6b4423', '#8a6a3f'][Math.floor(Math.random() * 5)] }));

                function placeBeetles(colors) {
                    beetles = [];
                    colors.forEach(c => {
                        let x, y, tries = 0;
                        do { x = 25 + Math.random() * (W - 50); y = 25 + Math.random() * (H - 50); tries++; }
                        while (tries < 60 && beetles.some(b => Math.hypot(b.x - x, b.y - y) < 34));
                        beetles.push({ x, y, c, a: Math.random() * 6.28, alive: true });
                    });
                }
                function count(list) { const o = { verde: 0, amarelo: 0, marrom: 0 }; list.forEach(b => o[b.c || b]++); return o; }

                function startGen(colors) {
                    placeBeetles(colors);
                    eaten = 0;
                    history.push(count(colors));
                    st.querySelector('[data-bio="gen"]').textContent = gen;
                    st.querySelector('[data-bio="eaten"]').textContent = 0;
                    renderChart();
                }
                function renderChart() {
                    st.querySelector('[data-bio="chart"]').innerHTML = history.map((h, i) => `
                        <div>
                            <div class="text-[10px] font-bold text-slate-400 mb-0.5">${i < GENS ? `Geração ${i + 1}` : 'Filhotes finais 🐣'}</div>
                            <div class="flex h-5 rounded-md overflow-hidden border border-slate-700">
                                ${Object.keys(COLORS).map(k => h[k] ? `<div style="width:${h[k] / POP * 100}%;background:${COLORS[k].fill}" class="flex items-center justify-center text-[10px] font-extrabold ${k === 'amarelo' ? 'text-slate-900' : 'text-white'}" title="${COLORS[k].name}: ${h[k]}">${h[k]}</div>` : '').join('')}
                            </div>
                        </div>`).join('') +
                        `<div class="flex flex-wrap gap-2 pt-1 text-[10px] text-slate-400">${Object.values(COLORS).map(c => `<span>${c.icon} ${c.name}</span>`).join('')}</div>`;
                }

                function drawBeetle(b) {
                    ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a);
                    ctx.strokeStyle = '#1c1917'; ctx.lineWidth = 1.5;
                    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(-9, i * 5); ctx.lineTo(9, i * 6); ctx.stroke(); }
                    ctx.fillStyle = COLORS[b.c].fill;
                    ctx.beginPath(); ctx.ellipse(0, 0, 8, 11, 0, 0, 6.28); ctx.fill();
                    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-0.6, -9, 1.2, 18);
                    ctx.fillStyle = '#1c1917'; ctx.beginPath(); ctx.arc(0, -12, 4, 0, 6.28); ctx.fill();
                    ctx.restore();
                }
                let pecks = [];
                function draw(now) {
                    ctx.fillStyle = '#6b4423'; ctx.fillRect(0, 0, W, H);
                    soil.forEach(s => { ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill(); });
                    beetles.forEach(b => b.alive && drawBeetle(b));
                    pecks = pecks.filter(p => now - p.t < 600);
                    pecks.forEach(p => {
                        const k = (now - p.t) / 600;
                        ctx.strokeStyle = `rgba(255,255,255,${1 - k})`; ctx.lineWidth = 2;
                        ctx.beginPath(); ctx.arc(p.x, p.y, 10 + k * 14, 0, 6.28); ctx.stroke();
                    });
                    if (over) { ctx.fillStyle = 'rgba(2,6,23,.55)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#fff'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Fim da caçada! Veja o gráfico 📊', W / 2, H / 2); }
                }
                const loop = (now) => { if (!cv.isConnected) return; draw(now); requestAnimationFrame(loop); };
                requestAnimationFrame(loop);

                function eat(b) {
                    if (over || !b || !b.alive) return;
                    b.alive = false;
                    eaten++;
                    pecks.push({ x: b.x, y: b.y, t: performance.now() });
                    st.querySelector('[data-bio="eaten"]').textContent = eaten;
                    if (eaten >= EAT) endGen();
                }
                cv.addEventListener('click', (e) => {
                    const p = K.pointer(cv, e, W, H);
                    let best = null, bd = 22;
                    beetles.forEach(b => { if (!b.alive) return; const d = Math.hypot(b.x - p.x, b.y - p.y); if (d < bd) { bd = d; best = b; } });
                    eat(best);
                });
                // pássaro automático: enxerga melhor quem contrasta com o solo
                st.querySelector('[data-bio="auto"]').addEventListener('click', () => {
                    if (over) return;
                    const vis = { verde: 5, amarelo: 6, marrom: 1 };
                    const alive = beetles.filter(b => b.alive);
                    let total = alive.reduce((s, b) => s + vis[b.c], 0), r = Math.random() * total;
                    for (const b of alive) { r -= vis[b.c]; if (r <= 0) { eat(b); return; } }
                });

                function endGen() {
                    const survivors = beetles.filter(b => b.alive).map(b => b.c);
                    if (gen >= GENS) {
                        history.push(count(survivors.flatMap(c => [c, c])));
                        renderChart();
                        over = true;
                        st.querySelector('[data-bio="auto"]').disabled = true;
                        st.querySelector('[data-bio="auto"]').classList.add('opacity-40');
                        const last = history[history.length - 1];
                        const top = Object.keys(last).sort((a, b) => last[b] - last[a])[0];
                        const msg = top === 'marrom'
                            ? 'Os besouros <strong>marrons</strong>, da cor do solo, ficaram muito mais comuns! Eles eram difíceis de enxergar, por isso <strong>sobreviveram mais</strong> e passaram sua cor para os filhotes.'
                            : `No seu experimento, a cor <strong>${COLORS[top].name.toLowerCase()}</strong> ficou mais comum, porque você (o predador) caçou menos besouros dessa cor. Isso também é seleção! Na natureza, os pássaros caçam mais os que <strong>enxergam melhor</strong>, então quem é da cor do solo (marrom) costuma vencer.`;
                        fb.innerHTML = K.feedbackBox('ok', 'Seleção natural em ação! 🐞', msg + ' Repetida por milhares de gerações, em ambientes diferentes, a seleção natural gera a enorme <strong>diversidade</strong> de espécies que vemos hoje.');
                        startSort();
                        return;
                    }
                    // cada sobrevivente deixa 2 filhotes da mesma cor (com pequena chance de mutação)
                    const kids = survivors.flatMap(c => [c, c]).map(c => Math.random() < 0.05 ? Object.keys(COLORS)[Math.floor(Math.random() * 3)] : c);
                    gen++;
                    fb.innerHTML = K.feedbackBox('info', `Geração ${gen - 1} terminou!`, 'Os besouros que sobraram tiveram filhotes parecidos com eles. Compare as cores no gráfico e cace de novo.');
                    startGen(kids);
                }

                const start = [];
                Object.keys(COLORS).forEach(c => { for (let i = 0; i < POP / 3; i++) start.push(c); });
                startGen(start);

                function startSort() {
                    ui.step(1);
                    ui.setHint('<strong>Monera</strong>: bactérias (sem núcleo). <strong>Protista</strong>: seres simples com núcleo, como amebas e algas. <strong>Fungi</strong>: cogumelos, bolores e leveduras. <strong>Plantae</strong>: plantas. <strong>Animalia</strong>: animais.');
                    const el = st.querySelector('[data-bio="sort"]');
                    K.sortGame(el, {
                        title: 'A diversidade da vida: em qual reino?',
                        bins: [
                            { id: 'mon', label: 'Monera', icon: '🦠', sub: 'bactérias e cianobactérias' },
                            { id: 'pro', label: 'Protista', icon: '🫧', sub: 'protozoários e algas' },
                            { id: 'fun', label: 'Fungi', icon: '🍄', sub: 'fungos' },
                            { id: 'pla', label: 'Plantae', icon: '🌿', sub: 'plantas' },
                            { id: 'ani', label: 'Animalia', icon: '🐾', sub: 'animais' }
                        ],
                        items: [
                            { t: 'Lactobacilo (bactéria do iogurte)', icon: '🥛', bin: 'mon', why: 'Bactérias são procariontes (sem núcleo): reino Monera.' },
                            { t: 'Ameba', icon: '🫠', bin: 'pro', why: 'A ameba é um protozoário: ser unicelular com núcleo, do reino Protista.' },
                            { t: 'Levedura (fermento do pão)', icon: '🍞', bin: 'fun', why: 'A levedura é um fungo unicelular, que faz fermentação e deixa o pão fofinho.', hint: 'É um ser vivo que faz fermentação, parente dos cogumelos.' },
                            { t: 'Cogumelo', icon: '🍄', bin: 'fun', why: 'Cogumelos são fungos: não fazem fotossíntese e absorvem alimento do ambiente.' },
                            { t: 'Samambaia', icon: '🌿', bin: 'pla', why: 'Samambaias são plantas: fazem fotossíntese e têm várias células.' },
                            { t: 'Esponja-do-mar', icon: '🧽', bin: 'ani', why: 'Parece planta, mas é um <strong>animal</strong> bem simples que filtra comida da água!', hint: 'Cuidado com a aparência! Ela não faz fotossíntese e se alimenta de outros seres.' },
                            { t: 'Beija-flor', icon: '🐦', bin: 'ani', why: 'Aves são animais: multicelulares e heterótrofos (comem outros seres).' }
                        ],
                        onDone: () => ui.quiz({
                            question: 'Na natureza, por que besouros da mesma cor do solo tendem a ficar mais comuns com o passar das gerações?',
                            options: [
                                { t: 'Porque os besouros mudam de cor de propósito para se esconder.', ok: false, why: 'Os indivíduos não escolhem mudar. As cores diferentes já existiam na população (variação); o ambiente "seleciona" quais sobrevivem.' },
                                { t: 'Porque são mais difíceis de ver, sobrevivem mais e passam essa característica aos filhotes.', ok: true, why: 'Isso é a <strong>seleção natural</strong>, proposta por Charles Darwin e Alfred Wallace: existe variação, o ambiente favorece alguns indivíduos e eles deixam mais descendentes. Com o tempo, as populações mudam e surgem novas espécies.' },
                                { t: 'Porque a terra pinta os besouros de marrom.', ok: false, why: 'A cor vem dos genes, herdados dos pais, e não do contato com a terra.' }
                            ],
                            success: 'Você entendeu como a vida se diversifica!'
                        })
                    });
                    ui.scrollTo(el);
                }
            }
        },

        // =========================================================================
        // FASE 9: CARACTERÍSTICAS E NÍVEIS DE ORGANIZAÇÃO DOS SERES VIVOS
        // =========================================================================
        {
            phase: 9,
            title: 'Níveis de Organização e Características da Vida',
            desc: 'Use o super zoom para viajar do átomo até a biosfera, organize os níveis da vida e descubra o que torna algo um ser vivo.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.BioKit;

                const ui = K.shell(container, {
                    phase: 9,
                    icon: 'fa-magnifying-glass-plus',
                    title: 'O Super Zoom da Vida',
                    intro: 'A vida é organizada em <strong>níveis</strong>, como bonecas russas: cada nível é formado pelo anterior. Vamos explorar um recife de corais, do menor pedacinho até o planeta inteiro!',
                    steps: [
                        'Use o zoom e visite os <strong>12 níveis</strong>.',
                        'Coloque os níveis em <strong>ordem</strong>, do menor para o maior.',
                        'Descubra o que é <strong>ser vivo</strong> e o que não é.',
                        'Responda a <strong>pergunta final</strong>.'
                    ],
                    hint: 'Toque em "Afastar" para ver coisas cada vez maiores. Cada parada mostra uma frase curta explicando o nível.'
                });

                const levels = [
                    { name: 'Átomo', icon: '⚛️', text: 'A menor parte de um elemento químico, como carbono (C), oxigênio (O) e hidrogênio (H).' },
                    { name: 'Molécula', icon: '🧪', text: 'Átomos unidos. Ex.: água (H₂O), glicose, proteínas e DNA.' },
                    { name: 'Organela', icon: '🫘', text: 'As "peças" de dentro da célula, como a mitocôndria (energia) e o núcleo (comando).' },
                    { name: 'Célula', icon: '🔵', text: 'A <strong>menor unidade viva</strong>. Todo ser vivo tem pelo menos uma célula.' },
                    { name: 'Tecido', icon: '🧱', text: 'Grupo de células parecidas trabalhando juntas. Ex.: tecido muscular.' },
                    { name: 'Órgão', icon: '❤️', text: 'Tecidos diferentes formando uma estrutura com função. Ex.: o coração.' },
                    { name: 'Sistema', icon: '🩸', text: 'Órgãos que trabalham juntos. Ex.: sistema circulatório (coração + vasos).' },
                    { name: 'Organismo', icon: '🐠', text: 'Um ser vivo completo: um peixe-palhaço.' },
                    { name: 'População', icon: '🐠🐠', text: 'Vários indivíduos da <strong>mesma espécie</strong>, no mesmo lugar e tempo.' },
                    { name: 'Comunidade', icon: '🐠🦀🪸', text: 'Populações de <strong>espécies diferentes</strong> que vivem juntas.' },
                    { name: 'Ecossistema', icon: '🌊', text: 'A comunidade + o ambiente sem vida (água, luz, temperatura, rochas).' },
                    { name: 'Biosfera', icon: '🌍', text: 'Todos os ecossistemas da Terra: onde existe vida no planeta.' }
                ];
                let lv = 7; // começa no organismo (peixe)
                const seen = new Set([lv]);
                let enteredAt = performance.now();

                ui.stage.innerHTML = `
                    <div class="bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 space-y-3">
                        <canvas data-bio="cv" class="bio-canvas bg-[#0a1424]" aria-label="Visualização do nível de organização"></canvas>
                        <div class="flex items-center gap-1" data-bio="ruler">
                            ${levels.map((l, i) => `<button type="button" data-lv="${i}" aria-label="${l.name}" title="${l.name}" class="flex-1 h-3 rounded-full border cursor-pointer transition-all"></button>`).join('')}
                        </div>
                        <div class="flex justify-between text-[10px] font-mono text-slate-500 px-1"><span>⚛️ menor</span><span data-bio="seen">1 de 12 visitados</span><span>maior 🌍</span></div>
                        <div data-bio="card"></div>
                        <div class="flex flex-wrap justify-center gap-2">
                            <button type="button" data-bio="in" class="px-4 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#06101e] text-xs font-extrabold flex items-center gap-2 cursor-pointer"><i class="fa-solid fa-magnifying-glass-plus"></i> Aproximar (menor)</button>
                            <button type="button" data-bio="out" class="px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06101e] text-xs font-extrabold flex items-center gap-2 cursor-pointer"><i class="fa-solid fa-magnifying-glass-minus"></i> Afastar (maior)</button>
                        </div>
                    </div>
                    <div data-bio="order"></div>
                    <div data-bio="sort"></div>`;

                const st = ui.stage;
                const W = 600, H = 260;
                const cv = st.querySelector('[data-bio="cv"]');
                const ctx = K.setupCanvas(cv, W, H);
                const cx = W / 2, cy = H / 2;

                function paint() {
                    st.querySelectorAll('[data-lv]').forEach(b => {
                        const i = +b.getAttribute('data-lv');
                        b.className = 'flex-1 h-3 rounded-full border cursor-pointer transition-all ' +
                            (i === lv ? 'bg-emerald-400 border-emerald-300 h-4' : seen.has(i) ? 'bg-emerald-800 border-emerald-700' : 'bg-slate-800 border-slate-700');
                    });
                    const l = levels[lv];
                    st.querySelector('[data-bio="card"]').innerHTML = `
                        <div class="bio-pop flex gap-3 items-center p-3 rounded-xl bg-[#0b192e] border border-slate-700">
                            <div class="text-2xl shrink-0">${l.icon}</div>
                            <div><div class="text-sm font-extrabold text-emerald-300">Nível ${lv + 1} de 12: ${l.name}</div><p class="text-xs text-slate-300 leading-relaxed">${l.text}</p></div>
                        </div>`;
                    st.querySelector('[data-bio="seen"]').textContent = `${seen.size} de 12 visitados`;
                    st.querySelector('[data-bio="in"]').disabled = lv === 0;
                    st.querySelector('[data-bio="in"]').classList.toggle('opacity-40', lv === 0);
                    st.querySelector('[data-bio="out"]').disabled = lv === 11;
                    st.querySelector('[data-bio="out"]').classList.toggle('opacity-40', lv === 11);
                }
                const go = (i) => {
                    lv = Math.max(0, Math.min(11, i)); seen.add(lv); enteredAt = performance.now(); paint();
                    if (seen.size === 12 && !st.querySelector('[data-bio="order"]').innerHTML) startOrder();
                };
                st.querySelector('[data-bio="in"]').addEventListener('click', () => go(lv - 1));
                st.querySelector('[data-bio="out"]').addEventListener('click', () => go(lv + 1));
                st.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => go(+b.getAttribute('data-lv'))));
                paint();

                // ---------- desenhos de cada nível ----------
                const circle = (x, y, r, fill, stroke) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.28); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); } };
                function fish(x, y, s, c1 = '#fb923c', flip = 1, T = 0) {
                    ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
                    const tail = Math.sin(T * 6) * 0.15;
                    ctx.fillStyle = c1;
                    ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(-44, -14 + tail * 20); ctx.lineTo(-44, 14 + tail * 20); ctx.closePath(); ctx.fill();
                    ctx.beginPath(); ctx.ellipse(0, 0, 32, 20, 0, 0, 6.28); ctx.fill();
                    ctx.fillStyle = '#fff';
                    ctx.fillRect(-14, -19, 7, 38); ctx.fillRect(8, -18, 7, 36);
                    circle(20, -5, 4, '#fff'); circle(21, -5, 2, '#0f172a');
                    ctx.restore();
                }
                const drawers = [
                    (T) => { // átomo
                        circle(cx, cy, 14, '#f87171'); circle(cx + 6, cy - 4, 9, '#60a5fa');
                        for (let i = 0; i < 3; i++) {
                            ctx.save(); ctx.translate(cx, cy); ctx.rotate(i * 1.05);
                            ctx.strokeStyle = 'rgba(148,163,184,.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(0, 0, 100, 34, 0, 0, 6.28); ctx.stroke();
                            const a = T * (1 + i * 0.3) + i * 2; circle(Math.cos(a) * 100, Math.sin(a) * 34, 6, '#facc15');
                            ctx.restore();
                        }
                        ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('núcleo (prótons e nêutrons) + elétrons', cx, H - 12);
                    },
                    (T) => { // molécula de água
                        const wob = Math.sin(T) * 3;
                        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 8;
                        ctx.beginPath(); ctx.moveTo(cx - 70, cy + 40 + wob); ctx.lineTo(cx, cy - 10); ctx.lineTo(cx + 70, cy + 40 - wob); ctx.stroke();
                        circle(cx, cy - 10, 42, '#ef4444'); circle(cx - 70, cy + 40 + wob, 26, '#f1f5f9'); circle(cx + 70, cy + 40 - wob, 26, '#f1f5f9');
                        ctx.fillStyle = '#fff'; ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('O', cx, cy - 2);
                        ctx.fillStyle = '#0f172a'; ctx.fillText('H', cx - 70, cy + 48 + wob); ctx.fillText('H', cx + 70, cy + 48 - wob);
                        ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.fillText('molécula de água: H₂O', cx, H - 12);
                    },
                    (T) => { // mitocôndria
                        ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.ellipse(cx, cy, 160, 75, 0, 0, 6.28); ctx.fill();
                        ctx.fillStyle = '#fed7aa'; ctx.beginPath(); ctx.ellipse(cx, cy, 145, 60, 0, 0, 6.28); ctx.fill();
                        ctx.strokeStyle = '#c2410c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 130, cy);
                        for (let i = 0; i < 10; i++) ctx.lineTo(cx - 130 + i * 27 + 13, cy + (i % 2 ? 45 : -45) * (0.9 + 0.05 * Math.sin(T * 2)));
                        ctx.stroke();
                        ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('mitocôndria: a "usina de energia" da célula', cx, H - 12);
                    },
                    (T) => { // célula
                        const p = 1 + 0.02 * Math.sin(T * 2);
                        ctx.fillStyle = 'rgba(251,113,133,.25)'; ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 4;
                        ctx.beginPath(); ctx.ellipse(cx, cy, 170 * p, 100 * p, 0, 0, 6.28); ctx.fill(); ctx.stroke();
                        circle(cx - 20, cy, 36, '#7c3aed', '#c4b5fd'); circle(cx - 14, cy - 6, 10, '#a78bfa');
                        [[70, -40], [90, 30], [-110, 40], [40, 55]].forEach(([dx, dy]) => { ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.ellipse(cx + dx, cy + dy, 18, 9, 0.5, 0, 6.28); ctx.fill(); });
                        ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('membrana • citoplasma • núcleo (roxo) • mitocôndrias (laranja)', cx, H - 12);
                    },
                    (T) => { // tecido muscular
                        for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
                            const x = 70 + c * 82 + (r % 2) * 40, y = 30 + r * 42;
                            ctx.fillStyle = '#e11d48'; K.rr(ctx, x, y, 76, 36, 16); ctx.fill();
                            ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 1;
                            for (let s = 8; s < 70; s += 8) { ctx.beginPath(); ctx.moveTo(x + s, y + 4); ctx.lineTo(x + s, y + 32); ctx.stroke(); }
                            circle(x + 38, y + 18, 5, '#7c3aed');
                        }
                    },
                    (T) => { // coração
                        const b = 1 + (K.calm() ? 0 : 0.06 * Math.max(0, Math.sin(T * 5)));
                        ctx.save(); ctx.translate(cx, cy + 10); ctx.scale(b * 1.6, b * 1.6);
                        ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.moveTo(0, 50);
                        ctx.bezierCurveTo(-70, 0, -50, -60, 0, -25); ctx.bezierCurveTo(50, -60, 70, 0, 0, 50); ctx.fill();
                        ctx.restore();
                    },
                    (T) => { // sistema circulatório
                        ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
                        circle(cx, 45, 24, null, '#475569');
                        ctx.beginPath(); ctx.moveTo(cx, 70); ctx.lineTo(cx, 170); ctx.moveTo(cx, 90); ctx.lineTo(cx - 60, 140); ctx.moveTo(cx, 90); ctx.lineTo(cx + 60, 140);
                        ctx.moveTo(cx, 170); ctx.lineTo(cx - 40, 245); ctx.moveTo(cx, 170); ctx.lineTo(cx + 40, 245); ctx.stroke();
                        ctx.lineWidth = 2.5;
                        [['#ef4444', -6], ['#3b82f6', 6]].forEach(([c, o]) => {
                            ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(cx + o, 100); ctx.lineTo(cx + o, 165); ctx.lineTo(cx - 38 + o, 240);
                            ctx.moveTo(cx + o, 100); ctx.lineTo(cx - 55 + o, 138); ctx.moveTo(cx + o, 100); ctx.lineTo(cx + 55 + o, 138); ctx.moveTo(cx + o, 165); ctx.lineTo(cx + 38 + o, 240); ctx.moveTo(cx + o, 100); ctx.lineTo(cx + o, 55); ctx.stroke();
                        });
                        const b = K.calm() ? 1 : 1 + 0.15 * Math.max(0, Math.sin(T * 5));
                        circle(cx + 6, 105, 9 * b, '#dc2626');
                        ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('🔴 artérias  🔵 veias  ❤️ coração', 20, H - 12);
                    },
                    (T) => { fish(cx, cy, 2.2, '#fb923c', 1, T); }, // organismo
                    (T) => { // população
                        [[150, 80], [300, 130], [440, 90], [220, 190], [400, 200]].forEach(([x, y], i) => fish(x + Math.sin(T + i) * 10, y, 0.9, '#fb923c', i % 2 ? -1 : 1, T + i));
                        ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('só peixes-palhaço (mesma espécie)', cx, H - 12);
                    },
                    (T) => { // comunidade
                        drawReef(T, false);
                        ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('peixes + caranguejo + anêmona + corais + algas', cx, H - 12);
                    },
                    (T) => { // ecossistema
                        drawReef(T, true);
                        ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('seres vivos + luz, água, temperatura, rochas e areia', cx, H - 12);
                    },
                    (T) => { // biosfera
                        circle(cx, cy, 105, '#1d4ed8');
                        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, 105, 0, 6.28); ctx.clip();
                        ctx.fillStyle = '#16a34a';
                        [[-40, -30, 40, 28], [40, 25, 30, 42], [70, -50, 26, 18]].forEach(([dx, dy, rx, ry]) => { ctx.beginPath(); ctx.ellipse(cx + dx, cy + dy, rx, ry, 0.3, 0, 6.28); ctx.fill(); });
                        ctx.restore();
                        ctx.strokeStyle = 'rgba(125,211,252,.45)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(cx, cy, 112, 0, 6.28); ctx.stroke();
                    }
                ];
                function drawReef(T, abiotic) {
                    if (abiotic) {
                        ctx.fillStyle = 'rgba(253,224,71,.12)';
                        for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(80 + i * 110, 0); ctx.lineTo(120 + i * 110, 0); ctx.lineTo(60 + i * 110, H); ctx.lineTo(20 + i * 110, H); ctx.fill(); }
                        ctx.font = '14px sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = '#fde68a'; ctx.fillText('☀️ luz', 14, 22); ctx.fillStyle = '#7dd3fc'; ctx.fillText('🌡️ 26 °C', 80, 22);
                        ctx.fillStyle = '#78716c'; ctx.beginPath(); ctx.ellipse(500, 225, 70, 30, 0, 0, 6.28); ctx.fill();
                    }
                    ctx.fillStyle = '#d6c08a'; ctx.fillRect(0, 225, W, 35);
                    ['#f472b6', '#c084fc', '#fb7185'].forEach((c, i) => { ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.lineCap = 'round'; const x = 120 + i * 140; ctx.beginPath(); ctx.moveTo(x, 228); ctx.lineTo(x, 180); ctx.moveTo(x, 205); ctx.lineTo(x - 20, 185); ctx.moveTo(x, 200); ctx.lineTo(x + 22, 178); ctx.stroke(); });
                    ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 3;
                    for (let i = 0; i < 4; i++) { const x = 60 + i * 150; ctx.beginPath(); ctx.moveTo(x, 228); ctx.quadraticCurveTo(x + 10 * Math.sin(T + i), 200, x, 170); ctx.stroke(); }
                    fish(230 + Math.sin(T) * 20, 90, 0.8, '#fb923c', 1, T); fish(380, 120 + Math.sin(T) * 6, 0.8, '#fb923c', -1, T);
                    fish(470 + Math.sin(T * 0.7) * 30, 60, 0.6, '#38bdf8', -1, T); fish(130, 130, 0.55, '#facc15', 1, T + 1);
                    ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🦀', 330, 230);
                }
                const loop = (now) => {
                    if (!cv.isConnected) return;
                    const T = K.calm() ? 0 : now / 1000;
                    ctx.clearRect(0, 0, W, H);
                    const k = K.calm() ? 1 : Math.min(1, (now - enteredAt) / 350);
                    ctx.save(); ctx.globalAlpha = k; ctx.translate(cx, cy); ctx.scale(0.85 + 0.15 * k, 0.85 + 0.15 * k); ctx.translate(-cx, -cy);
                    drawers[lv](T);
                    ctx.restore();
                    requestAnimationFrame(loop);
                };
                requestAnimationFrame(loop);

                function startOrder() {
                    ui.step(1);
                    ui.setHint('Pense no que forma o quê: células formam tecidos, tecidos formam órgãos... e muitos organismos da mesma espécie formam uma população.');
                    const el = st.querySelector('[data-bio="order"]');
                    K.orderGame(el, {
                        title: 'Do MENOR (1) para o MAIOR nível',
                        items: [
                            { icon: '🔵', label: 'Célula' }, { icon: '🧱', label: 'Tecido' }, { icon: '❤️', label: 'Órgão' }, { icon: '🩸', label: 'Sistema' },
                            { icon: '🐠', label: 'Organismo' }, { icon: '🐠🐠', label: 'População' }, { icon: '🪸', label: 'Comunidade' }, { icon: '🌊', label: 'Ecossistema' }
                        ],
                        hint: 'População = uma espécie só. Comunidade = várias espécies. Ecossistema = comunidade + ambiente.',
                        successText: 'Cada nível tem propriedades novas que os níveis de baixo não têm sozinhos!',
                        onDone: startSort
                    });
                    ui.scrollTo(el);
                }
                function startSort() {
                    ui.step(2);
                    ui.setHint('Os seres vivos são formados por <strong>células</strong>, têm <strong>metabolismo</strong> (usam energia e nutrientes), <strong>reproduzem-se</strong> passando informações hereditárias (DNA), <strong>respondem a estímulos</strong> e <strong>evoluem</strong>.');
                    const el = st.querySelector('[data-bio="sort"]');
                    K.sortGame(el, {
                        title: 'É um ser vivo?',
                        bins: [
                            { id: 'v', label: 'Ser vivo', icon: '✅', sub: 'tem células, metabolismo, reprodução...' },
                            { id: 'n', label: 'Não é ser vivo', icon: '❌', sub: 'falta alguma característica essencial' }
                        ],
                        items: [
                            { t: 'Bactéria', icon: '🦠', bin: 'v', why: 'Mesmo com uma só célula, ela se alimenta, cresce, se reproduz e tem DNA.' },
                            { t: 'Cristal de sal que "cresce" na água', icon: '🧂', bin: 'n', why: 'O cristal aumenta só por acúmulo de partículas. Não tem células, nem metabolismo, nem DNA.', hint: 'Crescer de tamanho não basta: ele tem células?' },
                            { t: 'Fogo', icon: '🔥', bin: 'n', why: 'O fogo consome oxigênio e "se espalha", mas não é formado por células, não tem DNA e não evolui.', hint: 'Ele se mexe e consome oxigênio... mas é formado por células?' },
                            { t: 'Semente de feijão guardada no pote', icon: '🫘', bin: 'v', why: 'A semente tem um embrião vivo, com metabolismo bem lento. Com água, ela germina!', hint: 'Parece parada, mas o que acontece se você plantar e regar?' },
                            { t: 'Robô aspirador que desvia de obstáculos', icon: '🤖', bin: 'n', why: 'Ele responde a estímulos, mas não tem células, não se reproduz e não tem metabolismo próprio.', hint: 'Responder a estímulos é só UMA das características. E as outras?' },
                            { t: 'Bolor no pão', icon: '🍞', bin: 'v', why: 'O bolor é um fungo: formado por células, se alimenta do pão e se reproduz por esporos.' }
                        ],
                        onDone: () => ui.quiz({
                            question: 'Qual conjunto de características define melhor um SER VIVO?',
                            options: [
                                { t: 'Movimentar-se sozinho e fazer barulho.', ok: false, why: 'Plantas e fungos quase não se movem e não fazem barulho, mas são vivos. E um robô se move sem estar vivo.' },
                                { t: 'Ser formado por células, ter metabolismo, reproduzir-se com hereditariedade (DNA), reagir a estímulos e evoluir.', ok: true, why: 'Perfeito! É o <strong>conjunto</strong> dessas características que define a vida. Uma só (como crescer ou se mexer) não é suficiente.' },
                                { t: 'Crescer de tamanho com o tempo.', ok: false, why: 'Cristais e montanhas de areia também aumentam de tamanho. Crescer sozinho não define a vida.' }
                            ],
                            success: 'Você sabe reconhecer a vida em todos os níveis!'
                        })
                    });
                    ui.scrollTo(el);
                }
            }
        },

        // =========================================================================
        // FASE 10: BIOQUÍMICA — MOLÉCULAS INORGÂNICAS E ORGÂNICAS
        // =========================================================================
        {
            phase: 10,
            title: 'Bioquímica: a Cozinha das Moléculas',
            desc: 'Monte moléculas com átomos, descubra por que a água é essencial e separe os nutrientes em moléculas inorgânicas e orgânicas.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.BioKit;

                const ui = K.shell(container, {
                    phase: 10,
                    icon: 'fa-atom',
                    title: 'A Cozinha das Moléculas',
                    intro: 'Todo ser vivo é feito de moléculas. As <strong>inorgânicas</strong> (água e sais minerais) e as <strong>orgânicas</strong> (carboidratos, lipídios, proteínas, ácidos nucleicos e vitaminas), que têm <strong>cadeias de carbono</strong>.',
                    steps: [
                        'Monte uma molécula de <strong>água (H₂O)</strong>.',
                        'Monte uma molécula de <strong>metano (CH₄)</strong>, a orgânica mais simples.',
                        'Coloque cada nutriente no <strong>grupo certo</strong>.',
                        'Responda a <strong>pergunta final</strong>.'
                    ],
                    hint: 'H₂O quer dizer: <strong>2 átomos de H</strong> (hidrogênio) e <strong>1 átomo de O</strong> (oxigênio). O número pequeno diz quantos átomos daquele tipo existem.'
                });

                const ATOMS = {
                    H: { name: 'Hidrogênio', color: '#f1f5f9', text: '#0f172a', r: 18 },
                    O: { name: 'Oxigênio', color: '#ef4444', text: '#fff', r: 28 },
                    C: { name: 'Carbono', color: '#334155', text: '#fff', r: 26 },
                    N: { name: 'Nitrogênio', color: '#3b82f6', text: '#fff', r: 26 }
                };
                const targets = [
                    { f: 'H₂O', name: 'Água', need: { H: 2, O: 1 }, center: 'O', angle: [-0.9, 0.9].map(a => a + Math.PI / 2) },
                    { f: 'CH₄', name: 'Metano', need: { H: 4, C: 1 }, center: 'C', angle: [0, Math.PI / 2, Math.PI, Math.PI * 1.5].map(a => a + Math.PI / 4) }
                ];
                let ti = 0;
                let have = { H: 0, O: 0, C: 0, N: 0 };
                let built = false, builtAt = 0;

                ui.stage.innerHTML = `
                    <div class="grid gap-4 md:grid-cols-[1fr_230px]">
                        <div class="bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 space-y-3">
                            <div class="flex flex-wrap justify-between items-center gap-2 px-1">
                                <span class="text-xs font-bold text-slate-200">Receita: <span data-bio="target" class="text-amber-300 text-sm"></span></span>
                                <span data-bio="countTxt" class="text-[11px] font-mono text-slate-400"></span>
                            </div>
                            <canvas data-bio="cv" class="bio-canvas bg-[#0a1424]" aria-label="Bancada de montagem de moléculas"></canvas>
                            <div class="grid grid-cols-4 gap-2">
                                ${Object.keys(ATOMS).map(k => `<button type="button" data-atom="${k}" class="p-2 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-emerald-400 cursor-pointer flex flex-col items-center gap-1 transition-all">
                                    <span class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-extrabold" style="background:${ATOMS[k].color};color:${ATOMS[k].text}">${k}</span>
                                    <span class="text-[10px] text-slate-300">${ATOMS[k].name}</span></button>`).join('')}
                            </div>
                            <div class="flex justify-center">
                                <button type="button" data-bio="undo" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 text-xs font-bold flex items-center gap-2 cursor-pointer"><i class="fa-solid fa-rotate-left"></i> Esvaziar bancada</button>
                            </div>
                        </div>
                        <div class="bg-[#06101e] border border-slate-800 rounded-2xl p-3 space-y-2">
                            <div class="text-xs font-bold text-amber-300"><i class="fa-solid fa-book-open"></i> Fichas descobertas</div>
                            <div data-bio="facts" class="space-y-2 text-[11px] text-slate-300"><p class="text-slate-500">Monte as moléculas para liberar as fichas.</p></div>
                        </div>
                    </div>
                    <div data-bio="fb"></div>
                    <div data-bio="sort"></div>`;

                const st = ui.stage;
                const W = 520, H = 260;
                const cv = st.querySelector('[data-bio="cv"]');
                const ctx = K.setupCanvas(cv, W, H);
                const fb = st.querySelector('[data-bio="fb"]');

                function paintTarget() {
                    const t = targets[ti];
                    st.querySelector('[data-bio="target"]').textContent = `${t.name} (${t.f})`;
                    st.querySelector('[data-bio="countTxt"]').textContent = Object.keys(t.need).map(k => `${k}: ${have[k]}/${t.need[k]}`).join('  •  ');
                }
                paintTarget();

                function atom(x, y, k) {
                    const a = ATOMS[k];
                    const g = ctx.createRadialGradient(x - a.r / 3, y - a.r / 3, 2, x, y, a.r);
                    g.addColorStop(0, '#ffffff'); g.addColorStop(0.25, a.color); g.addColorStop(1, a.color);
                    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, a.r, 0, 6.28); ctx.fill();
                    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 1.5; ctx.stroke();
                    ctx.fillStyle = a.text; ctx.font = `bold ${a.r > 20 ? 18 : 14}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText(k, x, y + 1); ctx.textBaseline = 'alphabetic';
                }

                function draw(now) {
                    const T = K.calm() ? 0 : now / 1000;
                    ctx.clearRect(0, 0, W, H);
                    const t = targets[ti];
                    const cx = W / 2, cy = H / 2 + 10;
                    const spin = built ? Math.sin(T * 1.2) * 0.15 : 0;
                    const centerK = t.center;
                    const hasCenter = have[centerK] > 0;
                    const hs = Math.min(have.H, t.need.H);
                    // ligações
                    if (hasCenter) {
                        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 7;
                        for (let i = 0; i < hs; i++) {
                            const a = t.angle[i] + spin;
                            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 70, cy + Math.sin(a) * 70); ctx.stroke();
                        }
                        atom(cx, cy, centerK);
                    }
                    for (let i = 0; i < hs; i++) {
                        const a = t.angle[i] + spin;
                        if (hasCenter) atom(cx + Math.cos(a) * 70, cy + Math.sin(a) * 70, 'H');
                        else atom(70 + i * 45, 40, 'H');
                    }
                    if (!hasCenter && hs) { ctx.fillStyle = '#94a3b8'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(`Os H precisam de um átomo central (${centerK}) para se ligar...`, 20, H - 16); }
                    if (!hasCenter && !hs) { ctx.fillStyle = '#64748b'; ctx.font = '13px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Toque nos átomos abaixo para montar a molécula', cx, cy); }
                    if (built && ti === 0) {
                        // polaridade da água
                        const k = Math.min(1, (now - builtAt) / 600);
                        ctx.globalAlpha = k;
                        ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center';
                        ctx.fillStyle = '#fca5a5'; ctx.fillText('δ−', cx, cy - 40);
                        ctx.fillStyle = '#93c5fd';
                        t.angle.forEach(a0 => { const a = a0 + spin; ctx.fillText('δ+', cx + Math.cos(a) * 108, cy + Math.sin(a) * 108); });
                        ctx.globalAlpha = 1;
                    }
                    if (built) {
                        ctx.fillStyle = '#6ee7b7'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center';
                        ctx.fillText(`✓ ${t.name}: ${t.f}`, cx, 26);
                    }
                }
                const loop = (now) => { if (!cv.isConnected) return; draw(now); requestAnimationFrame(loop); };
                requestAnimationFrame(loop);

                st.querySelectorAll('[data-atom]').forEach(b => b.addEventListener('click', () => {
                    if (built) return;
                    const k = b.getAttribute('data-atom');
                    const t = targets[ti];
                    if (!t.need[k]) {
                        fb.innerHTML = K.feedbackBox('warn', `${ATOMS[k].name} (${k}) não faz parte de ${t.f}.`, `Olhe a receita: ${t.f} só tem ${Object.keys(t.need).map(x => ATOMS[x].name.toLowerCase()).join(' e ')}.`);
                        return;
                    }
                    if (have[k] >= t.need[k]) {
                        fb.innerHTML = K.feedbackBox('warn', `Já tem ${ATOMS[k].name.toLowerCase()} suficiente!`, `A receita pede ${t.need[k]} átomo(s) de ${k}. Agora falta outro tipo de átomo.`);
                        return;
                    }
                    have[k]++;
                    fb.innerHTML = '';
                    paintTarget();
                    if (Object.keys(t.need).every(x => have[x] === t.need[x])) moleculeDone();
                }));
                st.querySelector('[data-bio="undo"]').addEventListener('click', () => {
                    if (built) return;
                    have = { H: 0, O: 0, C: 0, N: 0 };
                    fb.innerHTML = '';
                    paintTarget();
                });

                const facts = st.querySelector('[data-bio="facts"]');
                function moleculeDone() {
                    built = true; builtAt = performance.now();
                    if (ti === 0) {
                        facts.innerHTML = `
                            <div class="bio-pop p-2 rounded-lg bg-sky-950/40 border border-sky-500/40">💧 <strong>Água</strong> (inorgânica): cerca de <strong>70% do corpo humano</strong>.</div>
                            <div class="bio-pop p-2 rounded-lg bg-sky-950/40 border border-sky-500/40">🧲 É <strong>polar</strong> (δ− no O, δ+ nos H), por isso dissolve muitas substâncias: o <strong>"solvente universal"</strong>.</div>
                            <div class="bio-pop p-2 rounded-lg bg-sky-950/40 border border-sky-500/40">🌡️ Ajuda a <strong>controlar a temperatura</strong> (suor) e <strong>transporta</strong> substâncias (sangue).</div>`;
                        fb.innerHTML = K.feedbackBox('ok', 'Água montada! 💧', 'Leia as fichas ao lado. Quando quiser, vamos para uma molécula com <strong>carbono</strong>.') +
                            `<div class="flex justify-center pt-2"><button type="button" data-bio="nextMol" class="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06101e] text-xs font-extrabold flex items-center gap-2 cursor-pointer">Próxima molécula <i class="fa-solid fa-arrow-right"></i></button></div>`;
                        fb.querySelector('[data-bio="nextMol"]').addEventListener('click', () => {
                            ti = 1; built = false; have = { H: 0, O: 0, C: 0, N: 0 };
                            fb.innerHTML = '';
                            paintTarget();
                            ui.step(1);
                            ui.setHint('CH₄ quer dizer: <strong>1 átomo de C</strong> (carbono) e <strong>4 átomos de H</strong> (hidrogênio). O carbono faz 4 ligações!');
                        });
                    } else {
                        facts.insertAdjacentHTML('beforeend', `
                            <div class="bio-pop p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/40">⚫ O <strong>carbono</strong> faz <strong>4 ligações</strong> e consegue formar longas <strong>cadeias</strong>. Por isso ele é a base de todas as <strong>moléculas orgânicas</strong>!</div>`);
                        fb.innerHTML = K.feedbackBox('ok', 'Metano montado! ⚫', 'Glicose, gorduras, proteínas e DNA são como "versões gigantes" disso: muitos carbonos ligados a hidrogênio, oxigênio, nitrogênio...');
                        startSort();
                    }
                }

                function startSort() {
                    ui.step(2);
                    ui.setHint('<strong>Carboidratos</strong> = energia rápida (açúcares, amido). <strong>Lipídios</strong> = gorduras e óleos (reserva). <strong>Proteínas</strong> = construção e enzimas. <strong>Ácidos nucleicos</strong> = DNA e RNA. <strong>Sais minerais</strong> = cálcio, ferro, sódio...');
                    const el = st.querySelector('[data-bio="sort"]');
                    K.sortGame(el, {
                        title: 'Cozinha das moléculas: qual é o grupo?',
                        bins: [
                            { id: 'agua', label: 'Água', icon: '💧', sub: 'inorgânica' },
                            { id: 'sais', label: 'Sais minerais', icon: '🧂', sub: 'inorgânica' },
                            { id: 'carb', label: 'Carboidratos', icon: '🍚', sub: 'orgânica • energia' },
                            { id: 'lip', label: 'Lipídios', icon: '🧈', sub: 'orgânica • reserva' },
                            { id: 'prot', label: 'Proteínas', icon: '🥚', sub: 'orgânica • construção' },
                            { id: 'nuc', label: 'Ácidos nucleicos', icon: '🧬', sub: 'orgânica • informação' }
                        ],
                        items: [
                            { t: 'Glicose: o "combustível" rápido das células', icon: '🍬', bin: 'carb', why: 'A glicose é um carboidrato simples (açúcar), usado na respiração celular para liberar energia.' },
                            { t: 'Amido do arroz, do pão e da batata', icon: '🥔', bin: 'carb', why: 'O amido é um carboidrato formado por muitas glicoses unidas: a reserva de energia das plantas.' },
                            { t: 'Óleo e gordura: reserva de energia e isolante térmico', icon: '🫒', bin: 'lip', why: 'Óleos e gorduras são lipídios. Eles também formam as membranas das células.' },
                            { t: 'Enzimas que aceleram a digestão', icon: '⚙️', bin: 'prot', why: 'Quase todas as enzimas são proteínas: aceleram reações químicas no corpo.', hint: 'Enzimas são formadas por aminoácidos (lembra da Fase 6?).' },
                            { t: 'Queratina das unhas e do cabelo', icon: '💅', bin: 'prot', why: 'A queratina é uma proteína de estrutura, que dá resistência.' },
                            { t: 'DNA: guarda as informações hereditárias', icon: '🧬', bin: 'nuc', why: 'O DNA (e o RNA) são ácidos nucleicos: guardam e transmitem as instruções da célula.' },
                            { t: 'Cálcio dos ossos e dos dentes', icon: '🦴', bin: 'sais', why: 'O cálcio é um sal mineral: não tem cadeia de carbono e deixa os ossos firmes.' },
                            { t: 'Ferro que ajuda o sangue a levar oxigênio', icon: '🩸', bin: 'sais', why: 'O ferro é um sal mineral que faz parte da hemoglobina. A falta dele causa anemia.', hint: 'Ferro é um mineral, como o cálcio.' },
                            { t: 'Suor que refresca o corpo', icon: '💦', bin: 'agua', why: 'O suor é principalmente água: ao evaporar, ele resfria a pele.' }
                        ],
                        successText: 'Lembre: água e sais minerais = inorgânicas. Carboidratos, lipídios, proteínas, ácidos nucleicos e vitaminas = orgânicas.',
                        onDone: () => ui.quiz({
                            question: 'O que as moléculas ORGÂNICAS (carboidratos, lipídios, proteínas e ácidos nucleicos) têm em comum?',
                            options: [
                                { t: 'São formadas por cadeias de carbono (C) ligado principalmente a hidrogênio (H).', ok: true, why: 'Isso mesmo! O carbono, com suas 4 ligações, forma o "esqueleto" das moléculas orgânicas. Já a água e os sais minerais são <strong>inorgânicos</strong>, porque não têm essas cadeias de carbono.' },
                                { t: 'Todas servem só para dar energia rápida.', ok: false, why: 'Só os carboidratos são a fonte de energia rápida. Proteínas constroem o corpo, lipídios guardam energia e ácidos nucleicos guardam informação.' },
                                { t: 'São produzidas apenas pelas plantas.', ok: false, why: 'Todos os seres vivos produzem moléculas orgânicas: o seu corpo fabrica proteínas e DNA o tempo todo!' },
                                { t: 'Não contêm nenhum átomo de hidrogênio.', ok: false, why: 'Pelo contrário: hidrogênio é um dos átomos mais comuns nas moléculas orgânicas, como você viu no metano (CH₄).' }
                            ],
                            success: 'Você completou as 10 fases de Biologia! 🏆'
                        })
                    });
                    ui.scrollTo(el);
                }
            }
        }
    ],
    '2em': [],
    '3em': []
};

// =========================================================================
// GATILHO AUTOMÁTICO DE RENDERIZAÇÃO DAS FASES DE BIOLOGIA
// (mesmo padrão da Física: observa o modal e desenha a fase pelo título)
// As palavras-chave foram escolhidas para não colidir com os títulos de Física.
// =========================================================================
(function autoAttachBiologyPhase() {
    const BIO_KEYWORDS = [
        ['Método Científico'],
        ['Hipóteses e Teorias', 'Teste Justo'],
        ['Big Bang', 'Origem do Universo'],
        ['Terra Primitiva'],
        ['Biogênese', 'Redi'],
        ['Miller', 'Origem da Vida'],
        ['Primeiros Seres Vivos'],
        ['Diversificação', 'Seleção Natural'],
        ['Níveis de Organização'],
        ['Bioquímica', 'Cozinha das Moléculas']
    ];

    const observer = new MutationObserver(() => {
        const gameModal = document.getElementById('gameSimModal');
        const playground = document.getElementById('gamePlayground');
        if (!gameModal || gameModal.classList.contains('hidden') || !playground) return;

        const phaseTitle = document.getElementById('gameModalTitle')?.textContent || '';
        const i = BIO_KEYWORDS.findIndex(keys => keys.some(k => phaseTitle.includes(k)));
        if (i < 0) return;
        if (playground.querySelector(`[data-bio-phase="${i + 1}"]`)) return; // já está desenhada
        window.phasesDatabase['biologia']['1em'][i].render('gamePlayground');
    });

    const start = () => observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();

// =========================================================================
// APOIO (só é definido se o app principal ainda não tiver essas funções)
// =========================================================================
(function biologyPhaseSupport() {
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
        setTimeout(() => toast.classList.add('translate-y-20', 'opacity-0'), 3500);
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
            showPreviewToast('Fase de Biologia finalizada com sucesso!');
        };
    }
})();
