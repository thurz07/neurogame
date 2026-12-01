// QUÍMICA
window.phasesDatabase = window.phasesDatabase || {};
// ============================================================
// KIT DE MINIGAMES (usado nas fases 6 e 7 de Química)
// Princípios: uma tarefa por vez • sem cronômetro • sem perder pontos
// • erro gentil + dica sempre disponível • layout sempre no mesmo lugar
// ============================================================
window.ChemKit = (function () {
    const CSS = `
    .ck-shell{background:#0b192e;border:1px solid rgba(56,189,248,.35);color:#e2e8f0;font-family:system-ui,sans-serif;border-radius:16px;padding:14px;max-width:820px;margin:0 auto;display:flex;flex-direction:column;gap:10px;user-select:none}
    .ck-shell *{scrollbar-width:none;box-sizing:border-box}
    .ck-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;background:#06101e;border:1px solid rgba(8,145,178,.4);border-radius:12px;padding:8px 12px}
    .ck-pill{font-size:10px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;background:rgba(6,182,212,.18);color:#67e8f9;border:1px solid rgba(34,211,238,.4);border-radius:6px;padding:2px 8px}
    .ck-top h2{font-size:15px;font-weight:700;color:#fff;margin:2px 0 0}
    .ck-dots{display:flex;gap:6px}
    .ck-dot{width:14px;height:14px;border-radius:50%;background:#1e293b;border:2px solid #334155}
    .ck-dot.on{border-color:#38bdf8;background:#0e7490}
    .ck-dot.done{border-color:#34d399;background:#10b981}
    .ck-task b{font-size:15px;color:#7dd3fc}
    .ck-task p{font-size:14px;color:#cbd5e1;margin:3px 0 0;line-height:1.4}
    .ck-stage{background:#081526;border:1.5px solid rgba(56,189,248,.35);border-radius:12px;padding:12px;min-height:270px;display:flex;flex-direction:column;align-items:center;gap:10px}
    .ck-count{font-size:12px;color:#94a3b8;align-self:flex-start}
    .ck-card{background:#112b4a;border:2px solid rgba(56,189,248,.45);border-radius:14px;padding:12px 22px;text-align:center;min-width:200px}
    .ck-card.good{border-color:#34d399;background:#064e3b}
    .ck-big{font-size:26px;font-weight:800;color:#fff;margin-bottom:4px}
    .ck-chip{display:inline-block;font-size:12px;font-weight:700;border-radius:8px;padding:2px 8px;margin:2px}
    .ck-m{background:rgba(168,85,247,.22);color:#e9d5ff;border:1px solid #c084fc}
    .ck-a{background:rgba(52,211,153,.2);color:#a7f3d0;border:1px solid #34d399}
    .ck-n{background:rgba(148,163,184,.18);color:#e2e8f0;border:1px solid #94a3b8}
    .ck-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;width:100%}
    .ck-opt{min-height:52px;background:#0f2a47;color:#e0f2fe;border:2px solid rgba(148,163,184,.4);border-radius:12px;font-size:14px;font-weight:700;cursor:pointer;padding:6px 8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;transition:border-color .15s}
    .ck-opt small{font-size:11px;font-weight:500;color:#94a3b8}
    .ck-opt:hover:not(:disabled){border-color:#38bdf8}
    .ck-opt:focus-visible,.ck-btn:focus-visible{outline:3px solid #fde047;outline-offset:2px}
    .ck-opt.dim{opacity:.45}
    .ck-opt.ok{background:#064e3b;border-color:#34d399}
    .ck-opt:disabled{cursor:default}
    .ck-fb{min-height:44px;background:#06101e;border:1px solid #1e3a5f;border-radius:10px;padding:9px 12px;font-size:14px;line-height:1.4;color:#cbd5e1}
    .ck-fb.ok{color:#a7f3d0;border-color:#10b981}
    .ck-fb.soft{color:#fde68a;border-color:#a16207}
    .ck-bar{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
    .ck-btn{min-height:44px;border-radius:12px;font-weight:800;font-size:14px;padding:8px 18px;cursor:pointer;border:2px solid transparent}
    .ck-ghost{background:#0f2a47;color:#fde68a;border-color:#a16207}
    .ck-go{background:#34d399;color:#06101e}
    .ck-go:disabled{opacity:.35;cursor:not-allowed}
    .ck-svg{width:100%;max-width:420px;height:auto;background:#040c18;border-radius:10px;border:1px solid #1e3a5f}
    .ck-slots{display:flex;flex-direction:column;gap:6px;width:100%}
    .ck-slot{display:flex;gap:10px;align-items:center;background:#0b2036;border:2px dashed #334155;border-radius:10px;padding:8px 12px;font-size:14px;min-height:44px}
    .ck-slot.filled{border:2px solid #34d399;background:#064e3b}
    .ck-slot span{width:26px;height:26px;border-radius:50%;background:#1e293b;display:flex;align-items:center;justify-content:center;font-weight:800;color:#7dd3fc;flex-shrink:0}
    .ck-sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}
    .ck-sum div{background:#0f2a47;border:1px solid #1e3a5f;border-radius:12px;padding:10px;font-size:13px;line-height:1.4}
    .ck-sum b{display:block;color:#67e8f9;margin-bottom:3px;font-size:14px}
    @media (prefers-reduced-motion: reduce){.ck-shell *{transition:none!important;animation:none!important}}
    `;

    function run(container, cfg) {
        const M = cfg.missions;
        let idx = 0, hintText = '';
        container.innerHTML = `<style>${CSS}</style>
        <div id="${cfg.rootId}" class="ck-shell">
            <div class="ck-top">
                <div><span class="ck-pill">${cfg.badge}</span><h2>${cfg.heading}</h2></div>
                <div class="ck-dots" aria-hidden="true"></div>
            </div>
            <div class="ck-task"><b id="ckMt"></b><p id="ckMi"></p></div>
            <div class="ck-stage"></div>
            <div class="ck-fb" aria-live="polite"></div>
            <div class="ck-bar">
                <button type="button" class="ck-btn ck-ghost" id="ckHint">💡 Dica</button>
                <button type="button" class="ck-btn ck-go" id="ckNext" disabled>Próxima missão ➔</button>
            </div>
        </div>`;
        const root = container.querySelector('#' + cfg.rootId);
        const q = s => root.querySelector(s);
        const stage = q('.ck-stage'), fb = q('.ck-fb'), nextBtn = q('#ckNext'), dots = q('.ck-dots');

        const api = {
            ok(t)   { fb.className = 'ck-fb ok';   fb.innerHTML = '✅ ' + t; },
            soft(t) { fb.className = 'ck-fb soft'; fb.innerHTML = '🔎 ' + t; },
            info(t) { fb.className = 'ck-fb';      fb.innerHTML = t; },
            complete() { nextBtn.disabled = false; }
        };

        function load() {
            const m = M[idx];
            dots.innerHTML = M.map((_, i) => `<span class="ck-dot ${i < idx ? 'done' : i === idx ? 'on' : ''}"></span>`).join('');
            stage.innerHTML = '';
            nextBtn.disabled = true;
            nextBtn.textContent = idx === M.length - 1 ? 'Ver resumo ➔' : 'Próxima missão ➔';
            q('#ckMt').textContent = `Missão ${idx + 1} de ${M.length}: ${m.title}`;
            q('#ckMi').textContent = m.instr;
            hintText = m.hint || '';
            api.info('Sem pressa: não há tempo limite e errar não tira pontos. Use a 💡 Dica quando quiser.');
            m.start(stage, api);
        }

        q('#ckHint').onclick = () => { if (hintText) api.info('💡 ' + hintText); };
        nextBtn.onclick = () => { if (idx < M.length - 1) { idx++; load(); } else summary(); };

        function summary() {
            root.innerHTML = `
                <div class="ck-top"><div><span class="ck-pill">TUDO CERTO!</span><h2>Você concluiu todas as missões 🎉</h2></div></div>
                <div class="ck-sum">${cfg.summary.map(s => `<div><b>${s.t}</b>${s.d}</div>`).join('')}</div>
                <div class="ck-bar">
                    <button type="button" class="ck-btn ck-ghost" id="ckAgain">↺ Jogar de novo</button>
                    <button type="button" class="ck-btn ck-go" id="ckFinish">Concluir Fase ➔</button>
                </div>`;
            root.querySelector('#ckAgain').onclick = () => run(container, cfg);
            const fin = root.querySelector('#ckFinish');
            fin.onclick = () => { fin.disabled = true; fin.textContent = 'Fase Concluída ✓'; cfg.onFinish(); };
        }
        load();
    }

    // Missão: classificar cada item em uma caixa (toque no item → toque na caixa)
    function sortMission(c) {
        return { title: c.title, instr: c.instr, hint: c.hint, start(stage, api) {
            let i = 0;
            const draw = () => {
                const it = c.items[i];
                stage.innerHTML = `
                    <div class="ck-count">Item ${i + 1} de ${c.items.length}</div>
                    <div class="ck-card" id="ckCard"><div class="ck-big">${it.label}</div><div>${it.sub || ''}</div></div>
                    <div class="ck-opts">${c.bins.map(b => `<button type="button" class="ck-opt" data-b="${b.id}">${b.emoji || ''} ${b.label}<small>${b.sub || ''}</small></button>`).join('')}</div>
                    <div id="ckSlot"></div>`;
                stage.querySelectorAll('.ck-opt').forEach(btn => btn.onclick = () => {
                    if (btn.dataset.b === it.answer) {
                        stage.querySelector('#ckCard').classList.add('good');
                        stage.querySelectorAll('.ck-opt').forEach(b => b.disabled = true);
                        btn.classList.add('ok');
                        api.ok(it.explain);
                        if (i < c.items.length - 1) {
                            const nb = document.createElement('button');
                            nb.type = 'button'; nb.className = 'ck-btn ck-go'; nb.textContent = 'Próximo item ➔';
                            nb.onclick = () => { i++; draw(); api.info('Muito bem! Escolha a caixa do próximo item.'); };
                            stage.querySelector('#ckSlot').appendChild(nb);
                        } else { api.complete(); }
                    } else {
                        btn.classList.add('dim');
                        api.soft('Ainda não. Tudo bem, tente outra caixa. ' + (it.hint || ''));
                    }
                });
            };
            draw();
        }};
    }

    // Missão: tocar nos cartões na ordem certa
    function orderMission(c) {
        return { title: c.title, instr: c.instr, hint: c.hint, start(stage, api) {
            let next = 0;
            const order = c.shuffle || c.items.map((_, k) => k).reverse();
            stage.innerHTML = `<div class="ck-slots">${c.items.map((_, k) => `<div class="ck-slot" data-s="${k}"><span>${k + 1}</span><em style="color:#64748b">vazio</em></div>`).join('')}</div>
                <div class="ck-opts" id="ckPool">${order.map(k => `<button type="button" class="ck-opt" data-k="${k}">${c.items[k].label}</button>`).join('')}</div>`;
            stage.querySelectorAll('#ckPool .ck-opt').forEach(btn => btn.onclick = () => {
                const k = +btn.dataset.k, it = c.items[k];
                if (k === next) {
                    const slot = stage.querySelector(`.ck-slot[data-s="${k}"]`);
                    slot.classList.add('filled');
                    slot.innerHTML = `<span>${k + 1}</span><div><b>${it.label}</b><div style="font-size:12px;color:#a7f3d0">${it.detail || ''}</div></div>`;
                    btn.remove(); next++;
                    api.ok(it.explain);
                    if (next === c.items.length) api.complete();
                } else {
                    api.soft(c.wrong || 'Essa ainda não é a vez. Pense: o que precisa acontecer antes?');
                }
            });
        }};
    }

    // Missão: perguntas de múltipla escolha, uma por vez
    function quizMission(c) {
        return { title: c.title, instr: c.instr, hint: c.hint, start(stage, api) {
            let i = 0;
            const draw = () => {
                const q = c.questions[i];
                stage.innerHTML = `
                    <div class="ck-count">Pergunta ${i + 1} de ${c.questions.length}</div>
                    <div class="ck-card"><div class="ck-big" style="font-size:19px;line-height:1.35">${q.q}</div></div>
                    <div class="ck-opts">${q.opts.map((o, k) => `<button type="button" class="ck-opt" data-k="${k}">${o}</button>`).join('')}</div>
                    <div id="ckSlot"></div>`;
                stage.querySelectorAll('.ck-opt').forEach(btn => btn.onclick = () => {
                    if (+btn.dataset.k === q.answer) {
                        stage.querySelector('.ck-card').classList.add('good');
                        stage.querySelectorAll('.ck-opt').forEach(b => b.disabled = true);
                        btn.classList.add('ok');
                        api.ok(q.explain);
                        if (i < c.questions.length - 1) {
                            const nb = document.createElement('button');
                            nb.type = 'button'; nb.className = 'ck-btn ck-go'; nb.textContent = 'Próxima pergunta ➔';
                            nb.onclick = () => { i++; draw(); api.info('Escolha a resposta que você acha certa.'); };
                            stage.querySelector('#ckSlot').appendChild(nb);
                        } else { api.complete(); }
                    } else {
                        btn.classList.add('dim');
                        api.soft('Ainda não. Tudo bem, tente outra resposta. Se quiser, use a 💡 Dica.');
                    }
                });
            };
            draw();
        }};
    }


    return { run, sortMission, orderMission, quizMission };
})();


window.phasesDatabase['quimica'] = {
    '1em': [
        // FASE 1: GUARDA-ROUPA NO QUARTO E BANCADA DO LABORATÓRIO
        {
            phase: 1,
            title: 'Caminho do Cientista: Guarda-Roupa e Bancada',
            desc: 'Guie o personagem pelo quarto até o guarda-roupa, escolha o jaleco, a máscara e as luvas e conheça as vidrarias do laboratório.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;

                let scene = 'walk_closet';
                let playerX = 48;
                let hasCoat = false;
                let hasMask = false;
                let hasGloves = false;
                let inspectedGlass = new Set();
                let walkTimer = null;

                const SVG_ART = {
                    jersey: `<svg viewBox="0 0 96 96" class="w-20 h-20 mx-auto" fill="none">
                        <defs>
                            <clipPath id="jerseyClip">
                                <path d="M26 20L38 15L48 23L58 15L70 20L84 34L73 45L65 37V78H31V37L23 45L12 34L26 20Z"/>
                            </clipPath>
                        </defs>
                        <g clip-path="url(#jerseyClip)">
                            <rect x="10" y="14" width="76" height="66" fill="#1d4ed8"/>
                            <rect x="33" y="14" width="10" height="66" fill="#dc2626"/>
                            <rect x="53" y="14" width="10" height="66" fill="#dc2626"/>
                            <path d="M12 34L26 20L31 37L23 45Z" fill="#dc2626"/>
                            <path d="M84 34L70 20L65 37L73 45Z" fill="#dc2626"/>
                        </g>
                        <path d="M26 20L38 15L48 23L58 15L70 20L84 34L73 45L65 37V78H31V37L23 45L12 34L26 20Z" stroke="#f8fafc" stroke-width="2.4" stroke-linejoin="round"/>
                        <path d="M38 15L48 24L58 15" stroke="#ef4444" stroke-width="2.5" stroke-linejoin="round"/>
                        <path d="M53 33H62V41C62 45 57.5 47.5 57.5 47.5C57.5 47.5 53 45 53 41V33Z" fill="#ffffff" stroke="#1e3a8a" stroke-width="1.5"/>
                        <path d="M54.5 34.5H60.5V40.5C60.5 43.2 57.5 45 57.5 45C57.5 45 54.5 43.2 54.5 40.5V34.5Z" fill="#dc2626"/>
                        <text x="41" y="61" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="900" font-family="sans-serif">10</text>
                    </svg>`,

                    suit: `<svg viewBox="0 0 96 96" class="w-20 h-20 mx-auto" fill="none">
                        <path d="M26 20L40 15L48 31L56 15L70 20L82 35L72 45L65 36V78H31V36L24 45L14 35L26 20Z" fill="#1e293b" stroke="#64748b" stroke-width="2.4" stroke-linejoin="round"/>
                        <polygon points="40,15 56,15 48,54" fill="#f8fafc"/>
                        <polygon points="48,25 44.5,31 48,52 51.5,31" fill="#b91c1c"/>
                        <polygon points="45.5,22 50.5,22 49.5,26 46.5,26" fill="#991b1b"/>
                        <path d="M40 15L48 36L39 56M56 15L48 36L57 56" stroke="#475569" stroke-width="2.2" stroke-linejoin="round"/>
                        <polygon points="55,44 62,44 60,41 56,41" fill="#dc2626"/>
                        <circle cx="48" cy="60" r="1.8" fill="#cbd5e1"/>
                        <circle cx="48" cy="68" r="1.8" fill="#cbd5e1"/>
                    </svg>`,

                    labCoat: `<svg viewBox="0 0 96 96" class="w-20 h-20 mx-auto" fill="none">
                        <path d="M26 20L40 15L48 28L56 15L70 20L83 35L73 45L65 36V80H52V52H44V80H31V36L23 45L13 35L26 20Z" fill="#f8fafc" stroke="#38bdf8" stroke-width="2.5" stroke-linejoin="round"/>
                        <path d="M40 15L48 32L56 15" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" stroke-linejoin="round"/>
                        <rect x="54" y="54" width="9" height="10" rx="2" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
                        <line x1="56" y1="53" x2="56" y2="57" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/>
                        <line x1="59" y1="53" x2="59" y2="57" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>
                    </svg>`,

                    mask: `<svg viewBox="0 0 96 96" class="w-16 h-16 shrink-0" fill="none">
                        <path d="M22 35C22 30 26 27 32 27H64C70 27 74 30 74 35V51C74 59 64 65 48 65C32 65 22 59 22 51V35Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2.4"/>
                        <path d="M22 36L11 31M22 51L11 55M74 36L85 31M74 51L85 55" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>
                        <path d="M34 42H62M36 51H60" stroke="#0c4a6e" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
                    </svg>`,

                    gloves: `<svg viewBox="0 0 96 96" class="w-16 h-16 shrink-0" fill="none">
                        <path d="M28 54V26a4 4 0 0 1 8 0v18M36 46V21a4 4 0 0 1 8 0v23M44 46V23a4 4 0 0 1 8 0v21M52 48V29a4 4 0 0 1 8 0v24c0 14-8 23-21 23h-4c-10 0-16-6-16-17v-9a4 4 0 0 1 8 0v7" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                        <rect x="25" y="69" width="38" height="8" rx="3" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/>
                    </svg>`,

                    beaker: `<svg viewBox="0 0 88 88" class="w-16 h-16 mx-auto" fill="none">
                        <path d="M29.5 47H58.5V65C58.5 67.5 56.5 69.5 54 69.5H34C31.5 69.5 29.5 67.5 29.5 65V47Z" fill="rgba(56,189,248,0.48)"/>
                        <path d="M24 20H64M28 20V65C28 68.5 30.5 71 34 71H54C57.5 71 60 68.5 60 65V20" stroke="#e0f2fe" stroke-width="2.8" stroke-linecap="round"/>
                        <path d="M49 31H58M51 39H58M49 55H58" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round"/>
                    </svg>`,

                    cylinder: `<svg viewBox="0 0 88 88" class="w-16 h-16 mx-auto" fill="none">
                        <rect x="36.5" y="42" width="15" height="26.5" fill="rgba(52,211,153,0.5)"/>
                        <path d="M30 18H58M35 18V70M53 18V70M27 70H61" stroke="#e0f2fe" stroke-width="2.8" stroke-linecap="round"/>
                        <path d="M46 27H52M47 35H52M46 53H52" stroke="#a7f3d0" stroke-width="2.2" stroke-linecap="round"/>
                    </svg>`,

                    erlenmeyer: `<svg viewBox="0 0 88 88" class="w-16 h-16 mx-auto" fill="none">
                        <path d="M31.5 46H56.5L67 64.5C68.2 66.8 66.6 69.8 64 69.8H24C21.4 69.8 19.8 66.8 21 64.5L31.5 46Z" fill="rgba(251,191,36,0.48)"/>
                        <path d="M37 18H51M38.5 18V34L19 65C17.2 68 19.3 71.5 22.8 71.5H65.2C68.7 71.5 70.8 68 69 65L49.5 34V18" stroke="#e0f2fe" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                        <circle cx="44" cy="57" r="2.5" fill="#fef08a"/><circle cx="37" cy="62" r="2" fill="#fef08a"/><circle cx="51" cy="61" r="2" fill="#fef08a"/>
                    </svg>`
                };

                const glasswareInfo = {
                    beaker: {
                        title: 'Béquer',
                        svg: SVG_ART.beaker,
                        use: 'Serve para misturar soluções, dissolver substâncias, aquecer líquidos e fazer transferências rápidas. As marcações dele são aproximadas.'
                    },
                    cylinder: {
                        title: 'Proveta',
                        svg: SVG_ART.cylinder,
                        use: 'Serve para medir volumes de líquidos com mais precisão do que o béquer, graças ao formato estreito e à escala graduada.'
                    },
                    erlenmeyer: {
                        title: 'Erlenmeyer',
                        svg: SVG_ART.erlenmeyer,
                        use: 'Tem base larga e gargalo estreito: facilita agitar líquidos sem derramar e é muito usado em aquecimentos e titulações.'
                    }
                };

                container.innerHTML = `
                    <style>
                        #chem-phase1-root, #chem-phase1-root * {
                            scrollbar-width: none !important;
                            -ms-overflow-style: none !important;
                        }
                        #chem-phase1-root::-webkit-scrollbar,
                        #chem-phase1-root *::-webkit-scrollbar {
                            display: none !important;
                            width: 0 !important;
                            height: 0 !important;
                        }
                        @keyframes nlBobWalk {
                            0%, 100% { transform: translateY(0px); }
                            50% { transform: translateY(-4px); }
                        }
                        @keyframes nlLegFront {
                            0%, 100% { transform: rotate(20deg); }
                            50% { transform: rotate(-20deg); }
                        }
                        @keyframes nlLegBack {
                            0%, 100% { transform: rotate(-20deg); }
                            50% { transform: rotate(20deg); }
                        }
                        @keyframes nlArmSwing {
                            0%, 100% { transform: rotate(-14deg); }
                            50% { transform: rotate(14deg); }
                        }
                        .nl-walking .nl-body-bob {
                            animation: nlBobWalk 0.45s linear infinite;
                        }
                        .nl-walking .nl-leg-l {
                            transform-origin: 54px 124px;
                            animation: nlLegFront 0.45s linear infinite;
                        }
                        .nl-walking .nl-leg-r {
                            transform-origin: 68px 124px;
                            animation: nlLegBack 0.45s linear infinite;
                        }
                        .nl-walking .nl-arm-l {
                            transform-origin: 36px 82px;
                            animation: nlArmSwing 0.45s linear infinite;
                        }
                        .nl-walking .nl-arm-r {
                            transform-origin: 86px 82px;
                            animation: nlArmSwing 0.45s linear infinite reverse;
                        }

                        .p1-shell {
                            background: linear-gradient(180deg, #1b283b 0%, #111b29 100%);
                            border: 1px solid rgba(217, 155, 82, 0.38);
                            box-shadow: 0 12px 32px rgba(4, 10, 20, 0.65);
                        }
                        .p1-bedroom-wall {
                            background: radial-gradient(circle at 25% 22%, #2c3e58 0%, #1b293d 62%, #121c2b 100%);
                        }
                        .p1-lab-wall {
                            background: radial-gradient(circle at 30% 20%, #153e4d 0%, #0f2938 65%, #091a26 100%);
                        }
                        .p1-wood-floor {
                            background: linear-gradient(180deg, #85532c 0%, #5e381b 100%);
                            border-top: 3px solid #c28554;
                        }
                        .p1-lab-floor {
                            background: linear-gradient(180deg, #334155 0%, #1e293b 100%);
                            border-top: 3px solid #38bdf8;
                        }
                        .p1-choice-card {
                            background: rgba(15, 25, 40, 0.9);
                            border: 1.5px solid rgba(148, 163, 184, 0.3);
                            transition: all 0.18s ease;
                        }
                        .p1-choice-card:hover {
                            border-color: #fbbf24;
                            transform: translateY(-2px);
                            box-shadow: 0 6px 14px rgba(0, 0, 0, 0.35);
                        }
                    </style>

                    <div id="chem-phase1-root" class="p1-shell p-3 sm:p-4 max-w-4xl mx-auto rounded-2xl text-slate-100 flex flex-col gap-3 select-none font-sans overflow-hidden">
                        <div class="flex flex-wrap items-center justify-between gap-2 bg-[#0d1522]/90 px-4 py-2.5 rounded-xl border border-amber-500/25">
                            <div>
                                <span id="nlStepPill" class="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/40">
                                    QUARTO • PASSO 1
                                </span>
                                <h2 id="nlStepTitle" class="text-sm sm:text-base font-bold text-amber-50 mt-0.5">
                                    Leve o personagem pelo quarto até o guarda-roupa
                                </h2>
                            </div>
                            <div id="nlGearBadges" class="flex items-center gap-1.5 text-xs font-semibold">
                                <span id="badgeCoat" class="px-2.5 py-1 rounded-lg bg-[#162234] border border-slate-600/80 text-slate-300">Jaleco</span>
                                <span id="badgeMask" class="px-2.5 py-1 rounded-lg bg-[#162234] border border-slate-600/80 text-slate-300">Máscara</span>
                                <span id="badgeGloves" class="px-2.5 py-1 rounded-lg bg-[#162234] border border-slate-600/80 text-slate-300">Luvas</span>
                            </div>
                        </div>

                        <div id="nlStageBox" class="p1-bedroom-wall relative h-[200px] sm:h-[220px] rounded-xl overflow-hidden border-2 border-amber-700/45">
                            <div class="absolute top-0 inset-x-12 flex justify-between pointer-events-none opacity-70">
                                <div class="w-24 h-1.5 rounded-b-full bg-amber-200 shadow-[0_4px_18px_rgba(253,230,138,0.65)]"></div>
                                <div class="w-24 h-1.5 rounded-b-full bg-amber-200 shadow-[0_4px_18px_rgba(253,230,138,0.65)]"></div>
                            </div>

                            <div id="nlBedroomDecor" class="absolute inset-0 pointer-events-none">
                                <div class="absolute left-6 top-6 hidden sm:block">
                                    <svg viewBox="0 0 84 74" class="w-20 h-18" fill="none">
                                        <rect x="4" y="4" width="76" height="66" rx="5" fill="#38bdf8" stroke="#9a6434" stroke-width="4.5"/>
                                        <circle cx="62" cy="20" r="7" fill="#fde047"/>
                                        <path d="M14 48C18 42 26 42 30 46C34 41 44 42 46 48H14Z" fill="#f8fafc" opacity="0.9"/>
                                        <line x1="42" y1="4" x2="42" y2="70" stroke="#9a6434" stroke-width="3.5"/>
                                        <line x1="4" y1="37" x2="80" y2="37" stroke="#9a6434" stroke-width="3.5"/>
                                    </svg>
                                </div>
                                <div class="absolute left-32 top-8 hidden md:block opacity-90">
                                    <svg viewBox="0 0 56 44" class="w-14 h-11" fill="none">
                                        <rect x="3" y="3" width="50" height="38" rx="4" fill="#1e293b" stroke="#b87c4c" stroke-width="3"/>
                                        <circle cx="28" cy="22" r="9" stroke="#38bdf8" stroke-width="2"/>
                                        <circle cx="28" cy="22" r="3" fill="#fbbf24"/>
                                    </svg>
                                </div>
                            </div>

                            <div id="nlFloorBar" class="p1-wood-floor absolute inset-x-0 bottom-0 h-8"></div>

                            <div id="nlClosetProp" class="absolute right-6 bottom-8 flex flex-col items-center">
                                <span class="px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/40 text-[10px] font-bold tracking-wider text-amber-200 mb-1 uppercase">
                                    Guarda-Roupa
                                </span>
                                <svg viewBox="0 0 116 122" class="w-24 h-28" fill="none">
                                    <rect x="10" y="6" width="96" height="106" rx="8" fill="#7c4722" stroke="#d99b52" stroke-width="2.8"/>
                                    <rect x="16" y="13" width="38" height="92" rx="4" fill="#92552b" stroke="#b87c4c" stroke-width="1.6"/>
                                    <rect x="62" y="13" width="38" height="92" rx="4" fill="#92552b" stroke="#b87c4c" stroke-width="1.6"/>
                                    <circle cx="49" cy="58" r="3" fill="#fde047"/>
                                    <circle cx="67" cy="58" r="3" fill="#fde047"/>
                                    <line x1="18" y1="112" x2="26" y2="119" stroke="#5c3317" stroke-width="3.5" stroke-linecap="round"/>
                                    <line x1="98" y1="112" x2="90" y2="119" stroke="#5c3317" stroke-width="3.5" stroke-linecap="round"/>
                                </svg>
                            </div>

                            <div id="nlBenchProp" class="hidden absolute right-6 bottom-8 flex-col items-center">
                                <span class="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-400/40 text-[10px] font-bold tracking-wider text-cyan-200 mb-1 uppercase">
                                    Bancada do Laboratório
                                </span>
                                <svg viewBox="0 0 164 96" class="w-36 h-24" fill="none">
                                    <path d="M26 24H42L44 46H24L26 24Z" fill="rgba(56,189,248,0.45)" stroke="#e0f2fe" stroke-width="2"/>
                                    <rect x="64" y="18" width="12" height="28" rx="2" fill="rgba(52,211,153,0.45)" stroke="#e0f2fe" stroke-width="2"/>
                                    <path d="M104 20H114L126 46H92L104 20Z" fill="rgba(251,191,36,0.45)" stroke="#e0f2fe" stroke-width="2"/>
                                    <rect x="8" y="46" width="148" height="12" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="2.4"/>
                                    <rect x="18" y="58" width="12" height="36" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
                                    <rect x="134" y="58" width="12" height="36" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
                                    <line x1="30" y1="76" x2="134" y2="76" stroke="#38bdf8" stroke-width="2.5"/>
                                </svg>
                            </div>

                            <div id="nlCharacterWrapper" class="absolute bottom-5 left-0 z-10" style="transform: translateX(48px);">
                                <svg id="nlCharacterSvg" viewBox="0 0 122 162" class="w-24 h-36 overflow-visible" fill="none">
                                    <g class="nl-body-bob">
                                        <ellipse cx="61" cy="154" rx="24" ry="5" fill="#1e120a" opacity="0.55"/>

                                        <g class="nl-leg-l">
                                            <rect x="46" y="122" width="10" height="24" rx="4" fill="#cbd5e1"/>
                                            <path d="M40 144C40 140 45 138 51 138C57 138 61 140 61 144V150H40V144Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
                                            <line x1="43" y1="146" x2="57" y2="146" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round"/>
                                        </g>
                                        <g class="nl-leg-r">
                                            <rect x="66" y="122" width="10" height="24" rx="4" fill="#cbd5e1"/>
                                            <path d="M61 144C61 140 65 138 71 138C77 138 82 140 82 144V150H61V144Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
                                            <line x1="64" y1="146" x2="78" y2="146" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round"/>
                                        </g>

                                        <g class="nl-arm-l">
                                            <path id="nlSleeveLeft" d="M41 75L23 105L30 109L47 83Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round"/>
                                            <circle id="nlHandLeft" cx="24" cy="110" r="6" fill="#e6a87c" stroke="#c5855b" stroke-width="1.3"/>
                                            <g id="nlGloveLeft" class="hidden">
                                                <path d="M20 112V104a2.2 2.2 0 0 1 4.4 0v5M24.4 109V103a2.2 2.2 0 0 1 4.4 0v6M28.8 110V105a2.2 2.2 0 0 1 4.4 0v7c0 4.5-3 7.5-7.5 7.5h-1.5c-3.5 0-5.5-2-5.5-5.5v-3a2.2 2.2 0 0 1 4.4 0v2" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            </g>
                                        </g>

                                        <g class="nl-arm-r">
                                            <path id="nlSleeveRight" d="M81 75L99 105L92 109L75 83Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round"/>
                                            <circle id="nlHandRight" cx="98" cy="110" r="6" fill="#e6a87c" stroke="#c5855b" stroke-width="1.3"/>
                                            <g id="nlGloveRight" class="hidden">
                                                <path d="M90 112V105a2.2 2.2 0 0 1 4.4 0v5M94.4 109V103a2.2 2.2 0 0 1 4.4 0v6M98.8 110V104a2.2 2.2 0 0 1 4.4 0v7c0 3.5-2 5.5-5.5 5.5h-1.5c-4.5 0-7.5-3-7.5-7.5v-2a2.2 2.2 0 0 1 4.4 0v3" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            </g>
                                        </g>

                                        <path id="nlTorso" d="M41 72L52 68L61 78L70 68L81 72L85 125H37L41 72Z" fill="#0284c7" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>

                                        <g id="nlGradCapLogo">
                                            <polygon points="61,85 49,90 61,95 73,90" fill="#f8fafc" stroke="#06101e" stroke-width="1.3" stroke-linejoin="round"/>
                                            <path d="M54 92.5V97.5C54 99.2 57.1 100.5 61 100.5C64.9 100.5 68 99.2 68 97.5V92.5" fill="#e0f2fe" stroke="#06101e" stroke-width="1.3"/>
                                            <path d="M72 90.5V97" stroke="#facc15" stroke-width="1.6" stroke-linecap="round"/>
                                        </g>

                                        <path id="nlCoatLapels" d="M52 68L61 88L70 68" class="hidden" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
                                        <rect id="nlCoatPocket" x="65" y="96" width="11" height="12" rx="2.5" class="hidden" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>

                                        <circle cx="61" cy="44" r="21" fill="#e6a87c" stroke="#38bdf8" stroke-width="1.6"/>
                                        <path d="M40 41C41 24 51 19 63 20C76 21 82 29 82 40C74 34 52 34 40 41Z" fill="#22d3ee"/>
                                        <path d="M47 38C49 36 52 36 54 38M68 38C70 36 73 36 75 38" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
                                        <circle cx="51" cy="43" r="2.3" fill="#0f172a"/>
                                        <circle cx="71" cy="43" r="2.3" fill="#0f172a"/>

                                        <g id="nlMaskOnChar" class="hidden">
                                            <path d="M43 45H79V55C79 59 71 62 61 62C51 62 43 59 43 55V45Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5"/>
                                            <path d="M43 47L38 45M43 55L38 57M79 47L84 45M79 55L84 57" stroke="#f8fafc" stroke-width="1.8" stroke-linecap="round"/>
                                        </g>
                                    </g>
                                </svg>
                            </div>
                        </div>

                        <div id="nlMessageBox" class="bg-[#111c2d] border border-amber-500/35 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-100 leading-snug">
                            Use os botões abaixo ou as setas para caminhar pelo quarto até o <b class="text-amber-300">Guarda-Roupa</b>.
                        </div>

                        <div id="nlInteractiveArea" class="flex flex-col gap-2.5"></div>

                        <div id="nlMoveControls" class="grid grid-cols-3 gap-2">
                            <button id="nlBtnLeft" type="button" class="py-2 rounded-xl bg-[#0d1522] hover:bg-amber-950/50 border border-amber-700/50 text-amber-200 font-bold text-xs cursor-pointer transition-all">
                                ◀ Esquerda
                            </button>
                            <button id="nlBtnGoTarget" type="button" class="py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/60 text-amber-200 font-bold text-xs cursor-pointer transition-all">
                                Caminhar até o Destino
                            </button>
                            <button id="nlBtnRight" type="button" class="py-2 rounded-xl bg-[#0d1522] hover:bg-amber-950/50 border border-amber-700/50 text-amber-200 font-bold text-xs cursor-pointer transition-all">
                                Direita ▶
                            </button>
                        </div>
                    </div>
                `;

                const stageBox = container.querySelector('#nlStageBox');
                const bedroomDecor = container.querySelector('#nlBedroomDecor');
                const floorBar = container.querySelector('#nlFloorBar');
                const charWrapper = container.querySelector('#nlCharacterWrapper');
                const closetProp = container.querySelector('#nlClosetProp');
                const benchProp = container.querySelector('#nlBenchProp');
                const stepPill = container.querySelector('#nlStepPill');
                const stepTitle = container.querySelector('#nlStepTitle');
                const msgBox = container.querySelector('#nlMessageBox');
                const interArea = container.querySelector('#nlInteractiveArea');
                const moveControls = container.querySelector('#nlMoveControls');

                function applyOutfitOnCharacter() {
                    const torso = container.querySelector('#nlTorso');
                    const gradLogo = container.querySelector('#nlGradCapLogo');
                    const lapels = container.querySelector('#nlCoatLapels');
                    const pocket = container.querySelector('#nlCoatPocket');
                    const sleeveL = container.querySelector('#nlSleeveLeft');
                    const sleeveR = container.querySelector('#nlSleeveRight');
                    const handL = container.querySelector('#nlHandLeft');
                    const handR = container.querySelector('#nlHandRight');
                    const gloveL = container.querySelector('#nlGloveLeft');
                    const gloveR = container.querySelector('#nlGloveRight');
                    const maskEl = container.querySelector('#nlMaskOnChar');

                    if (hasCoat) {
                        torso.setAttribute('fill', '#f8fafc');
                        torso.setAttribute('stroke', '#38bdf8');
                        gradLogo.classList.add('hidden');
                        lapels.classList.remove('hidden');
                        pocket.classList.remove('hidden');
                        sleeveL.setAttribute('fill', '#f8fafc');
                        sleeveL.setAttribute('stroke', '#38bdf8');
                        sleeveR.setAttribute('fill', '#f8fafc');
                        sleeveR.setAttribute('stroke', '#38bdf8');
                    } else {
                        torso.setAttribute('fill', '#0284c7');
                        torso.setAttribute('stroke', '#38bdf8');
                        gradLogo.classList.remove('hidden');
                        lapels.classList.add('hidden');
                        pocket.classList.add('hidden');
                        sleeveL.setAttribute('fill', '#0284c7');
                        sleeveL.setAttribute('stroke', '#38bdf8');
                        sleeveR.setAttribute('fill', '#0284c7');
                        sleeveR.setAttribute('stroke', '#38bdf8');
                    }

                    if (hasGloves) {
                        handL.classList.add('hidden');
                        handR.classList.add('hidden');
                        gloveL.classList.remove('hidden');
                        gloveR.classList.remove('hidden');
                    } else {
                        handL.classList.remove('hidden');
                        handR.classList.remove('hidden');
                        gloveL.classList.add('hidden');
                        gloveR.classList.add('hidden');
                    }

                    if (hasMask) {
                        maskEl.classList.remove('hidden');
                    } else {
                        maskEl.classList.add('hidden');
                    }
                }

                function updateGearBadges() {
                    const bCoat = container.querySelector('#badgeCoat');
                    const bMask = container.querySelector('#badgeMask');
                    const bGloves = container.querySelector('#badgeGloves');

                    if (hasCoat) {
                        bCoat.className = 'px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-400 text-emerald-300 font-bold';
                        bCoat.textContent = '✓ Jaleco';
                    }
                    if (hasMask) {
                        bMask.className = 'px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-400 text-emerald-300 font-bold';
                        bMask.textContent = '✓ Máscara';
                    }
                    if (hasGloves) {
                        bGloves.className = 'px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-400 text-emerald-300 font-bold';
                        bGloves.textContent = '✓ Luvas';
                    }
                }

                function setCharacterPos(x, walking) {
                    const clampedX = Math.max(20, Math.min(430, x));
                    playerX = clampedX;
                    charWrapper.style.transform = `translateX(${playerX}px)`;
                    if (walking) {
                        charWrapper.classList.add('nl-walking');
                    } else {
                        charWrapper.classList.remove('nl-walking');
                    }
                }

                function syncPropsVisibility() {
                    if (scene === 'walk_bench' || scene === 'lab_bench') {
                        stageBox.classList.remove('p1-bedroom-wall', 'border-amber-700/45');
                        stageBox.classList.add('p1-lab-wall', 'border-cyan-500/45');
                        floorBar.classList.remove('p1-wood-floor');
                        floorBar.classList.add('p1-lab-floor');
                        bedroomDecor.classList.add('hidden');
                        closetProp.classList.add('hidden');
                        benchProp.classList.remove('hidden');
                        benchProp.classList.add('flex');
                    } else {
                        stageBox.classList.remove('p1-lab-wall', 'border-cyan-500/45');
                        stageBox.classList.add('p1-bedroom-wall', 'border-amber-700/45');
                        floorBar.classList.remove('p1-lab-floor');
                        floorBar.classList.add('p1-wood-floor');
                        bedroomDecor.classList.remove('hidden');
                        closetProp.classList.remove('hidden');
                        benchProp.classList.add('hidden');
                        benchProp.classList.remove('flex');
                    }
                }

                function checkArrival() {
                    if (scene === 'walk_closet' && playerX >= 415) {
                        setCharacterPos(415, false);
                        scene = 'closet_coat';
                        moveControls.classList.add('hidden');
                        renderClosetOptions();
                    } else if (scene === 'walk_bench' && playerX >= 400) {
                        setCharacterPos(400, false);
                        scene = 'lab_bench';
                        moveControls.classList.add('hidden');
                        renderLabBench();
                    }
                }

                function stepWalk(dx) {
                    if (scene !== 'walk_closet' && scene !== 'walk_bench') return;
                    const maxX = scene === 'walk_closet' ? 415 : 400;
                    setCharacterPos(Math.min(maxX, playerX + dx), true);
                    clearTimeout(walkTimer);
                    walkTimer = setTimeout(() => charWrapper.classList.remove('nl-walking'), 240);
                    checkArrival();
                }

                function walkToTarget() {
                    if (scene !== 'walk_closet' && scene !== 'walk_bench') return;
                    const targetX = scene === 'walk_closet' ? 415 : 400;
                    clearInterval(walkTimer);
                    charWrapper.classList.add('nl-walking');
                    walkTimer = setInterval(() => {
                        if (playerX < targetX) {
                            setCharacterPos(Math.min(targetX, playerX + 16), true);
                        } else {
                            clearInterval(walkTimer);
                            charWrapper.classList.remove('nl-walking');
                            checkArrival();
                        }
                    }, 35);
                }

                function renderClosetOptions() {
                    stepPill.textContent = 'GUARDA-ROUPA • ESCOLHA DO JALECO';
                    stepTitle.textContent = 'Qual roupa você deve vestir para entrar no laboratório?';
                    msgBox.textContent = 'Abra o guarda-roupa e clique na roupa adequada para a aula prática.';

                    interArea.innerHTML = `
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <button type="button" data-cloth="jersey" class="p1-choice-card p-3 rounded-xl flex flex-col items-center gap-1.5 cursor-pointer">
                                ${SVG_ART.jersey}
                                <span class="text-xs font-bold text-sky-200">Camisa de Time</span>
                                <span class="text-[10px] text-rose-300 font-semibold">Azul & Vermelha</span>
                            </button>
                            <button type="button" data-cloth="suit" class="p1-choice-card p-3 rounded-xl flex flex-col items-center gap-1.5 cursor-pointer">
                                ${SVG_ART.suit}
                                <span class="text-xs font-bold text-slate-200">Paletó Social</span>
                                <span class="text-[10px] text-amber-300 font-semibold">Traje Formal</span>
                            </button>
                            <button type="button" data-cloth="labCoat" class="p1-choice-card p-3 rounded-xl flex flex-col items-center gap-1.5 cursor-pointer">
                                ${SVG_ART.labCoat}
                                <span class="text-xs font-bold text-cyan-200">Jaleco</span>
                                <span class="text-[10px] text-emerald-300 font-semibold">Equipamento de Lab</span>
                            </button>
                        </div>
                    `;

                    interArea.querySelectorAll('[data-cloth]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const choice = btn.getAttribute('data-cloth');
                            interArea.querySelectorAll('[data-cloth]').forEach(b => {
                                b.classList.remove('border-2', 'border-amber-400', 'bg-amber-950/35');
                            });

                            btn.classList.add('border-2', 'border-amber-400', 'bg-amber-950/35');

                            if (choice === 'jersey') {
                                msgBox.innerHTML = '<span class="text-amber-300 font-semibold">Bela camisa tricolor do Afogados, mas hoje não é dia de jogo no Vianão! Escolha a roupa de proteção do laboratório.</span>';
                            } else if (choice === 'suit') {
                                msgBox.innerHTML = '<span class="text-amber-300 font-semibold">Um paletó azul-marinho com gravata deixa o visual elegante, mas não protege contra respingos químicos. Escolha outra roupa!</span>';
                            } else {
                                hasCoat = true;
                                updateGearBadges();
                                applyOutfitOnCharacter();
                                msgBox.innerHTML = `
                                    <div class="text-emerald-300 font-bold">✓ Jaleco equipado! Por que ele é importante?</div>
                                    <p class="text-slate-100 text-xs sm:text-sm mt-0.5">O jaleco protege sua roupa e sua pele contra respingos de substâncias e mantém a segurança no laboratório.</p>
                                `;
                                interArea.innerHTML = `
                                    <button id="btnToMask" type="button" class="self-end px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#101926] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                        Pegar Máscara ➔
                                    </button>
                                `;
                                interArea.querySelector('#btnToMask').addEventListener('click', renderMaskStep);
                            }
                        });
                    });
                }

                function renderMaskStep() {
                    scene = 'epi_mask';
                    setCharacterPos(250, false);
                    stepPill.textContent = 'GUARDA-ROUPA • MÁSCARA DE PROTEÇÃO';
                    stepTitle.textContent = 'Clique na máscara para equipar';
                    msgBox.textContent = 'A máscara ajuda a reduzir a inalação de poeiras e vapores leves.';

                    interArea.innerHTML = `
                        <button id="btnEquipMask" type="button" class="p1-choice-card p-3.5 rounded-xl flex items-center justify-center gap-4 cursor-pointer">
                            ${SVG_ART.mask}
                            <div class="text-left">
                                <div class="text-sm font-bold text-sky-200">Máscara de Proteção</div>
                                <div class="text-xs text-slate-300">Clique para vestir no personagem</div>
                            </div>
                        </button>
                    `;

                    interArea.querySelector('#btnEquipMask').addEventListener('click', () => {
                        hasMask = true;
                        updateGearBadges();
                        applyOutfitOnCharacter();
                        msgBox.innerHTML = '<span class="text-emerald-300 font-bold">✓ Máscara equipada!</span> Ela protege as vias respiratórias durante o trabalho na bancada.';
                        interArea.innerHTML = `
                            <button id="btnToGloves" type="button" class="self-end px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#101926] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                Pegar Luvas ➔
                            </button>
                        `;
                        interArea.querySelector('#btnToGloves').addEventListener('click', renderGlovesStep);
                    });
                }

                function renderGlovesStep() {
                    scene = 'epi_gloves';
                    setCharacterPos(250, false);
                    stepPill.textContent = 'GUARDA-ROUPA • LUVAS DE PROTEÇÃO';
                    stepTitle.textContent = 'Clique nas luvas para equipar';
                    msgBox.textContent = 'As luvas protegem as mãos ao manusear frascos e reagentes.';

                    interArea.innerHTML = `
                        <button id="btnEquipGloves" type="button" class="p1-choice-card p-3.5 rounded-xl flex items-center justify-center gap-4 cursor-pointer">
                            ${SVG_ART.gloves}
                            <div class="text-left">
                                <div class="text-sm font-bold text-sky-200">Luvas de Laboratório</div>
                                <div class="text-xs text-slate-300">Clique para vestir nas mãos do personagem</div>
                            </div>
                        </button>
                    `;

                    interArea.querySelector('#btnEquipGloves').addEventListener('click', () => {
                        hasGloves = true;
                        updateGearBadges();
                        applyOutfitOnCharacter();
                        msgBox.innerHTML = '<span class="text-emerald-300 font-bold">✓ Luvas equipadas!</span> Agora leve o personagem até a bancada do laboratório.';
                        interArea.innerHTML = `
                            <button id="btnWalkToBench" type="button" class="self-end px-5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                Ir para o Laboratório ➔
                            </button>
                        `;
                        interArea.querySelector('#btnWalkToBench').addEventListener('click', () => {
                            scene = 'walk_bench';
                            syncPropsVisibility();
                            setCharacterPos(48, false);
                            stepPill.textContent = 'LABORATÓRIO • CAMINHO ATÉ A BANCADA';
                            stepTitle.textContent = 'Leve o personagem até a bancada do laboratório';
                            msgBox.textContent = 'Você entrou no laboratório! Caminhe até a bancada para conhecer as 3 vidrarias.';
                            interArea.innerHTML = '';
                            moveControls.classList.remove('hidden');
                        });
                    });
                }

                function renderLabBench() {
                    stepPill.textContent = 'LABORATÓRIO • VIDRARIAS';
                    stepTitle.textContent = 'Clique nas 3 vidrarias para ver para que cada uma serve';
                    msgBox.innerHTML = `Toque em cada vidraria abaixo: <strong id="glassProgress" class="text-cyan-300">(${inspectedGlass.size}/3 vistas)</strong>`;

                    interArea.innerHTML = `
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <button type="button" data-glass="beaker" class="p1-choice-card p-3 rounded-xl flex flex-col items-center gap-1 cursor-pointer">
                                ${SVG_ART.beaker}
                                <span class="text-xs font-bold text-sky-300">Béquer</span>
                            </button>
                            <button type="button" data-glass="cylinder" class="p1-choice-card p-3 rounded-xl flex flex-col items-center gap-1 cursor-pointer">
                                ${SVG_ART.cylinder}
                                <span class="text-xs font-bold text-emerald-300">Proveta</span>
                            </button>
                            <button type="button" data-glass="erlenmeyer" class="p1-choice-card p-3 rounded-xl flex flex-col items-center gap-1 cursor-pointer">
                                ${SVG_ART.erlenmeyer}
                                <span class="text-xs font-bold text-amber-300">Erlenmeyer</span>
                            </button>
                        </div>

                        <div id="glassDetailCard" class="hidden p-3.5 rounded-xl bg-[#0e2233] border border-cyan-400/50 items-center gap-3"></div>

                        <div id="finishActionsRow" class="hidden flex-wrap items-center justify-between gap-2 pt-1">
                            <button id="btnReplayPhase1" type="button" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-bold text-xs cursor-pointer transition-all">
                                Jogar Novamente
                            </button>
                            <button id="btnCompletePhase1" type="button" class="px-5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                Concluir Fase ➔
                            </button>
                        </div>
                    `;

                    const detailCard = interArea.querySelector('#glassDetailCard');
                    const finishRow = interArea.querySelector('#finishActionsRow');

                    interArea.querySelectorAll('[data-glass]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const key = btn.getAttribute('data-glass');
                            const info = glasswareInfo[key];
                            inspectedGlass.add(key);

                            interArea.querySelectorAll('[data-glass]').forEach(b => {
                                b.classList.remove('border-cyan-400', 'bg-cyan-950/40');
                            });
                            btn.classList.add('border-cyan-400', 'bg-cyan-950/40');

                            detailCard.classList.remove('hidden');
                            detailCard.classList.add('flex');
                            detailCard.innerHTML = `
                                <div class="shrink-0">${info.svg}</div>
                                <div>
                                    <div class="text-sm font-bold text-cyan-300">${info.title}</div>
                                    <p class="text-xs sm:text-sm text-slate-100 mt-0.5">${info.use}</p>
                                </div>
                            `;

                            const progEl = msgBox.querySelector('#glassProgress');
                            if (progEl) progEl.textContent = `(${inspectedGlass.size}/3 vistas)`;

                            if (inspectedGlass.size === 3) {
                                finishRow.classList.remove('hidden');
                                finishRow.classList.add('flex');
                            }
                        });
                    });

                    finishRow.querySelector('#btnReplayPhase1').addEventListener('click', () => {
                        scene = 'walk_closet';
                        hasCoat = false;
                        hasMask = false;
                        hasGloves = false;
                        inspectedGlass.clear();
                        container.querySelector('#badgeCoat').className = 'px-2.5 py-1 rounded-lg bg-[#162234] border border-slate-600/80 text-slate-300';
                        container.querySelector('#badgeCoat').textContent = 'Jaleco';
                        container.querySelector('#badgeMask').className = 'px-2.5 py-1 rounded-lg bg-[#162234] border border-slate-600/80 text-slate-300';
                        container.querySelector('#badgeMask').textContent = 'Máscara';
                        container.querySelector('#badgeGloves').className = 'px-2.5 py-1 rounded-lg bg-[#162234] border border-slate-600/80 text-slate-300';
                        container.querySelector('#badgeGloves').textContent = 'Luvas';
                        applyOutfitOnCharacter();
                        syncPropsVisibility();
                        setCharacterPos(48, false);
                        stepPill.textContent = 'QUARTO • PASSO 1';
                        stepTitle.textContent = 'Leve o personagem pelo quarto até o guarda-roupa';
                        msgBox.innerHTML = 'Use os botões abaixo ou as setas para caminhar pelo quarto até o <b class="text-amber-300">Guarda-Roupa</b>.';
                        interArea.innerHTML = '';
                        moveControls.classList.remove('hidden');
                    });

                    finishRow.querySelector('#btnCompletePhase1').addEventListener('click', () => {
                        msgBox.innerHTML = '<span class="text-emerald-300 font-bold">✓ Fase 1 concluída!</span> Você vestiu o jaleco, a máscara e as luvas e conheceu as 3 vidrarias.';
                        finishRow.querySelector('#btnCompletePhase1').disabled = true;
                        finishRow.querySelector('#btnCompletePhase1').classList.add('opacity-60');
                        if (typeof window.completeCurrentPhase === 'function') {
                            window.completeCurrentPhase(1);
                        }
                    });
                }

                container.querySelector('#nlBtnLeft').addEventListener('click', () => stepWalk(-32));
                container.querySelector('#nlBtnRight').addEventListener('click', () => stepWalk(32));
                container.querySelector('#nlBtnGoTarget').addEventListener('click', walkToTarget);

                const keyHandler = (e) => {
                    if (!document.body.contains(charWrapper)) {
                        window.removeEventListener('keydown', keyHandler);
                        clearInterval(walkTimer);
                        return;
                    }
                    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') stepWalk(-32);
                    if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') stepWalk(32);
                };
                window.addEventListener('keydown', keyHandler);

                applyOutfitOnCharacter();
                syncPropsVisibility();
                setCharacterPos(playerX, false);
            }
        },

        // FASE 2: REATOR DE PARTÍCULAS
        {
            phase: 2,
            title: 'Reator de Partículas: Ação Térmica',
            desc: 'Pilote o coletor magnético, controle a energia térmica das moléculas em tempo real e neutralize fenômenos físicos e químicos.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;

                let stage = 1;
                let score = 0;
                let shield = 100;
                let animFrameId = null;
                let lastTime = 0;

                let isStageBriefing = true;
                let isPaused = false;

                const STAGE_BRIEFINGS = {
                    1: {
                        pill: 'ESTÁGIO 1 DE 3 • COLETOR DE MATÉRIA',
                        title: 'Chuva de Amostras: Matéria, Corpo e Objeto',
                        objective: 'Mova o coletor na parte inferior e capture apenas os itens da categoria solicitada no topo da tela (3 acertos por categoria).',
                        concepts: [
                            '<strong>Matéria:</strong> Tudo que tem massa e ocupa lugar no espaço (ex: Madeira Bruta, Água).',
                            '<strong>Corpo:</strong> Porção limitada da matéria (ex: Tora Cortada, Barra de Ferro).',
                            '<strong>Objeto:</strong> Corpo fabricado com utilidade específica (ex: Cadeira, Martelo).'
                        ],
                        controlsTip: 'Controles: Setas ◀ / ▶, A / D ou arraste na tela.'
                    },
                    2: {
                        pill: 'ESTÁGIO 2 DE 3 • CÂMARA TERMODINÂMICA',
                        title: 'Estados Físicos e Energia Térmica',
                        objective: 'Segure os botões de AQUECER ou RESFRIAR para levar as moléculas até a faixa de temperatura pedida e estabilizar a barra verde.',
                        concepts: [
                            '<strong>Sólido (≤ 0 °C):</strong> Baixa energia; partículas muito juntas e vibrando no lugar.',
                            '<strong>Líquido (1 °C a 99 °C):</strong> Energia intermediária; partículas deslizando entre si.',
                            '<strong>Gasoso (≥ 100 °C):</strong> Alta energia; partículas agitadas e afastadas.'
                        ],
                        controlsTip: 'Controles: Segure 🔥 Aquecer (W / ▲) ou ❄️ Resfriar (S / ▼).'
                    },
                    3: {
                        pill: 'ESTÁGIO 3 DE 3 • CANHÃO AUTOMÁTICO',
                        title: 'Transformações Físicas vs. Químicas',
                        objective: 'O canhão já atira sozinho! Você só precisa mover para mirar e apertar ESPAÇO (ou o botão central) para trocar a cor do raio.',
                        concepts: [
                            '<strong>⚡ Raio Azul (Física):</strong> Muda apenas forma ou estado físico, mantendo a mesma substância (ex: Gelo derretendo, Lata amassada).',
                            '<strong>🔥 Raio Laranja (Química):</strong> Transforma a matéria e cria novas substâncias (ex: Papel queimando, Prego enferrujando).'
                        ],
                        controlsTip: 'Super fácil: Mova (◀ / ▶ ou arraste) + 1 botão para alternar o raio!'
                    }
                };

                const keys = { left: false, right: false, heat: false, cool: false };

                const targetsStage1 = ['MATERIA', 'CORPO', 'OBJETO'];
                let s1TargetIdx = 0;
                let s1StageHits = 0;
                const s1RequiredHits = 3;
                let playerX = 320;
                const playerW = 88;
                const playerH = 18;
                let fallingItems = [];
                let spawnTimer = 0;
                let particles = [];

                const ITEM_POOL = [
                    { label: 'Madeira Bruta', type: 'MATERIA', color: '#38bdf8' },
                    { label: 'Água Pura', type: 'MATERIA', color: '#38bdf8' },
                    { label: 'Ferro Mineral', type: 'MATERIA', color: '#38bdf8' },
                    { label: 'Tora Cortada', type: 'CORPO', color: '#fbbf24' },
                    { label: 'Barra de Ferro', type: 'CORPO', color: '#fbbf24' },
                    { label: 'Bloco de Gelo', type: 'CORPO', color: '#fbbf24' },
                    { label: 'Cadeira', type: 'OBJETO', color: '#34d399' },
                    { label: 'Martelo', type: 'OBJETO', color: '#34d399' },
                    { label: 'Copo de Vidro', type: 'OBJETO', color: '#34d399' }
                ];

                let temperature = -20;
                let s2GoalIdx = 0;
                let s2HoldTimer = 0;
                const S2_GOALS = [
                    {
                        name: 'FUSÃO (Sólido → Líquido)',
                        hint: 'Segure 🔥 AQUECER para elevar a temperatura entre 15 °C e 75 °C!',
                        minT: 15,
                        maxT: 75,
                        holdNeeded: 2.2
                    },
                    {
                        name: 'VAPORIZAÇÃO (Líquido → Gasoso)',
                        hint: 'Segure 🔥 AQUECER até ultrapassar 102 °C e agitar as moléculas!',
                        minT: 102,
                        maxT: 130,
                        holdNeeded: 2.2
                    },
                    {
                        name: 'SOLIDIFICAÇÃO (Líquido → Sólido)',
                        hint: 'Segure ❄️ RESFRIAR para retirar energia até ficar abaixo de -5 °C!',
                        minT: -30,
                        maxT: -5,
                        holdNeeded: 2.2
                    }
                ];
                let molecules = [];

                let s3Hits = 0;
                const s3TargetHits = 6;
                let currentBeamMode = 'FISICA';
                let autoFireTimer = 0;
                let hazards = [];
                let lasers = [];
                let hazardTimer = 0;

                const PHENOMENA_POOL = [
                    { label: 'Gelo Derretendo', kind: 'FISICA', color: '#22d3ee' },
                    { label: 'Lata Amassada', kind: 'FISICA', color: '#22d3ee' },
                    { label: 'Água Fervendo', kind: 'FISICA', color: '#22d3ee' },
                    { label: 'Vidro Quebrando', kind: 'FISICA', color: '#22d3ee' },
                    { label: 'Papel Queimando', kind: 'QUIMICA', color: '#fb923c' },
                    { label: 'Prego Enferrujando', kind: 'QUIMICA', color: '#fb923c' },
                    { label: 'Leite Azedando', kind: 'QUIMICA', color: '#fb923c' },
                    { label: 'Fogos Explodindo', kind: 'QUIMICA', color: '#fb923c' }
                ];

                container.innerHTML = `
                    <style>
                        #chem-phase2-arcade, #chem-phase2-arcade * {
                            scrollbar-width: none !important;
                            -ms-overflow-style: none !important;
                        }
                        #chem-phase2-arcade::-webkit-scrollbar,
                        #chem-phase2-arcade *::-webkit-scrollbar {
                            display: none !important;
                            width: 0 !important;
                            height: 0 !important;
                        }
                    </style>

                    <div id="chem-phase2-arcade" class="p-3 sm:p-4 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-2.5 border border-cyan-500/35 select-none font-sans overflow-hidden">
                        <div class="flex flex-wrap items-center justify-between gap-2 bg-[#06101e] px-3.5 py-2 rounded-xl border border-cyan-900/60">
                            <div class="flex items-center gap-2">
                                <span id="arcStageBadge" class="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                                    ESTÁGIO 1/3 • CAPTURA
                                </span>
                                <span id="arcMissionText" class="text-xs sm:text-sm font-bold text-white">
                                    Capture apenas: MATÉRIA (0/3)
                                </span>
                            </div>

                            <div class="flex items-center gap-2.5 text-xs font-mono font-bold">
                                <div class="hidden sm:flex items-center gap-1.5">
                                    <span class="text-slate-400">ESCUDO:</span>
                                    <div class="w-16 h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                                        <div id="arcShieldBar" class="h-full bg-emerald-400 transition-all duration-150" style="width: 100%"></div>
                                    </div>
                                </div>
                                <span class="text-amber-300">PTS: <span id="arcScoreVal">0</span></span>
                                <button id="btnArcPause" type="button" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-cyan-300 font-sans font-bold text-[11px] cursor-pointer transition-all">
                                    ⏸ Pausar
                                </button>
                            </div>
                        </div>

                        <div id="arcBanner" class="bg-[#06101e] border border-cyan-800/60 rounded-xl px-3.5 py-1.5 text-xs text-cyan-200 flex items-center justify-between gap-2">
                            <span id="arcBannerMsg">Prepare-se para o Estágio 1!</span>
                            <span id="arcSubCounter" class="font-mono text-[11px] text-slate-400 shrink-0">Meta: 1/3</span>
                        </div>

                        <div id="arcCanvasBox" class="relative w-full rounded-xl overflow-hidden border-2 border-cyan-500/40 bg-[#040b16]">
                            <canvas id="arcCanvas" width="640" height="285" class="w-full h-[265px] sm:h-[285px] block cursor-crosshair"></canvas>

                            <div id="arcBriefingOverlay" class="hidden absolute inset-0 bg-[#06101e]/95 backdrop-blur-sm p-3.5 sm:p-4 flex-col justify-between z-20">
                                <div>
                                    <span id="briefPill" class="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                                        ESTÁGIO 1 DE 3
                                    </span>
                                    <h3 id="briefTitle" class="text-base sm:text-lg font-bold text-white mt-1">
                                        Título do Estágio
                                    </h3>
                                    <p id="briefObjective" class="text-xs text-slate-300 mt-1 leading-snug">
                                        Objetivo do estágio.
                                    </p>
                                </div>

                                <div id="briefConceptsList" class="bg-[#0b192e] border border-cyan-800/60 rounded-xl p-2.5 text-[11px] text-slate-200 space-y-1"></div>

                                <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                                    <span id="briefControlsTip" class="text-[11px] text-cyan-300 font-medium">
                                        Controles
                                    </span>
                                    <button id="btnStartStage" type="button" class="px-5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all glow-accent">
                                        Começar Estágio ▶
                                    </button>
                                </div>
                            </div>

                            <div id="arcPauseOverlay" class="hidden absolute inset-0 bg-[#06101e]/90 backdrop-blur-sm p-4 flex-col items-center justify-center gap-3 z-20">
                                <span class="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-400/40">
                                    JOGO PAUSADO
                                </span>
                                <p class="text-xs sm:text-sm text-slate-300 text-center max-w-md">
                                    O tempo e as partículas do reator estão congelados. Clique em retomar para continuar de onde parou.
                                </p>
                                <div class="flex items-center gap-3 mt-1">
                                    <button id="btnPauseRestart" type="button" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-bold text-xs cursor-pointer transition-all">
                                        Reiniciar Fase
                                    </button>
                                    <button id="btnPauseResume" type="button" class="px-5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all glow-accent">
                                        ▶ Retomar Jogo
                                    </button>
                                </div>
                            </div>

                            <div id="arcVictoryOverlay" class="hidden absolute inset-0 bg-[#06101e]/95 backdrop-blur-sm p-4 flex-col justify-between z-20">
                                <div class="text-center">
                                    <span class="px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                                        REATOR ESTABILIZADO!
                                    </span>
                                    <h3 class="text-lg font-bold text-white mt-1">Missão Concluída • <span id="arcFinalScore" class="text-amber-300">0</span> pts</h3>
                                </div>

                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] my-1">
                                    <div class="bg-[#0b192e] p-2.5 rounded-xl border border-cyan-800/60">
                                        <div class="font-bold text-cyan-300 mb-0.5">Matéria, Corpo e Objeto</div>
                                        <p class="text-slate-300 leading-snug">Matéria tem massa e volume; Corpo é uma porção dela; Objeto é o corpo fabricado para uso.</p>
                                    </div>
                                    <div class="bg-[#0b192e] p-2.5 rounded-xl border border-cyan-800/60">
                                        <div class="font-bold text-amber-300 mb-0.5">Energia e Estados</div>
                                        <p class="text-slate-300 leading-snug">Ganhar ou perder energia térmica muda a agitação molecular e o estado físico sem mudar a substância.</p>
                                    </div>
                                    <div class="bg-[#0b192e] p-2.5 rounded-xl border border-cyan-800/60">
                                        <div class="font-bold text-emerald-300 mb-0.5">Física vs. Química</div>
                                        <p class="text-slate-300 leading-snug">Transformação física mantém a substância; transformação química cria novas substâncias.</p>
                                    </div>
                                </div>

                                <div class="flex items-center justify-between gap-2 pt-1">
                                    <button id="btnArcReplay" type="button" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-bold text-xs cursor-pointer transition-all">
                                        Jogar Novamente
                                    </button>
                                    <button id="btnArcFinish" type="button" class="px-5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all glow-accent">
                                        Concluir Fase ➔
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div id="arcControlsBar" class="grid grid-cols-2 gap-2"></div>
                    </div>
                `;

                const canvas = container.querySelector('#arcCanvas');
                const ctx = canvas.getContext('2d');
                const stageBadge = container.querySelector('#arcStageBadge');
                const missionText = container.querySelector('#arcMissionText');
                const shieldBar = container.querySelector('#arcShieldBar');
                const scoreVal = container.querySelector('#arcScoreVal');
                const bannerMsg = container.querySelector('#arcBannerMsg');
                const subCounter = container.querySelector('#arcSubCounter');
                const controlsBar = container.querySelector('#arcControlsBar');

                const briefingOverlay = container.querySelector('#arcBriefingOverlay');
                const pauseOverlay = container.querySelector('#arcPauseOverlay');
                const victoryOverlay = container.querySelector('#arcVictoryOverlay');
                const btnPause = container.querySelector('#btnArcPause');

                let isDraggingCanvas = false;
                function movePlayerToPointer(clientX) {
                    if (stage !== 1 && stage !== 3) return;
                    if (isPaused || isStageBriefing) return;
                    const rect = canvas.getBoundingClientRect();
                    const scaleX = canvas.width / rect.width;
                    const relX = (clientX - rect.left) * scaleX;
                    playerX = Math.max(playerW / 2 + 8, Math.min(canvas.width - playerW / 2 - 8, relX));
                }

                canvas.addEventListener('pointerdown', (e) => {
                    isDraggingCanvas = true;
                    movePlayerToPointer(e.clientX);
                });
                canvas.addEventListener('pointermove', (e) => {
                    if (isDraggingCanvas) movePlayerToPointer(e.clientX);
                });
                window.addEventListener('pointerup', () => {
                    isDraggingCanvas = false;
                });

                function clearKeys() {
                    keys.left = false;
                    keys.right = false;
                    keys.heat = false;
                    keys.cool = false;
                }

                function openStageBriefing(stageNum) {
                    const info = STAGE_BRIEFINGS[stageNum];
                    if (!info) return;
                    isStageBriefing = true;
                    clearKeys();

                    container.querySelector('#briefPill').textContent = info.pill;
                    container.querySelector('#briefTitle').textContent = info.title;
                    container.querySelector('#briefObjective').textContent = info.objective;
                    container.querySelector('#briefConceptsList').innerHTML = info.concepts
                        .map(c => `<div class="leading-snug">• ${c}</div>`)
                        .join('');
                    container.querySelector('#briefControlsTip').textContent = info.controlsTip;

                    briefingOverlay.classList.remove('hidden');
                    briefingOverlay.classList.add('flex');
                }

                function dismissStageBriefing() {
                    isStageBriefing = false;
                    lastTime = performance.now();
                    briefingOverlay.classList.add('hidden');
                    briefingOverlay.classList.remove('flex');
                }

                function setPaused(pausedState) {
                    if (stage === 4 || isStageBriefing) return;
                    isPaused = pausedState;
                    clearKeys();

                    if (isPaused) {
                        btnPause.textContent = '▶ Retomar';
                        pauseOverlay.classList.remove('hidden');
                        pauseOverlay.classList.add('flex');
                    } else {
                        lastTime = performance.now();
                        btnPause.textContent = '⏸ Pausar';
                        pauseOverlay.classList.add('hidden');
                        pauseOverlay.classList.remove('flex');
                    }
                }

                function spawnBurst(x, y, color) {
                    for (let i = 0; i < 12; i++) {
                        const ang = (Math.PI * 2 * i) / 12;
                        const spd = 60 + Math.random() * 110;
                        particles.push({
                            x, y,
                            vx: Math.cos(ang) * spd,
                            vy: Math.sin(ang) * spd,
                            life: 0.45,
                            color
                        });
                    }
                }

                function updateHud() {
                    scoreVal.textContent = score;
                    shieldBar.style.width = `${Math.max(0, shield)}%`;
                    shieldBar.className = `h-full transition-all duration-150 ${
                        shield > 50 ? 'bg-emerald-400' : shield > 25 ? 'bg-amber-400' : 'bg-rose-500'
                    }`;
                }

                function damageShield(amount, warnText) {
                    shield = Math.max(20, shield - amount);
                    updateHud();
                    if (warnText) {
                        bannerMsg.innerHTML = `<span class="text-rose-300 font-bold">${warnText}</span>`;
                    }
                }

                function setupStage1() {
                    stage = 1;
                    s1TargetIdx = 0;
                    s1StageHits = 0;
                    fallingItems = [];
                    spawnTimer = 0.2;
                    playerX = canvas.width / 2;

                    stageBadge.textContent = 'ESTÁGIO 1/3 • COLETOR';
                    missionText.textContent = `Capture: ${targetsStage1[s1TargetIdx]} (0/${s1RequiredHits})`;
                    subCounter.textContent = 'Categoria 1/3';
                    bannerMsg.innerHTML = 'Mova o coletor (◀ / ▶ ou A / D) e pegue apenas itens classificados como <b>MATÉRIA</b>!';

                    controlsBar.className = 'grid grid-cols-2 gap-2';
                    controlsBar.innerHTML = `
                        <button id="ctrlLeft" type="button" class="py-2.5 rounded-xl bg-[#06101e] active:bg-cyan-900/60 border border-cyan-700/60 text-cyan-300 font-extrabold text-xs cursor-pointer">
                            ◀ MOVER ESQUERDA (A)
                        </button>
                        <button id="ctrlRight" type="button" class="py-2.5 rounded-xl bg-[#06101e] active:bg-cyan-900/60 border border-cyan-700/60 text-cyan-300 font-extrabold text-xs cursor-pointer">
                            MOVER DIREITA (D) ▶
                        </button>
                    `;

                    const btnL = controlsBar.querySelector('#ctrlLeft');
                    const btnR = controlsBar.querySelector('#ctrlRight');
                    btnL.addEventListener('pointerdown', () => { keys.left = true; });
                    btnL.addEventListener('pointerup', () => { keys.left = false; });
                    btnL.addEventListener('pointerleave', () => { keys.left = false; });
                    btnR.addEventListener('pointerdown', () => { keys.right = true; });
                    btnR.addEventListener('pointerup', () => { keys.right = false; });
                    btnR.addEventListener('pointerleave', () => { keys.right = false; });

                    openStageBriefing(1);
                }

                function setupStage2() {
                    stage = 2;
                    s2GoalIdx = 0;
                    s2HoldTimer = 0;
                    temperature = -20;
                    molecules = [];
                    for (let i = 0; i < 28; i++) {
                        molecules.push({
                            x: 150 + (i % 7) * 52,
                            y: 95 + Math.floor(i / 7) * 34,
                            homeX: 150 + (i % 7) * 52,
                            homeY: 95 + Math.floor(i / 7) * 34,
                            vx: (Math.random() - 0.5) * 40,
                            vy: (Math.random() - 0.5) * 40
                        });
                    }

                    const goal = S2_GOALS[s2GoalIdx];
                    stageBadge.textContent = 'ESTÁGIO 2/3 • TERMODINÂMICA';
                    missionText.textContent = `Alvo: ${goal.name}`;
                    subCounter.textContent = 'Estado 1/3';
                    bannerMsg.innerHTML = goal.hint;

                    controlsBar.className = 'grid grid-cols-2 gap-2';
                    controlsBar.innerHTML = `
                        <button id="ctrlCool" type="button" class="py-2.5 rounded-xl bg-sky-950/70 active:bg-sky-800 border border-sky-400/60 text-sky-200 font-extrabold text-xs cursor-pointer">
                            ❄️ SEGURAR PARA RESFRIAR (-Energia)
                        </button>
                        <button id="ctrlHeat" type="button" class="py-2.5 rounded-xl bg-orange-950/70 active:bg-orange-800 border border-orange-400/60 text-orange-200 font-extrabold text-xs cursor-pointer">
                            🔥 SEGURAR PARA AQUECER (+Energia)
                        </button>
                    `;

                    const btnCool = controlsBar.querySelector('#ctrlCool');
                    const btnHeat = controlsBar.querySelector('#ctrlHeat');
                    btnCool.addEventListener('pointerdown', () => { keys.cool = true; });
                    btnCool.addEventListener('pointerup', () => { keys.cool = false; });
                    btnCool.addEventListener('pointerleave', () => { keys.cool = false; });
                    btnHeat.addEventListener('pointerdown', () => { keys.heat = true; });
                    btnHeat.addEventListener('pointerup', () => { keys.heat = false; });
                    btnHeat.addEventListener('pointerleave', () => { keys.heat = false; });

                    openStageBriefing(2);
                }

                function updateBeamToggleButton() {
                    const toggleBtn = controlsBar.querySelector('#ctrlToggleBeam');
                    if (!toggleBtn) return;
                    if (currentBeamMode === 'FISICA') {
                        toggleBtn.className = 'col-span-2 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border-2 border-cyan-400 text-cyan-200 font-extrabold text-xs cursor-pointer transition-all';
                        toggleBtn.innerHTML = '⚡ RAIO ATIVO: FÍSICA (Clique ou Espaço p/ trocar)';
                    } else {
                        toggleBtn.className = 'col-span-2 py-2.5 rounded-xl bg-orange-500/20 hover:bg-orange-500/30 border-2 border-orange-400 text-orange-200 font-extrabold text-xs cursor-pointer transition-all';
                        toggleBtn.innerHTML = '🔥 RAIO ATIVO: QUÍMICA (Clique ou Espaço p/ trocar)';
                    }
                }

                function toggleBeamMode() {
                    if (stage !== 3 || isPaused || isStageBriefing) return;
                    currentBeamMode = currentBeamMode === 'FISICA' ? 'QUIMICA' : 'FISICA';
                    updateBeamToggleButton();
                }

                function setupStage3() {
                    stage = 3;
                    s3Hits = 0;
                    currentBeamMode = 'FISICA';
                    autoFireTimer = 0.1;
                    hazards = [];
                    lasers = [];
                    hazardTimer = 0.25;
                    playerX = canvas.width / 2;

                    stageBadge.textContent = 'ESTÁGIO 3/3 • CANHÃO AUTOMÁTICO';
                    missionText.textContent = `Neutralize Fenômenos (${s3Hits}/${s3TargetHits})`;
                    subCounter.textContent = 'Defesa Final';
                    bannerMsg.innerHTML = 'O canhão atira sozinho! Mova para mirar e aperte <b>ESPAÇO</b> (ou o botão central) para trocar entre <b>FÍSICA</b> e <b>QUÍMICA</b>.';

                    controlsBar.className = 'grid grid-cols-4 gap-2';
                    controlsBar.innerHTML = `
                        <button id="ctrlS3Left" type="button" class="py-2.5 rounded-xl bg-[#06101e] active:bg-cyan-900/60 border border-slate-700 text-slate-200 font-extrabold text-xs cursor-pointer">
                            ◀ Esq
                        </button>
                        <button id="ctrlToggleBeam" type="button" class="col-span-2 py-2.5 rounded-xl bg-cyan-500/20 border-2 border-cyan-400 text-cyan-200 font-extrabold text-xs cursor-pointer">
                            ⚡ RAIO ATIVO: FÍSICA (Clique ou Espaço p/ trocar)
                        </button>
                        <button id="ctrlS3Right" type="button" class="py-2.5 rounded-xl bg-[#06101e] active:bg-cyan-900/60 border border-slate-700 text-slate-200 font-extrabold text-xs cursor-pointer">
                            Dir ▶
                        </button>
                    `;

                    const btnL = controlsBar.querySelector('#ctrlS3Left');
                    const btnR = controlsBar.querySelector('#ctrlS3Right');
                    btnL.addEventListener('pointerdown', () => { keys.left = true; });
                    btnL.addEventListener('pointerup', () => { keys.left = false; });
                    btnL.addEventListener('pointerleave', () => { keys.left = false; });
                    btnR.addEventListener('pointerdown', () => { keys.right = true; });
                    btnR.addEventListener('pointerup', () => { keys.right = false; });
                    btnR.addEventListener('pointerleave', () => { keys.right = false; });

                    controlsBar.querySelector('#ctrlToggleBeam').addEventListener('click', toggleBeamMode);
                    updateBeamToggleButton();

                    openStageBriefing(3);
                }

                function triggerVictory() {
                    stage = 4;
                    clearKeys();
                    stageBadge.textContent = 'CONCLUÍDO • 100%';
                    missionText.textContent = 'Todos os módulos estabilizados!';
                    subCounter.textContent = 'Vitória';
                    btnPause.classList.add('hidden');
                    controlsBar.classList.add('hidden');
                    container.querySelector('#arcFinalScore').textContent = score;
                    victoryOverlay.classList.remove('hidden');
                    victoryOverlay.classList.add('flex');
                }

                function restartFullPhase() {
                    score = 0;
                    shield = 100;
                    isPaused = false;
                    isStageBriefing = false;
                    clearKeys();
                    updateHud();
                    btnPause.textContent = '⏸ Pausar';
                    btnPause.classList.remove('hidden');
                    pauseOverlay.classList.add('hidden');
                    pauseOverlay.classList.remove('flex');
                    victoryOverlay.classList.add('hidden');
                    victoryOverlay.classList.remove('flex');
                    controlsBar.classList.remove('hidden');
                    setupStage1();
                }

                function drawGridBg() {
                    ctx.fillStyle = '#040b16';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.strokeStyle = 'rgba(0, 210, 255, 0.06)';
                    ctx.lineWidth = 1;
                    for (let x = 0; x < canvas.width; x += 32) {
                        ctx.beginPath();
                        ctx.moveTo(x, 0);
                        ctx.lineTo(x, canvas.height);
                        ctx.stroke();
                    }
                    for (let y = 0; y < canvas.height; y += 32) {
                        ctx.beginPath();
                        ctx.moveTo(0, y);
                        ctx.lineTo(canvas.width, y);
                        ctx.stroke();
                    }
                }

                function updateAndDrawParticles(dt) {
                    for (let i = particles.length - 1; i >= 0; i--) {
                        const p = particles[i];
                        p.x += p.vx * dt;
                        p.y += p.vy * dt;
                        p.life -= dt;
                        if (p.life <= 0) {
                            particles.splice(i, 1);
                            continue;
                        }
                        ctx.globalAlpha = Math.max(0, p.life * 2);
                        ctx.fillStyle = p.color;
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.globalAlpha = 1;
                    }
                }

                function drawPlayerPod(label, accentColor = '#00d2ff', fillColor = '#0f294a') {
                    const y = canvas.height - 26;
                    ctx.fillStyle = fillColor;
                    ctx.strokeStyle = accentColor;
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.roundRect(playerX - playerW / 2, y, playerW, playerH, 8);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#f8fafc';
                    ctx.font = 'bold 10px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(label, playerX, y + 12.5);
                }

                function tickStage1(dt) {
                    const speed = 370;
                    if (keys.left) playerX -= speed * dt;
                    if (keys.right) playerX += speed * dt;
                    playerX = Math.max(playerW / 2 + 8, Math.min(canvas.width - playerW / 2 - 8, playerX));

                    const currentTarget = targetsStage1[s1TargetIdx];
                    spawnTimer -= dt;
                    if (spawnTimer <= 0) {
                        spawnTimer = 1.05;
                        const wantTarget = Math.random() < 0.55;
                        const filtered = wantTarget
                            ? ITEM_POOL.filter(it => it.type === currentTarget)
                            : ITEM_POOL.filter(it => it.type !== currentTarget);
                        const pick = filtered[Math.floor(Math.random() * filtered.length)];
                        fallingItems.push({
                            ...pick,
                            x: 65 + Math.random() * (canvas.width - 130),
                            y: -18,
                            vy: 115 + s1TargetIdx * 18
                        });
                    }

                    const podY = canvas.height - 26;
                    for (let i = fallingItems.length - 1; i >= 0; i--) {
                        const it = fallingItems[i];
                        it.y += it.vy * dt;

                        if (
                            it.y + 13 >= podY &&
                            it.y - 13 <= podY + playerH &&
                            Math.abs(it.x - playerX) <= playerW / 2 + 34
                        ) {
                            fallingItems.splice(i, 1);
                            if (it.type === currentTarget) {
                                score += 100;
                                s1StageHits += 1;
                                updateHud();
                                spawnBurst(it.x, podY, '#34d399');
                                bannerMsg.innerHTML = `<span class="text-emerald-300 font-bold">✓ Capturado!</span> "${it.label}" é um exemplo de <b>${currentTarget}</b>.`;

                                if (s1StageHits >= s1RequiredHits) {
                                    s1TargetIdx += 1;
                                    s1StageHits = 0;
                                    fallingItems = [];
                                    if (s1TargetIdx >= targetsStage1.length) {
                                        setupStage2();
                                        return;
                                    }
                                    const nextT = targetsStage1[s1TargetIdx];
                                    subCounter.textContent = `Categoria ${s1TargetIdx + 1}/3`;
                                    bannerMsg.innerHTML = `Nova ordem do reator: capture apenas <b>${nextT}</b>!`;
                                }
                                missionText.textContent = `Capture: ${targetsStage1[s1TargetIdx]} (${s1StageHits}/${s1RequiredHits})`;
                            } else {
                                damageShield(15, `Ops! "${it.label}" é ${it.type}, e o reator pediu ${currentTarget}!`);
                                spawnBurst(it.x, podY, '#fb7185');
                            }
                            continue;
                        }

                        if (it.y > canvas.height + 24) {
                            fallingItems.splice(i, 1);
                            continue;
                        }

                        ctx.fillStyle = '#0b192e';
                        ctx.strokeStyle = '#38bdf8';
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.roundRect(it.x - 46, it.y - 13, 92, 26, 7);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#f8fafc';
                        ctx.font = 'bold 11px sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText(it.label, it.x, it.y + 4);
                    }

                    drawPlayerPod(currentTarget);
                }

                function tickStage2(dt) {
                    const rate = 42;
                    if (keys.heat) temperature = Math.min(130, temperature + rate * dt);
                    if (keys.cool) temperature = Math.max(-30, temperature - rate * dt);

                    const goal = S2_GOALS[s2GoalIdx];
                    const inTarget = temperature >= goal.minT && temperature <= goal.maxT;
                    if (inTarget) {
                        s2HoldTimer += dt;
                        if (s2HoldTimer >= goal.holdNeeded) {
                            score += 200;
                            updateHud();
                            spawnBurst(canvas.width / 2, canvas.height / 2, '#34d399');
                            s2GoalIdx += 1;
                            s2HoldTimer = 0;
                            if (s2GoalIdx >= S2_GOALS.length) {
                                setupStage3();
                                return;
                            }
                            const nextGoal = S2_GOALS[s2GoalIdx];
                            missionText.textContent = `Alvo: ${nextGoal.name}`;
                            subCounter.textContent = `Estado ${s2GoalIdx + 1}/3`;
                            bannerMsg.innerHTML = `<span class="text-emerald-300 font-bold">✓ Estabilizado!</span> Próximo: ${nextGoal.hint}`;
                        }
                    } else {
                        s2HoldTimer = Math.max(0, s2HoldTimer - dt * 0.8);
                    }

                    ctx.strokeStyle = inTarget ? '#34d399' : '#00d2ff';
                    ctx.lineWidth = 2.5;
                    ctx.strokeRect(110, 48, 420, 175);

                    const pct = (temperature + 30) / 160;
                    ctx.fillStyle = '#0f172a';
                    ctx.fillRect(42, 48, 22, 175);
                    ctx.strokeStyle = '#334155';
                    ctx.strokeRect(42, 48, 22, 175);

                    const barH = pct * 175;
                    ctx.fillStyle = temperature <= 0 ? '#38bdf8' : temperature < 100 ? '#22d3ee' : '#f97316';
                    ctx.fillRect(44, 48 + (175 - barH), 18, barH);

                    ctx.fillStyle = '#f8fafc';
                    ctx.font = 'bold 12px monospace';
                    ctx.textAlign = 'center';
                    ctx.fillText(`${Math.round(temperature)}°C`, 53, 38);

                    const stateName = temperature <= 0
                        ? 'ESTADO SÓLIDO (Baixa Energia)'
                        : temperature < 100
                            ? 'ESTADO LÍQUIDO (Energia Média)'
                            : 'ESTADO GASOSO (Alta Energia)';
                    ctx.fillStyle = temperature <= 0 ? '#38bdf8' : temperature < 100 ? '#22d3ee' : '#fb923c';
                    ctx.font = 'bold 12px sans-serif';
                    ctx.fillText(stateName, 320, 34);

                    const holdPct = Math.min(1, s2HoldTimer / goal.holdNeeded);
                    ctx.fillStyle = '#0f172a';
                    ctx.fillRect(110, 236, 420, 14);
                    ctx.fillStyle = '#34d399';
                    ctx.fillRect(110, 236, 420 * holdPct, 14);
                    ctx.fillStyle = '#e2e8f0';
                    ctx.font = 'bold 10px sans-serif';
                    ctx.fillText(
                        inTarget ? `ESTABILIZANDO... ${Math.round(holdPct * 100)}%` : 'AJUSTE A TEMPERATURA PARA A FAIXA ALVO',
                        320,
                        246.5
                    );

                    const agitation = Math.max(0.15, (temperature + 35) / 165);
                    molecules.forEach(m => {
                        if (temperature <= 0) {
                            m.x = m.homeX + (Math.random() - 0.5) * 3.2;
                            m.y = m.homeY + (Math.random() - 0.5) * 3.2;
                        } else if (temperature < 100) {
                            m.x += m.vx * dt * (1.2 + agitation * 2);
                            m.y += m.vy * dt * (1.2 + agitation * 2);
                            if (m.x < 122 || m.x > 518) m.vx *= -1;
                            if (m.y < 125 || m.y > 212) m.vy *= -1;
                            m.y = Math.max(125, Math.min(212, m.y));
                        } else {
                            m.x += m.vx * dt * 5.2;
                            m.y += m.vy * dt * 5.2;
                            if (m.x < 122 || m.x > 518) m.vx *= -1;
                            if (m.y < 60 || m.y > 212) m.vy *= -1;
                        }

                        ctx.fillStyle = temperature <= 0 ? '#38bdf8' : temperature < 100 ? '#22d3ee' : '#fb923c';
                        ctx.beginPath();
                        ctx.arc(m.x, m.y, 7, 0, Math.PI * 2);
                        ctx.fill();
                    });
                }

                function tickStage3(dt) {
                    const speed = 380;
                    if (keys.left) playerX -= speed * dt;
                    if (keys.right) playerX += speed * dt;
                    playerX = Math.max(playerW / 2 + 8, Math.min(canvas.width - playerW / 2 - 8, playerX));

                    autoFireTimer -= dt;
                    if (autoFireTimer <= 0) {
                        autoFireTimer = 0.34;
                        lasers.push({
                            x: playerX,
                            y: canvas.height - 32,
                            vy: -440,
                            kind: currentBeamMode,
                            color: currentBeamMode === 'FISICA' ? '#22d3ee' : '#fb923c'
                        });
                    }

                    hazardTimer -= dt;
                    if (hazardTimer <= 0 && hazards.length < 2) {
                        hazardTimer = 2.35;
                        const pick = PHENOMENA_POOL[Math.floor(Math.random() * PHENOMENA_POOL.length)];
                        hazards.push({
                            ...pick,
                            x: 95 + Math.random() * (canvas.width - 190),
                            y: -16,
                            vy: 48
                        });
                    }

                    for (let i = lasers.length - 1; i >= 0; i--) {
                        const l = lasers[i];
                        l.y += l.vy * dt;
                        if (l.y < -15) {
                            lasers.splice(i, 1);
                            continue;
                        }

                        ctx.fillStyle = l.color;
                        ctx.beginPath();
                        ctx.roundRect(l.x - 3, l.y - 10, 6, 18, 3);
                        ctx.fill();

                        for (let j = hazards.length - 1; j >= 0; j--) {
                            const h = hazards[j];
                            if (Math.abs(l.x - h.x) <= 58 && Math.abs(l.y - h.y) <= 18) {
                                lasers.splice(i, 1);
                                if (l.kind === h.kind) {
                                    hazards.splice(j, 1);
                                    s3Hits += 1;
                                    score += 150;
                                    updateHud();
                                    spawnBurst(h.x, h.y, '#34d399');
                                    missionText.textContent = `Neutralize Fenômenos (${s3Hits}/${s3TargetHits})`;
                                    bannerMsg.innerHTML = `<span class="text-emerald-300 font-bold">✓ Acertou!</span> "${h.label}" é transformação <b>${h.kind === 'FISICA' ? 'FÍSICA' : 'QUÍMICA'}</b>.`;
                                    if (s3Hits >= s3TargetHits) {
                                        triggerVictory();
                                        return;
                                    }
                                } else {
                                    spawnBurst(l.x, h.y + 12, '#fb7185');
                                    bannerMsg.innerHTML = `<span class="text-amber-300 font-bold">Troque o raio!</span> "${h.label}" exige raio <b>${h.kind === 'FISICA' ? 'FÍSICO (Azul)' : 'QUÍMICO (Laranja)'}</b>.`;
                                }
                                break;
                            }
                        }
                    }

                    for (let i = hazards.length - 1; i >= 0; i--) {
                        const h = hazards[i];
                        h.y += h.vy * dt;

                        if (h.y > canvas.height - 34) {
                            hazards.splice(i, 1);
                            damageShield(15, `Um fenômeno passou! Posicione o canhão embaixo dele com o raio da cor certa.`);
                            continue;
                        }

                        ctx.fillStyle = '#0b192e';
                        ctx.strokeStyle = '#94a3b8';
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.roundRect(h.x - 56, h.y - 14, 112, 28, 7);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#f8fafc';
                        ctx.font = 'bold 11px sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText(h.label, h.x, h.y + 4);
                    }

                    const isPhys = currentBeamMode === 'FISICA';
                    drawPlayerPod(
                        isPhys ? '⚡ FÍSICA' : '🔥 QUÍMICA',
                        isPhys ? '#22d3ee' : '#fb923c',
                        isPhys ? '#083344' : '#431407'
                    );
                }

                function gameLoop(timestamp) {
                    if (!document.body.contains(canvas)) {
                        cancelAnimationFrame(animFrameId);
                        return;
                    }
                    if (!lastTime) lastTime = timestamp;
                    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
                    lastTime = timestamp;

                    drawGridBg();

                    if (!isPaused && !isStageBriefing) {
                        if (stage === 1) tickStage1(dt);
                        else if (stage === 2) tickStage2(dt);
                        else if (stage === 3) tickStage3(dt);
                        updateAndDrawParticles(dt);
                    }

                    animFrameId = requestAnimationFrame(gameLoop);
                }

                const keyDownHandler = (e) => {
                    if (!document.body.contains(canvas)) {
                        window.removeEventListener('keydown', keyDownHandler);
                        window.removeEventListener('keyup', keyUpHandler);
                        return;
                    }
                    const k = e.key.toLowerCase();

                    if (isStageBriefing && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        dismissStageBriefing();
                        return;
                    }

                    if (k === 'p' || e.key === 'Escape') {
                        if (stage < 4 && !isStageBriefing) {
                            setPaused(!isPaused);
                        }
                        return;
                    }

                    if (isPaused || isStageBriefing) return;

                    if (e.key === 'ArrowLeft' || k === 'a') keys.left = true;
                    if (e.key === 'ArrowRight' || k === 'd') keys.right = true;
                    if (e.key === 'ArrowUp' || k === 'w') keys.heat = true;
                    if (e.key === 'ArrowDown' || k === 's') keys.cool = true;

                    if (stage === 3 && (e.key === ' ' || e.key === 'ArrowUp' || k === 'w' || k === 'z' || k === 'x')) {
                        e.preventDefault();
                        if (!e.repeat) toggleBeamMode();
                    }
                };

                const keyUpHandler = (e) => {
                    const k = e.key.toLowerCase();
                    if (e.key === 'ArrowLeft' || k === 'a') keys.left = false;
                    if (e.key === 'ArrowRight' || k === 'd') keys.right = false;
                    if (e.key === 'ArrowUp' || k === 'w') keys.heat = false;
                    if (e.key === 'ArrowDown' || k === 's') keys.cool = false;
                };

                window.addEventListener('keydown', keyDownHandler);
                window.addEventListener('keyup', keyUpHandler);

                container.querySelector('#btnStartStage').addEventListener('click', dismissStageBriefing);
                btnPause.addEventListener('click', () => setPaused(!isPaused));
                container.querySelector('#btnPauseResume').addEventListener('click', () => setPaused(false));
                container.querySelector('#btnPauseRestart').addEventListener('click', restartFullPhase);
                container.querySelector('#btnArcReplay').addEventListener('click', restartFullPhase);

                container.querySelector('#btnArcFinish').addEventListener('click', () => {
                    const finishBtn = container.querySelector('#btnArcFinish');
                    finishBtn.disabled = true;
                    finishBtn.textContent = 'Fase Concluída ✓';
                    finishBtn.classList.add('opacity-70');
                    if (typeof window.completeCurrentPhase === 'function') {
                        window.completeCurrentPhase(2);
                    }
                });

                updateHud();
                setupStage1();
                animFrameId = requestAnimationFrame(gameLoop);
            }
        },

        // FASE 3: USINA ECOQUÍMICA
        {
            phase: 3,
            title: 'Usina EcoQuímica: Separação & Reciclagem',
            desc: 'Classifique substâncias simples, compostas e misturas e opere processos laboratoriais e industriais de separação.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;

                let stage = 1;
                let score = 0;
                let shield = 100;
                let animFrameId = null;
                let lastTime = 0;

                let isStageBriefing = true;
                let isPaused = false;

                const STAGE_BRIEFINGS = {
                    1: {
                        pill: 'ESTÁGIO 1 DE 2 • SCANNER DE COMPOSIÇÃO',
                        title: 'Substâncias Simples, Compostas e Misturas',
                        objective: 'Cápsulas percorrem a esteira da esquerda para a direita. Mova o desviador (▲ / ▼) para guiar cada amostra até o tubo correto (6 acertos).',
                        concepts: [
                            '<strong>Substância Simples:</strong> Formada por átomos de apenas 1 elemento químico (ex: Gás Oxigênio O₂, Ferro Fe).',
                            '<strong>Substância Composta:</strong> Formada por 2 ou mais elementos químicos diferentes (ex: Água H₂O, Sal NaCl).',
                            '<strong>Mistura:</strong> União de duas ou mais substâncias diferentes (ex: Água + Sal, Água + Óleo).'
                        ],
                        controlsTip: 'Controles: Setas ▲ / ▼, teclas W / S ou botões abaixo.'
                    },
                    2: {
                        pill: 'ESTÁGIO 2 DE 2 • SEPARAÇÃO DE MISTURAS',
                        title: 'Processos Laboratoriais e Industriais',
                        objective: 'Tanques com misturas chegam à câmara central. Segure o botão do processo de separação adequado para purificar cada mistura!',
                        concepts: [
                            '<strong>🧲 Imantação:</strong> Separa metais magnéticos (ex: Limalha de Ferro + Areia).',
                            '<strong>⏳ Filtração / Decantação:</strong> Separa sólido insolúvel ou líquidos que não se misturam (ex: Água + Areia, Água + Óleo).',
                            '<strong>🔥 Destilação:</strong> Separa misturas homogêneas pelos diferentes pontos de ebulição (ex: Água + Sal, Petróleo Bruto).'
                        ],
                        controlsTip: 'Controles: Clique e segure o equipamento correto até completar 100%.'
                    }
                };

                const keys = { holdProcess: null };

                const TUBE_LANES = [
                    { id: 'SIMPLES', label: '1. SUBST. SIMPLES', sub: '(1 elemento)', y: 62, color: '#38bdf8' },
                    { id: 'COMPOSTA', label: '2. SUBST. COMPOSTA', sub: '(≥2 elementos)', y: 142, color: '#fbbf24' },
                    { id: 'MISTURA', label: '3. MISTURA', sub: '(≥2 substâncias)', y: 222, color: '#34d399' }
                ];
                let selectedLane = 0;
                let s1Hits = 0;
                const s1TargetHits = 6;
                let beltSample = null;
                let particles = [];

                const SAMPLES_POOL = [
                    { name: 'Gás Oxigênio (O₂)', kind: 'SIMPLES' },
                    { name: 'Ferro Metálico (Fe)', kind: 'SIMPLES' },
                    { name: 'Gás Ozônio (O₃)', kind: 'SIMPLES' },
                    { name: 'Água Pura (H₂O)', kind: 'COMPOSTA' },
                    { name: 'Gás Carbônico (CO₂)', kind: 'COMPOSTA' },
                    { name: 'Sal Puro (NaCl)', kind: 'COMPOSTA' },
                    { name: 'Água + Sal (Homog.)', kind: 'MISTURA' },
                    { name: 'Água + Óleo (Heterog.)', kind: 'MISTURA' },
                    { name: 'Ar Atmosférico', kind: 'MISTURA' }
                ];

                const SEPARATION_TASKS = [
                    {
                        title: 'Limalha de Ferro + Areia (Mistura Heterogênea Sólida)',
                        context: 'Escala Laboratorial / Industrial',
                        correctTool: 'IMA',
                        hint: 'O ferro possui propriedade ferromagnética e é atraído sem mexer na areia!',
                        visualType: 'iron_sand'
                    },
                    {
                        title: 'Água + Areia Fina (Sólido Insolúvel em Líquido)',
                        context: 'Tratamento de Água / Laboratório',
                        correctTool: 'FILTRO',
                        hint: 'A barreira porosa retém os grãos sólidos e deixa passar apenas a água.',
                        visualType: 'water_sand'
                    },
                    {
                        title: 'Água Salgada (Mistura Homogênea • Recuperar Água Pura)',
                        context: 'Dessalinização / Destilador',
                        correctTool: 'DESTILACAO',
                        hint: 'O aquecimento vaporiza a água (100 °C), que depois condensa pura no coletor!',
                        visualType: 'salt_water'
                    },
                    {
                        title: 'Petróleo Bruto (Líquidos Miscíveis com P.E. Diferentes)',
                        context: 'Refinaria Industrial (Torre de Fracionamento)',
                        correctTool: 'DESTILACAO',
                        hint: 'A destilação fracionada separa gasolina, querosene e diesel pelos pontos de ebulição.',
                        visualType: 'oil_refinery'
                    }
                ];
                let s2Idx = 0;
                let s2Progress = 0;

                container.innerHTML = `
                    <style>
                        #chem-phase3-arcade, #chem-phase3-arcade * {
                            scrollbar-width: none !important;
                            -ms-overflow-style: none !important;
                        }
                        #chem-phase3-arcade::-webkit-scrollbar,
                        #chem-phase3-arcade *::-webkit-scrollbar {
                            display: none !important;
                            width: 0 !important;
                            height: 0 !important;
                        }
                    </style>

                    <div id="chem-phase3-arcade" class="p-3 sm:p-4 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-2.5 border border-cyan-500/35 select-none font-sans overflow-hidden">
                        <div class="flex flex-wrap items-center justify-between gap-2 bg-[#06101e] px-3.5 py-2 rounded-xl border border-cyan-900/60">
                            <div class="flex items-center gap-2">
                                <span id="p3StageBadge" class="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                                    ESTÁGIO 1/2 • COMPOSIÇÃO
                                </span>
                                <span id="p3MissionText" class="text-xs sm:text-sm font-bold text-white">
                                    Classifique na Esteira (0/6)
                                </span>
                            </div>

                            <div class="flex items-center gap-2.5 text-xs font-mono font-bold">
                                <div class="hidden sm:flex items-center gap-1.5">
                                    <span class="text-slate-400">USINA:</span>
                                    <div class="w-16 h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                                        <div id="p3ShieldBar" class="h-full bg-emerald-400 transition-all duration-150" style="width: 100%"></div>
                                    </div>
                                </div>
                                <span class="text-amber-300">PTS: <span id="p3ScoreVal">0</span></span>
                                <button id="btnP3Pause" type="button" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-cyan-300 font-sans font-bold text-[11px] cursor-pointer transition-all">
                                    ⏸ Pausar
                                </button>
                            </div>
                        </div>

                        <div id="p3Banner" class="bg-[#06101e] border border-cyan-800/60 rounded-xl px-3.5 py-1.5 text-xs text-cyan-200 flex items-center justify-between gap-2">
                            <span id="p3BannerMsg">Prepare-se para operar a Usina EcoQuímica!</span>
                            <span id="p3SubCounter" class="font-mono text-[11px] text-slate-400 shrink-0">Etapa 1/2</span>
                        </div>

                        <div id="p3CanvasBox" class="relative w-full rounded-xl overflow-hidden border-2 border-cyan-500/40 bg-[#040b16]">
                            <canvas id="p3Canvas" width="640" height="285" class="w-full h-[265px] sm:h-[285px] block cursor-pointer"></canvas>

                            <div id="p3BriefingOverlay" class="hidden absolute inset-0 bg-[#06101e]/95 backdrop-blur-sm p-3.5 sm:p-4 flex-col justify-between z-20">
                                <div>
                                    <span id="p3BriefPill" class="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                                        ESTÁGIO 1 DE 2
                                    </span>
                                    <h3 id="p3BriefTitle" class="text-base sm:text-lg font-bold text-white mt-1">
                                        Título do Estágio
                                    </h3>
                                    <p id="p3BriefObjective" class="text-xs text-slate-300 mt-1 leading-snug">
                                        Objetivo do estágio.
                                    </p>
                                </div>

                                <div id="p3BriefConceptsList" class="bg-[#0b192e] border border-cyan-800/60 rounded-xl p-2.5 text-[11px] text-slate-200 space-y-1"></div>

                                <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                                    <span id="p3BriefControlsTip" class="text-[11px] text-cyan-300 font-medium">
                                        Controles
                                    </span>
                                    <button id="btnP3StartStage" type="button" class="px-5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all glow-accent">
                                        Começar Estágio ▶
                                    </button>
                                </div>
                            </div>

                            <div id="p3PauseOverlay" class="hidden absolute inset-0 bg-[#06101e]/90 backdrop-blur-sm p-4 flex-col items-center justify-center gap-3 z-20">
                                <span class="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-400/40">
                                    USINA PAUSADA
                                </span>
                                <p class="text-xs sm:text-sm text-slate-300 text-center max-w-md">
                                    A linha de produção está parada. Clique em retomar para continuar de onde parou.
                                </p>
                                <div class="flex items-center gap-3 mt-1">
                                    <button id="btnP3PauseRestart" type="button" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-bold text-xs cursor-pointer transition-all">
                                        Reiniciar Fase
                                    </button>
                                    <button id="btnP3PauseResume" type="button" class="px-5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all glow-accent">
                                        ▶ Retomar Jogo
                                    </button>
                                </div>
                            </div>

                            <div id="p3VictoryOverlay" class="hidden absolute inset-0 bg-[#06101e]/95 backdrop-blur-sm p-4 flex-col justify-between z-20">
                                <div class="text-center">
                                    <span class="px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                                        USINA 100% OPERACIONAL!
                                    </span>
                                    <h3 class="text-lg font-bold text-white mt-1">Missão Concluída • <span id="p3FinalScore" class="text-amber-300">0</span> pts</h3>
                                </div>

                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] my-1">
                                    <div class="bg-[#0b192e] p-2.5 rounded-xl border border-cyan-800/60">
                                        <div class="font-bold text-cyan-300 mb-0.5">Substâncias e Misturas</div>
                                        <p class="text-slate-300 leading-snug">Simples têm 1 elemento; Compostas têm ≥2 elementos; Misturas reúnem 2 ou mais substâncias distintas.</p>
                                    </div>
                                    <div class="bg-[#0b192e] p-2.5 rounded-xl border border-cyan-800/60">
                                        <div class="font-bold text-amber-300 mb-0.5">Processos de Separação</div>
                                        <p class="text-slate-300 leading-snug">Imantação, filtração, decantação e destilação exploram propriedades físicas para purificar misturas.</p>
                                    </div>
                                    <div class="bg-[#0b192e] p-2.5 rounded-xl border border-cyan-800/60">
                                        <div class="font-bold text-emerald-300 mb-0.5">Sustentabilidade</div>
                                        <p class="text-slate-300 leading-snug">Conhecer propriedades e tempo de degradação permite reaproveitar, reciclar e evitar contaminação.</p>
                                    </div>
                                </div>

                                <div class="flex items-center justify-between gap-2 pt-1">
                                    <button id="btnP3Replay" type="button" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-bold text-xs cursor-pointer transition-all">
                                        Jogar Novamente
                                    </button>
                                    <button id="btnP3Finish" type="button" class="px-5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all glow-accent">
                                        Concluir Fase ➔
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div id="p3ControlsBar" class="grid grid-cols-3 gap-2"></div>
                    </div>
                `;

                const canvas = container.querySelector('#p3Canvas');
                const ctx = canvas.getContext('2d');
                const stageBadge = container.querySelector('#p3StageBadge');
                const missionText = container.querySelector('#p3MissionText');
                const shieldBar = container.querySelector('#p3ShieldBar');
                const scoreVal = container.querySelector('#p3ScoreVal');
                const bannerMsg = container.querySelector('#p3BannerMsg');
                const subCounter = container.querySelector('#p3SubCounter');
                const controlsBar = container.querySelector('#p3ControlsBar');

                const briefingOverlay = container.querySelector('#p3BriefingOverlay');
                const pauseOverlay = container.querySelector('#p3PauseOverlay');
                const victoryOverlay = container.querySelector('#p3VictoryOverlay');
                const btnPause = container.querySelector('#btnP3Pause');

                canvas.addEventListener('pointerdown', (e) => {
                    if (isPaused || isStageBriefing || stage !== 1) return;
                    const rect = canvas.getBoundingClientRect();
                    const scaleY = canvas.height / rect.height;
                    const relY = (e.clientY - rect.top) * scaleY;
                    if (relY < 102) selectedLane = 0;
                    else if (relY < 182) selectedLane = 1;
                    else selectedLane = 2;
                });

                function clearInputs() {
                    keys.holdProcess = null;
                }

                function openStageBriefing(stageNum) {
                    const info = STAGE_BRIEFINGS[stageNum];
                    if (!info) return;
                    isStageBriefing = true;
                    clearInputs();

                    container.querySelector('#p3BriefPill').textContent = info.pill;
                    container.querySelector('#p3BriefTitle').textContent = info.title;
                    container.querySelector('#p3BriefObjective').textContent = info.objective;
                    container.querySelector('#p3BriefConceptsList').innerHTML = info.concepts
                        .map(c => `<div class="leading-snug">• ${c}</div>`)
                        .join('');
                    container.querySelector('#p3BriefControlsTip').textContent = info.controlsTip;

                    briefingOverlay.classList.remove('hidden');
                    briefingOverlay.classList.add('flex');
                }

                function dismissStageBriefing() {
                    isStageBriefing = false;
                    lastTime = performance.now();
                    briefingOverlay.classList.add('hidden');
                    briefingOverlay.classList.remove('flex');
                }

                function setPaused(pausedState) {
                    if (stage === 3 || isStageBriefing) return;
                    isPaused = pausedState;
                    clearInputs();

                    if (isPaused) {
                        btnPause.textContent = '▶ Retomar';
                        pauseOverlay.classList.remove('hidden');
                        pauseOverlay.classList.add('flex');
                    } else {
                        lastTime = performance.now();
                        btnPause.textContent = '⏸ Pausar';
                        pauseOverlay.classList.add('hidden');
                        pauseOverlay.classList.remove('flex');
                    }
                }

                function spawnBurst(x, y, color) {
                    for (let i = 0; i < 12; i++) {
                        const ang = (Math.PI * 2 * i) / 12;
                        const spd = 60 + Math.random() * 110;
                        particles.push({
                            x, y,
                            vx: Math.cos(ang) * spd,
                            vy: Math.sin(ang) * spd,
                            life: 0.45,
                            color
                        });
                    }
                }

                function updateHud() {
                    scoreVal.textContent = score;
                    shieldBar.style.width = `${Math.max(0, shield)}%`;
                    shieldBar.className = `h-full transition-all duration-150 ${
                        shield > 50 ? 'bg-emerald-400' : shield > 25 ? 'bg-amber-400' : 'bg-rose-500'
                    }`;
                }

                function damageShield(amount, warnText) {
                    shield = Math.max(20, shield - amount);
                    updateHud();
                    if (warnText) {
                        bannerMsg.innerHTML = `<span class="text-rose-300 font-bold">${warnText}</span>`;
                    }
                }

                function spawnNextBeltSample() {
                    const pick = SAMPLES_POOL[Math.floor(Math.random() * SAMPLES_POOL.length)];
                    beltSample = {
                        ...pick,
                        x: 68,
                        y: 142,
                        vx: 112 + s1Hits * 8
                    };
                }

                function setupStage1() {
                    stage = 1;
                    selectedLane = 0;
                    s1Hits = 0;
                    spawnNextBeltSample();

                    stageBadge.textContent = 'ESTÁGIO 1/2 • ESTEIRA QUÍMICA';
                    missionText.textContent = `Classifique na Esteira (${s1Hits}/${s1TargetHits})`;
                    subCounter.textContent = 'Etapa 1/2';
                    bannerMsg.innerHTML = 'Use ▲ / ▼ (ou clique no tubo direito) para alinhar a saída com a classificação da amostra!';

                    controlsBar.className = 'grid grid-cols-3 gap-2';
                    controlsBar.innerHTML = `
                        <button id="p3Lane0" type="button" class="py-2.5 rounded-xl bg-sky-950/70 hover:border-sky-400 border border-sky-700/60 text-sky-200 font-extrabold text-xs cursor-pointer">
                            1. Subst. Simples
                        </button>
                        <button id="p3Lane1" type="button" class="py-2.5 rounded-xl bg-amber-950/70 hover:border-amber-400 border border-amber-700/60 text-amber-200 font-extrabold text-xs cursor-pointer">
                            2. Subst. Composta
                        </button>
                        <button id="p3Lane2" type="button" class="py-2.5 rounded-xl bg-emerald-950/70 hover:border-emerald-400 border border-emerald-700/60 text-emerald-200 font-extrabold text-xs cursor-pointer">
                            3. Mistura
                        </button>
                    `;

                    controlsBar.querySelector('#p3Lane0').addEventListener('click', () => { selectedLane = 0; });
                    controlsBar.querySelector('#p3Lane1').addEventListener('click', () => { selectedLane = 1; });
                    controlsBar.querySelector('#p3Lane2').addEventListener('click', () => { selectedLane = 2; });

                    openStageBriefing(1);
                }

                function setupStage2() {
                    stage = 2;
                    s2Idx = 0;
                    s2Progress = 0;
                    keys.holdProcess = null;

                    const task = SEPARATION_TASKS[s2Idx];
                    stageBadge.textContent = 'ESTÁGIO 2/2 • SEPARAÇÃO';
                    missionText.textContent = `Purifique a Mistura (${s2Idx + 1}/${SEPARATION_TASKS.length})`;
                    subCounter.textContent = 'Etapa Final';
                    bannerMsg.innerHTML = `Segure o botão do processo correto para separar: <b>${task.title}</b>`;

                    controlsBar.className = 'grid grid-cols-3 gap-2';
                    controlsBar.innerHTML = `
                        <button id="btnSepIma" type="button" class="py-2.5 rounded-xl bg-[#06101e] active:bg-cyan-900/60 border border-cyan-700/60 text-cyan-200 font-extrabold text-xs cursor-pointer">
                            🧲 Segurar Imantação
                        </button>
                        <button id="btnSepFiltro" type="button" class="py-2.5 rounded-xl bg-[#06101e] active:bg-emerald-900/60 border border-emerald-700/60 text-emerald-200 font-extrabold text-xs cursor-pointer">
                            ⏳ Segurar Filtração
                        </button>
                        <button id="btnSepDest" type="button" class="py-2.5 rounded-xl bg-[#06101e] active:bg-orange-900/60 border border-orange-700/60 text-orange-200 font-extrabold text-xs cursor-pointer">
                            🔥 Segurar Destilação
                        </button>
                    `;

                    const bindHold = (selector, toolName) => {
                        const el = controlsBar.querySelector(selector);
                        el.addEventListener('pointerdown', () => { keys.holdProcess = toolName; });
                        el.addEventListener('pointerup', () => { keys.holdProcess = null; });
                        el.addEventListener('pointerleave', () => { keys.holdProcess = null; });
                    };

                    bindHold('#btnSepIma', 'IMA');
                    bindHold('#btnSepFiltro', 'FILTRO');
                    bindHold('#btnSepDest', 'DESTILACAO');

                    openStageBriefing(2);
                }

                function triggerVictory() {
                    stage = 3;
                    clearInputs();
                    stageBadge.textContent = 'CONCLUÍDO • 100%';
                    missionText.textContent = 'Usina EcoQuímica 100% estabilizada!';
                    subCounter.textContent = 'Vitória';
                    btnPause.classList.add('hidden');
                    controlsBar.classList.add('hidden');
                    container.querySelector('#p3FinalScore').textContent = score;
                    victoryOverlay.classList.remove('hidden');
                    victoryOverlay.classList.add('flex');
                }

                function restartFullPhase() {
                    score = 0;
                    shield = 100;
                    isPaused = false;
                    isStageBriefing = false;
                    clearInputs();
                    updateHud();
                    btnPause.textContent = '⏸ Pausar';
                    btnPause.classList.remove('hidden');
                    pauseOverlay.classList.add('hidden');
                    pauseOverlay.classList.remove('flex');
                    victoryOverlay.classList.add('hidden');
                    victoryOverlay.classList.remove('flex');
                    controlsBar.classList.remove('hidden');
                    setupStage1();
                }

                function drawGridBg() {
                    ctx.fillStyle = '#040b16';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.strokeStyle = 'rgba(0, 210, 255, 0.06)';
                    ctx.lineWidth = 1;
                    for (let x = 0; x < canvas.width; x += 32) {
                        ctx.beginPath();
                        ctx.moveTo(x, 0);
                        ctx.lineTo(x, canvas.height);
                        ctx.stroke();
                    }
                    for (let y = 0; y < canvas.height; y += 32) {
                        ctx.beginPath();
                        ctx.moveTo(0, y);
                        ctx.lineTo(canvas.width, y);
                        ctx.stroke();
                    }
                }

                function updateAndDrawParticles(dt) {
                    for (let i = particles.length - 1; i >= 0; i--) {
                        const p = particles[i];
                        p.x += p.vx * dt;
                        p.y += p.vy * dt;
                        p.life -= dt;
                        if (p.life <= 0) {
                            particles.splice(i, 1);
                            continue;
                        }
                        ctx.globalAlpha = Math.max(0, p.life * 2);
                        ctx.fillStyle = p.color;
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.globalAlpha = 1;
                    }
                }

                function tickStage1(dt) {
                    const targetLane = TUBE_LANES[selectedLane];

                    ctx.fillStyle = '#0f172a';
                    ctx.strokeStyle = '#334155';
                    ctx.lineWidth = 2;
                    ctx.fillRect(16, 124, 230, 36);
                    ctx.strokeRect(16, 124, 230, 36);

                    ctx.strokeStyle = targetLane.color;
                    ctx.lineWidth = 10;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    ctx.moveTo(246, 142);
                    ctx.lineTo(455, targetLane.y);
                    ctx.stroke();

                    TUBE_LANES.forEach((lane, idx) => {
                        const active = idx === selectedLane;
                        ctx.fillStyle = active ? 'rgba(15, 41, 74, 0.95)' : '#0b192e';
                        ctx.strokeStyle = active ? lane.color : '#334155';
                        ctx.lineWidth = active ? 2.8 : 1.6;
                        ctx.beginPath();
                        ctx.roundRect(455, lane.y - 26, 170, 52, 9);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = active ? lane.color : '#94a3b8';
                        ctx.font = 'bold 11px sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText(lane.label, 540, lane.y - 3);

                        ctx.fillStyle = '#cbd5e1';
                        ctx.font = '10px sans-serif';
                        ctx.fillText(lane.sub, 540, lane.y + 13);
                    });

                    if (beltSample) {
                        beltSample.x += beltSample.vx * dt;
                        if (beltSample.x <= 246) {
                            beltSample.y = 142;
                        } else {
                            const t = Math.min(1, (beltSample.x - 246) / (455 - 246));
                            beltSample.y = 142 + (targetLane.y - 142) * t;
                        }

                        ctx.fillStyle = '#06101e';
                        ctx.strokeStyle = '#00d2ff';
                        ctx.lineWidth = 2.2;
                        ctx.beginPath();
                        ctx.roundRect(beltSample.x - 66, beltSample.y - 16, 132, 32, 8);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#f8fafc';
                        ctx.font = 'bold 11px sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText(beltSample.name, beltSample.x, beltSample.y + 4);

                        if (beltSample.x >= 455) {
                            if (beltSample.kind === targetLane.id) {
                                score += 120;
                                s1Hits += 1;
                                updateHud();
                                spawnBurst(455, targetLane.y, '#34d399');
                                missionText.textContent = `Classifique na Esteira (${s1Hits}/${s1TargetHits})`;
                                bannerMsg.innerHTML = `<span class="text-emerald-300 font-bold">✓ Perfeito!</span> "${beltSample.name}" foi direcionado para <b>${targetLane.label}</b>.`;
                                if (s1Hits >= s1TargetHits) {
                                    setupStage2();
                                    return;
                                }
                            } else {
                                damageShield(15, `Fluxo incorreto! "${beltSample.name}" pertence a ${beltSample.kind}.`);
                                spawnBurst(455, targetLane.y, '#fb7185');
                            }
                            spawnNextBeltSample();
                        }
                    }
                }

                function tickStage2(dt) {
                    const task = SEPARATION_TASKS[s2Idx];
                    const holding = keys.holdProcess;

                    if (holding) {
                        if (holding === task.correctTool) {
                            s2Progress = Math.min(1, s2Progress + dt * 0.55);
                            if (s2Progress >= 1) {
                                score += 200;
                                updateHud();
                                spawnBurst(320, 145, '#34d399');
                                s2Idx += 1;
                                s2Progress = 0;
                                keys.holdProcess = null;
                                if (s2Idx >= SEPARATION_TASKS.length) {
                                    triggerVictory();
                                    return;
                                }
                                const nextTask = SEPARATION_TASKS[s2Idx];
                                missionText.textContent = `Purifique a Mistura (${s2Idx + 1}/${SEPARATION_TASKS.length})`;
                                bannerMsg.innerHTML = `<span class="text-emerald-300 font-bold">✓ Mistura purificada!</span> Próxima: <b>${nextTask.title}</b>`;
                            }
                        } else {
                            s2Progress = Math.max(0, s2Progress - dt * 0.4);
                            bannerMsg.innerHTML = `<span class="text-amber-300 font-bold">Equipamento inadequado!</span> Dica: ${task.hint}`;
                        }
                    }

                    ctx.fillStyle = '#38bdf8';
                    ctx.font = 'bold 12px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(task.title, 320, 26);

                    ctx.fillStyle = '#94a3b8';
                    ctx.font = '11px sans-serif';
                    ctx.fillText(`Contexto: ${task.context}`, 320, 44);

                    ctx.strokeStyle = s2Progress > 0 ? '#34d399' : '#00d2ff';
                    ctx.lineWidth = 2.5;
                    ctx.strokeRect(140, 58, 360, 165);

                    const sepOffset = s2Progress * 65;
                    if (task.visualType === 'iron_sand') {
                        ctx.fillStyle = '#d97706';
                        ctx.fillRect(145, 185, 350, 34);
                        ctx.fillStyle = '#fef3c7';
                        ctx.font = 'bold 11px sans-serif';
                        ctx.fillText('AREIA (Não magnética)', 320, 206);

                        const ironY = 175 - sepOffset * 1.4;
                        ctx.fillStyle = '#94a3b8';
                        ctx.fillRect(210, ironY, 220, 22);
                        ctx.fillStyle = '#0f172a';
                        ctx.fillText('LIMALHA DE FERRO (Atraída pelo ímã)', 320, ironY + 15);
                    } else if (task.visualType === 'water_sand') {
                        ctx.strokeStyle = '#34d399';
                        ctx.setLineDash([6, 4]);
                        ctx.beginPath();
                        ctx.moveTo(145, 140);
                        ctx.lineTo(495, 140);
                        ctx.stroke();
                        ctx.setLineDash([]);

                        ctx.fillStyle = 'rgba(34, 211, 238, 0.35)';
                        ctx.fillRect(145, 142, 350, 15 + sepOffset);
                        ctx.fillStyle = '#e0f2fe';
                        ctx.font = 'bold 11px sans-serif';
                        ctx.fillText('ÁGUA FILTRADA', 320, 175);

                        ctx.fillStyle = '#b45309';
                        ctx.fillRect(180, 118, 280, 20);
                        ctx.fillStyle = '#fef3c7';
                        ctx.fillText('AREIA RETIDA NO FILTRO', 320, 132);
                    } else {
                        ctx.fillStyle = 'rgba(249, 115, 22, 0.3)';
                        ctx.fillRect(145, 155, 350, 64);
                        ctx.fillStyle = '#fed7aa';
                        ctx.font = 'bold 11px sans-serif';
                        ctx.fillText('MISTURA EM AQUECIMENTO', 320, 192);

                        const pureW = 80 + s2Progress * 260;
                        ctx.fillStyle = 'rgba(34, 211, 238, 0.45)';
                        ctx.fillRect(320 - pureW / 2, 72, pureW, 38);
                        ctx.fillStyle = '#e0f2fe';
                        ctx.fillText('FRAÇÃO DESTILADA PURA', 320, 95);
                    }

                    ctx.fillStyle = '#0f172a';
                    ctx.fillRect(140, 236, 360, 15);
                    ctx.fillStyle = '#34d399';
                    ctx.fillRect(140, 236, 360 * s2Progress, 15);
                    ctx.fillStyle = '#f8fafc';
                    ctx.font = 'bold 10px sans-serif';
                    ctx.fillText(
                        `SEPARAÇÃO: ${Math.round(s2Progress * 100)}% (Segure o equipamento abaixo)`,
                        320,
                        247
                    );
                }

                function gameLoop(timestamp) {
                    if (!document.body.contains(canvas)) {
                        cancelAnimationFrame(animFrameId);
                        return;
                    }
                    if (!lastTime) lastTime = timestamp;
                    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
                    lastTime = timestamp;

                    drawGridBg();

                    if (!isPaused && !isStageBriefing) {
                        if (stage === 1) tickStage1(dt);
                        else if (stage === 2) tickStage2(dt);
                        updateAndDrawParticles(dt);
                    }

                    animFrameId = requestAnimationFrame(gameLoop);
                }

                const keyDownHandler = (e) => {
                    if (!document.body.contains(canvas)) {
                        window.removeEventListener('keydown', keyDownHandler);
                        return;
                    }
                    const k = e.key.toLowerCase();

                    if (isStageBriefing && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        dismissStageBriefing();
                        return;
                    }

                    if (k === 'p' || e.key === 'Escape') {
                        if (stage < 3 && !isStageBriefing) {
                            setPaused(!isPaused);
                        }
                        return;
                    }

                    if (isPaused || isStageBriefing) return;

                    if (stage === 1) {
                        if (e.key === 'ArrowUp' || k === 'w') selectedLane = (selectedLane + 2) % 3;
                        if (e.key === 'ArrowDown' || k === 's') selectedLane = (selectedLane + 1) % 3;
                        if (k === '1') selectedLane = 0;
                        if (k === '2') selectedLane = 1;
                        if (k === '3') selectedLane = 2;
                    }
                };

                window.addEventListener('keydown', keyDownHandler);

                container.querySelector('#btnP3StartStage').addEventListener('click', dismissStageBriefing);
                btnPause.addEventListener('click', () => setPaused(!isPaused));
                container.querySelector('#btnP3PauseResume').addEventListener('click', () => setPaused(false));
                container.querySelector('#btnP3PauseRestart').addEventListener('click', restartFullPhase);
                container.querySelector('#btnP3Replay').addEventListener('click', restartFullPhase);

                container.querySelector('#btnP3Finish').addEventListener('click', () => {
                    const finishBtn = container.querySelector('#btnP3Finish');
                    finishBtn.disabled = true;
                    finishBtn.textContent = 'Fase Concluída ✓';
                    finishBtn.classList.add('opacity-70');
                    if (typeof window.completeCurrentPhase === 'function') {
                        window.completeCurrentPhase(3);
                    }
                });

                updateHud();
                setupStage1();
                animFrameId = requestAnimationFrame(gameLoop);
            }
        },

        // FASE 4: SALA DE AULA — MODELOS ATÔMICOS, ESTRUTURA E SEMELHANÇAS ATÔMICAS
        {
            phase: 4,
            title: 'Sala de Aula: Modelos e Estrutura Atômica',
            desc: 'Caminhe até o quadro-negro da sala de aula, clique nos modelos atômicos para explorá-los e revise estrutura e semelhanças atômicas.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;

                let scene = 'walk_board';
                let playerX = 48;
                let walkTimer = null;
                let viewedModels = new Set();
                let viewedSimilarities = new Set();

                const ATOM_MODELS = {
                    dalton: {
                        name: '1. Modelo de Dalton (1803)',
                        nickname: '“Bola de Bilhar”',
                        accent: '#fbbf24',
                        badgeClass: 'bg-amber-500/20 text-amber-200 border-amber-400/50',
                        summary: 'Dalton propôs que toda matéria é formada por átomos: esferas maciças, indivisíveis, indestrutíveis e eletricamente neutras. Átomos de um mesmo elemento têm mesma massa e propriedades.',
                        svg: `<svg viewBox="0 0 110 110" class="w-24 h-24 mx-auto" fill="none">
                            <defs>
                                <radialGradient id="daltonGrad" cx="35%" cy="30%" r="70%">
                                    <stop offset="0%" stop-color="#fef08a"/>
                                    <stop offset="45%" stop-color="#f59e0b"/>
                                    <stop offset="100%" stop-color="#78350f"/>
                                </radialGradient>
                            </defs>
                            <circle cx="55" cy="55" r="38" fill="url(#daltonGrad)" stroke="#fde047" stroke-width="2"/>
                            <ellipse cx="42" cy="39" rx="10" ry="6" transform="rotate(-25 42 39)" fill="rgba(255,255,255,0.45)"/>
                        </svg>`
                    },
                    thomson: {
                        name: '2. Modelo de Thomson (1897)',
                        nickname: '“Pudim de Passas”',
                        accent: '#38bdf8',
                        badgeClass: 'bg-sky-500/20 text-sky-200 border-sky-400/50',
                        summary: 'Ao descobrir o elétron (tubos de raios catódicos), Thomson mostrou que o átomo é divisível: uma esfera de carga positiva incrustada por elétrons negativos distribuídos uniformemente.',
                        svg: `<svg viewBox="0 0 110 110" class="w-24 h-24 mx-auto" fill="none">
                            <circle cx="55" cy="55" r="38" fill="rgba(244,63,94,0.22)" stroke="#fb7185" stroke-width="2.4"/>
                            <text x="55" y="29" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="bold">+</text>
                            <text x="29" y="59" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="bold">+</text>
                            <text x="81" y="59" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="bold">+</text>
                            <text x="55" y="88" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="bold">+</text>
                            <g fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.2">
                                <circle cx="42" cy="42" r="5.5"/><circle cx="70" cy="43" r="5.5"/>
                                <circle cx="55" cy="56" r="5.5"/><circle cx="40" cy="70" r="5.5"/>
                                <circle cx="70" cy="69" r="5.5"/>
                            </g>
                            <g fill="#06101e" font-size="9" font-weight="bold" text-anchor="middle">
                                <text x="42" y="45">-</text><text x="70" y="46">-</text>
                                <text x="55" y="59">-</text><text x="40" y="73">-</text>
                                <text x="70" y="72">-</text>
                            </g>
                        </svg>`
                    },
                    rutherford: {
                        name: '3. Modelo de Rutherford (1911)',
                        nickname: '“Modelo Planetário / Nuclear”',
                        accent: '#fb923c',
                        badgeClass: 'bg-orange-500/20 text-orange-200 border-orange-400/50',
                        summary: 'No experimento da lâmina de ouro, a maioria das partículas alfa atravessou direto: o átomo possui um núcleo muito pequeno, denso e positivo (prótons), cercado por uma imensa eletrosfera vazia.',
                        svg: `<svg viewBox="0 0 110 110" class="w-24 h-24 mx-auto" fill="none">
                            <ellipse cx="55" cy="55" rx="44" ry="16" transform="rotate(-30 55 55)" stroke="#94a3b8" stroke-width="1.6"/>
                            <ellipse cx="55" cy="55" rx="44" ry="16" transform="rotate(30 55 55)" stroke="#94a3b8" stroke-width="1.6"/>
                            <ellipse cx="55" cy="55" rx="44" ry="16" transform="rotate(90 55 55)" stroke="#94a3b8" stroke-width="1.6"/>
                            <circle cx="55" cy="55" r="8" fill="#fb923c" stroke="#fed7aa" stroke-width="1.8"/>
                            <circle cx="22" cy="36" r="4" fill="#38bdf8"/>
                            <circle cx="88" cy="36" r="4" fill="#38bdf8"/>
                            <circle cx="55" cy="98" r="4" fill="#38bdf8"/>
                        </svg>`
                    },
                    bohr: {
                        name: '4. Modelo de Bohr (1913)',
                        nickname: '“Camadas de Energia Quantizadas”',
                        accent: '#34d399',
                        badgeClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50',
                        summary: 'Aperfeiçoou Rutherford: os elétrons giram em órbitas circulares definidas (camadas K, L, M, N, O, P, Q) sem perder energia. Ao absorver energia saltam para fora; ao voltar liberam luz (fótons).',
                        svg: `<svg viewBox="0 0 110 110" class="w-24 h-24 mx-auto" fill="none">
                            <circle cx="55" cy="55" r="44" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4 3"/>
                            <circle cx="55" cy="55" r="31" stroke="#38bdf8" stroke-width="1.6"/>
                            <circle cx="55" cy="55" r="19" stroke="#fbbf24" stroke-width="1.6"/>
                            <circle cx="55" cy="55" r="7.5" fill="#f43f5e" stroke="#fecdd3" stroke-width="1.5"/>
                            <circle cx="55" cy="36" r="3.5" fill="#fbbf24"/>
                            <circle cx="86" cy="55" r="3.5" fill="#38bdf8"/>
                            <circle cx="24" cy="55" r="3.5" fill="#38bdf8"/>
                            <circle cx="55" cy="11" r="4" fill="#34d399"/>
                        </svg>`
                    }
                };

                const SIMILARITY_TOPICS = {
                    estrutura: {
                        title: 'Estrutura Atômica (Z, A, p, n, e⁻)',
                        badge: 'Núcleo & Eletrosfera',
                        formula: 'A = Z + n   |   No átomo neutro: p = e⁻ = Z',
                        detail: 'No núcleo ficam Prótons (p, carga +1) e Nêutrons (n, sem carga). Na eletrosfera ficam os Elétrons (e⁻, carga -1). O Número Atômico (Z = p) identifica o elemento químico, e o Número de Massa (A = Z + n) soma prótons e nêutrons.'
                    },
                    isotopos: {
                        title: 'Isótopos (Mesmo Z • Mesmo Elemento)',
                        badge: 'iso-tOPos → P de Prótons',
                        formula: 'Ex: ¹H (Prótio), ²H (Deutério) e ³H (Trítio) — todos têm Z = 1',
                        detail: 'São átomos do mesmo elemento químico (mesmo número de prótons Z), mas com diferentes números de nêutrons (n) e diferentes massas (A). Apresentam mesmas propriedades químicas.'
                    },
                    isobaros: {
                        title: 'Isóbaros (Mesmo A • Massa Igual)',
                        badge: 'iso-bARos → A de Massa',
                        formula: 'Ex: ⁴⁰Ca (Z=20, A=40) e ⁴⁰Ar (Z=18, A=40)',
                        detail: 'São átomos de elementos químicos diferentes (Z diferentes) que possuem exatamente o mesmo Número de Massa (A). Suas propriedades físicas e químicas são distintas.'
                    },
                    isotonos: {
                        title: 'Isótonos (Mesmo n • Nêutrons Iguais)',
                        badge: 'iso-toNos → N de Nêutrons',
                        formula: 'Ex: ²³Na (Z=11 → n=12) e ²⁴Mg (Z=12 → n=12)',
                        detail: 'São átomos de elementos diferentes (Z e A diferentes) que possuem a mesma quantidade de nêutrons no núcleo (calculada por n = A − Z).'
                    },
                    isoeletronicos: {
                        title: 'Espécies Isoeletrônicas (Mesmo nº de e⁻)',
                        badge: 'Mesma Eletrosfera',
                        formula: 'Ex: O²⁻ (8+2 = 10 e⁻), Ne (10 e⁻) e Na⁺ (11−1 = 10 e⁻)',
                        detail: 'São átomos neutros ou íons (cátions e ânions) que possuem exatamente a mesma quantidade total de elétrons na eletrosfera.'
                    }
                };

                container.innerHTML = `
                    <style>
                        #chem-phase4-classroom, #chem-phase4-classroom * {
                            scrollbar-width: none !important;
                            -ms-overflow-style: none !important;
                        }
                        #chem-phase4-classroom::-webkit-scrollbar,
                        #chem-phase4-classroom *::-webkit-scrollbar {
                            display: none !important;
                            width: 0 !important;
                            height: 0 !important;
                        }
                        @keyframes p4BobWalk {
                            0%, 100% { transform: translateY(0px); }
                            50% { transform: translateY(-4px); }
                        }
                        @keyframes p4LegFront {
                            0%, 100% { transform: rotate(20deg); }
                            50% { transform: rotate(-20deg); }
                        }
                        @keyframes p4LegBack {
                            0%, 100% { transform: rotate(-20deg); }
                            50% { transform: rotate(20deg); }
                        }
                        @keyframes p4ArmSwing {
                            0%, 100% { transform: rotate(-14deg); }
                            50% { transform: rotate(14deg); }
                        }
                        .p4-walking .p4-body-bob {
                            animation: p4BobWalk 0.45s linear infinite;
                        }
                        .p4-walking .p4-leg-l {
                            transform-origin: 54px 124px;
                            animation: p4LegFront 0.45s linear infinite;
                        }
                        .p4-walking .p4-leg-r {
                            transform-origin: 68px 124px;
                            animation: p4LegBack 0.45s linear infinite;
                        }
                        .p4-walking .p4-arm-l {
                            transform-origin: 36px 82px;
                            animation: p4ArmSwing 0.45s linear infinite;
                        }
                        .p4-walking .p4-arm-r {
                            transform-origin: 86px 82px;
                            animation: p4ArmSwing 0.45s linear infinite reverse;
                        }
                        .classroom-shell {
                            background: linear-gradient(180deg, #172334 0%, #101926 100%);
                            border: 1px solid rgba(217, 155, 82, 0.35);
                            box-shadow: 0 12px 32px rgba(4, 10, 20, 0.65);
                        }
                        .classroom-wall {
                            background: radial-gradient(circle at 30% 20%, #24344d 0%, #162233 65%, #0f1724 100%);
                        }
                        .chalkboard-frame {
                            background: linear-gradient(145deg, #173828 0%, #0f271c 100%);
                            border: 5px solid #9a6434;
                            box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.55), 0 6px 16px rgba(0, 0, 0, 0.45);
                        }
                        .classroom-floor {
                            background: linear-gradient(180deg, #7c4d28 0%, #5c371b 100%);
                            border-top: 3px solid #b87c4c;
                        }
                        .chalk-card {
                            background: rgba(14, 38, 27, 0.88);
                            border: 1.5px solid rgba(167, 243, 208, 0.28);
                            transition: all 0.18s ease;
                        }
                        .chalk-card:hover {
                            border-color: #fde68a;
                            transform: translateY(-2px);
                            box-shadow: 0 6px 14px rgba(0, 0, 0, 0.35);
                        }
                        .chalk-card-active {
                            background: rgba(22, 58, 41, 0.96);
                            border: 2px solid #fbbf24 !important;
                            box-shadow: 0 0 18px rgba(251, 191, 36, 0.22);
                        }
                    </style>

                    <div id="chem-phase4-classroom" class="classroom-shell p-3 sm:p-4 max-w-4xl mx-auto rounded-2xl text-slate-100 flex flex-col gap-3 select-none font-sans overflow-hidden">
                        <div class="flex flex-wrap items-center justify-between gap-2 bg-[#0d1522]/90 px-4 py-2.5 rounded-xl border border-amber-500/25">
                            <div>
                                <span id="p4StepPill" class="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/40">
                                    SALA DE AULA • PASSO 1
                                </span>
                                <h2 id="p4StepTitle" class="text-sm sm:text-base font-bold text-amber-50 mt-0.5">
                                    Caminhe até o quadro-negro da sala de aula
                                </h2>
                            </div>

                            <div class="flex items-center gap-1.5 text-xs font-semibold">
                                <span id="p4ModelsBadge" class="px-2.5 py-1 rounded-lg bg-[#142e21] border border-emerald-700/60 text-emerald-200">
                                    Modelos: 0/4
                                </span>
                                <span id="p4SimBadge" class="px-2.5 py-1 rounded-lg bg-[#142e21] border border-emerald-700/60 text-emerald-200">
                                    Estrutura: 0/5
                                </span>
                            </div>
                        </div>

                        <div id="p4RoomStage" class="classroom-wall relative h-[200px] sm:h-[220px] rounded-xl overflow-hidden border-2 border-amber-700/40">
                            <div class="absolute top-0 inset-x-12 flex justify-between pointer-events-none opacity-65">
                                <div class="w-24 h-1.5 rounded-b-full bg-amber-200 shadow-[0_4px_18px_rgba(253,230,138,0.6)]"></div>
                                <div class="w-24 h-1.5 rounded-b-full bg-amber-200 shadow-[0_4px_18px_rgba(253,230,138,0.6)]"></div>
                            </div>

                            <div class="absolute left-6 top-6 hidden sm:flex flex-col items-center opacity-80">
                                <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none">
                                    <circle cx="24" cy="24" r="20" fill="#f8fafc" stroke="#9a6434" stroke-width="3.5"/>
                                    <line x1="24" y1="24" x2="24" y2="12" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
                                    <line x1="24" y1="24" x2="33" y2="24" stroke="#b45309" stroke-width="2.2" stroke-linecap="round"/>
                                    <circle cx="24" cy="24" r="2" fill="#0f172a"/>
                                </svg>
                            </div>

                            <div id="p4BlackboardProp" class="chalkboard-frame absolute right-5 sm:right-8 top-6 bottom-11 w-[245px] sm:w-[310px] rounded-lg p-3 flex flex-col justify-between">
                                <div class="flex items-center justify-between border-b border-emerald-200/20 pb-1">
                                    <span class="text-[10px] font-bold tracking-wider text-amber-200 uppercase">Quadro • Atomística</span>
                                    <span class="text-[10px] text-emerald-200/80 font-mono">Z • A • e⁻</span>
                                </div>

                                <div class="my-auto text-center">
                                    <div class="text-xs sm:text-sm font-bold text-emerald-50 tracking-wide">
                                        Modelos & Estrutura Atômica
                                    </div>
                                    <div class="text-[10px] text-emerald-200/85 mt-0.5">
                                        Dalton • Thomson • Rutherford • Bohr
                                    </div>
                                </div>

                                <div class="flex items-center justify-end gap-1.5 pt-1">
                                    <span class="w-5 h-1.5 rounded-full bg-white/90 inline-block"></span>
                                    <span class="w-4 h-1.5 rounded-full bg-amber-300/90 inline-block"></span>
                                    <span class="w-7 h-2 rounded-sm bg-amber-800 border border-amber-500/50 inline-block" title="Apagador"></span>
                                </div>
                            </div>

                            <div class="classroom-floor absolute inset-x-0 bottom-0 h-8"></div>

                            <div id="p4CharacterWrapper" class="absolute bottom-5 left-0 z-10" style="transform: translateX(48px);">
                                <svg id="p4CharacterSvg" viewBox="0 0 122 162" class="w-24 h-36 overflow-visible" fill="none">
                                    <g class="p4-body-bob">
                                        <ellipse cx="61" cy="154" rx="24" ry="5" fill="#1e120a" opacity="0.55"/>

                                        <g class="p4-leg-l">
                                            <rect x="46" y="122" width="10" height="24" rx="4" fill="#cbd5e1"/>
                                            <path d="M40 144C40 140 45 138 51 138C57 138 61 140 61 144V150H40V144Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
                                            <line x1="43" y1="146" x2="57" y2="146" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round"/>
                                        </g>
                                        <g class="p4-leg-r">
                                            <rect x="66" y="122" width="10" height="24" rx="4" fill="#cbd5e1"/>
                                            <path d="M61 144C61 140 65 138 71 138C77 138 82 140 82 144V150H61V144Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
                                            <line x1="64" y1="146" x2="78" y2="146" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round"/>
                                        </g>

                                        <g class="p4-arm-l">
                                            <path d="M41 75L23 105L30 109L47 83Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round"/>
                                            <circle cx="24" cy="110" r="6" fill="#e6a87c" stroke="#c5855b" stroke-width="1.3"/>
                                        </g>

                                        <g class="p4-arm-r">
                                            <path d="M81 75L99 105L92 109L75 83Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round"/>
                                            <circle cx="98" cy="110" r="6" fill="#e6a87c" stroke="#c5855b" stroke-width="1.3"/>
                                        </g>

                                        <path d="M41 72L52 68L61 78L70 68L81 72L85 125H37L41 72Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
                                        <path d="M52 68L61 88L70 68" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round"/>
                                        <rect x="65" y="96" width="11" height="12" rx="2.5" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>

                                        <circle cx="61" cy="44" r="21" fill="#e6a87c" stroke="#38bdf8" stroke-width="1.6"/>
                                        <path d="M40 41C41 24 51 19 63 20C76 21 82 29 82 40C74 34 52 34 40 41Z" fill="#22d3ee"/>
                                        <path d="M47 38C49 36 52 36 54 38M68 38C70 36 73 36 75 38" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
                                        <circle cx="51" cy="43" r="2.3" fill="#0f172a"/>
                                        <circle cx="71" cy="43" r="2.3" fill="#0f172a"/>
                                        <path d="M55 52C58 55 64 55 67 52" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
                                    </g>
                                </svg>
                            </div>
                        </div>

                        <div id="p4MessageBox" class="bg-[#0f1d17] border border-emerald-700/50 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-emerald-50 leading-snug">
                            Caminhe até o <b class="text-amber-300">Quadro-Negro</b> para abrir a aula interativa sobre os modelos atômicos.
                        </div>

                        <div id="p4InteractiveArea" class="flex flex-col gap-2.5"></div>

                        <div id="p4MoveControls" class="grid grid-cols-3 gap-2">
                            <button id="p4BtnLeft" type="button" class="py-2 rounded-xl bg-[#0d1522] hover:bg-amber-950/50 border border-amber-700/50 text-amber-200 font-bold text-xs cursor-pointer transition-all">
                                ◀ Esquerda
                            </button>
                            <button id="p4BtnGoBoard" type="button" class="py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/60 text-amber-200 font-bold text-xs cursor-pointer transition-all">
                                Ir até o Quadro
                            </button>
                            <button id="p4BtnRight" type="button" class="py-2 rounded-xl bg-[#0d1522] hover:bg-amber-950/50 border border-amber-700/50 text-amber-200 font-bold text-xs cursor-pointer transition-all">
                                Direita ▶
                            </button>
                        </div>
                    </div>
                `;

                const charWrapper = container.querySelector('#p4CharacterWrapper');
                const stepPill = container.querySelector('#p4StepPill');
                const stepTitle = container.querySelector('#p4StepTitle');
                const msgBox = container.querySelector('#p4MessageBox');
                const interArea = container.querySelector('#p4InteractiveArea');
                const moveControls = container.querySelector('#p4MoveControls');
                const modelsBadge = container.querySelector('#p4ModelsBadge');
                const simBadge = container.querySelector('#p4SimBadge');

                function updateProgressBadges() {
                    modelsBadge.textContent = `Modelos: ${viewedModels.size}/4`;
                    if (viewedModels.size === 4) {
                        modelsBadge.className = 'px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-400 text-emerald-300 font-bold';
                    }
                    simBadge.textContent = `Estrutura: ${viewedSimilarities.size}/5`;
                    if (viewedSimilarities.size === 5) {
                        simBadge.className = 'px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-400 text-emerald-300 font-bold';
                    }
                }

                function setCharacterPos(x, walking) {
                    const clampedX = Math.max(20, Math.min(340, x));
                    playerX = clampedX;
                    charWrapper.style.transform = `translateX(${playerX}px)`;
                    if (walking) {
                        charWrapper.classList.add('p4-walking');
                    } else {
                        charWrapper.classList.remove('p4-walking');
                    }
                }

                function checkArrivalAtBoard() {
                    if (scene === 'walk_board' && playerX >= 325) {
                        setCharacterPos(325, false);
                        scene = 'board_models';
                        moveControls.classList.add('hidden');
                        renderModelsBoard();
                    }
                }

                function stepWalk(dx) {
                    if (scene !== 'walk_board') return;
                    setCharacterPos(Math.min(340, playerX + dx), true);
                    clearTimeout(walkTimer);
                    walkTimer = setTimeout(() => charWrapper.classList.remove('p4-walking'), 240);
                    checkArrivalAtBoard();
                }

                function walkToBoard() {
                    if (scene !== 'walk_board') return;
                    clearInterval(walkTimer);
                    charWrapper.classList.add('p4-walking');
                    walkTimer = setInterval(() => {
                        if (playerX < 330) {
                            setCharacterPos(Math.min(330, playerX + 16), true);
                        } else {
                            clearInterval(walkTimer);
                            charWrapper.classList.remove('p4-walking');
                            checkArrivalAtBoard();
                        }
                    }, 35);
                }

                function renderModelsBoard() {
                    stepPill.textContent = 'QUADRO 1 • TEORIA DOS MODELOS ATÔMICOS';
                    stepTitle.textContent = 'Clique em cada modelo atômico no quadro para ver sua explicação';
                    msgBox.innerHTML = `Selecione os 4 modelos abaixo para estudar sua evolução histórica <strong class="text-amber-300">(${viewedModels.size}/4 vistos)</strong>.`;

                    interArea.innerHTML = `
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            <button type="button" data-model="dalton" class="chalk-card p-3 rounded-xl flex flex-col items-center gap-1 cursor-pointer">
                                ${ATOM_MODELS.dalton.svg}
                                <span class="text-xs font-bold text-amber-300">Dalton</span>
                                <span class="text-[10px] text-emerald-100/80">Bola de Bilhar</span>
                            </button>
                            <button type="button" data-model="thomson" class="chalk-card p-3 rounded-xl flex flex-col items-center gap-1 cursor-pointer">
                                ${ATOM_MODELS.thomson.svg}
                                <span class="text-xs font-bold text-sky-300">Thomson</span>
                                <span class="text-[10px] text-emerald-100/80">Pudim de Passas</span>
                            </button>
                            <button type="button" data-model="rutherford" class="chalk-card p-3 rounded-xl flex flex-col items-center gap-1 cursor-pointer">
                                ${ATOM_MODELS.rutherford.svg}
                                <span class="text-xs font-bold text-orange-300">Rutherford</span>
                                <span class="text-[10px] text-emerald-100/80">Planetário</span>
                            </button>
                            <button type="button" data-model="bohr" class="chalk-card p-3 rounded-xl flex flex-col items-center gap-1 cursor-pointer">
                                ${ATOM_MODELS.bohr.svg}
                                <span class="text-xs font-bold text-emerald-300">Bohr</span>
                                <span class="text-[10px] text-emerald-100/80">Níveis de Energia</span>
                            </button>
                        </div>

                        <div id="p4ModelDetail" class="hidden chalkboard-frame p-3.5 rounded-xl items-center gap-3.5"></div>

                        <div id="p4NextBoardRow" class="hidden justify-end pt-1">
                            <button id="btnToSimilarityBoard" type="button" class="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#101926] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                Próximo Quadro: Estrutura e Semelhanças Atômicas ➔
                            </button>
                        </div>
                    `;

                    const detailBox = interArea.querySelector('#p4ModelDetail');
                    const nextRow = interArea.querySelector('#p4NextBoardRow');

                    interArea.querySelectorAll('[data-model]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const key = btn.getAttribute('data-model');
                            const info = ATOM_MODELS[key];
                            viewedModels.add(key);
                            updateProgressBadges();

                            interArea.querySelectorAll('[data-model]').forEach(b => b.classList.remove('chalk-card-active'));
                            btn.classList.add('chalk-card-active');

                            detailBox.classList.remove('hidden');
                            detailBox.classList.add('flex');
                            detailBox.innerHTML = `
                                <div class="shrink-0">${info.svg}</div>
                                <div class="space-y-1">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="text-sm font-bold text-white">${info.name}</span>
                                        <span class="px-2 py-0.5 rounded-md text-[10px] font-bold border ${info.badgeClass}">${info.nickname}</span>
                                    </div>
                                    <p class="text-xs sm:text-sm text-emerald-50/95 leading-snug">${info.summary}</p>
                                </div>
                            `;

                            msgBox.innerHTML = `Modelo selecionado: <b class="text-amber-300">${info.name}</b> • <span class="text-emerald-300">(${viewedModels.size}/4 modelos explorados)</span>`;

                            if (viewedModels.size === 4) {
                                nextRow.classList.remove('hidden');
                                nextRow.classList.add('flex');
                            }
                        });
                    });

                    nextRow.querySelector('#btnToSimilarityBoard').addEventListener('click', () => {
                        scene = 'board_similarity';
                        renderSimilarityBoard();
                    });
                }

                function renderSimilarityBoard() {
                    stepPill.textContent = 'QUADRO 2 • ESTRUTURA E SEMELHANÇAS ATÔMICAS';
                    stepTitle.textContent = 'Clique nos tópicos abaixo para revisar Z, A e Semelhanças Atômicas';
                    msgBox.innerHTML = `Explore os 5 conceitos no quadro <strong class="text-amber-300">(${viewedSimilarities.size}/5 vistos)</strong> para liberar a conclusão da aula.`;

                    interArea.innerHTML = `
                        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
                            <button type="button" data-sim="estrutura" class="chalk-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-amber-300">Estrutura</div>
                                <div class="text-[10px] text-emerald-100/80 mt-0.5">Z, A, p, n, e⁻</div>
                            </button>
                            <button type="button" data-sim="isotopos" class="chalk-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-sky-300">Isótopos</div>
                                <div class="text-[10px] text-emerald-100/80 mt-0.5">Mesmo Z (p)</div>
                            </button>
                            <button type="button" data-sim="isobaros" class="chalk-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-orange-300">Isóbaros</div>
                                <div class="text-[10px] text-emerald-100/80 mt-0.5">Mesma Massa (A)</div>
                            </button>
                            <button type="button" data-sim="isotonos" class="chalk-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-emerald-300">Isótonos</div>
                                <div class="text-[10px] text-emerald-100/80 mt-0.5">Mesmo n</div>
                            </button>
                            <button type="button" data-sim="isoeletronicos" class="chalk-card p-2.5 rounded-xl text-center cursor-pointer col-span-2 sm:col-span-1">
                                <div class="text-xs font-extrabold text-purple-300">Isoeletrônicos</div>
                                <div class="text-[10px] text-emerald-100/80 mt-0.5">Mesmo nº e⁻</div>
                            </button>
                        </div>

                        <div id="p4SimDetail" class="hidden chalkboard-frame p-3.5 rounded-xl flex-col gap-1.5"></div>

                        <div id="p4FinishRow" class="hidden flex-wrap items-center justify-between gap-2 pt-1">
                            <button id="btnReplayPhase4" type="button" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-bold text-xs cursor-pointer transition-all">
                                Rever Aula
                            </button>
                            <button id="btnCompletePhase4" type="button" class="px-5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                Concluir Fase ➔
                            </button>
                        </div>
                    `;

                    const simDetail = interArea.querySelector('#p4SimDetail');
                    const finishRow = interArea.querySelector('#p4FinishRow');

                    interArea.querySelectorAll('[data-sim]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const key = btn.getAttribute('data-sim');
                            const info = SIMILARITY_TOPICS[key];
                            viewedSimilarities.add(key);
                            updateProgressBadges();

                            interArea.querySelectorAll('[data-sim]').forEach(b => b.classList.remove('chalk-card-active'));
                            btn.classList.add('chalk-card-active');

                            simDetail.classList.remove('hidden');
                            simDetail.classList.add('flex');
                            simDetail.innerHTML = `
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <span class="text-sm font-bold text-amber-200">${info.title}</span>
                                    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">${info.badge}</span>
                                </div>
                                <div class="px-2.5 py-1 rounded-lg bg-[#081710] border border-emerald-700/50 font-mono text-xs text-amber-300">
                                    ${info.formula}
                                </div>
                                <p class="text-xs sm:text-sm text-emerald-50/95 leading-snug">${info.detail}</p>
                            `;

                            msgBox.innerHTML = `Tópico aberto: <b class="text-amber-300">${info.title}</b> • <span class="text-emerald-300">(${viewedSimilarities.size}/5 conceitos vistos)</span>`;

                            if (viewedSimilarities.size === 5) {
                                finishRow.classList.remove('hidden');
                                finishRow.classList.add('flex');
                            }
                        });
                    });

                    finishRow.querySelector('#btnReplayPhase4').addEventListener('click', () => {
                        scene = 'walk_board';
                        viewedModels.clear();
                        viewedSimilarities.clear();
                        updateProgressBadges();
                        modelsBadge.className = 'px-2.5 py-1 rounded-lg bg-[#142e21] border border-emerald-700/60 text-emerald-200';
                        simBadge.className = 'px-2.5 py-1 rounded-lg bg-[#142e21] border border-emerald-700/60 text-emerald-200';
                        setCharacterPos(48, false);
                        stepPill.textContent = 'SALA DE AULA • PASSO 1';
                        stepTitle.textContent = 'Caminhe até o quadro-negro da sala de aula';
                        msgBox.innerHTML = 'Caminhe até o <b class="text-amber-300">Quadro-Negro</b> para abrir a aula interativa sobre os modelos atômicos.';
                        interArea.innerHTML = '';
                        moveControls.classList.remove('hidden');
                    });

                    finishRow.querySelector('#btnCompletePhase4').addEventListener('click', () => {
                        msgBox.innerHTML = '<span class="text-emerald-300 font-bold">✓ Fase 4 concluída!</span> Você revisou os modelos atômicos, a estrutura do átomo e as semelhanças atômicas.';
                        const btnDone = finishRow.querySelector('#btnCompletePhase4');
                        btnDone.disabled = true;
                        btnDone.textContent = 'Fase Concluída ✓';
                        btnDone.classList.add('opacity-70');
                        if (typeof window.completeCurrentPhase === 'function') {
                            window.completeCurrentPhase(4);
                        }
                    });
                }

                container.querySelector('#p4BtnLeft').addEventListener('click', () => stepWalk(-32));
                container.querySelector('#p4BtnRight').addEventListener('click', () => stepWalk(32));
                container.querySelector('#p4BtnGoBoard').addEventListener('click', walkToBoard);

                const keyHandler = (e) => {
                    if (!document.body.contains(charWrapper)) {
                        window.removeEventListener('keydown', keyHandler);
                        clearInterval(walkTimer);
                        return;
                    }
                    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') stepWalk(-32);
                    if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') stepWalk(32);
                };
                window.addEventListener('keydown', keyHandler);

                setCharacterPos(playerX, false);
            }
        },

        // FASE 5: OBSERVATÓRIO & TABELA PERIÓDICA
        {
            phase: 5,
            title: 'Observatório Cósmico: Tabela Periódica & Origem dos Elementos',
            desc: 'Explore a Tabela Periódica, suas propriedades periódicas, a constituição dos seres vivos e do meio ambiente e o surgimento do Universo e do Sistema Solar.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;

                let scene = 'walk_observatory';
                let playerX = 48;
                let walkTimer = null;
                let viewedPeriodic = new Set();
                let viewedOrigins = new Set();

                const PERIODIC_TOPICS = {
                    organizacao: {
                        name: '1. Organização da Tabela Periódica',
                        badge: '7 Períodos • 18 Grupos',
                        formula: 'Períodos (linhas) = nº de camadas  |  Grupos (colunas) = elétrons de valência',
                        summary: 'Organizada em ordem crescente de Número Atômico (Z). Divide-se em Metais (maioria, bons condutores), Ametais (tendência a ganhar e⁻), Semimetais e Gases Nobres (Grupo 18, estáveis e pouco reativos).',
                        svg: `<svg viewBox="0 0 110 110" class="w-24 h-24 mx-auto" fill="none">
                            <rect x="12" y="24" width="12" height="62" rx="2" fill="#38bdf8" opacity="0.85"/>
                            <rect x="26" y="34" width="12" height="52" rx="2" fill="#22d3ee" opacity="0.85"/>
                            <rect x="40" y="52" width="32" height="34" rx="2" fill="#fbbf24" opacity="0.85"/>
                            <rect x="74" y="34" width="14" height="52" rx="2" fill="#34d399" opacity="0.85"/>
                            <rect x="90" y="24" width="10" height="62" rx="2" fill="#c084fc" opacity="0.9"/>
                            <text x="55" y="18" text-anchor="middle" fill="#e2e8f0" font-size="8.5" font-weight="bold">TABELA PERIÓDICA</text>
                        </svg>`
                    },
                    raio: {
                        name: '2. Raio Atômico (Tamanho do Átomo)',
                        badge: 'Cresce: ⬇ e ⬅',
                        formula: 'Maior Raio: Césio / Frâncio (inferior esquerdo)  |  Menor Raio: Hélio (superior direito)',
                        summary: 'É a metade da distância entre os núcleos de dois átomos vizinhos. Aumenta de cima para baixo (mais camadas eletrônicas) e da direita para a esquerda (menor atração nuclear sobre a eletrosfera).',
                        svg: `<svg viewBox="0 0 110 110" class="w-24 h-24 mx-auto" fill="none">
                            <circle cx="34" cy="74" r="22" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.2"/>
                            <circle cx="34" cy="74" r="4" fill="#38bdf8"/>
                            <circle cx="80" cy="34" r="10" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="2"/>
                            <circle cx="80" cy="34" r="2.5" fill="#fbbf24"/>
                            <path d="M84 52V84M84 84L79 78M84 84L89 78" stroke="#34d399" stroke-width="2.4" stroke-linecap="round"/>
                            <path d="M72 22H36M36 22L42 17M36 22L42 27" stroke="#34d399" stroke-width="2.4" stroke-linecap="round"/>
                        </svg>`
                    },
                    eletronegatividade: {
                        name: '3. Eletronegatividade (Atração por Elétrons)',
                        badge: 'Cresce: ⬆ e ➡ (F > O > N)',
                        formula: 'Fila da Eletronegatividade: F > O > N > Cl > Br > I > S > C > P > H',
                        summary: 'Mede a tendência de um átomo atrair elétrons em uma ligação química. Cresce de baixo para cima e da esquerda para a direita. O Flúor (F) é o elemento mais eletronegativo; Gases Nobres não entram na escala.',
                        svg: `<svg viewBox="0 0 110 110" class="w-24 h-24 mx-auto" fill="none">
                            <circle cx="72" cy="40" r="18" fill="rgba(244,63,94,0.28)" stroke="#fb7185" stroke-width="2.4"/>
                            <text x="72" y="45" text-anchor="middle" fill="#fecdd3" font-size="14" font-weight="bold">F</text>
                            <circle cx="32" cy="72" r="6" fill="#38bdf8"/>
                            <text x="32" y="75" text-anchor="middle" fill="#06101e" font-size="8" font-weight="bold">e⁻</text>
                            <path d="M41 65L56 53" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
                            <path d="M50 52H57V59" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>`
                    },
                    ionizacao: {
                        name: '4. Energia de Ionização (Arrancar e⁻)',
                        badge: 'Cresce: ⬆ e ➡',
                        formula: 'Átomo(g) + Energia ➔ Cátion⁺(g) + e⁻',
                        summary: 'É a energia mínima necessária para remover um elétron de um átomo isolado no estado gasoso. Quanto menor o raio atômico, mais perto do núcleo está o elétron e mais difícil é arrancá-lo.',
                        svg: `<svg viewBox="0 0 110 110" class="w-24 h-24 mx-auto" fill="none">
                            <circle cx="46" cy="58" r="24" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 3"/>
                            <circle cx="46" cy="58" r="8" fill="#fb923c"/>
                            <text x="46" y="61" text-anchor="middle" fill="#06101e" font-size="9" font-weight="bold">+</text>
                            <circle cx="88" cy="26" r="6" fill="#34d399"/>
                            <text x="88" y="29" text-anchor="middle" fill="#06101e" font-size="8" font-weight="bold">e⁻</text>
                            <path d="M64 44L80 32" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
                            <path d="M73 31H81V39" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>`
                    }
                };

                const ORIGIN_TOPICS = {
                    universo: {
                        title: 'Surgimento do Universo (Big Bang & Estrelas)',
                        badge: 'Cosmoquímica • H e He',
                        formula: 'Big Bang (~13,8 bi anos): 75% Hidrogênio (H) + 25% Hélio (He)',
                        detail: 'Nos primeiros minutos após o Big Bang formaram-se apenas os elementos mais leves: Hidrogênio e Hélio. Todos os elementos mais pesados (Carbono, Oxigênio, Ferro, Ouro) foram forjados depois no interior das estrelas por fusão nuclear e espalhados por supernovas.'
                    },
                    sistema_solar: {
                        title: 'Formação do Sistema Solar e dos Planetas',
                        badge: 'Nebulosa Solar (~4,6 bi anos)',
                        formula: 'Planetas Rochosos (Fe, Si, O, Mg) vs. Gigantes Gasosos (H, He)',
                        detail: 'O colapso gravitacional de uma nuvem de gás e poeira rica em elementos estelares formou o Sol no centro. Perto do Sol, o calor manteve elementos pesados e rochosos (Mercúrio, Vênus, Terra, Marte); mais longe, formaram-se os gigantes gasosos e gelados.'
                    },
                    meio_ambiente: {
                        title: 'Constituição Elementar do Meio Ambiente',
                        badge: 'Crosta Terrestre & Atmosfera',
                        formula: 'Crosta: O (46,6%), Si (27,7%), Al, Fe, Ca  |  Ar: N₂ (78%), O₂ (21%)',
                        detail: 'Na crosta terrestre predominam Oxigênio e Silício (formando os silicatos das rochas e solos). Nos oceanos predomina a água (H₂O), e na atmosfera predominam os gases Nitrogênio (N₂) e Oxigênio (O₂), essenciais aos ciclos biogeoquímicos.'
                    },
                    seres_vivos: {
                        title: 'Constituição Elementar dos Seres Vivos (CHONPS)',
                        badge: 'Bioquímica da Vida',
                        formula: 'CHONPS: Carbono (C), Hidrogênio (H), Oxigênio (O), Nitrogênio (N), Fósforo (P), Enxofre (S)',
                        detail: 'Cerca de 96% da massa dos seres vivos é formada por apenas 4 elementos: O, C, H e N. Junto com P (DNA e ATP) e S (proteínas), formam as biomoléculas. Sais minerais como Ca (ossos), Fe (hemoglobina) e Na/K (impulsos nervosos) atuam como micronutrientes vitais.'
                    }
                };

                container.innerHTML = `
                    <style>
                        #chem-phase5-observatory, #chem-phase5-observatory * {
                            scrollbar-width: none !important;
                            -ms-overflow-style: none !important;
                        }
                        #chem-phase5-observatory::-webkit-scrollbar,
                        #chem-phase5-observatory *::-webkit-scrollbar {
                            display: none !important;
                            width: 0 !important;
                            height: 0 !important;
                        }
                        @keyframes p5BobWalk {
                            0%, 100% { transform: translateY(0px); }
                            50% { transform: translateY(-4px); }
                        }
                        @keyframes p5LegFront {
                            0%, 100% { transform: rotate(20deg); }
                            50% { transform: rotate(-20deg); }
                        }
                        @keyframes p5LegBack {
                            0%, 100% { transform: rotate(-20deg); }
                            50% { transform: rotate(20deg); }
                        }
                        @keyframes p5ArmSwing {
                            0%, 100% { transform: rotate(-14deg); }
                            50% { transform: rotate(14deg); }
                        }
                        @keyframes p5StarTwinkle {
                            0%, 100% { opacity: 0.35; }
                            50% { opacity: 1; }
                        }
                        .p5-walking .p5-body-bob {
                            animation: p5BobWalk 0.45s linear infinite;
                        }
                        .p5-walking .p5-leg-l {
                            transform-origin: 54px 124px;
                            animation: p5LegFront 0.45s linear infinite;
                        }
                        .p5-walking .p5-leg-r {
                            transform-origin: 68px 124px;
                            animation: p5LegBack 0.45s linear infinite;
                        }
                        .p5-walking .p5-arm-l {
                            transform-origin: 36px 82px;
                            animation: p5ArmSwing 0.45s linear infinite;
                        }
                        .p5-walking .p5-arm-r {
                            transform-origin: 86px 82px;
                            animation: p5ArmSwing 0.45s linear infinite reverse;
                        }
                        .p5-star {
                            animation: p5StarTwinkle 2.4s ease-in-out infinite;
                        }
                        .obs-shell {
                            background: linear-gradient(180deg, #162038 0%, #0d1424 100%);
                            border: 1px solid rgba(129, 140, 248, 0.38);
                            box-shadow: 0 12px 32px rgba(4, 10, 20, 0.65);
                        }
                        .obs-wall {
                            background: radial-gradient(circle at 65% 24%, #1e2b52 0%, #121a36 62%, #0a0f21 100%);
                        }
                        .obs-panel-frame {
                            background: linear-gradient(145deg, #132240 0%, #0c162b 100%);
                            border: 3px solid #6366f1;
                            box-shadow: inset 0 0 24px rgba(56, 189, 248, 0.14), 0 6px 16px rgba(0, 0, 0, 0.45);
                        }
                        .obs-floor {
                            background: linear-gradient(180deg, #3b4266 0%, #232842 100%);
                            border-top: 3px solid #818cf8;
                        }
                        .obs-card {
                            background: rgba(15, 24, 46, 0.9);
                            border: 1.5px solid rgba(129, 140, 248, 0.3);
                            transition: all 0.18s ease;
                        }
                        .obs-card:hover {
                            border-color: #38bdf8;
                            transform: translateY(-2px);
                            box-shadow: 0 6px 14px rgba(0, 0, 0, 0.35);
                        }
                        .obs-card-active {
                            background: rgba(23, 37, 71, 0.98);
                            border: 2px solid #fbbf24 !important;
                            box-shadow: 0 0 18px rgba(251, 191, 36, 0.24);
                        }
                    </style>

                    <div id="chem-phase5-observatory" class="obs-shell p-3 sm:p-4 max-w-4xl mx-auto rounded-2xl text-slate-100 flex flex-col gap-3 select-none font-sans overflow-hidden">
                        <div class="flex flex-wrap items-center justify-between gap-2 bg-[#0b1121]/90 px-4 py-2.5 rounded-xl border border-indigo-400/30">
                            <div>
                                <span id="p5StepPill" class="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-400/40">
                                    OBSERVATÓRIO • PASSO 1
                                </span>
                                <h2 id="p5StepTitle" class="text-sm sm:text-base font-bold text-indigo-50 mt-0.5">
                                    Caminhe até o Painel Periódico e o Telescópio
                                </h2>
                            </div>

                            <div class="flex items-center gap-1.5 text-xs font-semibold">
                                <span id="p5PeriodicBadge" class="px-2.5 py-1 rounded-lg bg-[#15203b] border border-indigo-500/50 text-indigo-200">
                                    Tabela: 0/4
                                </span>
                                <span id="p5OriginBadge" class="px-2.5 py-1 rounded-lg bg-[#15203b] border border-indigo-500/50 text-indigo-200">
                                    Vida & Cosmos: 0/4
                                </span>
                            </div>
                        </div>

                        <div id="p5RoomStage" class="obs-wall relative h-[200px] sm:h-[220px] rounded-xl overflow-hidden border-2 border-indigo-500/40">
                            <div class="absolute inset-0 pointer-events-none">
                                <svg viewBox="0 0 640 190" class="w-full h-full" fill="none">
                                    <circle class="p5-star" cx="55" cy="30" r="1.8" fill="#fef08a"/>
                                    <circle class="p5-star" cx="120" cy="52" r="1.5" fill="#e0f2fe" style="animation-delay:0.6s"/>
                                    <circle class="p5-star" cx="195" cy="25" r="2" fill="#fde047" style="animation-delay:1.1s"/>
                                    <circle class="p5-star" cx="270" cy="48" r="1.4" fill="#c7d2fe"/>
                                    <circle class="p5-star" cx="345" cy="22" r="1.8" fill="#fef08a" style="animation-delay:0.4s"/>
                                    <circle class="p5-star" cx="590" cy="32" r="2" fill="#38bdf8" style="animation-delay:0.9s"/>
                                    <circle cx="96" cy="48" r="16" fill="#f59e0b" opacity="0.88"/>
                                    <ellipse cx="96" cy="48" rx="28" ry="6" transform="rotate(-18 96 48)" stroke="#fde68a" stroke-width="2.2"/>
                                    <circle cx="510" cy="42" r="36" fill="rgba(99,102,241,0.16)"/>
                                </svg>
                            </div>

                            <div id="p5ObservatoryProp" class="absolute right-4 sm:right-7 bottom-8 flex items-end gap-3">
                                <div class="obs-panel-frame rounded-lg p-2.5 w-[185px] sm:w-[225px] mb-1">
                                    <div class="flex items-center justify-between border-b border-indigo-300/20 pb-1 mb-1.5">
                                        <span class="text-[9px] font-bold tracking-wider text-amber-300 uppercase">Tabela Periódica</span>
                                        <span class="text-[9px] text-cyan-300 font-mono">118 Elementos</span>
                                    </div>
                                    <svg viewBox="0 0 180 62" class="w-full h-12" fill="none">
                                        <rect x="4" y="4" width="14" height="54" rx="2" fill="#38bdf8"/>
                                        <rect x="20" y="14" width="14" height="44" rx="2" fill="#22d3ee"/>
                                        <rect x="36" y="28" width="76" height="30" rx="2" fill="#fbbf24"/>
                                        <rect x="114" y="14" width="44" height="44" rx="2" fill="#34d399"/>
                                        <rect x="160" y="4" width="14" height="54" rx="2" fill="#c084fc"/>
                                    </svg>
                                </div>

                                <div class="hidden sm:flex flex-col items-center">
                                    <svg viewBox="0 0 86 105" class="w-20 h-24" fill="none">
                                        <line x1="43" y1="56" x2="22" y2="102" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
                                        <line x1="43" y1="56" x2="64" y2="102" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
                                        <line x1="43" y1="56" x2="43" y2="102" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
                                        <g transform="rotate(-32 43 48)">
                                            <rect x="16" y="40" width="56" height="14" rx="4" fill="#e2e8f0" stroke="#38bdf8" stroke-width="2"/>
                                            <rect x="66" y="38" width="10" height="18" rx="2" fill="#0284c7"/>
                                            <rect x="10" y="43" width="8" height="8" rx="1.5" fill="#fbbf24"/>
                                        </g>
                                        <circle cx="43" cy="54" r="5" fill="#fbbf24"/>
                                    </svg>
                                </div>
                            </div>

                            <div class="obs-floor absolute inset-x-0 bottom-0 h-8"></div>

                            <div id="p5CharacterWrapper" class="absolute bottom-5 left-0 z-10" style="transform: translateX(48px);">
                                <svg id="p5CharacterSvg" viewBox="0 0 122 162" class="w-24 h-36 overflow-visible" fill="none">
                                    <g class="p5-body-bob">
                                        <ellipse cx="61" cy="154" rx="24" ry="5" fill="#090d1a" opacity="0.6"/>

                                        <g class="p5-leg-l">
                                            <rect x="46" y="122" width="10" height="24" rx="4" fill="#cbd5e1"/>
                                            <path d="M40 144C40 140 45 138 51 138C57 138 61 140 61 144V150H40V144Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
                                            <line x1="43" y1="146" x2="57" y2="146" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round"/>
                                        </g>
                                        <g class="p5-leg-r">
                                            <rect x="66" y="122" width="10" height="24" rx="4" fill="#cbd5e1"/>
                                            <path d="M61 144C61 140 65 138 71 138C77 138 82 140 82 144V150H61V144Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
                                            <line x1="64" y1="146" x2="78" y2="146" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round"/>
                                        </g>

                                        <g class="p5-arm-l">
                                            <path d="M41 75L23 105L30 109L47 83Z" fill="#f8fafc" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round"/>
                                            <circle cx="24" cy="110" r="6" fill="#e6a87c" stroke="#c5855b" stroke-width="1.3"/>
                                        </g>

                                        <g class="p5-arm-r">
                                            <path d="M81 75L99 105L92 109L75 83Z" fill="#f8fafc" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round"/>
                                            <circle cx="98" cy="110" r="6" fill="#e6a87c" stroke="#c5855b" stroke-width="1.3"/>
                                        </g>

                                        <path d="M41 72L52 68L61 78L70 68L81 72L85 125H37L41 72Z" fill="#f8fafc" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
                                        <path d="M52 68L61 88L70 68" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round"/>
                                        <rect x="65" y="96" width="11" height="12" rx="2.5" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>

                                        <circle cx="61" cy="44" r="21" fill="#e6a87c" stroke="#38bdf8" stroke-width="1.6"/>
                                        <path d="M40 41C41 24 51 19 63 20C76 21 82 29 82 40C74 34 52 34 40 41Z" fill="#22d3ee"/>
                                        <path d="M47 38C49 36 52 36 54 38M68 38C70 36 73 36 75 38" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
                                        <circle cx="51" cy="43" r="2.3" fill="#0f172a"/>
                                        <circle cx="71" cy="43" r="2.3" fill="#0f172a"/>
                                        <path d="M55 52C58 55 64 55 67 52" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
                                    </g>
                                </svg>
                            </div>
                        </div>

                        <div id="p5MessageBox" class="bg-[#111933] border border-indigo-400/40 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-indigo-50 leading-snug">
                            Caminhe até o <b class="text-amber-300">Painel da Tabela Periódica</b> para explorar os elementos químicos, os seres vivos e o cosmos.
                        </div>

                        <div id="p5InteractiveArea" class="flex flex-col gap-2.5"></div>

                        <div id="p5MoveControls" class="grid grid-cols-3 gap-2">
                            <button id="p5BtnLeft" type="button" class="py-2 rounded-xl bg-[#0b1121] hover:bg-indigo-950/60 border border-indigo-500/50 text-indigo-200 font-bold text-xs cursor-pointer transition-all">
                                ◀ Esquerda
                            </button>
                            <button id="p5BtnGoObs" type="button" class="py-2 rounded-xl bg-indigo-500/25 hover:bg-indigo-500/35 border border-indigo-400/60 text-indigo-200 font-bold text-xs cursor-pointer transition-all">
                                Ir até o Painel & Telescópio
                            </button>
                            <button id="p5BtnRight" type="button" class="py-2 rounded-xl bg-[#0b1121] hover:bg-indigo-950/60 border border-indigo-500/50 text-indigo-200 font-bold text-xs cursor-pointer transition-all">
                                Direita ▶
                            </button>
                        </div>
                    </div>
                `;

                const charWrapper = container.querySelector('#p5CharacterWrapper');
                const stepPill = container.querySelector('#p5StepPill');
                const stepTitle = container.querySelector('#p5StepTitle');
                const msgBox = container.querySelector('#p5MessageBox');
                const interArea = container.querySelector('#p5InteractiveArea');
                const moveControls = container.querySelector('#p5MoveControls');
                const periodicBadge = container.querySelector('#p5PeriodicBadge');
                const originBadge = container.querySelector('#p5OriginBadge');

                function updateProgressBadges() {
                    periodicBadge.textContent = `Tabela: ${viewedPeriodic.size}/4`;
                    if (viewedPeriodic.size === 4) {
                        periodicBadge.className = 'px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-400 text-emerald-300 font-bold';
                    }
                    originBadge.textContent = `Vida & Cosmos: ${viewedOrigins.size}/4`;
                    if (viewedOrigins.size === 4) {
                        originBadge.className = 'px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-400 text-emerald-300 font-bold';
                    }
                }

                function setCharacterPos(x, walking) {
                    const clampedX = Math.max(20, Math.min(340, x));
                    playerX = clampedX;
                    charWrapper.style.transform = `translateX(${playerX}px)`;
                    if (walking) {
                        charWrapper.classList.add('p5-walking');
                    } else {
                        charWrapper.classList.remove('p5-walking');
                    }
                }

                function checkArrivalAtObs() {
                    if (scene === 'walk_observatory' && playerX >= 325) {
                        setCharacterPos(325, false);
                        scene = 'panel_periodic';
                        moveControls.classList.add('hidden');
                        renderPeriodicPanel();
                    }
                }

                function stepWalk(dx) {
                    if (scene !== 'walk_observatory') return;
                    setCharacterPos(Math.min(340, playerX + dx), true);
                    clearTimeout(walkTimer);
                    walkTimer = setTimeout(() => charWrapper.classList.remove('p5-walking'), 240);
                    checkArrivalAtObs();
                }

                function walkToObservatory() {
                    if (scene !== 'walk_observatory') return;
                    clearInterval(walkTimer);
                    charWrapper.classList.add('p5-walking');
                    walkTimer = setInterval(() => {
                        if (playerX < 330) {
                            setCharacterPos(Math.min(330, playerX + 16), true);
                        } else {
                            clearInterval(walkTimer);
                            charWrapper.classList.remove('p5-walking');
                            checkArrivalAtObs();
                        }
                    }, 35);
                }

                function renderPeriodicPanel() {
                    stepPill.textContent = 'ESTAÇÃO 1 • TABELA E PROPRIEDADES PERIÓDICAS';
                    stepTitle.textContent = 'Clique nos 4 cartões para explorar a Tabela Periódica e suas tendências';
                    msgBox.innerHTML = `Selecione cada tema abaixo <strong class="text-amber-300">(${viewedPeriodic.size}/4 vistos)</strong> para liberar a estação do Universo e dos Seres Vivos.`;

                    interArea.innerHTML = `
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            <button type="button" data-per="organizacao" class="obs-card p-3 rounded-xl flex flex-col items-center gap-1 cursor-pointer">
                                ${PERIODIC_TOPICS.organizacao.svg}
                                <span class="text-xs font-bold text-indigo-300">Organização</span>
                                <span class="text-[10px] text-slate-300">Grupos & Períodos</span>
                            </button>
                            <button type="button" data-per="raio" class="obs-card p-3 rounded-xl flex flex-col items-center gap-1 cursor-pointer">
                                ${PERIODIC_TOPICS.raio.svg}
                                <span class="text-xs font-bold text-sky-300">Raio Atômico</span>
                                <span class="text-[10px] text-slate-300">Tamanho do Átomo</span>
                            </button>
                            <button type="button" data-per="eletronegatividade" class="obs-card p-3 rounded-xl flex flex-col items-center gap-1 cursor-pointer">
                                ${PERIODIC_TOPICS.eletronegatividade.svg}
                                <span class="text-xs font-bold text-rose-300">Eletronegatividade</span>
                                <span class="text-[10px] text-slate-300">Atração por e⁻</span>
                            </button>
                            <button type="button" data-per="ionizacao" class="obs-card p-3 rounded-xl flex flex-col items-center gap-1 cursor-pointer">
                                ${PERIODIC_TOPICS.ionizacao.svg}
                                <span class="text-xs font-bold text-amber-300">Ionização</span>
                                <span class="text-[10px] text-slate-300">Remover Elétron</span>
                            </button>
                        </div>

                        <div id="p5PeriodicDetail" class="hidden obs-panel-frame p-3.5 rounded-xl items-center gap-3.5"></div>

                        <div id="p5NextStationRow" class="hidden justify-end pt-1">
                            <button id="btnToOriginStation" type="button" class="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#101926] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                Próxima Estação: Seres Vivos, Meio Ambiente e Cosmos ➔
                            </button>
                        </div>
                    `;

                    const detailBox = interArea.querySelector('#p5PeriodicDetail');
                    const nextRow = interArea.querySelector('#p5NextStationRow');

                    interArea.querySelectorAll('[data-per]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const key = btn.getAttribute('data-per');
                            const info = PERIODIC_TOPICS[key];
                            viewedPeriodic.add(key);
                            updateProgressBadges();

                            interArea.querySelectorAll('[data-per]').forEach(b => b.classList.remove('obs-card-active'));
                            btn.classList.add('obs-card-active');

                            detailBox.classList.remove('hidden');
                            detailBox.classList.add('flex');
                            detailBox.innerHTML = `
                                <div class="shrink-0">${info.svg}</div>
                                <div class="space-y-1">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="text-sm font-bold text-white">${info.name}</span>
                                        <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/25 text-indigo-200 border border-indigo-400/50">${info.badge}</span>
                                    </div>
                                    <div class="px-2.5 py-1 rounded-lg bg-[#091124] border border-indigo-500/40 font-mono text-xs text-amber-300">
                                        ${info.formula}
                                    </div>
                                    <p class="text-xs sm:text-sm text-slate-100 leading-snug">${info.summary}</p>
                                </div>
                            `;

                            msgBox.innerHTML = `Tema aberto: <b class="text-amber-300">${info.name}</b> • <span class="text-emerald-300">(${viewedPeriodic.size}/4 explorados)</span>`;

                            if (viewedPeriodic.size === 4) {
                                nextRow.classList.remove('hidden');
                                nextRow.classList.add('flex');
                            }
                        });
                    });

                    nextRow.querySelector('#btnToOriginStation').addEventListener('click', () => {
                        scene = 'panel_origins';
                        renderOriginsPanel();
                    });
                }

                function renderOriginsPanel() {
                    stepPill.textContent = 'ESTAÇÃO 2 • SERES VIVOS, MEIO AMBIENTE & COSMOS';
                    stepTitle.textContent = 'Clique nos 4 temas para conectar os elementos químicos à vida e ao Universo';
                    msgBox.innerHTML = `Explore os 4 tópicos abaixo <strong class="text-amber-300">(${viewedOrigins.size}/4 vistos)</strong> para concluir a Fase 5.`;

                    interArea.innerHTML = `
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            <button type="button" data-orig="universo" class="obs-card p-3 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-amber-300">🌌 Universo</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Big Bang & Estrelas</div>
                            </button>
                            <button type="button" data-orig="sistema_solar" class="obs-card p-3 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-sky-300">🪐 Sistema Solar</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Planetas Rochosos & Gasosos</div>
                            </button>
                            <button type="button" data-orig="meio_ambiente" class="obs-card p-3 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-emerald-300">🌍 Meio Ambiente</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Crosta, Água & Ar</div>
                            </button>
                            <button type="button" data-orig="seres_vivos" class="obs-card p-3 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-rose-300">🧬 Seres Vivos</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Elementos CHONPS</div>
                            </button>
                        </div>

                        <div id="p5OriginDetail" class="hidden obs-panel-frame p-3.5 rounded-xl flex-col gap-1.5"></div>

                        <div id="p5FinishRow" class="hidden flex-wrap items-center justify-between gap-2 pt-1">
                            <button id="btnReplayPhase5" type="button" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-bold text-xs cursor-pointer transition-all">
                                Rever Estações
                            </button>
                            <button id="btnCompletePhase5" type="button" class="px-5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                Concluir Fase ➔
                            </button>
                        </div>
                    `;

                    const origDetail = interArea.querySelector('#p5OriginDetail');
                    const finishRow = interArea.querySelector('#p5FinishRow');

                    interArea.querySelectorAll('[data-orig]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const key = btn.getAttribute('data-orig');
                            const info = ORIGIN_TOPICS[key];
                            viewedOrigins.add(key);
                            updateProgressBadges();

                            interArea.querySelectorAll('[data-orig]').forEach(b => b.classList.remove('obs-card-active'));
                            btn.classList.add('obs-card-active');

                            origDetail.classList.remove('hidden');
                            origDetail.classList.add('flex');
                            origDetail.innerHTML = `
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <span class="text-sm font-bold text-amber-200">${info.title}</span>
                                    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/25 text-indigo-200 border border-indigo-400/50">${info.badge}</span>
                                </div>
                                <div class="px-2.5 py-1 rounded-lg bg-[#091124] border border-indigo-500/40 font-mono text-xs text-amber-300">
                                    ${info.formula}
                                </div>
                                <p class="text-xs sm:text-sm text-slate-100 leading-snug">${info.detail}</p>
                            `;

                            msgBox.innerHTML = `Tópico aberto: <b class="text-amber-300">${info.title}</b> • <span class="text-emerald-300">(${viewedOrigins.size}/4 conceitos vistos)</span>`;

                            if (viewedOrigins.size === 4) {
                                finishRow.classList.remove('hidden');
                                finishRow.classList.add('flex');
                            }
                        });
                    });

                    finishRow.querySelector('#btnReplayPhase5').addEventListener('click', () => {
                        scene = 'walk_observatory';
                        viewedPeriodic.clear();
                        viewedOrigins.clear();
                        updateProgressBadges();
                        periodicBadge.className = 'px-2.5 py-1 rounded-lg bg-[#15203b] border border-indigo-500/50 text-indigo-200';
                        originBadge.className = 'px-2.5 py-1 rounded-lg bg-[#15203b] border border-indigo-500/50 text-indigo-200';
                        setCharacterPos(48, false);
                        stepPill.textContent = 'OBSERVATÓRIO • PASSO 1';
                        stepTitle.textContent = 'Caminhe até o Painel Periódico e o Telescópio';
                        msgBox.innerHTML = 'Caminhe até o <b class="text-amber-300">Painel da Tabela Periódica</b> para explorar os elementos químicos, os seres vivos e o cosmos.';
                        interArea.innerHTML = '';
                        moveControls.classList.remove('hidden');
                    });

                    finishRow.querySelector('#btnCompletePhase5').addEventListener('click', () => {
                        msgBox.innerHTML = '<span class="text-emerald-300 font-bold">✓ Fase 5 concluída!</span> Você dominou a Tabela Periódica, suas propriedades e a origem dos elementos na vida e no Universo.';
                        const btnDone = finishRow.querySelector('#btnCompletePhase5');
                        btnDone.disabled = true;
                        btnDone.textContent = 'Fase Concluída ✓';
                        btnDone.classList.add('opacity-70');
                        if (typeof window.completeCurrentPhase === 'function') {
                            window.completeCurrentPhase(5);
                        }
                    });
                }

                container.querySelector('#p5BtnLeft').addEventListener('click', () => stepWalk(-32));
                container.querySelector('#p5BtnRight').addEventListener('click', () => stepWalk(32));
                container.querySelector('#p5BtnGoObs').addEventListener('click', walkToObservatory);

                const keyHandler = (e) => {
                    if (!document.body.contains(charWrapper)) {
                        window.removeEventListener('keydown', keyHandler);
                        clearInterval(walkTimer);
                        return;
                    }
                    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') stepWalk(-32);
                    if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') stepWalk(32);
                };
                window.addEventListener('keydown', keyHandler);

                setCharacterPos(playerX, false);
            }
        },

        // FASE 6: ENGENHARIA MOLECULAR — 4 minigames (ligações, geometria/polaridade, forças intermoleculares, ponto de ebulição)
        {
            phase: 6,
            title: 'Engenharia Molecular: Ligações, Geometria & Polaridade',
            desc: 'Classifique ligações, monte moléculas, descubra se são polares e compare as forças entre elas, em 4 minigames sem tempo limite.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.ChemKit;
                const mt = s => `<span class="ck-chip ck-m">${s} • metal</span>`;
                const am = s => `<span class="ck-chip ck-a">${s} • ametal</span>`;

                // ---------- Missão 2: geometria + polaridade (monte e analise a molécula) ----------
                const COL = { H: '#e2e8f0', O: '#ef4444', C: '#475569', N: '#2563eb' };
                const MOLS = [
                    { n: 'H₂O', c: 'O', cx: 150, cy: 55, out: [['H', 100, 108], ['H', 200, 108]], lone: true, shape: 'ang', polar: true, toC: true,
                      exp: 'Angular (~104,5°): os pares livres do O empurram os H. As setas apontam para o O e não se anulam → POLAR.' },
                    { n: 'CO₂', c: 'C', cx: 150, cy: 70, out: [['O', 70, 70], ['O', 230, 70]], shape: 'lin', polar: false, toC: false,
                      exp: 'Linear (180°): os dois O puxam com a mesma força em sentidos opostos. As setas se anulam → APOLAR.' },
                    { n: 'NH₃', c: 'N', cx: 150, cy: 55, out: [['H', 95, 108], ['H', 150, 116], ['H', 205, 108]], lone: true, shape: 'pir', polar: true, toC: true,
                      exp: 'Piramidal (~107°): o par livre do N fica no topo. As setas apontam para o N e não se anulam → POLAR.' },
                    { n: 'CH₄', c: 'C', cx: 150, cy: 72, out: [['H', 150, 24], ['H', 98, 108], ['H', 202, 108], ['H', 150, 126]], shape: 'tet', polar: false, toC: true,
                      exp: 'Tetraédrica (109,5°): os 4 H estão distribuídos de forma simétrica. As setas se anulam → APOLAR.' }
                ];
                const SHAPES = [['lin', 'Linear', '●—●—●'], ['ang', 'Angular', 'V'], ['pir', 'Piramidal', '▲'], ['tet', 'Tetraédrica', '◆']];

                function drawMol(m, arrows, verdict) {
                    const arrow = (x1, y1, x2, y2) => {
                        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
                        const sx = x1 + dx * .36, sy = y1 + dy * .36, ex = x1 + dx * .66, ey = y1 + dy * .66;
                        return `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="#fbbf24" stroke-width="3"/>
                                <polygon points="${ex + ux * 8},${ey + uy * 8} ${ex + px * 5},${ey + py * 5} ${ex - px * 5},${ey - py * 5}" fill="#fbbf24"/>`;
                    };
                    let s = `<svg viewBox="0 0 300 150" class="ck-svg" role="img" aria-label="Molécula ${m.n}">`;
                    if (m.lone) s += `<ellipse cx="${m.cx}" cy="${m.cy - 34}" rx="24" ry="9" fill="rgba(250,204,21,.2)" stroke="#fde047" stroke-dasharray="3 2"/>
                                      <text x="${m.cx}" y="${m.cy - 31}" text-anchor="middle" fill="#fde047" font-size="8">par livre</text>`;
                    m.out.forEach(o => s += `<line x1="${m.cx}" y1="${m.cy}" x2="${o[1]}" y2="${o[2]}" stroke="#94a3b8" stroke-width="5"/>`);
                    if (arrows) m.out.forEach(o => s += m.toC ? arrow(o[1], o[2], m.cx, m.cy) : arrow(m.cx, m.cy, o[1], o[2]));
                    s += `<circle cx="${m.cx}" cy="${m.cy}" r="20" fill="${COL[m.c]}" stroke="#fff" stroke-width="1.5"/>
                          <text x="${m.cx}" y="${m.cy + 5}" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">${m.c}</text>`;
                    m.out.forEach(o => s += `<circle cx="${o[1]}" cy="${o[2]}" r="15" fill="${COL[o[0]]}" stroke="#fff" stroke-width="1"/>
                          <text x="${o[1]}" y="${o[2] + 4}" text-anchor="middle" fill="${o[0] === 'H' ? '#0f172a' : '#fff'}" font-size="12" font-weight="800">${o[0]}</text>`);
                    if (verdict) s += `<text x="285" y="144" text-anchor="end" fill="${m.polar ? '#fbbf24' : '#34d399'}" font-size="12" font-weight="800">${m.polar ? 'μ ≠ 0 • POLAR' : 'μ = 0 • APOLAR'}</text>`;
                    return s + '</svg>';
                }

                const geomMission = {
                    title: 'Monte e analise a molécula',
                    instr: 'Para cada molécula, responda 2 perguntas: qual é o formato? e as setas amarelas (puxões dos elétrons) se anulam?',
                    hint: 'Pares de elétrons livres “empurram” os átomos e dobram a molécula. Se tudo é simétrico, as setas se anulam e a molécula é apolar.',
                    start(stage, api) {
                        let mi = 0, step = 0;
                        const draw = () => {
                            const m = MOLS[mi];
                            let opts = '';
                            if (step === 0) opts = SHAPES.map(s => `<button type="button" class="ck-opt" data-v="${s[0]}">${s[2]} ${s[1]}</button>`).join('');
                            if (step === 1) opts = `<button type="button" class="ck-opt" data-v="no">As setas se anulam<small>→ apolar</small></button>
                                                    <button type="button" class="ck-opt" data-v="yes">As setas NÃO se anulam<small>→ polar</small></button>`;
                            stage.innerHTML = `<div class="ck-count">Molécula ${mi + 1} de ${MOLS.length} • ${m.n} • pergunta ${Math.min(step + 1, 2)} de 2</div>
                                ${drawMol(m, step >= 1, step === 2)}
                                <div class="ck-opts">${opts}</div><div id="ckSlot"></div>`;
                            stage.querySelectorAll('.ck-opt').forEach(btn => btn.onclick = () => {
                                const right = step === 0 ? m.shape : (m.polar ? 'yes' : 'no');
                                if (btn.dataset.v === right) {
                                    step++;
                                    if (step === 1) { draw(); api.ok('Formato certo! Agora olhe as setas amarelas.'); return; }
                                    draw(); api.ok(m.exp);
                                    if (mi < MOLS.length - 1) {
                                        const nb = document.createElement('button');
                                        nb.type = 'button'; nb.className = 'ck-btn ck-go'; nb.textContent = 'Próxima molécula ➔';
                                        nb.onclick = () => { mi++; step = 0; draw(); api.info('Qual é o formato desta molécula?'); };
                                        stage.querySelector('#ckSlot').appendChild(nb);
                                    } else { api.complete(); }
                                } else {
                                    btn.classList.add('dim');
                                    api.soft(step === 0 ? 'Ainda não. Conte os átomos ligados ao centro e veja se há par livre (elipse amarela).' : 'Ainda não. Compare as setas: elas puxam para lados que se cancelam?');
                                }
                            });
                        };
                        draw();
                    }
                };

                K.run(container, {
                    rootId: 'chem-phase6-holo',
                    badge: 'ENGENHARIA MOLECULAR • FASE 6',
                    heading: 'Ligações, Geometria, Polaridade e Forças',
                    missions: [
                        K.sortMission({
                            title: 'Que ligação é esta?',
                            instr: 'Olhe os átomos do cartão e toque no tipo de ligação.',
                            hint: 'Metal + ametal → iônica (um doa, o outro recebe). Ametal + ametal → covalente (compartilham). Só metal → metálica (mar de elétrons).',
                            bins: [
                                { id: 'ion', emoji: '🔁', label: 'Iônica', sub: 'doa e recebe' },
                                { id: 'cov', emoji: '🤝', label: 'Covalente', sub: 'compartilha' },
                                { id: 'met', emoji: '🌊', label: 'Metálica', sub: 'mar de elétrons' }
                            ],
                            items: [
                                { label: 'NaCl', sub: mt('Na') + am('Cl'), answer: 'ion', explain: 'O Na doa 1 elétron e o Cl recebe: viram Na⁺ e Cl⁻ que se atraem.' },
                                { label: 'H₂O', sub: am('H') + am('O'), answer: 'cov', explain: 'Ametais compartilham pares de elétrons para ficarem estáveis.' },
                                { label: 'Fe', sub: mt('Fe'), answer: 'met', explain: 'Cátions fixos dentro de um “mar” de elétrons livres: por isso o metal conduz eletricidade.' },
                                { label: 'CaCl₂', sub: mt('Ca') + am('Cl'), answer: 'ion', explain: 'O Ca doa 2 elétrons, 1 para cada Cl. Formam Ca²⁺ e 2 Cl⁻.' },
                                { label: 'CO₂', sub: am('C') + am('O'), answer: 'cov', explain: 'Dois ametais compartilhando elétrons: ligação covalente.' },
                                { label: 'Al', sub: mt('Al'), answer: 'met', explain: 'Metal puro: ligação metálica. Além de condutor, é 100% reciclável.' }
                            ]
                        }),
                        geomMission,
                        K.sortMission({
                            title: 'Que força une as moléculas?',
                            instr: 'Moléculas vizinhas também se atraem. Escolha a força mais importante entre elas.',
                            hint: 'H ligado a F, O ou N → ligação de hidrogênio (a mais forte). Molécula polar sem isso → dipolo-dipolo. Molécula apolar → London (a mais fraca).',
                            bins: [
                                { id: 'h', emoji: '💧', label: 'Ligação de hidrogênio', sub: 'mais forte' },
                                { id: 'dd', emoji: '↔️', label: 'Dipolo-dipolo', sub: 'intermediária' },
                                { id: 'ld', emoji: '🌫️', label: 'London', sub: 'mais fraca' }
                            ],
                            items: [
                                { label: 'H₂O', sub: '<span class="ck-chip ck-n">polar</span><span class="ck-chip ck-n">H ligado ao O</span>', answer: 'h', explain: 'H–O: ligação de hidrogênio. É por isso que a água é líquida a 25 °C.' },
                                { label: 'HCl', sub: '<span class="ck-chip ck-n">polar</span><span class="ck-chip ck-n">H ligado ao Cl</span>', answer: 'dd', explain: 'Polar, mas o H não está ligado a F, O ou N → dipolo-dipolo.' },
                                { label: 'CH₄', sub: '<span class="ck-chip ck-n">apolar</span>', answer: 'ld', explain: 'Molécula apolar: só dipolos induzidos (London).' },
                                { label: 'NH₃', sub: '<span class="ck-chip ck-n">polar</span><span class="ck-chip ck-n">H ligado ao N</span>', answer: 'h', explain: 'H–N: ligação de hidrogênio.' },
                                { label: 'SO₂', sub: '<span class="ck-chip ck-n">polar</span><span class="ck-chip ck-n">sem H</span>', answer: 'dd', explain: 'Polar e sem H: dipolo-dipolo. Dissolve na chuva e forma chuva ácida.' },
                                { label: 'CO₂', sub: '<span class="ck-chip ck-n">apolar</span>', answer: 'ld', explain: 'Apolar: London. Óleo e gás carbônico não se misturam bem com a água (polar).' }
                            ]
                        }),
                        K.orderMission({
                            title: 'Quem ferve primeiro?',
                            instr: 'Quanto mais forte a atração entre as moléculas, mais calor é preciso para ferver. Toque do ponto de ebulição MAIS BAIXO para o MAIS ALTO.',
                            hint: 'Força fraca ferve primeiro (London). Força forte ferve por último (ligação de hidrogênio).',
                            wrong: 'Ainda não. Quem tem a atração mais fraca precisa de menos calor e ferve primeiro.',
                            shuffle: [2, 0, 1],
                            items: [
                                { label: 'CH₄ (London)', detail: 'ferve a −162 °C', explain: 'London é fraca: o metano vira gás com muito pouco calor.' },
                                { label: 'HCl (dipolo-dipolo)', detail: 'ferve a −85 °C', explain: 'Dipolo-dipolo é intermediária: ferve em temperatura mais alta que o metano.' },
                                { label: 'H₂O (ligação de hidrogênio)', detail: 'ferve a 100 °C', explain: 'Ligação de hidrogênio é a mais forte: a água precisa de bem mais calor para ferver.' }
                            ]
                        })
                    ],
                    summary: [
                        { t: '🔗 Ligações', d: 'Iônica: metal + ametal (doa e recebe). Covalente: ametal + ametal (compartilha). Metálica: só metais (mar de elétrons).' },
                        { t: '📐 Geometria e polaridade', d: 'Pares livres e simetria definem o formato. Se os puxões se anulam, a molécula é apolar; se não, é polar.' },
                        { t: '🌍 Forças e meio ambiente', d: 'Ligação de hidrogênio > dipolo-dipolo > London. Óleo (apolar) não se mistura com a água (polar) e forma manchas que impedem a oxigenação.' }
                    ],
                    onFinish: () => { if (typeof window.completeCurrentPhase === 'function') window.completeCurrentPhase(6); }
                });
            }
        },
        // FASE 7: ECOESTAÇÃO AMBIENTAL — 5 minigames (funções inorgânicas, ordem da ETA, painel de potabilização, resíduos, energias limpas)
        {
            phase: 7,
            title: 'EcoEstação: Funções Inorgânicas & Química Ambiental',
            desc: 'Classifique ácidos, bases, sais e óxidos, monte e opere a estação de tratamento de água e escolha o destino certo para resíduos e energias limpas, sem tempo limite.',
            type: 'custom',

            render: function(containerId) {
                const container = (containerId instanceof HTMLElement ? containerId : document.getElementById(containerId)) ||
                                  document.getElementById('gamePlayground');
                if (!container) return;
                const K = window.ChemKit;
                const fmt = n => n.toFixed(1).replace('.', ',');

                // ---------- Missão 3: painel prático da ETA ----------
                const tankMission = {
                    title: 'Potabilize a água',
                    instr: 'A água chegou suja e ácida (pH 4,2). Use os 3 botões, em qualquer ordem, até todos mostrarem ✓.',
                    hint: 'Base (Ca(OH)₂) sobe o pH. Você precisa de 2 doses para chegar a 7,0. O sal Al₂(SO₄)₃ junta a sujeira em flocos. O cloro elimina os microrganismos.',
                    start(stage, api) {
                        let ph = 4.2, coag = false, clo = false;
                        const phOk = () => ph >= 7;
                        const draw = () => {
                            const water = coag ? (clo ? '#7dd3fc' : '#5fa3bd') : '#8b7a45';
                            const dirt = coag
                                ? `<rect x="50" y="118" width="120" height="8" rx="3" fill="#78613a"/><text x="110" y="145" text-anchor="middle" fill="#fcd34d" font-size="9">lodo decantado</text>`
                                : [[70, 50], [100, 80], [140, 60], [120, 100], [85, 105], [155, 90]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#5b4a26"/>`).join('');
                            const mx = 205 + (ph / 14) * 80;
                            stage.innerHTML = `
                                <svg viewBox="0 0 300 150" class="ck-svg" role="img" aria-label="Tanque de água com pH ${fmt(ph)}">
                                    <rect x="40" y="25" width="140" height="100" rx="6" fill="${water}" opacity=".9"/>
                                    ${dirt}
                                    <rect x="40" y="25" width="140" height="100" rx="6" fill="none" stroke="#e0f2fe" stroke-width="3"/>
                                    <text x="245" y="30" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">pH ${fmt(ph)}</text>
                                    <defs><linearGradient id="phg"><stop offset="0" stop-color="#ef4444"/><stop offset=".5" stop-color="#22c55e"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs>
                                    <rect x="205" y="60" width="80" height="12" rx="6" fill="url(#phg)"/>
                                    <polygon points="${mx},56 ${mx - 5},48 ${mx + 5},48" fill="#fff"/>
                                    <text x="205" y="88" fill="#94a3b8" font-size="9">0</text><text x="245" y="88" text-anchor="middle" fill="#94a3b8" font-size="9">7</text><text x="285" y="88" text-anchor="end" fill="#94a3b8" font-size="9">14</text>
                                    <text x="245" y="112" text-anchor="middle" fill="${phOk() && coag && clo ? '#34d399' : '#fcd34d'}" font-size="11" font-weight="700">${phOk() && coag && clo ? '✓ Água potável!' : 'Meta: pH 7,0'}</text>
                                </svg>
                                <div class="ck-opts">
                                    <button type="button" class="ck-opt ${phOk() ? 'ok' : ''}" id="bBase">${phOk() ? '✓ pH neutro (7,0)' : '1. Dosar base Ca(OH)₂'}<small>sobe o pH</small></button>
                                    <button type="button" class="ck-opt ${coag ? 'ok' : ''}" id="bSal">${coag ? '✓ Flocos decantados' : '2. Dosar sal Al₂(SO₄)₃'}<small>forma flocos</small></button>
                                    <button type="button" class="ck-opt ${clo ? 'ok' : ''}" id="bClo">${clo ? '✓ Desinfetada' : '3. Aplicar cloro (NaClO)'}<small>mata microrganismos</small></button>
                                </div>`;
                            stage.querySelector('#bBase').onclick = () => {
                                if (phOk()) { api.soft('O pH já está neutro (7,0). Não precisa de mais base.'); return; }
                                ph = Math.min(7, Number((ph + 1.4).toFixed(1))); draw();
                                api.ok(phOk() ? 'O OH⁻ da base neutralizou o H⁺ do ácido. pH 7,0!' : `A base neutralizou parte do ácido. pH ${fmt(ph)}. Falta uma dose.`);
                                check();
                            };
                            stage.querySelector('#bSal').onclick = () => {
                                if (coag) { api.soft('Os flocos já decantaram.'); return; }
                                coag = true; draw(); api.ok('O sal formou flocos que agarraram a sujeira e afundaram (decantação).'); check();
                            };
                            stage.querySelector('#bClo').onclick = () => {
                                if (clo) { api.soft('A água já foi desinfetada.'); return; }
                                clo = true; draw(); api.ok('O cloro eliminou os microrganismos patogênicos.'); check();
                            };
                        };
                        const check = () => { if (phOk() && coag && clo) { api.ok('Parabéns! Água neutra, limpa e desinfetada: pronta para beber 🚰'); api.complete(); } };
                        draw();
                    }
                };

                K.run(container, {
                    rootId: 'chem-phase7-env',
                    badge: 'QUÍMICA AMBIENTAL • FASE 7',
                    heading: 'Funções Inorgânicas, Saneamento, Resíduos e Energia Limpa',
                    missions: [
                        K.sortMission({
                            title: 'Ácido, base, sal ou óxido?',
                            instr: 'Toque na caixa da função inorgânica de cada substância.',
                            hint: 'Ácido: começa com H e libera H⁺. Base: termina em OH e libera OH⁻. Sal: metal + ânion, sem H nem OH. Óxido: um elemento + oxigênio.',
                            bins: [
                                { id: 'ac', emoji: '🍋', label: 'Ácido', sub: 'libera H⁺' },
                                { id: 'ba', emoji: '🧼', label: 'Base', sub: 'libera OH⁻' },
                                { id: 'sa', emoji: '🧂', label: 'Sal', sub: 'metal + ânion' },
                                { id: 'ox', emoji: '💨', label: 'Óxido', sub: 'elemento + O' }
                            ],
                            items: [
                                { label: 'H₂SO₄', sub: '<span class="ck-chip ck-n">começa com H</span>', answer: 'ac', explain: 'Ácido sulfúrico: libera H⁺. É o ácido da chuva ácida (SO₃ + H₂O).' },
                                { label: 'Ca(OH)₂', sub: '<span class="ck-chip ck-n">termina em OH</span>', answer: 'ba', explain: 'Cal hidratada: libera OH⁻ e neutraliza ácidos na ETA e no solo.' },
                                { label: 'Al₂(SO₄)₃', sub: '<span class="ck-chip ck-n">metal + sulfato</span>', answer: 'sa', explain: 'Sulfato de alumínio: sal usado como coagulante na ETA.' },
                                { label: 'SO₂', sub: '<span class="ck-chip ck-n">S + O</span>', answer: 'ox', explain: 'Óxido ácido: com a água da chuva forma ácido (chuva ácida).' },
                                { label: 'HNO₃', sub: '<span class="ck-chip ck-n">começa com H</span>', answer: 'ac', explain: 'Ácido nítrico: libera H⁺ e também contribui para a chuva ácida.' },
                                { label: 'NaOH', sub: '<span class="ck-chip ck-n">termina em OH</span>', answer: 'ba', explain: 'Soda cáustica: base forte, ajusta o pH de efluentes.' },
                                { label: 'CaCO₃', sub: '<span class="ck-chip ck-n">metal + carbonato</span>', answer: 'sa', explain: 'Calcário: sal que corrige a acidez do solo (calagem).' },
                                { label: 'CaO', sub: '<span class="ck-chip ck-n">Ca + O</span>', answer: 'ox', explain: 'Cal virgem: óxido básico, usado em filtros de chaminé e no solo.' }
                            ]
                        }),
                        K.orderMission({
                            title: 'Monte a ETA (estação de tratamento de água)',
                            instr: 'Toque nas etapas na ordem em que a água passa por elas, da primeira para a última.',
                            hint: 'Primeiro a sujeira se junta, depois ela afunda, depois a água passa por um filtro e, por último, é desinfetada.',
                            wrong: 'Ainda não. Pense: o que precisa acontecer antes dessa etapa?',
                            shuffle: [2, 0, 3, 1],
                            items: [
                                { label: 'Coagulação / floculação', detail: 'Al₂(SO₄)₃ + Ca(OH)₂', explain: 'O sulfato de alumínio junta as impurezas em flocos.' },
                                { label: 'Decantação', detail: 'flocos pesados afundam', explain: 'Os flocos pesados afundam e formam o lodo.' },
                                { label: 'Filtração', detail: 'areia, cascalho e carvão', explain: 'A água passa por areia e carvão, que retêm o que sobrou.' },
                                { label: 'Desinfecção e fluoretação', detail: 'cloro e flúor', explain: 'O cloro elimina microrganismos e o flúor ajuda a prevenir cáries.' }
                            ]
                        }),
                        tankMission,
                        K.sortMission({
                            title: 'Para onde vai este resíduo?',
                            instr: 'Escolha o destino correto para cada resíduo.',
                            hint: 'Orgânico vira adubo (compostagem). Vidro, metal e papel são reciclados. Pilhas e baterias voltam ao fabricante (logística reversa). Resíduo hospitalar exige tratamento especial. O que não dá para reaproveitar vai para o aterro sanitário.',
                            bins: [
                                { id: 'comp', emoji: '🌱', label: 'Compostagem', sub: 'vira adubo' },
                                { id: 'rec', emoji: '♻️', label: 'Reciclagem', sub: 'coleta seletiva' },
                                { id: 'log', emoji: '🔋', label: 'Logística reversa', sub: 'volta ao fabricante' },
                                { id: 'esp', emoji: '🏥', label: 'Tratamento especial', sub: 'hospitalar' },
                                { id: 'ater', emoji: '🏞️', label: 'Aterro sanitário', sub: 'só o rejeito' }
                            ],
                            items: [
                                { label: '🍌 Casca de banana', answer: 'comp', explain: 'Matéria orgânica: a compostagem a transforma em fertilizante natural.' },
                                { label: '🍾 Garrafa de vidro', answer: 'rec', explain: 'Vidro é reciclável e reduz a extração de matéria-prima.' },
                                { label: '🔋 Pilha usada', answer: 'log', explain: 'Contém metais pesados (Pb, Cd, Hg) tóxicos: deve voltar ao fabricante.' },
                                { label: '💉 Seringa usada', answer: 'esp', explain: 'Resíduo hospitalar: precisa de incineração controlada com filtros.' },
                                { label: '🥡 Embalagem suja de comida', answer: 'ater', explain: 'Rejeito que não dá para reaproveitar: aterro sanitário, com manta, drenagem de chorume e captação de metano.' },
                                { label: '🥫 Lata de alumínio', answer: 'rec', explain: 'Reciclar alumínio economiza até 95% da energia da produção.' }
                            ]
                        }),
                        K.sortMission({
                            title: 'Energia limpa ou poluente?',
                            instr: 'A Química Verde busca evitar resíduos tóxicos na origem. Classifique cada fonte de energia.',
                            hint: 'Combustíveis fósseis (carvão, diesel, gasolina) liberam CO₂ e outros poluentes. Sol, vento e hidrogênio verde não emitem poluentes ao gerar energia.',
                            bins: [
                                { id: 'lim', emoji: '🌞', label: 'Energia limpa', sub: 'poucos poluentes' },
                                { id: 'pol', emoji: '🏭', label: 'Energia poluente', sub: 'combustível fóssil' }
                            ],
                            items: [
                                { label: '☀️ Painel solar', answer: 'lim', explain: 'Energia solar fotovoltaica: não emite gases poluentes ao funcionar.' },
                                { label: '⛏️ Carvão mineral', answer: 'pol', explain: 'Libera CO₂ e óxidos de enxofre (SO₂), que causam chuva ácida.' },
                                { label: '🌬️ Turbina eólica', answer: 'lim', explain: 'Usa o vento: energia renovável e limpa.' },
                                { label: '🛢️ Diesel', answer: 'pol', explain: 'Combustível fóssil: libera CO₂ e NOₓ na queima.' },
                                { label: '💧 Hidrogênio verde (H₂)', answer: 'lim', explain: 'Produzido por eletrólise da água com energia renovável: no uso, gera só H₂O.' },
                                { label: '⛽ Gasolina', answer: 'pol', explain: 'Derivada do petróleo: emite CO₂ ao queimar.' }
                            ]
                        })
                    ],
                    summary: [
                        { t: '⚗️ Funções inorgânicas', d: 'Ácidos liberam H⁺, bases liberam OH⁻, sais têm metal + ânion e óxidos são elemento + oxigênio. Neutralizar ácido com base controla o pH.' },
                        { t: '🚰 Tratamento de água', d: 'Coagulação → decantação → filtração → desinfecção. Na ETE, microrganismos reduzem a DBO e o esgoto volta limpo ao rio.' },
                        { t: '🌱 Resíduos e futuro', d: 'Reduzir, reutilizar, reciclar e dar destino correto. Energias limpas e Química Verde evitam poluição na origem.' }
                    ],
                    onFinish: () => { if (typeof window.completeCurrentPhase === 'function') window.completeCurrentPhase(7); }
                });
            }
        },
        // FASE 8: OFICINA DE REAÇÕES — tipos de reação, balanceamento, leis ponderais, estequiometria
        {
            phase: 8,
            title: 'Oficina de Reações: Balanceamento & Estequiometria',
            desc: 'Classifique reações, balanceie equações, descubra as leis das massas e faça cálculos de mols e gramas, em 5 minigames sem tempo limite.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.ChemKit;
                const gcd = (a, b) => b ? gcd(b, a % b) : a;

                // ---------- Missão 2: balanceie com os botões − e + ----------
                const EQS = [
                    { name: 'Formação da água', L: [['H₂', { H: 2 }], ['O₂', { O: 2 }]], R: [['H₂O', { H: 2, O: 1 }]], ans: [2, 1, 2] },
                    { name: 'Formação da amônia', L: [['N₂', { N: 2 }], ['H₂', { H: 2 }]], R: [['NH₃', { N: 1, H: 3 }]], ans: [1, 3, 2] },
                    { name: 'Combustão do metano', L: [['CH₄', { C: 1, H: 4 }], ['O₂', { O: 2 }]], R: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 2, 1, 2] },
                    { name: 'Ferrugem do alumínio', L: [['Al', { Al: 1 }], ['O₂', { O: 2 }]], R: [['Al₂O₃', { Al: 2, O: 3 }]], ans: [4, 3, 2] }
                ];
                const balanceMission = {
                    title: 'Balanceie a equação',
                    instr: 'Use − e + para mudar os números na frente das substâncias até os dois lados terem a mesma quantidade de cada átomo.',
                    hint: 'Nada some nem aparece numa reação: cada átomo precisa ter o mesmo número dos dois lados. Use os menores números possíveis.',
                    start(stage, api) {
                        let ei = 0, co = [];
                        const load = () => { co = EQS[ei].L.concat(EQS[ei].R).map(() => 1); draw(); };
                        const draw = () => {
                            const e = EQS[ei], sp = e.L.concat(e.R), nL = e.L.length;
                            const tot = side => { const t = {}; sp.forEach((s, k) => { if ((k < nL) === side) for (const a in s[1]) t[a] = (t[a] || 0) + s[1][a] * co[k]; }); return t; };
                            const l = tot(true), r = tot(false), atoms = Object.keys(Object.assign({}, l, r));
                            const eq = atoms.every(a => l[a] === r[a]);
                            const simple = co.reduce(gcd) === 1;
                            const cell = (s, k) => `<span style="display:inline-flex;align-items:center;gap:4px;margin:3px">
                                <button type="button" class="ck-opt" data-d="-1" data-k="${k}" aria-label="diminuir ${s[0]}" style="min-height:36px;width:36px;padding:0">−</button>
                                <b style="font-size:20px;min-width:22px;text-align:center">${co[k]}</b>
                                <button type="button" class="ck-opt" data-d="1" data-k="${k}" aria-label="aumentar ${s[0]}" style="min-height:36px;width:36px;padding:0">+</button>
                                <b style="font-size:20px">${s[0]}</b></span>`;
                            stage.innerHTML = `<div class="ck-count">Equação ${ei + 1} de ${EQS.length} • ${e.name}</div>
                                <div class="ck-card" style="text-align:center">${e.L.map((s, k) => cell(s, k)).join(' + ')} <b style="font-size:22px">➔</b> ${e.R.map((s, k) => cell(s, k + nL)).join(' + ')}</div>
                                <table style="border-collapse:collapse;font-size:15px;text-align:center;color:#e2e8f0">
                                    <tr style="color:#94a3b8"><td style="padding:2px 14px">Átomo</td><td style="padding:2px 14px">Esquerda</td><td style="padding:2px 14px">Direita</td><td></td></tr>
                                    ${atoms.map(a => `<tr><td><b>${a}</b></td><td>${l[a] || 0}</td><td>${r[a] || 0}</td><td style="color:${l[a] === r[a] ? '#34d399' : '#fbbf24'}">${l[a] === r[a] ? '✓' : '≠'}</td></tr>`).join('')}
                                </table><div id="ckSlot"></div>`;
                            stage.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
                                const k = +b.dataset.k; co[k] = Math.max(1, Math.min(9, co[k] + +b.dataset.d)); draw();
                                api.info('Compare as colunas: onde aparece ≠ falta ajustar.');
                            });
                            if (eq && simple) {
                                api.ok('Equação balanceada! Os dois lados têm os mesmos átomos, ou seja, a massa se conserva.');
                                stage.querySelectorAll('[data-d]').forEach(b => b.disabled = true);
                                if (ei < EQS.length - 1) {
                                    const nb = document.createElement('button');
                                    nb.type = 'button'; nb.className = 'ck-btn ck-go'; nb.textContent = 'Próxima equação ➔';
                                    nb.onclick = () => { ei++; load(); api.info('Ajuste os números até todos os átomos terem ✓.'); };
                                    stage.querySelector('#ckSlot').appendChild(nb);
                                } else api.complete();
                            } else if (eq) {
                                api.soft('Está equilibrada, mas dá para usar números menores: divida todos pelo mesmo número.');
                            }
                        };
                        load();
                    }
                };

                K.run(container, {
                    rootId: 'chem-phase8-reactions',
                    badge: 'OFICINA DE REAÇÕES • FASE 8',
                    heading: 'Reações, Balanceamento e Estequiometria',
                    missions: [
                        K.sortMission({
                            title: 'Que tipo de reação é esta?',
                            instr: 'Leia a equação e toque no tipo de reação.',
                            hint: 'Síntese: várias substâncias → 1. Decomposição: 1 → várias. Simples troca: uma substância simples “expulsa” outra. Dupla troca: duas substâncias trocam de parceiro.',
                            bins: [
                                { id: 'sin', emoji: '🧩', label: 'Síntese', sub: 'junta' },
                                { id: 'dec', emoji: '✂️', label: 'Decomposição', sub: 'separa' },
                                { id: 'st', emoji: '➡️', label: 'Simples troca', sub: 'uma expulsa a outra' },
                                { id: 'dt', emoji: '🔀', label: 'Dupla troca', sub: 'trocam parceiros' }
                            ],
                            items: [
                                { label: '2 H₂ + O₂ ➔ 2 H₂O', answer: 'sin', explain: 'Duas substâncias se juntam e formam uma só: síntese.' },
                                { label: 'CaCO₃ ➔ CaO + CO₂', answer: 'dec', explain: 'Uma substância se quebra em duas: decomposição (é assim que se faz a cal virgem).' },
                                { label: 'Zn + 2 HCl ➔ ZnCl₂ + H₂', answer: 'st', explain: 'O Zn (simples) expulsa o H do ácido: simples troca.' },
                                { label: 'NaCl + AgNO₃ ➔ AgCl + NaNO₃', answer: 'dt', explain: 'Na e Ag trocaram de parceiro (Cl e NO₃): dupla troca.' },
                                { label: 'N₂ + 3 H₂ ➔ 2 NH₃', answer: 'sin', explain: 'Várias substâncias formam uma só: síntese da amônia.' },
                                { label: '2 H₂O₂ ➔ 2 H₂O + O₂', answer: 'dec', explain: 'A água oxigenada se decompõe em água e gás oxigênio.' }
                            ]
                        }),
                        balanceMission,
                        K.sortMission({
                            title: 'Qual lei das massas?',
                            instr: 'Cada situação mostra uma das leis ponderais (leis sobre as massas nas reações). Escolha a lei.',
                            hint: 'Lavoisier: a massa total não muda. Proust: a proporção entre as massas é sempre a mesma. Dalton: a mesma massa de um elemento se combina em proporções de números inteiros pequenos.',
                            bins: [
                                { id: 'lav', emoji: '⚖️', label: 'Lavoisier', sub: 'massa se conserva' },
                                { id: 'pro', emoji: '📏', label: 'Proust', sub: 'proporção constante' },
                                { id: 'dal', emoji: '🔢', label: 'Dalton', sub: 'proporções múltiplas' }
                            ],
                            items: [
                                { label: '10 g de A + 20 g de B formam 30 g de produto', answer: 'lav', explain: 'Massa dos reagentes = massa dos produtos: Lavoisier.' },
                                { label: 'A água sempre tem 1 g de H para cada 8 g de O', answer: 'pro', explain: 'A proporção em massa de uma substância pura é sempre a mesma: Proust.' },
                                { label: 'C e O formam CO e CO₂: para o mesmo C, o O está na razão 1 : 2', answer: 'dal', explain: 'Razão de números inteiros pequenos entre massas de O: Dalton.' },
                                { label: 'Vela queimando num frasco fechado: a massa não muda', answer: 'lav', explain: 'Nada saiu do frasco: a massa se conserva (Lavoisier).' },
                                { label: 'Todo NaCl puro tem cerca de 39% de Na e 61% de Cl', answer: 'pro', explain: 'Composição fixa em qualquer amostra pura: Proust.' },
                                { label: 'N e O formam vários óxidos com massas em razão 1 : 2 : 3...', answer: 'dal', explain: 'Mesma massa de N, massas de O em proporção de números inteiros: Dalton.' }
                            ]
                        }),
                        K.orderMission({
                            title: 'Passos do cálculo estequiométrico',
                            instr: 'Toque nos passos na ordem em que fazemos o cálculo.',
                            hint: 'Primeiro garanta que a equação está certa. Depois vá de gramas para mols, use a proporção e volte para a unidade pedida.',
                            shuffle: [2, 0, 3, 1],
                            items: [
                                { label: 'Escrever e balancear a equação', detail: 'coeficientes corretos', explain: 'Sem equação balanceada a proporção fica errada.' },
                                { label: 'Converter o dado para mol', detail: 'n = m ÷ M', explain: 'A proporção da equação é em mols.' },
                                { label: 'Usar a proporção dos coeficientes', detail: 'regra de três', explain: 'Os coeficientes dizem quantos mols reagem e se formam.' },
                                { label: 'Converter para a unidade pedida', detail: 'm = n × M', explain: 'Volte para gramas (ou outra unidade) no final.' }
                            ]
                        }),
                        K.quizMission({
                            title: 'Faça as contas',
                            instr: 'Escolha o resultado certo. Massas atômicas: H = 1, O = 16.',
                            hint: 'Use os coeficientes como proporção (regra de três). Massa molar: some as massas dos átomos da fórmula.',
                            questions: [
                                { q: '2 H₂ + O₂ ➔ 2 H₂O. Com 4 mol de H₂, quantos mol de H₂O se formam?', opts: ['2 mol', '4 mol', '8 mol'], answer: 1, explain: 'A proporção H₂ : H₂O é 2 : 2, ou seja, 1 : 1. Então 4 mol formam 4 mol.' },
                                { q: 'Qual é a massa molar da água (H₂O)?', opts: ['17 g/mol', '18 g/mol', '34 g/mol'], answer: 1, explain: '2 × 1 + 16 = 18 g/mol.' },
                                { q: 'Qual é a massa de 2 mol de água?', opts: ['18 g', '36 g', '72 g'], answer: 1, explain: 'm = n × M = 2 × 18 = 36 g.' },
                                { q: 'N₂ + 3 H₂ ➔ 2 NH₃. Com 6 mol de H₂, quantos mol de NH₃ se formam?', opts: ['2 mol', '4 mol', '6 mol'], answer: 1, explain: '3 mol de H₂ formam 2 mol de NH₃. Então 6 mol formam 4 mol.' }
                            ]
                        })
                    ],
                    summary: [
                        { t: '🔄 Reações', d: 'Síntese junta, decomposição separa, simples troca expulsa e dupla troca troca de parceiros.' },
                        { t: '⚖️ Balanceamento e leis', d: 'Os átomos não somem nem surgem: balancear é igualar os dois lados. Lavoisier (massa se conserva), Proust (proporção fixa), Dalton (proporções múltiplas).' },
                        { t: '🧮 Estequiometria', d: 'Equação balanceada → mol → proporção dos coeficientes → unidade pedida (n = m ÷ M).' }
                    ],
                    onFinish: () => { if (typeof window.completeCurrentPhase === 'function') window.completeCurrentPhase(8); }
                });
            }
        },
        // FASE 9: LABORATÓRIO DA CIÊNCIA — linguagem matemática, normas, divulgação e fontes confiáveis
        {
            phase: 9,
            title: 'Laboratório da Ciência: Linguagem, Normas & Fontes',
            desc: 'Use fórmulas e unidades, organize o método científico, escolha como divulgar resultados e aprenda a reconhecer fontes confiáveis.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.ChemKit;
                K.run(container, {
                    rootId: 'chem-phase9-science',
                    badge: 'LABORATÓRIO DA CIÊNCIA • FASE 9',
                    heading: 'A Linguagem e a Confiança na Ciência',
                    missions: [
                        K.quizMission({
                            title: 'A matemática da Química',
                            instr: 'Fórmulas são frases curtas da ciência. Use cada uma para achar o resultado.',
                            hint: 'Troque as letras pelos números e calcule com calma. Densidade d = m ÷ V. Mol n = m ÷ M. pH = −log[H⁺].',
                            questions: [
                                { q: 'd = m ÷ V. Se m = 20 g e V = 4 cm³, qual é a densidade?', opts: ['4 g/cm³', '5 g/cm³', '80 g/cm³'], answer: 1, explain: '20 ÷ 4 = 5 g/cm³.' },
                                { q: 'n = m ÷ M. Com m = 36 g de água (M = 18 g/mol), quantos mol?', opts: ['2 mol', '18 mol', '648 mol'], answer: 0, explain: '36 ÷ 18 = 2 mol.' },
                                { q: 'pH = −log[H⁺]. Se [H⁺] = 10⁻³ mol/L, qual é o pH?', opts: ['−3', '3', '10'], answer: 1, explain: 'log de 10⁻³ é −3, e o sinal de menos inverte: pH = 3 (ácido).' },
                                { q: 'Notação científica: 0,000 6 g escrito como 6 × 10ˣ. Quanto vale x?', opts: ['−4', '4', '−6'], answer: 0, explain: 'A vírgula anda 4 casas para a direita: 6 × 10⁻⁴.' }
                            ]
                        }),
                        K.sortMission({
                            title: 'Qual unidade usar?',
                            instr: 'Cientistas do mundo todo usam as mesmas unidades (Sistema Internacional). Diga que grandeza cada unidade mede.',
                            hint: 'Massa: g e kg. Volume: L e mL. Quantidade de matéria: mol. Temperatura: K e °C.',
                            bins: [
                                { id: 'm', emoji: '⚖️', label: 'Massa' },
                                { id: 'v', emoji: '🧪', label: 'Volume' },
                                { id: 'n', emoji: '🔢', label: 'Quantidade de matéria' },
                                { id: 't', emoji: '🌡️', label: 'Temperatura' }
                            ],
                            items: [
                                { label: 'mol', answer: 'n', explain: 'O mol conta partículas: 6,02 × 10²³ por mol.' },
                                { label: 'mL', answer: 'v', explain: 'Mililitro: 1 L = 1000 mL.' },
                                { label: 'K (kelvin)', answer: 't', explain: 'O kelvin é a unidade de temperatura do SI.' },
                                { label: 'kg', answer: 'm', explain: 'O quilograma é a unidade de massa do SI.' },
                                { label: '°C', answer: 't', explain: 'Grau Celsius: K = °C + 273.' },
                                { label: 'L', answer: 'v', explain: 'Litro: unidade comum de volume de líquidos.' }
                            ]
                        }),
                        K.orderMission({
                            title: 'Passos do método científico',
                            instr: 'Toque nos passos na ordem em que um estudo científico acontece.',
                            hint: 'Começa olhando e perguntando. Termina contando para os outros, para que possam conferir.',
                            shuffle: [3, 0, 5, 2, 4, 1],
                            items: [
                                { label: 'Observar e fazer uma pergunta', detail: 'por que isso acontece?', explain: 'Tudo começa com a curiosidade.' },
                                { label: 'Criar uma hipótese', detail: 'uma explicação que pode ser testada', explain: 'A hipótese é uma resposta provável a ser testada.' },
                                { label: 'Fazer o experimento', detail: 'com medidas e controle', explain: 'Testamos de forma que outras pessoas consigam repetir.' },
                                { label: 'Analisar os dados', detail: 'tabelas e gráficos', explain: 'Organizar os resultados mostra os padrões.' },
                                { label: 'Concluir', detail: 'a hipótese se confirmou?', explain: 'A conclusão deve seguir os dados, não o desejo.' },
                                { label: 'Divulgar e revisar com outros cientistas', detail: 'artigo e revisão por pares', explain: 'Outros especialistas conferem antes de o resultado ser aceito.' }
                            ]
                        }),
                        K.sortMission({
                            title: 'Como divulgar?',
                            instr: 'O formato muda conforme o público. Escolha o melhor para cada situação.',
                            hint: 'Detalhes técnicos para especialistas: artigo científico. Explicar para o público geral: vídeo ou infográfico. Comparar números rápido: gráfico ou tabela.',
                            bins: [
                                { id: 'art', emoji: '📄', label: 'Artigo científico', sub: 'detalhado' },
                                { id: 'inf', emoji: '🎬', label: 'Vídeo / infográfico', sub: 'público geral' },
                                { id: 'gra', emoji: '📊', label: 'Gráfico / tabela', sub: 'comparar números' }
                            ],
                            items: [
                                { label: 'Mostrar o método e os resultados completos para outros cientistas', answer: 'art', explain: 'O artigo traz método, dados e referências para que outros possam repetir.' },
                                { label: 'Explicar para crianças como o sabão limpa', answer: 'inf', explain: 'Imagens e linguagem simples ajudam o público geral.' },
                                { label: 'Comparar o pH de 5 amostras de água de rio', answer: 'gra', explain: 'Um gráfico de barras mostra a diferença num relance.' },
                                { label: 'Registrar com detalhes um novo método de síntese', answer: 'art', explain: 'Quem for repetir precisa de todos os detalhes.' },
                                { label: 'Fazer uma campanha sobre descarte de pilhas', answer: 'inf', explain: 'Mídias visuais alcançam mais pessoas.' },
                                { label: 'Mostrar como a temperatura muda a solubilidade do sal', answer: 'gra', explain: 'Um gráfico de linha mostra a tendência.' }
                            ]
                        }),
                        K.sortMission({
                            title: 'Fonte confiável ou duvidosa?',
                            instr: 'Antes de acreditar numa informação, avalie de onde ela vem.',
                            hint: 'Confiável: tem autor, data e fontes; passou por revisão; outras fontes concordam. Duvidosa: sem autor, promete milagre, quer vender algo ou pede para compartilhar sem checar.',
                            bins: [
                                { id: 'ok', emoji: '✅', label: 'Confiável' },
                                { id: 'no', emoji: '⚠️', label: 'Duvidosa' }
                            ],
                            items: [
                                { label: 'Artigo de revista científica com revisão por pares', answer: 'ok', explain: 'Especialistas conferiram o trabalho antes de publicar.' },
                                { label: 'Post viral sem autor e sem fonte', answer: 'no', explain: 'Sem autoria nem fonte não dá para verificar.' },
                                { label: 'Site de universidade pública ou de órgão oficial', answer: 'ok', explain: 'Instituições identificam responsáveis e prestam contas.' },
                                { label: 'Vídeo que promete “cura milagrosa” e vende o produto', answer: 'no', explain: 'Promessa milagrosa com interesse em vender é sinal de alerta.' },
                                { label: 'Livro didático aprovado e atualizado', answer: 'ok', explain: 'Passa por avaliação e é revisado.' },
                                { label: 'Mensagem de corrente: “cientistas escondem isso!”', answer: 'no', explain: 'Apelo emocional, sem prova e pedindo para compartilhar: desconfie.' }
                            ]
                        })
                    ],
                    summary: [
                        { t: '🧮 Linguagem matemática', d: 'Fórmulas (d = m ÷ V, n = m ÷ M, pH = −log[H⁺]) e notação científica resumem fenômenos de forma precisa.' },
                        { t: '📏 Normas e divulgação', d: 'Unidades do SI e o método científico permitem que qualquer pessoa repita e confira. O formato da divulgação muda conforme o público.' },
                        { t: '🔎 Fontes confiáveis', d: 'Confira autor, data, fontes e se outras fontes concordam. Desconfie de milagres e de quem só quer vender.' }
                    ],
                    onFinish: () => { if (typeof window.completeCurrentPhase === 'function') window.completeCurrentPhase(9); }
                });
            }
        },
        // FASE 10: LABORATÓRIO DO FUTURO — IA, nanotecnologia, química computacional, novos materiais, estados exóticos
        {
            phase: 10,
            title: 'Laboratório do Futuro: IA, Nano & Novos Materiais',
            desc: 'Conheça inteligência artificial, nanotecnologia, química computacional, novos materiais e estados exóticos da matéria e como eles melhoram equipamentos e técnicas.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;
                const K = window.ChemKit;
                K.run(container, {
                    rootId: 'chem-phase10-future',
                    badge: 'LABORATÓRIO DO FUTURO • FASE 10',
                    heading: 'Tecnologias que Estão Mudando a Química',
                    missions: [
                        K.sortMission({
                            title: 'IA, computador ou bancada?',
                            instr: 'Cada tarefa é feita por uma ferramenta diferente. Escolha qual.',
                            hint: 'IA aprende padrões em muitos dados. Química computacional simula moléculas com cálculos. Experimento de bancada mede na prática.',
                            bins: [
                                { id: 'ia', emoji: '🤖', label: 'Inteligência artificial', sub: 'acha padrões' },
                                { id: 'qc', emoji: '💻', label: 'Química computacional', sub: 'simula moléculas' },
                                { id: 'lab', emoji: '🧪', label: 'Bancada', sub: 'mede na prática' }
                            ],
                            items: [
                                { label: 'Achar candidatas a remédio analisando milhares de dados', answer: 'ia', explain: 'A IA aprende com muitos exemplos e sugere moléculas promissoras.' },
                                { label: 'Calcular a forma e a energia de uma molécula no computador', answer: 'qc', explain: 'A química computacional usa modelos matemáticos para simular moléculas.' },
                                { label: 'Medir o pH de uma amostra com a fita', answer: 'lab', explain: 'Uma medida direta na prática.' },
                                { label: 'Reconhecer padrões em espectros de milhares de amostras', answer: 'ia', explain: 'Reconhecer padrões é ponto forte da IA.' },
                                { label: 'Simular como uma proteína se dobra', answer: 'qc', explain: 'Simulação molecular no computador.' },
                                { label: 'Pesar o reagente na balança', answer: 'lab', explain: 'Trabalho de bancada.' }
                            ]
                        }),
                        K.orderMission({
                            title: 'Quão pequeno é o nano?',
                            instr: 'Um nanômetro (nm) é 10⁻⁹ m. Toque nos itens do MENOR para o MAIOR.',
                            hint: 'Átomos são minúsculos. Um vírus cabe dentro de uma bactéria. O fio de cabelo é o maior da lista.',
                            wrong: 'Ainda não. Qual dos que sobraram é o menor?',
                            shuffle: [3, 1, 0, 2],
                            items: [
                                { label: 'Átomo', detail: 'cerca de 0,1 nm', explain: 'O átomo é a menor escala da lista.' },
                                { label: 'Vírus', detail: 'cerca de 100 nm', explain: 'Vírus ficam na escala nano.' },
                                { label: 'Bactéria', detail: 'cerca de 2 000 nm (2 µm)', explain: 'A bactéria é bem maior que um vírus.' },
                                { label: 'Fio de cabelo', detail: 'cerca de 70 000 nm', explain: 'Um fio de cabelo é gigante comparado ao nano.' }
                            ]
                        }),
                        K.quizMission({
                            title: 'Por que o nano é especial?',
                            instr: 'Materiais em escala nano podem se comportar de forma diferente. Escolha a resposta certa.',
                            hint: 'Quanto menor o pedaço, mais átomos ficam na superfície em relação ao total.',
                            questions: [
                                { q: '1 nanômetro equivale a quanto?', opts: ['10⁻³ m', '10⁻⁶ m', '10⁻⁹ m'], answer: 2, explain: 'Nano significa um bilionésimo: 10⁻⁹ m.' },
                                { q: 'Por que nanopartículas costumam ser mais reativas?', opts: ['Têm mais área de superfície em relação ao volume', 'Têm mais massa', 'Não têm átomos'], answer: 0, explain: 'Mais átomos expostos na superfície significam mais contato para reagir.' },
                                { q: 'Qual aplicação usa nanopartículas?', opts: ['Sensores que detectam poluentes em quantidades mínimas', 'Aumentar o tamanho de um lago', 'Produzir carvão mineral'], answer: 0, explain: 'Nanopartículas (como as de ouro) viram sensores muito sensíveis.' }
                            ]
                        }),
                        K.sortMission({
                            title: 'Qual é o novo material?',
                            instr: 'Cada descrição combina com um material moderno. Escolha o certo.',
                            hint: 'Grafeno: camada de carbono. Supercondutor: sem resistência elétrica. Biopolímero: plástico que se degrada. Aerogel: quase só ar.',
                            bins: [
                                { id: 'gra', emoji: '🕸️', label: 'Grafeno' },
                                { id: 'sup', emoji: '🧲', label: 'Supercondutor' },
                                { id: 'bio', emoji: '🌱', label: 'Biopolímero (PLA)' },
                                { id: 'aer', emoji: '☁️', label: 'Aerogel' }
                            ],
                            items: [
                                { label: 'Camada de carbono com 1 átomo de espessura: leve, forte e condutora', answer: 'gra', explain: 'O grafeno é usado em baterias, sensores e eletrônicos.' },
                                { label: 'Conduz eletricidade sem resistência quando muito frio', answer: 'sup', explain: 'Usado em ímãs potentes, como os de ressonância magnética.' },
                                { label: 'Plástico que microrganismos conseguem degradar', answer: 'bio', explain: 'Ajuda a reduzir o lixo plástico.' },
                                { label: 'Material com mais de 90% de ar, ótimo isolante térmico', answer: 'aer', explain: 'Isola o calor com pouquíssimo peso.' }
                            ]
                        }),
                        K.sortMission({
                            title: 'Estados exóticos da matéria',
                            instr: 'Além de sólido, líquido e gás existem outros estados. Escolha o estado de cada exemplo.',
                            hint: 'Plasma: gás ionizado (Sol, raios). Condensado de Bose-Einstein: átomos quase parados, perto do zero absoluto. Fluido supercrítico: acima da pressão e temperatura críticas, como o CO₂ usado em descafeinação.',
                            bins: [
                                { id: 'pla', emoji: '⚡', label: 'Plasma', sub: 'gás ionizado' },
                                { id: 'bec', emoji: '🧊', label: 'Bose-Einstein', sub: 'quase zero absoluto' },
                                { id: 'sc', emoji: '🫧', label: 'Fluido supercrítico', sub: 'meio gás, meio líquido' }
                            ],
                            items: [
                                { label: 'O interior do Sol e os raios de tempestade', answer: 'pla', explain: 'Gás com átomos ionizados (elétrons soltos): plasma.' },
                                { label: 'Átomos resfriados a quase −273 °C agindo como uma só “onda”', answer: 'bec', explain: 'Perto do zero absoluto os átomos se comportam em conjunto.' },
                                { label: 'CO₂ usado para descafeinar café sem solvente tóxico', answer: 'sc', explain: 'Acima do ponto crítico o CO₂ dissolve como líquido e penetra como gás.' },
                                { label: 'Lâmpada de neon acesa e auroras', answer: 'pla', explain: 'O gás ionizado brilha: plasma.' }
                            ]
                        }),
                        K.sortMission({
                            title: 'Qual tecnologia melhora o equipamento?',
                            instr: 'Escolha a tecnologia que melhora o desempenho de cada técnica ou equipamento.',
                            hint: 'Pense no que cada uma faz melhor: IA acha padrões, nano detecta o muito pequeno, computacional testa antes no computador, novos materiais melhoram peças.',
                            bins: [
                                { id: 'ia', emoji: '🤖', label: 'IA' },
                                { id: 'nano', emoji: '🔬', label: 'Nanotecnologia' },
                                { id: 'qc', emoji: '💻', label: 'Química computacional' },
                                { id: 'mat', emoji: '🧱', label: 'Novos materiais' }
                            ],
                            items: [
                                { label: 'Microscópio que identifica sozinho padrões nas imagens', answer: 'ia', explain: 'A IA analisa imagens mais rápido e com menos erros.' },
                                { label: 'Sensor que detecta poucas moléculas de poluente na água', answer: 'nano', explain: 'Nanopartículas deixam o sensor muito mais sensível.' },
                                { label: 'Testar milhares de catalisadores no computador antes de sintetizar', answer: 'qc', explain: 'Economiza tempo, reagentes e resíduos.' },
                                { label: 'Painéis solares e baterias mais leves e eficientes', answer: 'mat', explain: 'Materiais como o grafeno melhoram eficiência e peso.' }
                            ]
                        })
                    ],
                    summary: [
                        { t: '🤖 IA e química computacional', d: 'A IA acha padrões em muitos dados e a química computacional simula moléculas. Juntas, aceleram descobertas e economizam reagentes.' },
                        { t: '🔬 Nano e novos materiais', d: 'Em escala nano (10⁻⁹ m) a área de superfície é grande e os materiais ficam mais reativos. Grafeno, supercondutores, biopolímeros e aerogéis abrem novas aplicações.' },
                        { t: '⚡ Estados exóticos', d: 'Plasma, condensado de Bose-Einstein e fluidos supercríticos mostram que a matéria vai além de sólido, líquido e gás e já tem usos práticos.' }
                    ],
                    onFinish: () => { if (typeof window.completeCurrentPhase === 'function') window.completeCurrentPhase(10); }
                });
            }
        }
    ],
    '2em': [],
    '3em': []
};

// GATILHO AUTOMÁTICO CORRIGIDO PARA QUÍMICA
(function autoAttachChemPhaseRunner() {
    function tryRenderCustomPhase() {
        const gameModal = document.getElementById('gameSimModal');
        const playground = document.getElementById('gamePlayground');
        if (!gameModal || gameModal.classList.contains('hidden') || !playground) return;

        // Garante que NÃO vai rodar se o modal aberto for de Matemática
        const modalText = (gameModal.innerText || '').toLowerCase();
        if (modalText.includes('matemática') || modalText.includes('matematica') || modalText.includes('notação científica')) return;

        const phaseTitle = document.getElementById('gameModalTitle')?.textContent || '';
        const phases1em = window.phasesDatabase?.['quimica']?.['1em'];
        if (!phases1em) return;

        const map = [
            { key: 'Caminho do Cientista', id: '#chem-phase1-root', idx: 0 },
            { key: 'Reator de Partículas', id: '#chem-phase2-arcade', idx: 1 },
            { key: 'Usina EcoQuímica',     id: '#chem-phase3-arcade', idx: 2 },
            { key: 'Sala de Aula',         id: '#chem-phase4-classroom', idx: 3 },
            { key: 'Observatório Cósmico', id: '#chem-phase5-observatory', idx: 4 },
            { key: 'Engenharia Molecular', id: '#chem-phase6-holo', idx: 5 },
            { key: 'EcoEstação',           id: '#chem-phase7-env', idx: 6 },
            { key: 'Oficina de Reações',      id: '#chem-phase8-reactions', idx: 7 },
            { key: 'Laboratório da Ciência',  id: '#chem-phase9-science', idx: 8 },
            { key: 'Laboratório do Futuro',   id: '#chem-phase10-future', idx: 9 }
        ];

        for (const item of map) {
            if (phaseTitle.includes(item.key) && !playground.querySelector(item.id)) {
                phases1em[item.idx].render(playground);
                break;
            }
        }
    }

    const initObserver = () => {
        const gameModal = document.getElementById('gameSimModal');
        if (!gameModal) return;
        const observer = new MutationObserver(tryRenderCustomPhase);
        observer.observe(gameModal, { attributes: true, attributeFilter: ['class'] });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initObserver);
    } else {
        initObserver();
    }
})();