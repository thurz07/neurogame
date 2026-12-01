// EDUCAÇÃO FÍSICA

// ==========================================================================
// BIBLIOTECA COMPARTILHADA DAS FASES 2–10 (mesmo visual da Fase 1)
// Princípios: layout previsível, feedback gentil (nunca punição), sem sons
// repentinos, sem tempo limite para aprender, tudo clicável (sem arrastar).
// ==========================================================================
window.EF = window.EF || (function () {
    const EF = { runs: {} };

    EF.getContainer = function (id) {
        return document.getElementById('gamePlayground') ||
            (typeof id === 'string' ? document.getElementById(id) : id);
    };
    EF.shuffle = function (a) {
        const r = a.slice();
        for (let i = r.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [r[i], r[j]] = [r[j], r[i]];
        }
        return r;
    };

    EF.css = `
.efx-shell{--ac:#22d3ee;box-sizing:border-box;max-width:900px;margin:0 auto;padding:14px;border-radius:16px;background:linear-gradient(180deg,#0b192e,#06101e);border:1px solid rgba(0,210,255,.35);box-shadow:0 12px 32px rgba(4,10,20,.65);color:#f1f5f9;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:15px;line-height:1.45;display:flex;flex-direction:column;gap:10px;user-select:none;-webkit-user-select:none;overflow:hidden}
.efx-shell *{box-sizing:border-box;scrollbar-width:none}
.efx-shell *::-webkit-scrollbar{display:none}
.efx-head{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;background:rgba(6,16,30,.9);border:1px solid rgba(34,211,238,.3);border-radius:12px;padding:8px 14px}
.efx-pill{display:inline-block;padding:2px 10px;border-radius:7px;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;background:rgba(255,255,255,.06);color:var(--ac);border:1px solid var(--ac)}
.efx-title{margin:3px 0 0;font-size:16px;font-weight:700;color:#fff}
.efx-badge{padding:4px 10px;border-radius:8px;font-size:12px;font-weight:700;background:#0f223d;border:1px solid #475569;color:#cbd5e1}
.efx-badge.done{background:#052e1f;border-color:#34d399;color:#6ee7b7}
.efx-stage{position:relative;min-height:140px;border-radius:12px;border:2px solid var(--ac);background:radial-gradient(circle at 30% 20%,#16325c 0%,#0d2140 62%,#081529 100%);overflow:hidden;display:flex;align-items:center;justify-content:center;padding:8px;gap:16px;flex-wrap:wrap}
.efx-stage:empty{display:none}
.efx-msg{background:#081529;border:1px solid rgba(34,211,238,.35);border-radius:12px;padding:10px 14px;font-size:14px}
.efx-msg.ok{border-color:#34d399;color:#a7f3d0}
.efx-msg.hint{border-color:#fbbf24;color:#fde68a}
.efx-area{display:flex;flex-direction:column;gap:10px}
.efx-grid{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
.efx-grid.sm{grid-template-columns:repeat(auto-fit,minmax(100px,1fr))}
.efx-card{position:relative;cursor:pointer;text-align:center;padding:10px 8px;border-radius:12px;background:rgba(11,25,46,.92);border:1.5px solid rgba(56,189,248,.28);color:#e2e8f0;font:inherit;transition:all .18s}
.efx-card:hover{border-color:var(--cc,var(--ac));transform:translateY(-2px)}
.efx-card.on{border:2px solid var(--cc,var(--ac));background:rgba(14,38,68,.98);box-shadow:0 0 14px rgba(0,210,255,.2)}
.efx-ci{font-size:26px;line-height:1.1}
.efx-cl{font-weight:800;font-size:13px;color:var(--cc,var(--ac));margin-top:2px}
.efx-cs{font-size:11px;color:#94a3b8;margin-top:2px}
.efx-chk{display:none;position:absolute;top:5px;right:8px;color:#34d399;font-weight:900;font-size:13px}
.efx-card.seen .efx-chk{display:block}
.efx-detail{background:#081529;border:1px solid var(--ac);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:7px}
.efx-detail[hidden]{display:none}
.efx-dh{display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;align-items:center}
.efx-dn{font-weight:800;color:var(--ac);font-size:15px}
.efx-tag{padding:2px 8px;border-radius:7px;font-size:11px;font-weight:700;border:1px solid var(--ac);color:var(--ac)}
.efx-pl{background:#06101e;border:1px solid #1e3a5f;border-radius:8px;padding:6px 10px;font-size:13px;color:#fde68a}
.efx-btn{cursor:pointer;padding:9px 18px;border-radius:12px;border:0;background:var(--ac);color:#06101e;font:inherit;font-weight:800;font-size:13px}
.efx-btn.alt{background:#1e293b;color:#e2e8f0;border:1px solid #475569}
.efx-btn.on{outline:2px solid #fff}
.efx-btn:disabled{opacity:.6;cursor:default}
.efx-nextrow{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}
.efx-nextrow.between{justify-content:space-between}
.efx-q{font-weight:700;font-size:15px}
.efx-opts{display:grid;gap:8px}
.efx-opt{cursor:pointer;text-align:left;padding:10px 14px;border-radius:12px;background:rgba(11,25,46,.92);border:1.5px solid rgba(56,189,248,.28);color:#e2e8f0;font:inherit;font-size:14px}
.efx-opt:hover{border-color:var(--ac)}
.efx-opt.ok{border-color:#34d399;background:#052e1f}
.efx-opt.bad{border-color:#fbbf24;background:#2a2108;opacity:.8}
.efx-ol{display:flex;flex-direction:column;gap:6px}
.efx-li{display:flex;gap:10px;align-items:flex-start;background:#052e1f;border:1px solid #34d399;border-radius:10px;padding:6px 10px;font-size:13px}
.efx-li small{display:block;color:#94a3b8}
.efx-tray{display:flex;flex-wrap:wrap;gap:8px;min-height:44px}
.efx-chip{cursor:pointer;padding:8px 12px;border-radius:10px;background:rgba(11,25,46,.92);border:1.5px solid rgba(56,189,248,.35);color:#e2e8f0;font:inherit;font-size:13px}
.efx-chip.sel{border-color:#fde047;background:#2a2608;box-shadow:0 0 10px rgba(253,224,71,.25)}
.efx-chip.placed{cursor:default;border-color:#34d399;background:#052e1f;padding:4px 8px;font-size:12px}
.efx-bks{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}
.efx-bk{cursor:pointer;text-align:left;min-height:84px;padding:8px;border-radius:12px;border:2px dashed var(--ac);background:rgba(8,21,41,.8);color:#e2e8f0;font:inherit;display:flex;flex-direction:column;gap:5px}
.efx-bk b{color:var(--ac);font-size:13px}
.efx-bk small{color:#94a3b8;font-size:11px}
.efx-bkl{display:flex;flex-wrap:wrap;gap:4px}
.efx-sub{font-size:12px;font-weight:800;color:#94a3b8;letter-spacing:.04em}
.efx-av{width:110px;height:150px;overflow:visible}
.efx-dot .r{fill:rgba(250,204,21,.25);stroke:#fde047;stroke-width:2;animation:efxPulse 1.8s infinite}
.efx-dot.on .r{fill:rgba(74,222,128,.45);stroke:#4ade80;animation:none}
.efx-cv{width:100%;height:auto;display:block;border-radius:10px;touch-action:none}
.efx-ctl{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.efx-pad{width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.07);border:2px solid #475569;position:relative;touch-action:none;flex:none}
.efx-knob{position:absolute;width:46px;height:46px;border-radius:50%;background:var(--ac);opacity:.85;left:35px;top:35px;pointer-events:none}
.efx-act{width:76px;height:76px;border-radius:50%;border:3px solid var(--ac);background:rgba(255,255,255,.07);color:#fff;font:inherit;font-weight:800;font-size:13px;touch-action:none;cursor:pointer}
.efx-dir{width:78px;height:64px;border-radius:16px;border:3px solid var(--ac);background:rgba(255,255,255,.07);color:#fff;font:inherit;font-weight:800;font-size:22px;touch-action:none;cursor:pointer}
@keyframes efxPulse{0%,100%{opacity:1}50%{opacity:.45}}
@keyframes efxSpin{to{transform:rotate(360deg)}}
@keyframes efxBeat{0%{transform:scale(1)}15%{transform:scale(1.35)}100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.efx-shell *{animation:none!important;transition:none!important}}
`;
    EF.injectCss = function () {
        if (document.getElementById('efx-css')) return;
        const s = document.createElement('style');
        s.id = 'efx-css';
        s.textContent = EF.css;
        document.head.appendChild(s);
    };

    // ---------- Montagem da casca da fase ----------
    EF.mount = function (container, n, o) {
        EF.injectCss();
        o = o || {};
        container.innerHTML =
            '<div id="ef-phase' + n + '-root" class="efx-shell" style="--ac:' + (o.accent || '#22d3ee') + '">' +
            '<div class="efx-head"><div><span class="efx-pill"></span><h2 class="efx-title"></h2></div><div class="efx-badges"></div></div>' +
            '<div class="efx-stage"></div>' +
            '<div class="efx-msg" aria-live="polite"></div>' +
            '<div class="efx-area"></div></div>';
        const root = container.firstElementChild;
        const q = function (s) { return root.querySelector(s); };
        const A = {
            root: root, n: n, replay: o.replay,
            stage: q('.efx-stage'), msg: q('.efx-msg'), area: q('.efx-area'),
            step: function (p, t) { q('.efx-pill').textContent = p; q('.efx-title').textContent = t; },
            say: function (h, k) { A.msg.className = 'efx-msg' + (k ? ' ' + k : ''); A.msg.innerHTML = h; },
            scene: function (h) { A.stage.innerHTML = h || ''; },
            badge: function (t, done) { q('.efx-badges').innerHTML = t ? '<span class="efx-badge' + (done ? ' done' : '') + '">' + t + '</span>' : ''; },
            accent: function (c) { root.style.setProperty('--ac', c); },
            alive: function () { return document.body.contains(root); }
        };
        return A;
    };

    EF.next = function (A, label, fn, host) {
        const row = document.createElement('div');
        row.className = 'efx-nextrow';
        row.innerHTML = '<button type="button" class="efx-btn">' + label + '</button>';
        row.firstChild.addEventListener('click', fn);
        (host || A.area).appendChild(row);
        return row;
    };

    // ---------- Atividade 1: explorar cartões ----------
    // o.cards: [{id,icon,label,sub,c,name,tag,pillars,detail}]
    EF.explore = function (A, o) {
        const seen = new Set(), total = o.cards.length;
        A.step(o.pill, o.title);
        A.say(o.say);
        A.badge(o.badge + ': 0/' + total);
        A.area.innerHTML =
            '<div class="efx-grid">' + o.cards.map(function (c) {
                return '<button type="button" class="efx-card" data-id="' + c.id + '" style="--cc:' + (c.c || '#22d3ee') + '">' +
                    '<div class="efx-ci">' + c.icon + '</div><div class="efx-cl">' + c.label + '</div>' +
                    '<div class="efx-cs">' + (c.sub || '') + '</div><span class="efx-chk">✓</span></button>';
            }).join('') + '</div><div class="efx-detail" hidden></div><div class="efx-slot"></div>';
        const det = A.area.querySelector('.efx-detail');
        const slot = A.area.querySelector('.efx-slot');
        let shown = false;
        function pick(c, btn) {
            seen.add(c.id);
            A.area.querySelectorAll('.efx-card').forEach(function (b) { b.classList.remove('on'); });
            btn.classList.add('on', 'seen');
            det.hidden = false;
            det.innerHTML =
                '<div class="efx-dh"><span class="efx-dn">' + c.name + '</span><span class="efx-tag">' + c.tag + '</span></div>' +
                '<div class="efx-pl">' + c.pillars + '</div>' +
                '<div style="font-size:14px">' + c.detail + '</div>';
            const all = seen.size === total;
            A.badge(o.badge + ': ' + seen.size + '/' + total, all);
            A.say('Estudado: <b style="color:var(--ac)">' + c.name + '</b> • <span style="color:#6ee7b7">(' + seen.size + '/' + total + ' vistos)</span>');
            if (o.onPick) o.onPick(c);
            if (all && !shown) {
                shown = true;
                EF.next(A, o.nextLabel || 'Continuar ➔', o.done, slot);
            }
        }
        A.area.querySelectorAll('.efx-card').forEach(function (btn) {
            const c = o.cards.find(function (x) { return x.id === btn.getAttribute('data-id'); });
            btn.addEventListener('click', function () { pick(c, btn); });
        });
        if (o.onReady) o.onReady();
    };

    // ---------- Atividade 2: perguntas de escolha (sem punição) ----------
    // o.qs: [{scene?, q, opts:[{t, ok, fb}], why, medal?}]
    EF.choose = function (A, o) {
        let i = 0, stars = 0, tried = false;
        const total = o.qs.length;
        A.step(o.pill, o.title);
        function show() {
            const q = o.qs[i];
            tried = false;
            A.badge((o.badge || 'Perguntas') + ': ' + (i + 1) + '/' + total);
            if (q.scene !== undefined) A.scene(q.scene);
            A.say(i === 0 && o.say ? o.say : 'Leia com calma e escolha uma resposta. Não há pressa e não há punição: pode tentar de novo.');
            const opts = EF.shuffle(q.opts);
            A.area.innerHTML = '<div class="efx-q">' + q.q + '</div><div class="efx-opts">' +
                opts.map(function (op, k) { return '<button type="button" class="efx-opt" data-k="' + k + '">' + op.t + '</button>'; }).join('') +
                '</div><div class="efx-slot"></div>';
            const btns = A.area.querySelectorAll('.efx-opt');
            btns.forEach(function (b) {
                b.addEventListener('click', function () {
                    const op = opts[+b.getAttribute('data-k')];
                    if (!op.ok) {
                        tried = true;
                        b.classList.add('bad');
                        A.say(op.fb || 'Quase! Pense mais um pouco e tente outra resposta.', 'hint');
                        return;
                    }
                    b.classList.add('ok');
                    btns.forEach(function (x) { x.disabled = true; });
                    if (!tried) stars++;
                    if (q.medal && o.onMedal) o.onMedal(q.medal);
                    A.say('<b>✓ Isso mesmo!</b> ' + q.why + (q.medal ? ' <b>🏅 Medalha: ' + q.medal + '</b>' : ''), 'ok');
                    const slot = A.area.querySelector('.efx-slot');
                    if (i + 1 < total) EF.next(A, 'Próxima ➔', function () { i++; show(); }, slot);
                    else EF.next(A, o.nextLabel || 'Continuar ➔', function () { o.done(stars, total); }, slot);
                });
            });
        }
        show();
    };

    // ---------- Atividade 3: colocar em ordem ----------
    // o.steps: [{t, why, clue}]  (já na ordem correta)
    EF.order = function (A, o) {
        const total = o.steps.length;
        let k = 0;
        A.step(o.pill, o.title);
        A.say(o.say);
        A.badge((o.badge || 'Passos') + ': 0/' + total);
        const mixed = EF.shuffle(o.steps.map(function (s, idx) { return { s: s, idx: idx }; }));
        A.area.innerHTML = '<div class="efx-ol"></div><div class="efx-sub">Escolha o próximo passo:</div><div class="efx-opts"></div><div class="efx-slot"></div>';
        const ol = A.area.querySelector('.efx-ol'), pool = A.area.querySelector('.efx-opts'), slot = A.area.querySelector('.efx-slot');
        mixed.forEach(function (m) {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'efx-opt'; b.innerHTML = m.s.t;
            b.addEventListener('click', function () {
                if (m.idx !== k) {
                    A.say('Ainda não é esse. Dica para o <b>passo ' + (k + 1) + '</b>: ' + o.steps[k].clue, 'hint');
                    return;
                }
                const li = document.createElement('div');
                li.className = 'efx-li';
                li.innerHTML = '<b>' + (k + 1) + '</b><div>' + m.s.t + '<small>' + m.s.why + '</small></div>';
                ol.appendChild(li);
                b.remove();
                k++;
                A.badge((o.badge || 'Passos') + ': ' + k + '/' + total, k === total);
                A.say('<b>✓ Certo!</b> ' + m.s.why, 'ok');
                if (k === total) EF.next(A, o.nextLabel || 'Continuar ➔', o.done, slot);
            });
            pool.appendChild(b);
        });
    };

    // ---------- Atividade 4: combinar (clique no item, depois no lugar) ----------
    // o.items: [{id,icon,t,to,why}]  o.buckets: [{id,icon,t,sub}]
    EF.match = function (A, o) {
        const total = o.items.length;
        let sel = null, done = 0;
        A.step(o.pill, o.title);
        A.say(o.say);
        A.badge((o.badge || 'Combinados') + ': 0/' + total);
        A.area.innerHTML =
            '<div class="efx-sub">1) Clique num item</div><div class="efx-tray">' +
            EF.shuffle(o.items).map(function (it) { return '<button type="button" class="efx-chip" data-id="' + it.id + '">' + it.icon + ' ' + it.t + '</button>'; }).join('') +
            '</div><div class="efx-sub">2) Clique no lugar certo</div><div class="efx-bks">' +
            o.buckets.map(function (b) {
                return '<button type="button" class="efx-bk" data-b="' + b.id + '"><b>' + b.icon + ' ' + b.t + '</b>' +
                    (b.sub ? '<small>' + b.sub + '</small>' : '') + '<span class="efx-bkl"></span></button>';
            }).join('') + '</div><div class="efx-slot"></div>';
        const tray = A.area.querySelector('.efx-tray');
        tray.querySelectorAll('.efx-chip').forEach(function (ch) {
            ch.addEventListener('click', function () {
                tray.querySelectorAll('.efx-chip').forEach(function (x) { x.classList.remove('sel'); });
                sel = o.items.find(function (it) { return it.id === ch.getAttribute('data-id'); });
                ch.classList.add('sel');
                A.say('Item escolhido: <b>' + sel.t + '</b>. Agora clique no lugar onde ele combina.');
            });
        });
        A.area.querySelectorAll('.efx-bk').forEach(function (bk) {
            bk.addEventListener('click', function () {
                if (!sel) { A.say('Primeiro clique num item da lista de cima.', 'hint'); return; }
                const bid = bk.getAttribute('data-b');
                if (sel.to !== bid) {
                    const bobj = o.buckets.find(function (b) { return b.id === bid; });
                    A.say('Hmm, <b>' + sel.t + '</b> não combina com <b>' + bobj.t + '</b>. ' + (sel.hint || 'Tente outro lugar.'), 'hint');
                    return;
                }
                const chip = tray.querySelector('[data-id="' + sel.id + '"]');
                if (chip) chip.remove();
                const mini = document.createElement('span');
                mini.className = 'efx-chip placed';
                mini.innerHTML = sel.icon + ' ' + sel.t;
                bk.querySelector('.efx-bkl').appendChild(mini);
                done++;
                A.badge((o.badge || 'Combinados') + ': ' + done + '/' + total, done === total);
                A.say('<b>✓ Certo!</b> ' + sel.why, 'ok');
                sel = null;
                if (done === total) EF.next(A, o.nextLabel || 'Continuar ➔', o.done, A.area.querySelector('.efx-slot'));
            });
        });
    };

    // ---------- Final de fase ----------
    EF.finish = function (A, o) {
        A.badge('Concluída ✓', true);
        A.say('<b>✓ Fase ' + A.n + ' concluída!</b> ' + o.text, 'ok');
        A.area.innerHTML = '<div class="efx-nextrow between"><button type="button" class="efx-btn alt" data-r>Jogar Novamente</button>' +
            '<button type="button" class="efx-btn" data-c>Concluir Fase ➔</button></div>';
        A.area.querySelector('[data-r]').addEventListener('click', function () { if (A.replay) A.replay(); });
        const bc = A.area.querySelector('[data-c]');
        bc.addEventListener('click', function () {
            bc.disabled = true;
            bc.textContent = 'Fase Concluída ✓';
            if (typeof window.completeCurrentPhase === 'function') window.completeCurrentPhase(A.n);
        });
    };

    // ---------- Avatar (mesmo estilo do personagem da Fase 1) ----------
    EF.avatar = function (g) {
        g = g || {};
        const sk = '#e6a87c';
        const shoes = g.shoes
            ? '<path d="M40 160C40 151 46 148 52 148H58V160Z" fill="#ef4444" stroke="#fecaca" stroke-width="1.4"/><rect x="39" y="158" width="21" height="5" rx="2.5" fill="#f8fafc"/>' +
              '<path d="M82 160C82 151 76 148 70 148H64V160Z" fill="#ef4444" stroke="#fecaca" stroke-width="1.4"/><rect x="63" y="158" width="21" height="5" rx="2.5" fill="#f8fafc"/>'
            : '<rect x="42" y="152" width="16" height="7" rx="3" fill="' + sk + '"/><rect x="64" y="152" width="16" height="7" rx="3" fill="' + sk + '"/>';
        return '<svg viewBox="0 0 122 170" class="efx-av" fill="none">' +
            '<ellipse cx="61" cy="164" rx="26" ry="5" fill="#040b16" opacity=".6"/>' +
            '<rect x="46" y="122" width="10" height="30" rx="4" fill="#1e293b"/><rect x="66" y="122" width="10" height="30" rx="4" fill="#1e293b"/>' +
            (g.knees ? '<ellipse cx="51" cy="138" rx="9" ry="7" fill="#f97316" stroke="#fed7aa" stroke-width="1.6"/><ellipse cx="71" cy="138" rx="9" ry="7" fill="#f97316" stroke="#fed7aa" stroke-width="1.6"/>' : '') +
            shoes +
            '<path d="M41 75L23 105L30 109L47 83Z" fill="' + sk + '" stroke="#c5855b" stroke-width="1.4" stroke-linejoin="round"/>' +
            '<path d="M81 75L99 105L92 109L75 83Z" fill="' + sk + '" stroke="#c5855b" stroke-width="1.4" stroke-linejoin="round"/>' +
            (g.elbows ? '<ellipse cx="33" cy="91" rx="7" ry="6" fill="#f97316" stroke="#fed7aa" stroke-width="1.4"/><ellipse cx="89" cy="91" rx="7" ry="6" fill="#f97316" stroke="#fed7aa" stroke-width="1.4"/>' : '') +
            (g.wrists ? '<rect x="22" y="100" width="10" height="7" rx="2" fill="#38bdf8"/><rect x="90" y="100" width="10" height="7" rx="2" fill="#38bdf8"/>' : '') +
            '<path d="M41 72L52 68L61 78L70 68L81 72L85 125H37L41 72Z" fill="#0284c7" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>' +
            '<path d="M41 86H81" stroke="#fbbf24" stroke-width="2.5"/>' +
            '<circle cx="61" cy="44" r="21" fill="' + sk + '" stroke="#38bdf8" stroke-width="1.6"/>' +
            '<path d="M40 41C41 24 51 19 63 20C76 21 82 29 82 40C74 34 52 34 40 41Z" fill="#0f172a"/>' +
            '<circle cx="51" cy="43" r="2.3" fill="#0f172a"/><circle cx="71" cy="43" r="2.3" fill="#0f172a"/>' +
            '<path d="M55 52C58 55 64 55 67 52" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>' +
            (g.helmet ? '<path d="M39 40C39 24 49 16 61 16C73 16 83 24 83 40H39Z" fill="#f97316" stroke="#fed7aa" stroke-width="1.8"/><path d="M45 38H77" stroke="#fed7aa" stroke-width="2"/>' : '') +
            '</svg>';
    };

    // ---------- Times, camisas e personagens (Aulas Livres) ----------
    // Cores do Afogados FC: altere aqui se precisar ajustar o tricolor.
    EF.TEAMS = [
        { id: 'afogados', name: 'Afogados FC', short: 'AFO', shirt: ['#1d4ed8', '#ffffff', '#dc2626'], shorts: '#1e40af', socks: '#ffffff', gk: '#a3e635' },
        { id: 'brasil', name: 'Brasil', short: 'BRA', shirt: ['#facc15'], shorts: '#1d4ed8', socks: '#f8fafc', gk: '#a855f7' },
        { id: 'argentina', name: 'Argentina', short: 'ARG', shirt: ['#7dd3fc', '#ffffff', '#7dd3fc', '#ffffff', '#7dd3fc'], shorts: '#111827', socks: '#f8fafc', gk: '#f97316' },
        { id: 'alemanha', name: 'Alemanha', short: 'ALE', shirt: ['#f8fafc'], shorts: '#111827', socks: '#f8fafc', gk: '#22d3ee' },
        { id: 'espanha', name: 'Espanha', short: 'ESP', shirt: ['#dc2626'], shorts: '#1e3a8a', socks: '#1e3a8a', gk: '#facc15' },
        { id: 'portugal', name: 'Portugal', short: 'POR', shirt: ['#991b1b'], shorts: '#166534', socks: '#991b1b', gk: '#38bdf8' },
        { id: 'japao', name: 'Japão', short: 'JAP', shirt: ['#1e3a8a'], shorts: '#f8fafc', socks: '#1e3a8a', gk: '#f472b6' },
        { id: 'holanda', name: 'Holanda', short: 'HOL', shirt: ['#f97316'], shorts: '#f8fafc', socks: '#f97316', gk: '#4ade80' }
    ];
    EF.SKINS = ['#e6a87c', '#c68642', '#8d5524', '#f1c27d', '#e0ac69'];
    EF.HAIRS = ['#0f172a', '#3b2314', '#111827', '#7c4a1e', '#1f2937'];

    let kid = 0;
    EF.kitIcon = function (t, w) {
        w = w || 46;
        const id = 'efk' + (kid++), n = t.shirt.length, sw = 52 / n;
        const stripes = t.shirt.map(function (c, i) { return '<rect x="' + (4 + i * sw) + '" y="2" width="' + (sw + 0.6) + '" height="38" fill="' + c + '"/>'; }).join('');
        return '<svg viewBox="0 0 60 72" width="' + w + '" height="' + Math.round(w * 72 / 60) + '"><defs><clipPath id="' + id + '"><path d="M10 8L22 3Q30 11 38 3L50 8L57 22L48 26V40H12V26L3 22Z"/></clipPath></defs>' +
            '<g clip-path="url(#' + id + ')">' + stripes + '</g><path d="M10 8L22 3Q30 11 38 3L50 8L57 22L48 26V40H12V26L3 22Z" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1"/>' +
            '<rect x="14" y="42" width="32" height="13" rx="3" fill="' + t.shorts + '" stroke="rgba(0,0,0,.3)"/>' +
            '<rect x="16" y="57" width="10" height="13" rx="2" fill="' + t.socks + '" stroke="#94a3b8"/><rect x="34" y="57" width="10" height="13" rx="2" fill="' + t.socks + '" stroke="#94a3b8"/></svg>';
    };

    function rr(c, x, y, w, h, r) {
        c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    }
    EF.rr = rr;

    // Personagem "cabeçudo" estilo arcade (pés em x,y). o: kit, scale, dir, step, moving, pose, skin, hair, gk, jump
    EF.drawPlayer = function (ctx, x, y, o) {
        const s = o.scale || 1, k = o.kit, dir = o.dir >= 0 ? 1 : -1, st = o.step || 0, pose = o.pose || '';
        const skin = o.skin || EF.SKINS[0], hair = o.hair || EF.HAIRS[0], gk = !!o.gk, jump = o.jump || 0;
        ctx.fillStyle = 'rgba(0,0,0,.28)';
        ctx.beginPath(); ctx.ellipse(x, y, 11 * s * (1 - Math.min(.5, jump / 400)), 3.6 * s, 0, 0, Math.PI * 2); ctx.fill();
        ctx.save(); ctx.translate(x, y - jump); ctx.scale(s, s);
        const cols = gk ? [k.gk] : k.shirt, shorts = gk ? '#0f172a' : k.shorts, socks = gk ? '#0f172a' : k.socks;
        // pernas
        [[-6.5, 0], [1.5, Math.PI]].forEach(function (p) {
            const l = o.moving ? Math.max(0, Math.sin(st + p[1])) * 3.2 : 0;
            ctx.fillStyle = skin; ctx.fillRect(p[0], -14 - l, 5, 5);
            ctx.fillStyle = socks; ctx.fillRect(p[0], -10 - l, 5, 7);
            ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = .6; ctx.strokeRect(p[0], -10 - l, 5, 7);
            ctx.fillStyle = '#111827'; rr(ctx, p[0] - 1 + dir * 1, -3.6 - l, 7.5, 3.8, 1.6); ctx.fill();
        });
        // calção
        ctx.fillStyle = shorts; rr(ctx, -8.5, -20, 17, 8.5, 2.5); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = .7; ctx.stroke();
        // camisa (listras verticais)
        ctx.save(); rr(ctx, -8.5, -32, 17, 13.5, 3.5); ctx.clip();
        const w = 17 / cols.length;
        cols.forEach(function (c, i) { ctx.fillStyle = c; ctx.fillRect(-8.5 + i * w, -32, w + .3, 14); });
        ctx.restore();
        ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = .8; rr(ctx, -8.5, -32, 17, 13.5, 3.5); ctx.stroke();
        // braços
        const sw = o.moving ? Math.sin(st) * 4 : 0;
        let hl, hr;
        if (pose === 'up') { hl = [-6, -47]; hr = [6, -47]; }
        else if (pose === 'bump') { hl = [-2.5, -19]; hr = [2.5, -19]; }
        else if (pose === 'cheer') { hl = [-14, -45]; hr = [14, -45]; }
        else { hl = [-12, -21 + sw]; hr = [12, -21 - sw]; }
        ctx.lineCap = 'round'; ctx.lineWidth = 3.6; ctx.strokeStyle = skin;
        ctx.beginPath(); ctx.moveTo(-8.5, -30); ctx.lineTo(hl[0], hl[1]); ctx.moveTo(8.5, -30); ctx.lineTo(hr[0], hr[1]); ctx.stroke();
        if (gk) { ctx.fillStyle = '#fde047'; [hl, hr].forEach(function (h) { ctx.beginPath(); ctx.arc(h[0], h[1], 2.8, 0, 7); ctx.fill(); }); }
        // cabeça grande
        ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, -41, 9.6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = .7; ctx.stroke();
        ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(0, -41, 9.9, Math.PI * 1.03, Math.PI * 1.97); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(-3 + dir * 1.6, -40, 1.3, 0, 7); ctx.arc(3 + dir * 1.6, -40, 1.3, 0, 7); ctx.fill();
        ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = .9;
        if (pose === 'cheer') { ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.ellipse(dir * 1.6, -36.5, 2.4, 1.8, 0, 0, 7); ctx.fill(); }
        else { ctx.beginPath(); ctx.arc(dir * 1.6, -38, 2.4, .15 * Math.PI, .85 * Math.PI); ctx.stroke(); }
        ctx.restore();
    };

    return EF;
})();

// ==========================================================================
// FASE 2 — CORPO EM AÇÃO: ANATOMIA, GINÁSTICA & SEGURANÇA URBANA
// ==========================================================================
EF.runs[2] = function (c) {
    const A = EF.mount(c, 2, { accent: '#22d3ee', replay: function () { EF.runs[2](c); } });
    const dot = function (id, x, y, n) {
        return '<g class="efx-dot" data-id="' + id + '" style="cursor:pointer"><circle class="r" cx="' + x + '" cy="' + y + '" r="10"/>' +
            '<text x="' + x + '" y="' + (y + 3.5) + '" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">' + n + '</text></g>';
    };
    const body =
        '<svg viewBox="0 0 160 250" width="120" height="188" fill="none">' +
        '<rect x="30" y="54" width="18" height="74" rx="9" fill="#e6a87c"/><rect x="112" y="54" width="18" height="74" rx="9" fill="#e6a87c"/>' +
        '<rect x="55" y="130" width="24" height="108" rx="11" fill="#1e293b" stroke="#475569"/><rect x="81" y="130" width="24" height="108" rx="11" fill="#1e293b" stroke="#475569"/>' +
        '<rect x="52" y="50" width="56" height="82" rx="14" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>' +
        '<circle cx="80" cy="28" r="18" fill="#e6a87c" stroke="#38bdf8" stroke-width="1.5"/>' +
        dot('cerebro', 80, 26, 5) + dot('coracao', 92, 82, 4) + dot('musculos', 39, 92, 1) + dot('ossos', 67, 168, 2) + dot('articulacoes', 93, 205, 3) +
        '</svg>';

    function act1() {
        A.scene('<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;justify-content:center">' + body +
            '<div id="efxLbl" style="max-width:250px;font-size:13px;color:#cbd5e1">Clique num <b style="color:#fde047">ponto brilhante</b> no corpo ou num cartão abaixo para descobrir como o corpo do ginasta funciona.</div></div>');
        A.stage.querySelectorAll('.efx-dot').forEach(function (d) {
            d.addEventListener('click', function () {
                const b = A.area.querySelector('[data-id="' + d.getAttribute('data-id') + '"]');
                if (b) b.click();
            });
        });
        EF.explore(A, {
            pill: 'ATO 1 • ANATOMIA E FUNÇÃO', title: 'Conheça o corpo do ginasta: o que cada parte faz e como o treino a transforma',
            say: 'Explore os <b style="color:var(--ac)">5 cartões</b> (ou os pontos no corpo). Cada um mostra: <b>Anatomia</b> (o que é), <b>Função</b> (para que serve) e <b>Alteração</b> (o que muda com a ginástica).',
            badge: 'Sistemas',
            cards: [
                { id: 'musculos', icon: '💪', label: '1. Músculos', sub: 'Força e movimento', c: '#f472b6', name: 'Músculos esqueléticos', tag: 'Sistema muscular', pillars: 'Anatomia: os músculos ficam presos aos ossos e se contraem para puxá-los.', detail: 'Função: gerar força e movimento. <b>O que muda com a ginástica:</b> os músculos ficam mais fortes, aguentam fazer esforço por mais tempo (resistência muscular) e ficam mais firmes.' },
                { id: 'ossos', icon: '🦴', label: '2. Ossos', sub: 'Sustentação', c: '#e2e8f0', name: 'Ossos (esqueleto)', tag: 'Sistema esquelético', pillars: 'Anatomia: o esqueleto sustenta o corpo, protege órgãos e serve de apoio para os músculos.', detail: 'Função: dar forma e firmeza ao corpo. <b>O que muda:</b> saltos e aterrissagens bem feitos estimulam os ossos a ficarem mais fortes e densos. Por isso a técnica de aterrissagem e o colchão são importantes.' },
                { id: 'articulacoes', icon: '🦾', label: '3. Articulações', sub: 'Mobilidade', c: '#fbbf24', name: 'Articulações', tag: 'Sistema articular', pillars: 'Anatomia: articulações (ombro, quadril, joelho…) ligam um osso ao outro. Ligamentos e tendões ajudam a firmá-las.', detail: 'Função: permitir o movimento. <b>O que muda:</b> com treino, a flexibilidade aumenta (maior amplitude de movimento). Sem aquecimento, o risco de lesão é maior.' },
                { id: 'coracao', icon: '❤️', label: '4. Coração e pulmões', sub: 'Oxigênio', c: '#fb7185', name: 'Coração e pulmões', tag: 'Sistema cardiorrespiratório', pillars: 'Anatomia: o coração bombeia o sangue; os pulmões levam oxigênio para o sangue.', detail: 'Função: levar oxigênio aos músculos. <b>O que muda:</b> com treino regular, o coração fica mais eficiente e a respiração aguenta mais esforço — você se cansa menos.' },
                { id: 'cerebro', icon: '🧠', label: '5. Cérebro e nervos', sub: 'Coordenação', c: '#a78bfa', name: 'Cérebro e nervos', tag: 'Sistema nervoso', pillars: 'Anatomia: o cérebro envia ordens pelos nervos para os músculos.', detail: 'Função: coordenar o corpo. <b>O que muda:</b> melhora o equilíbrio, a coordenação, o ritmo e a consciência do próprio corpo (propriocepção).' }
            ],
            onPick: function (card) {
                A.stage.querySelectorAll('.efx-dot').forEach(function (d) { d.classList.toggle('on', d.getAttribute('data-id') === card.id); });
                const l = A.stage.querySelector('#efxLbl');
                if (l) l.innerHTML = '<b style="color:#fde047">' + card.name + '</b><br>' + card.pillars;
            },
            nextLabel: 'Ir para a cidade: Equipamentos de Proteção ➔', done: act2
        });
    }

    function act2() {
        const gear = { helmet: false, knees: false, elbows: false, wrists: false, shoes: false };
        const items = [
            { id: 'helmet', icon: '⛑️', t: 'Capacete', ok: true, part: 'Cabeça', why: 'O capacete protege a cabeça (crânio e cérebro) em quedas.' },
            { id: 'knees', icon: '🟠', t: 'Joelheiras', ok: true, part: 'Joelhos', why: 'As joelheiras protegem os joelhos quando você cai ou se apoia no chão.' },
            { id: 'elbows', icon: '🟧', t: 'Cotoveleiras', ok: true, part: 'Cotovelos', why: 'As cotoveleiras protegem os cotovelos contra arranhões e batidas.' },
            { id: 'wrists', icon: '🧤', t: 'Munhequeiras / luvas', ok: true, part: 'Punhos', why: 'Ao cair, a gente apoia as mãos. Munhequeiras ajudam a proteger os punhos.' },
            { id: 'shoes', icon: '👟', t: 'Tênis fechado com solado aderente', ok: true, part: 'Pés', why: 'O tênis protege os pés e não escorrega no chão.' },
            { id: 'flip', icon: '🩴', t: 'Chinelo', ok: false, fb: 'Chinelo deixa os pés sem proteção e pode escapar do pé. Escolha outro item.' },
            { id: 'phones', icon: '🎧', t: 'Fone de ouvido alto', ok: false, fb: 'Com o fone alto você não ouve carros, pessoas ou avisos. Escolha outro item.' }
        ];
        let count = 0;
        function draw() {
            const list = items.filter(function (i) { return i.ok; }).map(function (i) {
                return '<div style="font-size:13px;color:' + (gear[i.id] ? '#6ee7b7' : '#94a3b8') + '">' + (gear[i.id] ? '✓' : '○') + ' ' + i.part + '</div>';
            }).join('');
            A.scene(EF.avatar(gear) + '<div><div class="efx-sub">Partes protegidas</div>' + list + '</div>');
        }
        A.step('ATO 2 • EQUIPAMENTOS DE PROTEÇÃO', 'Monte o kit de proteção para as Práticas Corporais de Aventura Urbana');
        A.say('Na rua não há colchões. Clique nos itens que <b>protegem o corpo</b>. Alguns itens <b>não</b> são de proteção — se clicar neles, é só tentar outro.');
        A.badge('Protegido: 0/5');
        draw();
        A.area.innerHTML = '<div class="efx-grid">' + items.map(function (i) {
            return '<button type="button" class="efx-card" data-id="' + i.id + '" style="--cc:#f97316"><div class="efx-ci">' + i.icon + '</div><div class="efx-cl" style="font-size:12px">' + i.t + '</div></button>';
        }).join('') + '</div><div class="efx-slot"></div>';
        A.area.querySelectorAll('.efx-card').forEach(function (b) {
            b.addEventListener('click', function () {
                const it = items.find(function (x) { return x.id === b.getAttribute('data-id'); });
                if (!it.ok) { A.say(it.fb, 'hint'); return; }
                if (gear[it.id]) return;
                gear[it.id] = true; count++;
                b.classList.add('seen', 'on');
                draw();
                A.badge('Protegido: ' + count + '/5', count === 5);
                A.say('<b>✓ ' + it.t + ' equipado!</b> ' + it.why, 'ok');
                if (count === 5) EF.next(A, 'Aprender os comportamentos preventivos ➔', act3, A.area.querySelector('.efx-slot'));
            });
        });
    }

    function act3() {
        EF.choose(A, {
            pill: 'ATO 3 • COMPORTAMENTOS PREVENTIVOS', title: 'Escolha o comportamento mais seguro em cada situação', badge: 'Situações',
            say: 'Equipamento ajuda, mas o <b>comportamento</b> também protege. Escolha a atitude mais segura.',
            qs: [
                { scene: '<div style="font-size:54px">🧘‍♂️🛹</div>', q: 'Antes de começar o treino na praça, o que fazer?', opts: [{ t: 'Aquecer e alongar de forma leve', ok: true }, { t: 'Começar logo pelas manobras mais difíceis', fb: 'Músculos frios se machucam mais fácil. Aquecer vem primeiro.' }], why: 'O aquecimento prepara músculos e articulações e diminui o risco de lesão.' },
                { scene: '<div style="font-size:54px">👀🏙️</div>', q: 'Você chegou a um local novo para praticar parkour. O que fazer primeiro?', opts: [{ t: 'Observar o piso, os obstáculos e as pessoas ao redor', ok: true }, { t: 'Saltar logo do lugar mais alto', fb: 'Sem conhecer o local você não sabe se o piso está molhado ou solto.' }], why: 'Reconhecer o local evita surpresas: piso escorregadio, buracos, pessoas passando.' },
                { scene: '<div style="font-size:54px">🪜➡️🛹</div>', q: 'Uma manobra nova parece difícil. Qual é o melhor caminho?', opts: [{ t: 'Treinar em etapas: do mais fácil ao mais difícil', ok: true }, { t: 'Tentar tudo de uma vez para aprender rápido', fb: 'Pular etapas aumenta o risco de queda.' }], why: 'A progressão técnica é um comportamento preventivo: cada etapa prepara a seguinte.' },
                { scene: '<div style="font-size:54px">🚗🛹❌</div>', q: 'Onde é mais seguro andar de skate?', opts: [{ t: 'Em pista ou espaço próprio, longe do trânsito de carros', ok: true }, { t: 'No meio da rua, entre os carros', fb: 'Carros e skate não combinam. Escolha um espaço protegido.' }], why: 'Espaços próprios reduzem o risco de atropelamento e de conflito com pedestres.' },
                { scene: '<div style="font-size:54px">💧😮‍💨</div>', q: 'Você sentiu dor forte ou cansaço extremo. O que fazer?', opts: [{ t: 'Parar, descansar, beber água e avisar um adulto', ok: true }, { t: 'Continuar para não perder o treino', fb: 'Dor forte é um aviso do corpo. Ignorar pode piorar a lesão.' }], why: 'Respeitar os sinais do corpo é a regra mais importante da prática segura.' }
            ],
            done: function () { EF.finish(A, { text: 'Você conheceu o corpo do ginasta, as alterações que o treino provoca e como se proteger nas práticas urbanas.' }); }
        });
    }
    act1();
};

// ==========================================================================
// FASE 3 — VALORES EM CAMPO: ATITUDES DO ATLETA
// ==========================================================================
EF.runs[3] = function (c) {
    const A = EF.mount(c, 3, { accent: '#fbbf24', replay: function () { EF.runs[3](c); } });
    const MEDALS = ['Respeito', 'Disciplina', 'Cooperação', 'Superação', 'Fair Play'];
    const earned = new Set();
    function medals() {
        return '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">' + MEDALS.map(function (m) {
            const on = earned.has(m);
            return '<div style="text-align:center;width:82px;opacity:' + (on ? 1 : .45) + '"><div style="font-size:30px;filter:' + (on ? 'none' : 'grayscale(1)') + '">' + (on ? '🏅' : '⚪') + '</div><div style="font-size:11px;font-weight:700;color:' + (on ? '#fde68a' : '#94a3b8') + '">' + m + '</div></div>';
        }).join('') + '</div>';
    }
    function act1() {
        A.scene('<div style="text-align:center"><div style="font-size:44px">🤸‍♀️🏟️</div><div style="font-size:13px;color:#cbd5e1">Conheça os 5 valores. Depois, você vai ganhar uma medalha para cada um.</div></div>');
        EF.explore(A, {
            pill: 'ATO 1 • VALORES E CONCEITOS', title: 'Conheça os valores das Ginásticas de Competição', badge: 'Valores',
            say: 'Clique nos <b style="color:var(--ac)">5 valores</b>. Cada um explica o <b>conceito</b> e uma <b>atitude</b> que mostra esse valor.',
            cards: [
                { id: 'resp', icon: '🤝', label: 'Respeito', sub: 'Com todos', c: '#38bdf8', name: 'Respeito', tag: 'Valor', pillars: 'Conceito: tratar bem colegas, treinadores, árbitros e adversários.', detail: 'Atitude: aceitar a nota da banca de árbitros, esperar a sua vez nos aparelhos e aplaudir quem se apresenta.' },
                { id: 'disc', icon: '⏰', label: 'Disciplina', sub: 'Compromisso', c: '#fbbf24', name: 'Disciplina', tag: 'Valor', pillars: 'Conceito: cumprir combinados, horários e treinos mesmo sem vontade.', detail: 'Atitude: chegar no horário, fazer o aquecimento e repetir os exercícios com paciência. Ginástica de competição exige treino regular.' },
                { id: 'coop', icon: '🧑‍🤝‍🧑', label: 'Cooperação', sub: 'Em equipe', c: '#34d399', name: 'Cooperação', tag: 'Valor', pillars: 'Conceito: ajudar uns aos outros. Mesmo em provas individuais existe uma equipe por trás.', detail: 'Atitude: ajudar a montar e guardar aparelhos, apoiar na segurança (ajuda manual) e animar o colega que errou.' },
                { id: 'sup', icon: '⛰️', label: 'Superação', sub: 'Evoluir aos poucos', c: '#f472b6', name: 'Superação', tag: 'Valor', pillars: 'Conceito: competir principalmente com você mesmo: hoje melhor do que ontem.', detail: 'Atitude: errar, tentar de novo e comemorar pequenos avanços. Todo ginasta cai e levanta.' },
                { id: 'fair', icon: '⚖️', label: 'Fair Play', sub: 'Jogo limpo', c: '#a78bfa', name: 'Fair Play (jogo limpo)', tag: 'Valor', pillars: 'Conceito: competir com honestidade e seguir as regras, ganhando ou perdendo.', detail: 'Atitude: não trapacear, reconhecer o mérito de quem foi melhor e parabenizar o adversário.' }
            ],
            nextLabel: 'Montar a Mochila do Atleta ➔', done: act2
        });
    }
    function act2() {
        A.scene('<div style="font-size:54px">🎒</div>');
        EF.match(A, {
            pill: 'ATO 2 • HÁBITOS SAUDÁVEIS', title: 'Monte a mochila: o que ajuda e o que atrapalha o atleta?', badge: 'Hábitos',
            say: 'Hábitos são coisas que fazemos todos os dias. Coloque cada item na <b>Mochila do atleta</b> (ajuda) ou em <b>Deixar de fora</b> (atrapalha).',
            items: [
                { id: 'h1', icon: '💧', t: 'Garrafa de água', to: 'in', why: 'Beber água ao longo do treino evita cansaço e câimbras.' },
                { id: 'h2', icon: '🍎', t: 'Lanche com fruta', to: 'in', why: 'Alimentação saudável dá energia para o treino.' },
                { id: 'h3', icon: '😴', t: 'Dormir 8 a 10 horas', to: 'in', why: 'É durante o sono que o corpo se recupera e aprende os movimentos.' },
                { id: 'h4', icon: '🧘', t: 'Alongar antes e depois', to: 'in', why: 'Ajuda a manter a flexibilidade e a prevenir lesões.' },
                { id: 'h5', icon: '👟', t: 'Roupa e tênis adequados', to: 'in', why: 'Roupa confortável e calçado certo evitam acidentes.' },
                { id: 'h6', icon: '🥤', t: 'Refrigerante no lugar da água', to: 'out', why: 'Refrigerante não hidrata como a água. Deixe para comer pouco e de vez em quando.' },
                { id: 'h7', icon: '🌙', t: 'Ficar acordado de madrugada no celular', to: 'out', why: 'Dormir pouco atrapalha a energia, a atenção e a recuperação.' },
                { id: 'h8', icon: '🙈', t: 'Pular o aquecimento', to: 'out', why: 'Sem aquecimento o risco de lesão aumenta.' }
            ],
            buckets: [{ id: 'in', icon: '🎒', t: 'Mochila do atleta', sub: 'Hábito que ajuda' }, { id: 'out', icon: '🚫', t: 'Deixar de fora', sub: 'Hábito que atrapalha' }],
            nextLabel: 'Ir ao Ginásio: Atitudes ➔', done: act3
        });
    }
    function act3() {
        EF.choose(A, {
            pill: 'ATO 3 • ATITUDES NO GINÁSIO', title: 'Escolha a atitude certa e ganhe as 5 medalhas', badge: 'Situações',
            say: 'Cada resposta certa mostra um valor e dá uma <b>medalha</b> 🏅.',
            onMedal: function (m) { earned.add(m); A.scene(medals()); },
            qs: [
                { scene: medals(), q: 'A árbitra deu uma nota menor do que você esperava. O que fazer?', medal: 'Respeito', opts: [{ t: 'Respeitar a decisão e perguntar ao treinador o que melhorar', ok: true }, { t: 'Reclamar alto e discutir com a árbitra', fb: 'Discutir não muda a nota e desrespeita todos. Tente outra atitude.' }], why: 'Respeitar a banca faz parte da competição.' },
                { q: 'É hora do treino e você está com preguiça. O que fazer?', medal: 'Disciplina', opts: [{ t: 'Ir ao treino e fazer o que foi combinado', ok: true }, { t: 'Faltar sem avisar ninguém', fb: 'Faltar sem avisar prejudica você e a equipe.' }], why: 'Disciplina é cumprir o combinado mesmo sem vontade.' },
                { q: 'Um colega caiu na aterrissagem. O que fazer?', medal: 'Cooperação', opts: [{ t: 'Perguntar se está bem e chamar o professor', ok: true }, { t: 'Rir e continuar treinando', fb: 'Rir de quem se machucou magoa. Cuidar do colega vem primeiro.' }], why: 'Cooperar é cuidar de quem está ao seu lado.' },
                { q: 'Você errou o exercício na frente de todos. O que fazer?', medal: 'Superação', opts: [{ t: 'Respirar, tentar de novo e treinar mais', ok: true }, { t: 'Desistir de vez e nunca mais tentar', fb: 'Todo ginasta erra. O erro faz parte de aprender.' }], why: 'Superar é levantar depois de errar.' },
                { q: 'Sua adversária fez uma apresentação melhor que a sua. O que fazer?', medal: 'Fair Play', opts: [{ t: 'Parabenizar e reconhecer o mérito', ok: true }, { t: 'Dizer que ela só ganhou por sorte', fb: 'Reconhecer o mérito do outro é jogo limpo.' }], why: 'Fair play é competir com honestidade e reconhecer quem foi melhor.' }
            ],
            done: function () { A.scene(medals() + '<div style="font-size:40px">🏆</div>'); EF.finish(A, { text: 'Você conquistou as 5 medalhas: Respeito, Disciplina, Cooperação, Superação e Fair Play!' }); }
        });
    }
    act1();
};

// ==========================================================================
// FASE 4 — SHOW TIME: FESTIVAIS, MOSTRAS E EVENTOS
// ==========================================================================
EF.runs[4] = function (c) {
    const A = EF.mount(c, 4, { accent: '#f472b6', replay: function () { EF.runs[4](c); } });
    function act1() {
        A.scene('<div style="text-align:center"><div style="font-size:48px">🎪🤸🛹</div><div style="font-size:13px;color:#cbd5e1">Você vai produzir o <b>Festival de Ginástica e Aventura Urbana</b> da escola.</div></div>');
        EF.order(A, {
            pill: 'ATO 1 • PLANEJAMENTO', title: 'Coloque os passos de produção do evento na ordem certa', badge: 'Passos',
            say: 'Um evento bom começa com um plano. Escolha os passos <b>na ordem</b>, do primeiro ao último.',
            steps: [
                { t: '🎯 Definir o objetivo e o público', why: 'Primeiro decidimos para que serve o evento e quem vai assistir.', clue: 'O que vem antes de qualquer decisão? Saber para que e para quem é o evento.' },
                { t: '📅 Escolher local e data', why: 'Com o objetivo claro, escolhemos onde e quando acontece.', clue: 'Depois do objetivo, é preciso decidir onde e quando.' },
                { t: '👥 Formar as comissões (equipes)', why: 'Cada grupo cuida de uma parte: comunicação, logística, segurança e apresentação.', clue: 'Ninguém faz tudo sozinho: divida o trabalho em equipes.' },
                { t: '🛡️ Preparar materiais e segurança', why: 'Colchões, aparelhos, EPIs e primeiros socorros precisam estar prontos antes.', clue: 'Antes de convidar o público, o espaço precisa estar seguro.' },
                { t: '📣 Divulgar e convidar', why: 'Cartazes e convites avisam a comunidade.', clue: 'Com tudo planejado, é hora de avisar o público.' },
                { t: '🎉 Realizar o evento', why: 'Dia do festival: apresentações, mostras e celebração.', clue: 'É o grande dia! Tudo preparado, agora acontece.' },
                { t: '📝 Avaliar e agradecer', why: 'Conversar sobre o que deu certo e o que melhorar ajuda no próximo evento.', clue: 'Depois que acaba, olhamos para trás para aprender.' }
            ],
            nextLabel: 'Montar o espaço do evento ➔', done: act2
        });
    }
    function act2() {
        A.scene('<div style="font-size:48px">🏟️</div>');
        EF.match(A, {
            pill: 'ATO 2 • MONTAGEM DO ESPAÇO', title: 'Leve cada item para a área certa do evento', badge: 'Itens',
            say: 'Clique no item e depois na <b>área do evento</b> onde ele deve ficar.',
            items: [
                { id: 'i1', icon: '🟦', t: 'Tablado e colchões', to: 'gin', why: 'As ginásticas precisam de piso amortecido e padronizado.' },
                { id: 'i2', icon: '🤸', t: 'Barra e trave baixas', to: 'gin', why: 'Os aparelhos da mostra de ginástica ficam na arena.' },
                { id: 'i3', icon: '🛹', t: 'Rampas e obstáculos', to: 'urb', why: 'O circuito urbano reúne obstáculos para skate e parkour.' },
                { id: 'i4', icon: '⛑️', t: 'Capacetes e joelheiras', to: 'seg', why: 'Os equipamentos de proteção ficam no posto de segurança.' },
                { id: 'i5', icon: '🩹', t: 'Kit de primeiros socorros', to: 'seg', why: 'Precisa estar fácil de achar caso alguém se machuque.' },
                { id: 'i6', icon: '🎤', t: 'Microfone e caixa de som', to: 'pal', why: 'O palco serve para apresentar as turmas e anunciar a programação.' },
                { id: 'i7', icon: '🖼️', t: 'Cartazes e programação', to: 'div', why: 'A divulgação informa horários e atrações ao público.' }
            ],
            buckets: [
                { id: 'gin', icon: '🤸', t: 'Arena de Ginástica', sub: 'Mostra de ginásticas' },
                { id: 'urb', icon: '🛹', t: 'Circuito Urbano', sub: 'Skate, parkour, slackline' },
                { id: 'seg', icon: '🛡️', t: 'Posto de Segurança', sub: 'EPIs e socorro' },
                { id: 'pal', icon: '🎤', t: 'Palco e Som', sub: 'Apresentação' },
                { id: 'div', icon: '📣', t: 'Mural de Divulgação', sub: 'Informação' }
            ],
            nextLabel: 'Distribuir as funções ➔', done: act3
        });
    }
    function act3() {
        A.scene('<div style="font-size:48px">👥</div>');
        EF.match(A, {
            pill: 'ATO 3 • COMISSÕES', title: 'Quem faz o quê? Entregue cada tarefa para a comissão certa', badge: 'Tarefas',
            say: 'Cada comissão cuida de uma parte do evento. Clique na tarefa e depois na comissão responsável.',
            items: [
                { id: 't1', icon: '🖌️', t: 'Criar cartazes e postar nas redes', to: 'com', why: 'Comunicar e divulgar é com a comissão de Comunicação.' },
                { id: 't2', icon: '✉️', t: 'Convidar as famílias', to: 'com', why: 'Convites também fazem parte da Comunicação.' },
                { id: 't3', icon: '📦', t: 'Reservar o espaço e organizar materiais', to: 'log', why: 'Espaço e materiais são com a Logística.' },
                { id: 't4', icon: '🔧', t: 'Montar e desmontar os aparelhos', to: 'log', why: 'Montar e guardar é função da Logística.' },
                { id: 't5', icon: '🧯', t: 'Conferir EPIs e chamar ajuda se alguém se machucar', to: 'seg', why: 'Cuidar da segurança é com a comissão de Segurança.' },
                { id: 't6', icon: '🎙️', t: 'Apresentar as turmas e controlar o tempo', to: 'apr', why: 'Conduzir o evento é com a comissão de Apresentação.' }
            ],
            buckets: [
                { id: 'com', icon: '📣', t: 'Comunicação' }, { id: 'log', icon: '📦', t: 'Logística' },
                { id: 'seg', icon: '🛡️', t: 'Segurança' }, { id: 'apr', icon: '🎙️', t: 'Apresentação' }
            ],
            nextLabel: 'Cuidar de todos os participantes ➔', done: act4
        });
    }
    function act4() {
        EF.choose(A, {
            pill: 'ATO 4 • EVENTO PARA TODOS', title: 'Um evento bom acolhe todas as pessoas', badge: 'Cuidados',
            say: 'Eventos culturais e esportivos são para <b>todas as pessoas</b>. Veja duas situações.',
            qs: [
                { scene: '<div style="font-size:48px">🙋‍♂️🎤</div>', q: 'Um colega não se sente à vontade para se apresentar no palco. O que fazer?', opts: [{ t: 'Convidar para outra função: som, cartaz, apresentação ou apoio', ok: true }, { t: 'Obrigar a se apresentar mesmo assim', fb: 'Obrigar pode causar sofrimento. Existem muitas funções importantes.' }], why: 'Todo mundo tem um papel. Incluir é dar opções.' },
                { scene: '<div style="font-size:48px">🔊🎧</div>', q: 'Algumas pessoas se incomodam com barulho alto e muita gente junta. Como cuidar?', opts: [{ t: 'Manter o volume moderado e deixar um espaço calmo para descansar', ok: true }, { t: 'Colocar o som no máximo o tempo todo', fb: 'Som muito alto machuca os ouvidos e cansa muita gente.' }], why: 'Cuidar do conforto sensorial faz o evento ser melhor para todos.' }
            ],
            done: function () { EF.finish(A, { text: 'Você planejou, montou, organizou equipes e cuidou de todos no festival. Isso é produzir um evento!' }); }
        });
    }
    act1();
};

// ==========================================================================
// FASE 5 — RODA DO BRASIL: DANÇAS E LUTAS DE MATRIZ CULTURAL
// ==========================================================================
EF.runs[5] = function (c) {
    const A = EF.mount(c, 5, { accent: '#34d399', replay: function () { EF.runs[5](c); } });
    function roda(icons, center) {
        const n = icons.length;
        return '<div style="position:relative;width:200px;height:200px"><div style="position:absolute;inset:0;animation:efxSpin 30s linear infinite">' +
            icons.map(function (ic, i) {
                const a = i / n * 2 * Math.PI;
                return '<span style="position:absolute;left:' + (100 + 74 * Math.sin(a) - 20) + 'px;top:' + (100 - 74 * Math.cos(a) - 20) + 'px;font-size:30px;width:40px;height:40px;text-align:center;animation:efxSpin 30s linear infinite reverse">' + ic + '</span>';
            }).join('') + '</div><div style="position:absolute;left:70px;top:72px;font-size:52px;width:60px;text-align:center">' + center + '</div></div>';
    }
    function act1() {
        A.scene(roda(['🧑‍🤝‍🧑', '💃', '🪶', '🥁'], '🔆'));
        EF.explore(A, {
            pill: 'ATO 1 • DANÇAS DO BRASIL', title: 'Entre na roda: conheça 4 tipos de danças', badge: 'Danças',
            say: 'Clique nas <b style="color:var(--ac)">4 danças</b> da roda para descobrir sua historicidade, suas características e seus fundamentos.',
            cards: [
                { id: 'circ', icon: '🧑‍🤝‍🧑', label: 'Danças Circulares', sub: 'Em roda', c: '#38bdf8', name: 'Danças Circulares', tag: 'Roda • coletivo', pillars: 'Historicidade: danças em roda existem em muitos povos do mundo e foram reunidas e ensinadas também no Brasil.', detail: 'Fundamentos: dançar em círculo, de mãos dadas ou lado a lado, com passos simples e repetidos. Característica: todos têm o mesmo lugar na roda, sem competição e sem par principal.' },
                { id: 'pop', icon: '💃', label: 'Danças Populares', sub: 'Festas do povo', c: '#fbbf24', name: 'Danças Populares do Brasil', tag: 'Ciranda • Coco • Quadrilha', pillars: 'Historicidade: nasceram nas festas e nas comunidades e são passadas de geração em geração, muitas vezes pela fala e pela prática.', detail: 'Exemplos: ciranda, coco e quadrilha junina. Características: música ao vivo, passos coletivos e muita alegria. Aprendemos dançando junto com quem já sabe.' },
                { id: 'ind', icon: '🪶', label: 'Matriz Indígena', sub: 'Toré', c: '#34d399', name: 'Danças de Matriz Indígena', tag: 'Toré • Povos originários', pillars: 'Historicidade: os povos indígenas dançam há muito mais tempo que o Brasil existe como país.', detail: 'Exemplo: o Toré, dança em roda de vários povos indígenas do Nordeste, com pisada forte, canto e maracá. Representa identidade, união do povo e espiritualidade.' },
                { id: 'afr', icon: '🥁', label: 'Matriz Africana', sub: 'Jongo, samba de roda', c: '#f472b6', name: 'Danças de Matriz Africana', tag: 'Jongo • Samba de roda • Maracatu', pillars: 'Historicidade: vieram com os povos africanos que foram escravizados e foram recriadas no Brasil como memória e resistência.', detail: 'Exemplos: jongo, samba de roda e maracatu. Fundamentos: tambores, canto em coro, dança em roda e conversa entre quem toca, canta e dança.' }
            ],
            nextLabel: 'Ir para a Arena de Lutas ➔', done: act2
        });
    }
    function act2() {
        A.scene(roda(['🤸', '🪘', '🤼', '🥋'], '🥊'));
        EF.explore(A, {
            pill: 'ATO 2 • LUTAS DO BRASIL', title: 'Conheça 4 lutas do Brasil e de matriz indígena e africana', badge: 'Lutas',
            say: 'As lutas também têm história e cultura. Clique nas <b style="color:var(--ac)">4 lutas</b>.',
            cards: [
                { id: 'cap', icon: '🤸', label: 'Capoeira', sub: 'Matriz africana', c: '#fbbf24', name: 'Capoeira', tag: 'Matriz africana • Roda', pillars: 'Historicidade: criada no Brasil por africanos escravizados e seus descendentes.', detail: 'Fundamentos: ginga, esquivas, chutes e acrobacias dentro da roda, ao som do berimbau, do atabaque e do pandeiro. É luta, dança, música e jogo ao mesmo tempo.' },
                { id: 'mac', icon: '🪘', label: 'Maculelê', sub: 'Dança-luta com bastões', c: '#f472b6', name: 'Maculelê', tag: 'Matriz africana • Bahia', pillars: 'Historicidade: tradição afro-brasileira da Bahia, ligada ao trabalho e à resistência.', detail: 'Fundamentos: dançar em roda batendo bastões (grimas) no ritmo dos atabaques, como se fosse uma luta coreografada.' },
                { id: 'huka', icon: '🤼', label: 'Huka-huka', sub: 'Matriz indígena', c: '#34d399', name: 'Huka-huka', tag: 'Matriz indígena • Alto Xingu', pillars: 'Historicidade: luta tradicional dos povos do Alto Xingu, praticada em festas e rituais, como o Kuarup.', detail: 'Fundamentos: os lutadores se agarram para derrubar o oponente, em posição agachada. Há respeito, cantos e cumprimentos antes e depois da luta.' },
                { id: 'jiu', icon: '🥋', label: 'Jiu-jitsu Brasileiro', sub: 'Criado no Brasil', c: '#38bdf8', name: 'Jiu-jitsu Brasileiro', tag: 'Do Brasil • Luta de agarre', pillars: 'Historicidade: foi adaptado no Brasil, no início do século XX, a partir do jiu-jitsu e do judô japoneses, com destaque para a família Gracie.', detail: 'Fundamentos: controle do oponente, quedas e trabalho no chão com alavancas e imobilizações. A técnica vale mais que a força.' }
            ],
            nextLabel: 'Praticar: de onde vem cada uma? ➔', done: act3
        });
    }
    function act3() {
        A.scene('<div style="font-size:46px">🗺️🇧🇷</div>');
        EF.match(A, {
            pill: 'ATO 3 • DE ONDE VEM?', title: 'Combine cada dança ou luta com sua origem', badge: 'Combinados',
            say: 'Clique na dança ou luta e depois na <b>origem</b> mais ligada a ela.',
            items: [
                { id: 'a1', icon: '🪶', t: 'Toré', to: 'ind', why: 'O Toré é uma dança em roda de povos indígenas do Nordeste.' },
                { id: 'a2', icon: '🤼', t: 'Huka-huka', to: 'ind', why: 'O Huka-huka é uma luta dos povos do Alto Xingu.' },
                { id: 'a3', icon: '🤸', t: 'Capoeira', to: 'afr', why: 'A capoeira nasceu entre africanos escravizados no Brasil.' },
                { id: 'a4', icon: '🪘', t: 'Maculelê', to: 'afr', why: 'O maculelê é uma tradição afro-brasileira da Bahia.' },
                { id: 'a5', icon: '🥁', t: 'Jongo', to: 'afr', why: 'O jongo tem raízes africanas e é cantado e dançado em roda.' },
                { id: 'a6', icon: '💃', t: 'Ciranda', to: 'pop', why: 'A ciranda é uma dança popular de roda, muito forte em Pernambuco.' },
                { id: 'a7', icon: '🎶', t: 'Coco', to: 'pop', why: 'O coco é uma dança popular do Nordeste, com batida de pés e canto.' },
                { id: 'a8', icon: '🥋', t: 'Jiu-jitsu Brasileiro', to: 'pop', why: 'Foi adaptado e se desenvolveu no Brasil, por isso entra em “criada no Brasil”.' }
            ],
            buckets: [
                { id: 'ind', icon: '🪶', t: 'Matriz Indígena' }, { id: 'afr', icon: '🥁', t: 'Matriz Africana' }, { id: 'pop', icon: '🇧🇷', t: 'Popular / criada no Brasil' }
            ],
            nextLabel: 'Concluir ➔', done: function () { EF.finish(A, { text: 'Você conheceu danças circulares, populares, de matriz indígena e africana e lutas do Brasil.' }); }
        });
    }
    act1();
};

// ==========================================================================
// FASE 6 — PALCO PERNAMBUCANO
// ==========================================================================
EF.runs[6] = function (c) {
    const A = EF.mount(c, 6, { accent: '#fb7185', replay: function () { EF.runs[6](c); } });
    function act1() {
        A.scene('<div style="font-size:50px;text-align:center">☂️🥁🏹🎭</div>');
        EF.explore(A, {
            pill: 'ATO 1 • PALCO DE PERNAMBUCO', title: 'Conheça 6 manifestações culturais de Pernambuco', badge: 'Manifestações',
            say: 'Clique nas <b style="color:var(--ac)">6 manifestações</b>. Cada uma mostra a <b>história</b>, as <b>características</b> e o que ela <b>representa</b>.',
            cards: [
                { id: 'frevo', icon: '☂️', label: 'Frevo', sub: 'Recife', c: '#fb7185', name: 'Frevo', tag: 'Recife • Carnaval', pillars: 'Historicidade: nasceu no Recife no fim do século XIX, nos desfiles de bandas e nos blocos de Carnaval. O nome vem de “ferver”. É Patrimônio Imaterial da Humanidade (UNESCO, 2012).', detail: 'Características: música rápida e dança com passos acrobáticos (como tesoura e ferrolho), com sombrinha colorida. Representa a alegria e a energia do Carnaval de rua.' },
                { id: 'nacao', icon: '👑', label: 'Maracatu Nação', sub: 'Baque virado', c: '#fbbf24', name: 'Maracatu Nação (Baque Virado)', tag: 'Recife e Olinda', pillars: 'Historicidade: ligado à coroação dos Reis do Congo e às tradições de matriz africana. Cada grupo é uma “nação”.', detail: 'Características: cortejo real com rei, rainha e calunga (boneca sagrada), tocado por alfaias (tambores grandes) em ritmo forte. Representa memória, fé e resistência afro-brasileira.' },
                { id: 'solto', icon: '🌾', label: 'Maracatu de Baque Solto', sub: 'Zona da Mata', c: '#34d399', name: 'Maracatu de Baque Solto (Rural)', tag: 'Zona da Mata Norte', pillars: 'Historicidade: nasceu entre trabalhadores dos canaviais da Zona da Mata Norte.', detail: 'Características: caboclos de lança com golas coloridas, chapéu de fitas e chocalhos nas costas, em ritmo mais acelerado (solto). Há cantadores que improvisam versos. Representa a cultura do trabalhador rural.' },
                { id: 'cavalo', icon: '🐴', label: 'Cavalo-Marinho', sub: 'Brincadeira', c: '#a78bfa', name: 'Cavalo-Marinho', tag: 'Zona da Mata Norte', pillars: 'Historicidade: brincadeira tradicional da Zona da Mata Norte, reconhecida como Patrimônio Cultural do Brasil.', detail: 'Características: mistura dança, música, poesia e teatro, com personagens como Mateus, Bastião e Catirina e muito humor. Representa a criatividade do povo da cana.' },
                { id: 'cabo', icon: '🏹', label: 'Caboclinho', sub: 'Inspiração indígena', c: '#38bdf8', name: 'Caboclinho', tag: 'Pernambuco • Matriz indígena', pillars: 'Historicidade: manifestação inspirada nos povos indígenas, muito presente no Carnaval pernambucano.', detail: 'Características: dançarinos com cocar de penas, arco e flecha (preaca) fazem passos rápidos e batem as flechas no ritmo. Representa a presença indígena na cultura de Pernambuco.' },
                { id: 'capo', icon: '🤸', label: 'Capoeira', sub: 'Roda', c: '#f97316', name: 'Capoeira', tag: 'Matriz africana • Roda', pillars: 'Historicidade: nasceu no Brasil entre africanos escravizados. A roda de capoeira e o ofício dos mestres são Patrimônio Cultural do Brasil, e a capoeira também é Patrimônio Imaterial da Humanidade (UNESCO, 2014).', detail: 'Características: luta, dança, música e jogo dentro da roda, com berimbau, atabaque e pandeiro. Representa liberdade, resistência e comunidade.' }
            ],
            nextLabel: 'Praticar: ligar objetos e danças ➔', done: act2
        });
    }
    function act2() {
        A.scene('<div style="font-size:46px">🎭</div>');
        EF.match(A, {
            pill: 'ATO 2 • CAMAROTE DOS OBJETOS', title: 'Descubra a que manifestação cada objeto pertence', badge: 'Combinados',
            say: 'Clique no objeto e depois na manifestação cultural onde ele aparece.',
            items: [
                { id: 'o1', icon: '☂️', t: 'Sombrinha colorida', to: 'frevo', why: 'A sombrinha é o símbolo do frevo.' },
                { id: 'o2', icon: '🥁', t: 'Alfaia e boneca calunga', to: 'nacao', why: 'Alfaias e calunga fazem parte do Maracatu Nação.' },
                { id: 'o3', icon: '🌾', t: 'Caboclo de lança com golas', to: 'solto', why: 'O caboclo de lança é a figura do maracatu de baque solto.' },
                { id: 'o4', icon: '🎭', t: 'Mateus e Catirina', to: 'cavalo', why: 'São personagens do Cavalo-Marinho.' },
                { id: 'o5', icon: '🏹', t: 'Cocar de penas e preaca', to: 'cabo', why: 'Cocar e preaca fazem parte do Caboclinho.' },
                { id: 'o6', icon: '🎵', t: 'Berimbau', to: 'capo', why: 'O berimbau comanda o ritmo da roda de capoeira.' }
            ],
            buckets: [
                { id: 'frevo', icon: '☂️', t: 'Frevo' }, { id: 'nacao', icon: '👑', t: 'Maracatu Nação' }, { id: 'solto', icon: '🌾', t: 'Maracatu de Baque Solto' },
                { id: 'cavalo', icon: '🐴', t: 'Cavalo-Marinho' }, { id: 'cabo', icon: '🏹', t: 'Caboclinho' }, { id: 'capo', icon: '🤸', t: 'Capoeira' }
            ],
            nextLabel: 'E na minha comunidade? ➔', done: act3
        });
    }
    function act3() {
        A.step('ATO 3 • MINHA COMUNIDADE', 'Quais representações culturais existem perto de você?');
        A.scene('<div style="text-align:center;max-width:520px"><div style="font-size:44px">🏘️🎶</div><div style="font-size:13px;color:#cbd5e1">Representações culturais da comunidade mostram a identidade e a memória de um lugar. O Vale do Pajeú, por exemplo, é muito conhecido pela poesia de repente e pela cantoria.</div></div>');
        A.badge('Escolhas: 0');
        A.say('Marque o que você <b>conhece</b> ou <b>já viu</b> na sua cidade ou região. Não existe resposta errada.');
        const opts = [['🎤', 'Repente / cantoria'], ['🪗', 'Forró e pé de serra'], ['🎆', 'Festa junina / quadrilha'], ['☂️', 'Frevo no Carnaval'], ['🥁', 'Maracatu'], ['🤸', 'Capoeira'], ['🎭', 'Reisado / teatro popular'], ['🧵', 'Artesanato'], ['🍲', 'Comida típica'], ['⚽', 'Futebol e esportes locais']];
        const chosen = new Set();
        A.area.innerHTML = '<div class="efx-tray">' + opts.map(function (o, i) { return '<button type="button" class="efx-chip" data-i="' + i + '">' + o[0] + ' ' + o[1] + '</button>'; }).join('') + '</div>' +
            '<div class="efx-pl" style="font-size:13px">Escolha uma e pense: <b>Quem pratica? Onde acontece? Que mensagem ou sentimento ela passa?</b> Você pode conversar sobre isso com a turma ou com sua família.</div><div class="efx-slot"></div>';
        let shown = false;
        A.area.querySelectorAll('.efx-chip').forEach(function (b) {
            b.addEventListener('click', function () {
                const i = +b.getAttribute('data-i');
                if (chosen.has(i)) { chosen.delete(i); b.classList.remove('sel'); } else { chosen.add(i); b.classList.add('sel'); }
                A.badge('Escolhas: ' + chosen.size, chosen.size > 0);
                A.say(chosen.size ? '<b>✓ Muito bem!</b> Isso também é cultura da sua comunidade e merece ser valorizado.' : 'Marque o que você conhece ou já viu.', chosen.size ? 'ok' : '');
                if (chosen.size && !shown) {
                    shown = true;
                    EF.next(A, 'Concluir ➔', function () { EF.finish(A, { text: 'Você conheceu a história e os significados do Frevo, dos Maracatus, do Cavalo-Marinho, do Caboclinho e da Capoeira, e valorizou a cultura da sua comunidade.' }); }, A.area.querySelector('.efx-slot'));
                }
            });
        });
    }
    act1();
};

// ==========================================================================
// FASE 7 — DOJÔ EM MOVIMENTO: CAPACIDADES FÍSICAS E COORDENATIVAS (LUTAS)
// ==========================================================================
EF.runs[7] = function (c) {
    const A = EF.mount(c, 7, { accent: '#f97316', replay: function () { EF.runs[7](c); } });
    function act1() {
        A.scene('<div style="font-size:50px;text-align:center">🤸🥋🪘</div>');
        EF.explore(A, {
            pill: 'ATO 1 • AS CAPACIDADES', title: 'Capacidades físicas (corpo) e coordenativas (controle do movimento)', badge: 'Capacidades',
            say: 'Clique nas <b style="color:var(--ac)">8 capacidades</b>. As <b>físicas</b> (laranja) são do corpo; as <b>coordenativas</b> (azul) são do controle do movimento.',
            cards: [
                { id: 'for', icon: '💪', label: 'Força', sub: 'Física', c: '#f97316', name: 'Força', tag: 'Capacidade física', pillars: 'Conceito: capacidade de vencer uma resistência: empurrar, puxar, sustentar.', detail: 'Nas lutas: derrubar no huka-huka, controlar o oponente no jiu-jitsu, sustentar o corpo na ponte da capoeira.' },
                { id: 'res', icon: '🫁', label: 'Resistência', sub: 'Física', c: '#f97316', name: 'Resistência', tag: 'Capacidade física', pillars: 'Conceito: continuar um esforço por mais tempo sem se cansar demais.', detail: 'Nas lutas: aguentar vários minutos de roda de capoeira ou vários rounds.' },
                { id: 'fle', icon: '🧘', label: 'Flexibilidade', sub: 'Física', c: '#f97316', name: 'Flexibilidade', tag: 'Capacidade física', pillars: 'Conceito: amplitude de movimento das articulações.', detail: 'Nas lutas: chutes altos, esquivas bem baixas e movimentos amplos.' },
                { id: 'vel', icon: '⚡', label: 'Velocidade', sub: 'Física', c: '#f97316', name: 'Velocidade', tag: 'Capacidade física', pillars: 'Conceito: realizar um movimento no menor tempo possível.', detail: 'Nas lutas: sair rápido de uma posição ou executar um golpe com rapidez.' },
                { id: 'equ', icon: '⚖️', label: 'Equilíbrio', sub: 'Coordenativa', c: '#38bdf8', name: 'Equilíbrio', tag: 'Capacidade coordenativa', pillars: 'Conceito: manter o corpo estável, parado ou em movimento.', detail: 'Nas lutas: ginga, aú e meia-lua na capoeira; continuar em pé quando alguém empurra.' },
                { id: 'rit', icon: '🥁', label: 'Ritmo', sub: 'Coordenativa', c: '#38bdf8', name: 'Ritmo', tag: 'Capacidade coordenativa', pillars: 'Conceito: seguir ou criar uma cadência no tempo.', detail: 'Nas lutas: gingar no tempo do berimbau, que muda o jogo da roda.' },
                { id: 'rea', icon: '👀', label: 'Reação', sub: 'Coordenativa', c: '#38bdf8', name: 'Reação', tag: 'Capacidade coordenativa', pillars: 'Conceito: responder rápido a um sinal (ver, ouvir ou sentir).', detail: 'Nas lutas: esquivar ao ver o golpe e mudar de posição quando o colega se mexe.' },
                { id: 'ori', icon: '🧭', label: 'Orientação espacial', sub: 'Coordenativa', c: '#38bdf8', name: 'Orientação espacial', tag: 'Capacidade coordenativa', pillars: 'Conceito: saber onde você está em relação ao outro e ao espaço.', detail: 'Nas lutas: ficar dentro da roda ou do tatame e manter a distância certa do oponente.' }
            ],
            nextLabel: 'Ir ao treino: Reação ➔', done: trialReact
        });
    }

    function trialReact() {
        const R = 3; let round = 0;
        A.step('ATO 2 • TREINO 1 DE 3', 'Reação: clique quando o círculo ficar verde');
        A.scene('<div style="font-size:44px">👀</div>');
        A.badge('Reação: 0/' + R);
        function arm() {
            A.area.innerHTML = '<div style="display:flex;justify-content:center"><button type="button" class="efx-react" style="width:150px;height:150px;border-radius:50%;border:4px solid #64748b;background:#334155;color:#fff;font-weight:800;cursor:pointer;font-size:15px">Espere…</button></div>';
            A.say('Espere o círculo ficar <b style="color:#4ade80">verde</b>. Só então clique. Se clicar antes, não tem problema: é só tentar de novo.');
            const btn = A.area.querySelector('.efx-react');
            let ready = false, t0 = 0;
            const tm = setTimeout(function () {
                if (!A.alive()) return;
                ready = true; t0 = performance.now();
                btn.style.background = '#22c55e'; btn.style.borderColor = '#bbf7d0'; btn.textContent = 'CLIQUE!';
            }, 1500 + Math.random() * 1800);
            btn.addEventListener('click', function () {
                if (!ready) { clearTimeout(tm); A.say('Calma, ainda não estava verde. Vamos de novo, sem pressa.', 'hint'); setTimeout(function () { if (A.alive()) arm(); }, 900); return; }
                const ms = Math.round(performance.now() - t0);
                round++;
                A.badge('Reação: ' + round + '/' + R, round === R);
                A.say('<b>✓ ' + ms + ' ms!</b> Reação é responder rápido a um sinal, como esquivar quando o adversário se move.', 'ok');
                btn.disabled = true;
                if (round >= R) EF.next(A, 'Próximo treino: Equilíbrio ➔', trialBalance, A.area);
                else setTimeout(function () { if (A.alive()) arm(); }, 1300);
            });
        }
        arm();
    }

    function trialBalance() {
        A.step('ATO 2 • TREINO 2 DE 3', 'Equilíbrio: mantenha a bolinha na zona verde');
        A.scene('<div style="font-size:44px">⚖️</div>');
        A.badge('Equilíbrio: 0%');
        A.say('A bolinha tenta sair do centro. Use <b>◀</b> e <b>▶</b> (ou as setas do teclado) para trazê-la de volta. Junte <b>6 segundos</b> na zona verde — não precisa ser seguido.');
        A.area.innerHTML =
            '<div style="position:relative;height:46px;background:#0f223d;border:2px solid #475569;border-radius:23px;overflow:hidden">' +
            '<div style="position:absolute;left:37.5%;width:25%;top:0;bottom:0;background:rgba(34,197,94,.3);border-left:2px solid #4ade80;border-right:2px solid #4ade80"></div>' +
            '<div class="efx-ball" style="position:absolute;top:7px;width:28px;height:28px;border-radius:50%;background:#fbbf24;border:2px solid #fff;left:50%"></div></div>' +
            '<div style="height:10px;background:#0f223d;border-radius:5px;overflow:hidden"><div class="efx-prog" style="height:100%;width:0;background:#34d399"></div></div>' +
            '<div style="display:flex;gap:10px;justify-content:center"><button type="button" class="efx-dir" data-d="-1">◀</button><button type="button" class="efx-dir" data-d="1">▶</button></div><div class="efx-slot"></div>';
        const ball = A.area.querySelector('.efx-ball'), prog = A.area.querySelector('.efx-prog');
        let p = 0.5, v = 0, inZone = 0, finished = false;
        const kd = function (e) { if (!A.alive()) return; if (e.key === 'ArrowLeft') push(-1); if (e.key === 'ArrowRight') push(1); };
        function push(d) { v += d * 0.85; }
        A.area.querySelectorAll('.efx-dir').forEach(function (b) { b.addEventListener('click', function () { push(+b.getAttribute('data-d')); }); });
        window.addEventListener('keydown', kd);
        const iv = setInterval(function () {
            if (!A.alive() || finished) { clearInterval(iv); window.removeEventListener('keydown', kd); return; }
            const dt = 0.04;
            v += ((Math.random() - 0.5) * 1.2 + p * 0.9) * dt;
            v *= 0.985; p += v * dt;
            if (Math.abs(p) > 1) { p = Math.sign(p) * 0.9; v = 0; A.say('Quase caiu! Respire e traga a bolinha de volta ao centro.', 'hint'); }
            if (Math.abs(p) < 0.25) inZone += dt;
            ball.style.left = 'calc(' + (50 + p * 46) + '% - 14px)';
            const pc = Math.min(100, Math.round(inZone / 6 * 100));
            prog.style.width = pc + '%';
            A.badge('Equilíbrio: ' + pc + '%', pc >= 100);
            if (inZone >= 6) {
                finished = true; clearInterval(iv); window.removeEventListener('keydown', kd);
                A.say('<b>✓ Equilíbrio treinado!</b> Equilíbrio é manter o corpo estável, como na ginga e na meia-lua da capoeira.', 'ok');
                EF.next(A, 'Próximo treino: Ritmo ➔', trialRhythm, A.area.querySelector('.efx-slot'));
            }
        }, 40);
    }

    function trialRhythm() {
        A.step('ATO 2 • TREINO 3 DE 3', 'Ritmo: toque junto com a batida do berimbau');
        A.scene('<div style="font-size:44px">🎵</div>');
        const PERIOD = 800, TAPS = 6;
        let taps = 0, hits = 0;
        A.badge('Ritmo: 0/' + TAPS);
        A.say('O círculo <b>pulsa</b> a cada batida. Clique em <b>Tocar</b> no momento em que ele aumenta. Faça <b>6 toques</b>.');
        A.area.innerHTML =
            '<div style="display:flex;justify-content:center;padding:14px"><div class="efx-pulse" style="width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#fbbf24,#f97316);border:3px solid #fff;animation:efxBeat ' + PERIOD + 'ms infinite"></div></div>' +
            '<div style="display:flex;justify-content:center"><button type="button" class="efx-btn efx-tocar" style="padding:14px 40px;font-size:15px">🥁 Tocar</button></div><div class="efx-slot"></div>';
        const t0 = performance.now();
        const btn = A.area.querySelector('.efx-tocar');
        btn.addEventListener('click', function () {
            const ph = (performance.now() - t0) % PERIOD;
            const err = Math.min(ph, PERIOD - ph);
            taps++;
            let txt;
            if (err < 160) { hits++; txt = '<b>No ritmo!</b>'; } else if (err < 300) txt = '<b>Quase!</b> Tente tocar um pouquinho mais perto da batida.'; else txt = 'Sinta o tempo da batida e tente de novo no próximo toque.';
            A.badge('Ritmo: ' + taps + '/' + TAPS, taps >= TAPS);
            A.say(txt, err < 160 ? 'ok' : 'hint');
            if (taps >= TAPS) {
                btn.disabled = true;
                A.say('<b>✓ Treino concluído:</b> você acertou ' + hits + ' de ' + TAPS + ' batidas. Ritmo é seguir a cadência — na capoeira, o berimbau dita o jogo.', 'ok');
                EF.next(A, 'Hora de relacionar movimentos e capacidades ➔', act3, A.area.querySelector('.efx-slot'));
            }
        });
    }

    function act3() {
        A.scene('<div style="font-size:46px">🥋🧩</div>');
        EF.match(A, {
            pill: 'ATO 3 • RELACIONE', title: 'Qual capacidade cada movimento da luta mais exige?', badge: 'Combinados',
            say: 'Clique no movimento e depois na capacidade mais importante para ele.',
            items: [
                { id: 'm1', icon: '🌉', t: 'Sustentar o corpo na ponte', to: 'for', why: 'Sustentar o peso do corpo exige força.' },
                { id: 'm2', icon: '🦵', t: 'Chute alto (armada)', to: 'fle', why: 'Chutes altos pedem grande amplitude nas articulações.' },
                { id: 'm3', icon: '🙈', t: 'Esquivar ao ver o golpe', to: 'rea', why: 'Responder a um sinal visual é reação.' },
                { id: 'm4', icon: '🎵', t: 'Gingar no tempo do berimbau', to: 'rit', why: 'Seguir a cadência da música é ritmo.' },
                { id: 'm5', icon: '🦩', t: 'Ficar firme numa perna depois da meia-lua', to: 'equ', why: 'Manter o corpo estável é equilíbrio.' },
                { id: 'm6', icon: '⏱️', t: 'Jogar vários minutos na roda sem parar', to: 'res', why: 'Aguentar esforço por muito tempo é resistência.' }
            ],
            buckets: [
                { id: 'for', icon: '💪', t: 'Força' }, { id: 'fle', icon: '🧘', t: 'Flexibilidade' }, { id: 'rea', icon: '👀', t: 'Reação' },
                { id: 'rit', icon: '🥁', t: 'Ritmo' }, { id: 'equ', icon: '⚖️', t: 'Equilíbrio' }, { id: 'res', icon: '🫁', t: 'Resistência' }
            ],
            nextLabel: 'Concluir ➔', done: function () { EF.finish(A, { text: 'Você treinou reação, equilíbrio e ritmo e entendeu como as capacidades físicas e coordenativas aparecem nas lutas.' }); }
        });
    }
    act1();
};

// ==========================================================================
// FASE 8 — PRAÇA DOS JOGOS: ESPORTES DE INVASÃO E JOGOS POPULARES
// ==========================================================================
EF.runs[8] = function (c) {
    const A = EF.mount(c, 8, { accent: '#4ade80', replay: function () { EF.runs[8](c); } });
    function act1() {
        A.scene('<div style="font-size:50px;text-align:center">⚽🏀🤾🪁</div>');
        EF.explore(A, {
            pill: 'ATO 1 • ESPORTES DE INVASÃO E JOGOS POPULARES', title: 'Entenda como esses jogos funcionam', badge: 'Conteúdos',
            say: 'Clique nos <b style="color:var(--ac)">5 cartões</b>. Eles mostram o que são, de onde vêm, o que se repete (regularidades) e quais são os fundamentos.',
            cards: [
                { id: 'inv', icon: '🥅', label: 'O que é invasão?', sub: 'Definição', c: '#4ade80', name: 'Esportes de Invasão', tag: 'Especificidade', pillars: 'Dois times dividem o mesmo espaço. Cada time quer invadir o campo do outro e marcar no alvo, protegendo o seu.', detail: 'Exemplos: futsal, futebol, basquete, handebol e rugby. O alvo pode ser um gol ou uma cesta.' },
                { id: 'his', icon: '📜', label: 'Historicidade', sub: 'De onde vêm', c: '#fbbf24', name: 'Historicidade dos esportes de invasão', tag: 'História', pillars: 'Futebol: regras unificadas na Inglaterra, em 1863. Basquete: criado nos EUA, em 1891, por James Naismith.', detail: 'Futsal: nasceu em Montevidéu (Uruguai), nos anos 1930, e depois se espalhou, sendo muito forte no Brasil. Handebol: se organizou no norte da Europa entre o fim do século XIX e o início do XX.' },
                { id: 'reg', icon: '🔁', label: 'Regularidades', sub: 'O que se repete', c: '#38bdf8', name: 'Regularidades', tag: 'Lógica do jogo', pillars: 'Em todos há: um alvo para atacar, um alvo para defender, uma bola (ou objeto) e um placar.', detail: 'Cooperação com o time e oposição do adversário acontecem ao mesmo tempo. Atacar e defender se alternam o tempo todo.' },
                { id: 'fun', icon: '🧩', label: 'Fundamentos', sub: 'Habilidades', c: '#f472b6', name: 'Fundamentos', tag: 'Habilidades básicas', pillars: 'Passar, conduzir/driblar, chutar ou arremessar, marcar e se desmarcar.', detail: 'Desmarcar-se é escapar do marcador para ficar livre e receber a bola. É o que você vai treinar no ato 3.' },
                { id: 'pop', icon: '🪁', label: 'Jogos populares', sub: 'Brincadeiras', c: '#a78bfa', name: 'Jogos Populares', tag: 'Cultura popular', pillars: 'São brincadeiras tradicionais como pega-pega, queimada, amarelinha, pipa, peteca e cabo de guerra, passadas de geração em geração.', detail: 'Características: regras combinadas entre os jogadores, poucos materiais e fácil adaptação. A peteca, por exemplo, tem origem indígena.' }
            ],
            nextLabel: 'Praticar: classificar jogos ➔', done: act2
        });
    }
    function act2() {
        A.scene('<div style="font-size:46px">🗂️</div>');
        EF.match(A, {
            pill: 'ATO 2 • CLASSIFIQUE', title: 'Esporte de invasão ou jogo popular?', badge: 'Combinados',
            say: 'Clique no jogo e depois no grupo onde ele se encaixa.',
            items: [
                { id: 'j1', icon: '⚽', t: 'Futsal', to: 'inv', why: 'No futsal os times invadem a quadra do adversário para marcar gol.' },
                { id: 'j2', icon: '🏀', t: 'Basquete', to: 'inv', why: 'No basquete o alvo é a cesta do adversário.' },
                { id: 'j3', icon: '🤾', t: 'Handebol', to: 'inv', why: 'O handebol é jogado em quadra, com gol, invadindo o espaço do rival.' },
                { id: 'j4', icon: '🏉', t: 'Rugby', to: 'inv', why: 'No rugby o time avança para marcar no campo adversário.' },
                { id: 'j5', icon: '🏃', t: 'Pega-pega', to: 'pop', why: 'Brincadeira tradicional, com regras combinadas.' },
                { id: 'j6', icon: '🔴', t: 'Queimada', to: 'pop', why: 'Jogo popular de escola e de rua, com regras que a turma combina.' },
                { id: 'j7', icon: '🏁', t: 'Amarelinha', to: 'pop', why: 'Jogo popular de pular casas desenhadas no chão.' },
                { id: 'j8', icon: '🏸', t: 'Peteca', to: 'pop', why: 'Jogo popular de origem indígena.' }
            ],
            buckets: [{ id: 'inv', icon: '🥅', t: 'Esportes de invasão' }, { id: 'pop', icon: '🪁', t: 'Jogos populares' }],
            nextLabel: 'Treinar o passe e o desmarque ➔', done: act3
        });
    }
    function act3() {
        const rounds = [
            { me: [60, 120], mates: [[170, 50], [190, 190], [300, 120]], defs: [[195, 70], [285, 140]], free: 1 },
            { me: [70, 60], mates: [[180, 60], [200, 180], [320, 100]], defs: [[205, 72], [225, 170]], free: 2 },
            { me: [50, 190], mates: [[150, 200], [220, 100], [330, 170]], defs: [[170, 190], [340, 150]], free: 1 },
            { me: [60, 120], mates: [[160, 40], [210, 120], [160, 200]], defs: [[185, 50], [235, 125]], free: 2 }
        ];
        let r = 0;
        A.step('ATO 3 • TREINO TÁTICO', 'Passe para o colega desmarcado (sem defensor perto)');
        A.scene('');
        function show() {
            const R = rounds[r];
            A.badge('Passe: ' + (r + 1) + '/' + rounds.length);
            A.say('Você tem a bola (⚽). Clique no <b>colega azul que está livre</b>, sem defensor vermelho perto.');
            let svg = '<svg viewBox="0 0 400 240" style="width:100%;max-width:560px;border-radius:10px;display:block;margin:0 auto" fill="none">' +
                '<rect width="400" height="240" fill="#14532d"/><rect x="6" y="6" width="388" height="228" stroke="#e2e8f0" stroke-width="2"/>' +
                '<line x1="200" y1="6" x2="200" y2="234" stroke="#e2e8f0" stroke-width="1.5" opacity=".5"/>' +
                '<rect x="394" y="85" width="0" height="70"/><rect x="388" y="85" width="10" height="70" fill="#f8fafc" opacity=".85"/>' +
                '<text x="372" y="124" fill="#fff" font-size="10" text-anchor="end" opacity=".8">Gol →</text>';
            R.defs.forEach(function (d) { svg += '<g><circle cx="' + d[0] + '" cy="' + d[1] + '" r="14" fill="#dc2626" stroke="#fecaca" stroke-width="2"/><text x="' + d[0] + '" y="' + (d[1] + 4) + '" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">D</text></g>'; });
            R.mates.forEach(function (m, i) {
                const near = R.defs.some(function (d) { return Math.hypot(d[0] - m[0], d[1] - m[1]) < 45; });
                if (near) {
                    const d = R.defs.reduce(function (a, b) { return Math.hypot(a[0] - m[0], a[1] - m[1]) < Math.hypot(b[0] - m[0], b[1] - m[1]) ? a : b; });
                    svg += '<line x1="' + m[0] + '" y1="' + m[1] + '" x2="' + d[0] + '" y2="' + d[1] + '" stroke="#fca5a5" stroke-width="2" stroke-dasharray="4 3"/>';
                }
                svg += '<g class="efx-mate" data-i="' + i + '" style="cursor:pointer"><circle cx="' + m[0] + '" cy="' + m[1] + '" r="16" fill="#1d4ed8" stroke="#bfdbfe" stroke-width="2.5"/><text x="' + m[0] + '" y="' + (m[1] + 4) + '" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">' + (i + 2) + '</text></g>';
            });
            svg += '<g><circle cx="' + R.me[0] + '" cy="' + R.me[1] + '" r="16" fill="#0ea5e9" stroke="#fde047" stroke-width="3"/><text x="' + R.me[0] + '" y="' + (R.me[1] + 4) + '" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">1</text></g>' +
                '<circle class="efx-ballx" cx="' + (R.me[0] + 14) + '" cy="' + (R.me[1] + 14) + '" r="7" fill="#fff" stroke="#0f172a" stroke-width="2"/></svg>';
            A.scene(svg);
            A.area.innerHTML = '<div class="efx-slot"></div>';
            A.stage.querySelectorAll('.efx-mate').forEach(function (g) {
                g.addEventListener('click', function () {
                    const i = +g.getAttribute('data-i');
                    if (i !== R.free) { A.say('O defensor está <b>colado</b> nesse colega (linha tracejada). Procure o colega sem defensor por perto: ele está <b>desmarcado</b>.', 'hint'); return; }
                    const bl = A.stage.querySelector('.efx-ballx'), m = R.mates[i];
                    bl.setAttribute('cx', m[0] + 14); bl.setAttribute('cy', m[1] + 14);
                    A.say('<b>✓ Passe certo!</b> Ele estava livre. <b>Desmarque</b> é se afastar do marcador para receber a bola; passar para quem está livre mantém o ataque vivo.', 'ok');
                    if (r + 1 < rounds.length) EF.next(A, 'Próxima jogada ➔', function () { r++; show(); }, A.area.querySelector('.efx-slot'));
                    else EF.next(A, 'Concluir ➔', function () { EF.finish(A, { text: 'Você entendeu os esportes de invasão, os jogos populares e treinou o passe para o colega desmarcado.' }); }, A.area.querySelector('.efx-slot'));
                });
            });
        }
        show();
    }
    act1();
};

// ==========================================================================
// FASE 9 — AULA LIVRE: FUTSAL  (visão de cima, jogo rápido estilo arcade)
// ==========================================================================
EF.runs[9] = function (c) {
    const A = EF.mount(c, 9, { accent: '#4ade80', replay: function () { stopAll(); EF.runs[9](c); } });
    const T = EF.TEAMS;
    let homeId = 'afogados', awayId = 'brasil', diff = 'calmo', raf = 0, played = false;
    const offs = [];
    function stopAll() { cancelAnimationFrame(raf); raf = 0; while (offs.length) offs.pop()(); }
    const byId = function (id) { return T.find(function (t) { return t.id === id; }); };

    function showSelect() {
        stopAll();
        A.step('AULA LIVRE • FUTSAL', 'Escolha os times e entre na quadra');
        A.badge('');
        A.say('Esta é uma <b>aula livre</b>: aqui você joga e usa o que aprendeu sobre esportes de invasão. Escolha <b>seu time</b> e o <b>adversário</b>.');
        const btns = function (who) {
            return T.map(function (t) {
                return '<button type="button" class="efx-card" data-' + who + '="' + t.id + '" style="--cc:#4ade80">' + EF.kitIcon(t, 38) + '<div class="efx-cl" style="font-size:11px">' + t.name + '</div></button>';
            }).join('');
        };
        A.area.innerHTML =
            '<div class="efx-sub">Seu time</div><div class="efx-grid sm">' + btns('h') + '</div>' +
            '<div class="efx-sub">Adversário</div><div class="efx-grid sm">' + btns('a') + '</div>' +
            '<div class="efx-sub">Velocidade do adversário</div>' +
            '<div class="efx-nextrow" style="justify-content:flex-start"><button type="button" class="efx-btn alt" data-diff="calmo">🐢 Calmo</button><button type="button" class="efx-btn alt" data-diff="normal">⚡ Normal</button></div>' +
            '<div class="efx-pl" style="font-size:12px"><b>Como jogar:</b> mover = setas ou WASD • <b>X</b> ou Espaço = chutar • <b>Z</b> = passar (com a bola) ou trocar de jogador (sem a bola). No celular, use o direcional e os botões. Cada tempo dura 1 minuto.</div>' +
            '<div class="efx-nextrow"><button type="button" class="efx-btn" data-start>⚽ Apitar o início ➔</button></div>';
        function refresh() {
            if (homeId === awayId) awayId = T.find(function (t) { return t.id !== homeId; }).id;
            const h = byId(homeId), a = byId(awayId);
            A.scene('<div style="display:flex;align-items:center;gap:22px"><div style="text-align:center">' + EF.kitIcon(h, 64) + '<div style="font-weight:800">' + h.name + '</div></div><b style="font-size:20px">×</b><div style="text-align:center">' + EF.kitIcon(a, 64) + '<div style="font-weight:800">' + a.name + '</div></div></div>');
            A.area.querySelectorAll('[data-h]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-h') === homeId); });
            A.area.querySelectorAll('[data-a]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-a') === awayId); });
            A.area.querySelectorAll('[data-diff]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-diff') === diff); });
        }
        A.area.querySelectorAll('[data-h]').forEach(function (b) { b.addEventListener('click', function () { homeId = b.getAttribute('data-h'); refresh(); }); });
        A.area.querySelectorAll('[data-a]').forEach(function (b) { b.addEventListener('click', function () { awayId = b.getAttribute('data-a'); refresh(); }); });
        A.area.querySelectorAll('[data-diff]').forEach(function (b) { b.addEventListener('click', function () { diff = b.getAttribute('data-diff'); refresh(); }); });
        A.area.querySelector('[data-start]').addEventListener('click', startMatch);
        refresh();
    }

    function startMatch() {
        stopAll();
        const HOME = byId(homeId), AWAY = byId(awayId);
        const W = 800, HH = 440, X0 = 40, X1 = 760, Y0 = 46, Y1 = 406, CW = X1 - X0, CH = Y1 - Y0, MY = (Y0 + Y1) / 2, GH = 50, HALF = 60;
        const DIFF = diff === 'normal' ? 1 : 0.8;

        A.step('AULA LIVRE • FUTSAL', HOME.name + ' × ' + AWAY.name);
        A.badge('');
        A.say('Mova o jogador com setas/WASD. <b>X</b> = chutar • <b>Z</b> = passar ou trocar de jogador. Roube a bola encostando no adversário.');
        A.scene('<canvas class="efx-cv" width="1600" height="880" style="max-width:800px"></canvas>');
        A.area.innerHTML =
            '<div class="efx-ctl"><div class="efx-pad"><div class="efx-knob"></div></div>' +
            '<div style="display:flex;gap:10px"><button type="button" class="efx-act" data-pass>PASSAR<br>(Z)</button><button type="button" class="efx-act" data-shoot>CHUTAR<br>(X)</button></div></div>' +
            '<div class="efx-slot"></div>';
        const cv = A.stage.querySelector('canvas'), ctx = cv.getContext('2d');
        ctx.setTransform(2, 0, 0, 2, 0, 0);

        // ----- entrada -----
        const keys = {}, pad = { x: 0, y: 0 };
        let inp = { x: 0, y: 0 };
        const kd = function (e) {
            if (!A.alive()) return;
            const k = e.key.toLowerCase();
            if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' '].indexOf(k) >= 0) e.preventDefault();
            if (!keys[k]) {
                keys[k] = true;
                if (k === 'x' || k === ' ' || k === 'j') actShoot();
                if (k === 'z' || k === 'k') actPass();
            }
        };
        const ku = function (e) { keys[e.key.toLowerCase()] = false; };
        window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
        offs.push(function () { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); });
        function readInput() {
            let x = (keys.arrowright || keys.d ? 1 : 0) - (keys.arrowleft || keys.a ? 1 : 0) + pad.x;
            let y = (keys.arrowdown || keys.s ? 1 : 0) - (keys.arrowup || keys.w ? 1 : 0) + pad.y;
            const m = Math.hypot(x, y);
            if (m > 1) { x /= m; y /= m; }
            return { x: x, y: y };
        }
        const padEl = A.area.querySelector('.efx-pad'), knob = A.area.querySelector('.efx-knob');
        let pid = null;
        function setPad(e) {
            const r = padEl.getBoundingClientRect();
            let dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2), dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
            const m = Math.hypot(dx, dy);
            if (m > 1) { dx /= m; dy /= m; }
            pad.x = Math.abs(dx) < 0.18 ? 0 : dx; pad.y = Math.abs(dy) < 0.18 ? 0 : dy;
            knob.style.transform = 'translate(' + dx * 30 + 'px,' + dy * 30 + 'px)';
        }
        padEl.addEventListener('pointerdown', function (e) { pid = e.pointerId; if (padEl.setPointerCapture) padEl.setPointerCapture(pid); setPad(e); });
        padEl.addEventListener('pointermove', function (e) { if (e.pointerId === pid) setPad(e); });
        const endPad = function (e) { if (e.pointerId === pid) { pid = null; pad.x = pad.y = 0; knob.style.transform = ''; } };
        padEl.addEventListener('pointerup', endPad); padEl.addEventListener('pointercancel', endPad);
        A.area.querySelector('[data-shoot]').addEventListener('pointerdown', function (e) { e.preventDefault(); actShoot(); });
        A.area.querySelector('[data-pass]').addEventListener('pointerdown', function (e) { e.preventDefault(); actPass(); });

        // ----- mundo -----
        const FORM = [{ role: 'GK', x: 0.035, y: 0.5 }, { role: 'FIX', x: 0.26, y: 0.5 }, { role: 'ALA', x: 0.47, y: 0.2 }, { role: 'ALA', x: 0.47, y: 0.8 }, { role: 'PIV', x: 0.7, y: 0.5 }];
        function mk(side) {
            return FORM.map(function (f, i) {
                return {
                    side: side, i: i, gk: f.role === 'GK', ax: f.x, ay: f.y, x: side === 0 ? X0 + CW * f.x : X1 - CW * f.x, y: Y0 + CH * f.y,
                    vx: 0, vy: 0, dx: side === 0 ? 1 : -1, dy: 0, face: side === 0 ? 1 : -1, step: Math.random() * 6, cd: 0, protect: 0, hold: 0, shotCD: 0, thinkT: 0, kick: 0, moving: false,
                    skin: EF.SKINS[(i + side * 2) % 5], hair: EF.HAIRS[(i * 2 + side) % 5]
                };
            });
        }
        const TM = [
            { side: 0, def: HOME, dir: 1, goalX: X1, ownX: X0, players: mk(0) },
            { side: 1, def: AWAY, dir: -1, goalX: X0, ownX: X1, players: mk(1) }
        ];
        const all = TM[0].players.concat(TM[1].players);
        const ball = { x: 400, y: MY, vx: 0, vy: 0, owner: null, lastSide: 0, last: null, target: null, targetT: 0, rot: 0 };
        const G = { state: 'ready', stateT: 1.6, half: 1, clock: 0, score: [0, 0], kickSide: 0, msg: '', msgT: 0, ctrl: null, lock: 0, pending: null, next: 0, t: 0, scorer: -1 };

        const d2 = function (a, b) { return (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y); };
        const clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

        function setReady(kickSide, text) {
            G.state = 'ready'; G.stateT = 1.6; G.kickSide = kickSide;
            ball.owner = null; ball.vx = ball.vy = 0; ball.x = 400; ball.y = MY; ball.target = null; ball.targetT = 0;
            all.forEach(function (p) {
                p.x = p.side === 0 ? Math.min(X0 + CW * p.ax, 385) : Math.max(X1 - CW * p.ax, 415); p.y = Y0 + CH * p.ay;
                p.vx = p.vy = 0; p.cd = p.protect = p.hold = p.shotCD = p.kick = 0; p.moving = false;
                p.dx = TM[p.side].dir; p.dy = 0; p.face = TM[p.side].dir;
            });
            G.msg = text || ''; G.msgT = 1.6; G.ctrl = null;
        }
        function takeBall(p) {
            ball.owner = p; p.protect = 0.55; ball.lastSide = p.side; ball.last = p; ball.target = null; ball.vx = ball.vy = 0;
        }
        function setPiece(label, side, x, y, taker) {
            ball.owner = null; ball.vx = ball.vy = 0; ball.x = x; ball.y = y; ball.target = null;
            G.state = 'restart'; G.stateT = 0.9; G.pending = { label: label, side: side, x: x, y: y, taker: taker }; G.msg = label; G.msgT = 1.2;
        }
        function doRestart() {
            const pd = G.pending, TT = TM[pd.side];
            let taker = pd.taker;
            if (!taker) taker = TT.players.filter(function (p) { return !p.gk; }).sort(function (a, b) { return Math.hypot(a.x - pd.x, a.y - pd.y) - Math.hypot(b.x - pd.x, b.y - pd.y); })[0];
            taker.x = clamp(pd.x, X0 + 10, X1 - 10); taker.y = clamp(pd.y, Y0 + 6, Y1);
            if (pd.label === 'Lateral') { taker.dx = 0; taker.dy = pd.y < MY ? 1 : -1; } else { taker.dx = TT.dir; taker.dy = 0; }
            taker.cd = 0; takeBall(taker); G.state = 'play';
        }
        function goal(side) {
            G.score[side]++; G.state = 'goal'; G.stateT = 2.6; G.scorer = side; G.next = 1 - side;
            G.msg = 'GOOOL! ' + TM[side].def.name; G.msgT = 2.6; ball.owner = null; ball.vx *= 0.3; ball.vy *= 0.3;
        }

        function bestPass(p, dir) {
            const TT = TM[p.side], OO = TM[1 - p.side];
            let best = null, bs = -9;
            TT.players.forEach(function (t) {
                if (t === p || t.gk) return;
                const dx = t.x - p.x, dy = t.y - p.y, d = Math.hypot(dx, dy);
                if (d < 40) return;
                let open = 80;
                OO.players.forEach(function (q) { open = Math.min(open, Math.hypot(q.x - t.x, q.y - t.y)); });
                let s = open / 80 + ((t.x - p.x) * TT.dir) / 320 * 0.8 - d / 700;
                if (dir && (dir.x || dir.y)) s += ((dx * dir.x + dy * dir.y) / d) * 1.4;
                if (s > bs) { bs = s; best = t; }
            });
            return best;
        }
        function pass(p, t) {
            const lx = t.x + t.vx * 0.35, ly = t.y + t.vy * 0.35, dx = lx - p.x, dy = ly - p.y, d = Math.hypot(dx, dy) || 1;
            const sp = clamp(d * 2.1, 280, 560);
            ball.owner = null; ball.vx = dx / d * sp; ball.vy = dy / d * sp; ball.x = p.x + dx / d * 13; ball.y = p.y - 3 + dy / d * 13;
            ball.lastSide = p.side; ball.last = p; ball.target = t; ball.targetT = 1.1; p.cd = 0.45; p.kick = 0.2;
        }
        function shoot(p, aimY) {
            const TT = TM[p.side], OO = TM[1 - p.side], gk = OO.players[0];
            let ty;
            if (aimY === null) ty = MY + (gk.y >= MY ? -1 : 1) * GH * 0.6 + (Math.random() - 0.5) * 24;
            else if (Math.abs(aimY) < 0.3) ty = MY + (gk.y >= MY ? -1 : 1) * GH * 0.62;
            else ty = MY + Math.sign(aimY) * GH * 0.7;
            const dx = TT.goalX - p.x, dy = ty - p.y, d = Math.hypot(dx, dy) || 1;
            const spd = p.side === 0 ? 620 : (diff === 'normal' ? 600 : 520);
            const ang = Math.atan2(dy, dx) + (Math.random() - 0.5) * Math.min(0.14, d / 2400);
            ball.owner = null; ball.vx = Math.cos(ang) * spd; ball.vy = Math.sin(ang) * spd;
            ball.x = p.x + Math.cos(ang) * 14; ball.y = p.y - 3 + Math.sin(ang) * 14;
            ball.lastSide = p.side; ball.last = p; ball.target = null; p.cd = 0.45; p.kick = 0.2; p.shotCD = 1.0;
        }
        function actShoot() {
            if (G.state !== 'play' || !G.ctrl) return;
            const p = G.ctrl;
            if (ball.owner === p) shoot(p, inp.y);
            else if (!ball.owner && p.cd <= 0 && Math.hypot(p.x - ball.x, p.y - 3 - ball.y) < 30) {
                const dx = TM[0].goalX - p.x, dy = MY - p.y, d = Math.hypot(dx, dy) || 1;
                ball.vx = dx / d * 460; ball.vy = dy / d * 460; ball.lastSide = 0; ball.last = p; p.cd = 0.4; p.kick = 0.2;
            }
        }
        function actPass() {
            if (G.state !== 'play' || !G.ctrl) return;
            const p = G.ctrl;
            if (ball.owner === p) { const t = bestPass(p, inp); if (t) pass(p, t); }
            else {
                const cand = TM[0].players.filter(function (q) { return !q.gk && q !== p; }).sort(function (a, b) { return d2(a, ball) - d2(b, ball); })[0];
                if (cand) { G.ctrl = cand; G.lock = 0.8; }
            }
        }

        function integrate(p, dt) {
            p.x += p.vx * dt; p.y += p.vy * dt;
            if (p.gk) {
                const T0 = TM[p.side];
                p.x = T0.dir === 1 ? clamp(p.x, X0 + 6, X0 + 70) : clamp(p.x, X1 - 70, X1 - 6);
                p.y = clamp(p.y, MY - GH - 8, MY + GH + 8);
            } else { p.x = clamp(p.x, X0 + 8, X1 - 8); p.y = clamp(p.y, Y0 + 6, Y1); }
            const sp = Math.hypot(p.vx, p.vy);
            p.moving = sp > 14;
            if (p.moving) { p.step += sp * dt * 0.09; p.dx = p.vx / sp; p.dy = p.vy / sp; if (Math.abs(p.vx) > 8) p.face = Math.sign(p.vx); }
        }
        function steer(p, tx, ty, speed, dt) {
            const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy);
            let vx = 0, vy = 0;
            if (d > 3) { const s = Math.min(speed, d * 6); vx = dx / d * s; vy = dy / d * s; }
            p.vx += (vx - p.vx) * Math.min(1, dt * 9); p.vy += (vy - p.vy) * Math.min(1, dt * 9);
            integrate(p, dt);
        }
        function human(p, dt) {
            const sp = 178;
            p.vx += (inp.x * sp - p.vx) * Math.min(1, dt * 12); p.vy += (inp.y * sp - p.vy) * Math.min(1, dt * 12);
            integrate(p, dt);
        }
        function aiGK(p, dt) {
            const TT = TM[p.side];
            if (ball.owner === p) {
                p.hold -= dt; p.vx *= 0.9; p.vy *= 0.9;
                if (p.hold <= 0) { const t = bestPass(p, null); if (t) pass(p, t); else p.hold = 0.4; }
                integrate(p, dt); return;
            }
            const homeX = TT.ownX + TT.dir * 16;
            const ty = clamp(ball.y, MY - GH + 4, MY + GH - 4);
            let tx = homeX;
            if (!ball.owner && Math.abs(ball.x - TT.ownX) < 150 && Math.abs(ball.y - MY) < GH + 40) tx = homeX + TT.dir * Math.min(46, Math.abs(ball.x - TT.ownX) * 0.3);
            steer(p, tx, ty, p.side === 0 ? 135 : 120 * DIFF + 10, dt);
        }
        function aiField(p, dt) {
            const TT = TM[p.side], OO = TM[1 - p.side], own = ball.owner, sp = 150 * (p.side === 0 ? 1 : DIFF);
            function anchor() {
                let shift = 0;
                if (own && own.side === p.side) shift = 0.13; else if (own) shift = -0.08;
                const fx = clamp(p.ax + shift, 0.12, 0.9), ax = p.side === 0 ? X0 + CW * fx : X1 - CW * fx;
                return [ax, Y0 + CH * p.ay + (ball.y - MY) * 0.12];
            }
            let tx, ty, a;
            if (own === p) {
                const dg = Math.abs(TT.goalX - p.x);
                let nd = 1e9, ndef = null;
                OO.players.forEach(function (q) { const dd = Math.hypot(q.x - p.x, q.y - p.y); if (dd < nd) { nd = dd; ndef = q; } });
                if (p.shotCD <= 0 && dg < 250 && (dg < 150 || Math.random() < dt * 1.6)) { shoot(p, null); return; }
                p.thinkT -= dt;
                if (nd < 40 && p.thinkT <= 0) { p.thinkT = 0.45; if (Math.random() < 0.55) { const t = bestPass(p, null); if (t) { pass(p, t); return; } } }
                tx = TT.goalX - TT.dir * 50; ty = MY + (p.y - MY) * 0.6;
                if (ndef && nd < 80) ty = clamp(p.y + (p.y >= ndef.y ? 1 : -1) * 70, Y0 + 20, Y1 - 10);
                steer(p, tx, ty, sp * 0.92, dt); return;
            }
            if (own && own.side === p.side) {
                a = anchor(); tx = a[0]; ty = a[1];
                if (Math.hypot(tx - own.x, ty - own.y) < 55) ty += (ty >= own.y ? 1 : -1) * 50;
                steer(p, tx, ty, sp, dt); return;
            }
            if (own) {
                if (TT.c1 === p || (TT.c2 === p && Math.hypot(p.x - own.x, p.y - own.y) < 140)) steer(p, own.x + (TT.ownX - own.x) * 0.1, own.y + (MY - own.y) * 0.05, sp * 0.95, dt);
                else { a = anchor(); steer(p, a[0], a[1], sp * 0.9, dt); }
                return;
            }
            if (ball.target && ball.targetT > 0 && ball.target.side === p.side) {
                if (p === ball.target) steer(p, ball.x + ball.vx * 0.25, ball.y + ball.vy * 0.25, sp * 1.05, dt);
                else { a = anchor(); steer(p, a[0], a[1], sp * 0.9, dt); }
                return;
            }
            if (TT.c1 === p) steer(p, ball.x + ball.vx * 0.2, ball.y + ball.vy * 0.2, sp, dt);
            else { a = anchor(); steer(p, a[0], a[1], sp * 0.9, dt); }
        }
        function controlSelect(dt) {
            G.lock = Math.max(0, G.lock - dt);
            const T0 = TM[0];
            if (ball.owner && ball.owner.side === 0 && !ball.owner.gk) { G.ctrl = ball.owner; return; }
            if (G.lock > 0 && G.ctrl) return;
            const cand = T0.players.filter(function (p) { return !p.gk; }).sort(function (a, b) { return d2(a, ball) - d2(b, ball); })[0];
            if (!G.ctrl || (cand !== G.ctrl && d2(cand, ball) < d2(G.ctrl, ball) * 0.6)) G.ctrl = cand;
        }
        function separate() {
            for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
                const a = all[i], b = all[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
                if (d > 0 && d < 14) { const o = (14 - d) / 2; a.x -= dx / d * o; a.y -= dy / d * o; b.x += dx / d * o; b.y += dy / d * o; }
            }
        }
        function moveBall(dt, inGoal) {
            if (ball.owner) {
                const o = ball.owner;
                ball.x = o.x + o.dx * 12; ball.y = o.y - 3 + o.dy * 7; ball.vx = ball.vy = 0;
                ball.rot += Math.hypot(o.vx, o.vy) * dt * 0.06;
            } else {
                ball.x += ball.vx * dt; ball.y += ball.vy * dt;
                const f = Math.pow(0.45, dt); ball.vx *= f; ball.vy *= f;
                ball.rot += Math.hypot(ball.vx, ball.vy) * dt * 0.05;
                if (ball.targetT > 0) ball.targetT -= dt;
                if (inGoal) { ball.x = clamp(ball.x, X0 - 26, X1 + 26); ball.y = clamp(ball.y, MY - GH + 6, MY + GH - 6); }
            }
        }
        function steals() {
            const o = ball.owner;
            if (o) {
                if (o.gk) return;
                TM[1 - o.side].players.forEach(function (q) {
                    if (q.cd > 0 || o.protect > 0) return;
                    if (Math.hypot(q.x - o.x, q.y - o.y) < 17) {
                        q.cd = 0.18;
                        const pr = q.side === 0 ? 0.55 : (diff === 'normal' ? 0.5 : 0.33);
                        if (Math.random() < pr && ball.owner === o) { o.cd = 0.4; takeBall(q); }
                    }
                });
                return;
            }
            for (let i = 0; i < all.length; i++) {
                const p = all[i];
                if (p.cd > 0) continue;
                const dd = Math.hypot(p.x - ball.x, p.y - 3 - ball.y), sp = Math.hypot(ball.vx, ball.vy);
                if (p.gk) {
                    if (dd < 20) {
                        if (sp > 540 && Math.random() < 0.45) {
                            ball.vx = -ball.vx * 0.45 + (Math.random() - 0.5) * 160; ball.vy = (Math.random() - 0.5) * 300;
                            p.cd = 0.5; ball.lastSide = p.side; G.msg = 'Defesa!'; G.msgT = 0.8;
                        } else { takeBall(p); p.hold = 0.9; return; }
                    }
                } else if (dd < 14) {
                    if (sp < 520) { takeBall(p); return; }
                    ball.vx *= 0.5; ball.vy *= 0.5; p.cd = 0.2;
                }
            }
        }
        function bounds() {
            if (ball.owner) return;
            if (ball.y < Y0 || ball.y > Y1) {
                setPiece('Lateral', 1 - ball.lastSide, clamp(ball.x, X0 + 30, X1 - 30), ball.y < Y0 ? Y0 + 6 : Y1 - 6); return;
            }
            if (ball.x < X0 || ball.x > X1) {
                const left = ball.x < X0;
                if (Math.abs(ball.y - MY) < GH) { goal(left ? 1 : 0); return; }
                const defSide = left ? 0 : 1, DT = TM[defSide];
                if (ball.lastSide === defSide) setPiece('Escanteio', 1 - defSide, left ? X0 + 8 : X1 - 8, ball.y < MY ? Y0 + 8 : Y1 - 8);
                else setPiece('Tiro de meta', defSide, DT.ownX + DT.dir * 16, MY, DT.players[0]);
            }
        }
        function endHalf() {
            ball.owner = null;
            if (G.half === 1) { G.state = 'half'; G.stateT = 3; G.msg = 'Fim do 1º tempo'; G.msgT = 3; }
            else { G.state = 'end'; finishMatch(); }
        }
        function play(dt) {
            G.clock += dt;
            if (G.clock >= HALF) { endHalf(); return; }
            controlSelect(dt);
            TM.forEach(function (TT) {
                const r = TT.players.filter(function (p) { return !p.gk; }).sort(function (a, b) { return d2(a, ball) - d2(b, ball); });
                TT.c1 = r[0]; TT.c2 = r[1];
            });
            all.forEach(function (p) {
                p.cd = Math.max(0, p.cd - dt); p.protect = Math.max(0, p.protect - dt); p.shotCD = Math.max(0, p.shotCD - dt); p.kick = Math.max(0, p.kick - dt);
                if (p === G.ctrl) human(p, dt); else if (p.gk) aiGK(p, dt); else aiField(p, dt);
            });
            separate(); moveBall(dt, false); steals(); bounds();
        }
        function update(dt) {
            G.t += dt; if (G.msgT > 0) G.msgT -= dt;
            inp = readInput();
            if (G.state === 'ready') {
                G.stateT -= dt;
                if (G.stateT <= 0) {
                    const TT = TM[G.kickSide];
                    const taker = TT.players.filter(function (p) { return !p.gk; }).sort(function (a, b) { return Math.abs(a.x - 400) - Math.abs(b.x - 400); })[0];
                    taker.x = 400 - TT.dir * 10; taker.y = MY; taker.dx = TT.dir; taker.dy = 0;
                    takeBall(taker); G.state = 'play';
                }
            } else if (G.state === 'play') play(dt);
            else if (G.state === 'restart') { G.stateT -= dt; if (G.stateT <= 0) doRestart(); }
            else if (G.state === 'goal') { G.stateT -= dt; moveBall(dt, true); if (G.stateT <= 0) setReady(G.next, 'Saída de bola: ' + TM[G.next].def.name); }
            else if (G.state === 'half') { G.stateT -= dt; if (G.stateT <= 0) { G.half = 2; G.clock = 0; setReady(1, 'Segundo tempo!'); } }
        }

        // ----- desenho -----
        const court = document.createElement('canvas');
        court.width = W * 2; court.height = HH * 2;
        (function drawCourt() {
            const k = court.getContext('2d'); k.setTransform(2, 0, 0, 2, 0, 0);
            const bg = k.createLinearGradient(0, 0, 0, HH); bg.addColorStop(0, '#0b2a4a'); bg.addColorStop(1, '#071a30');
            k.fillStyle = bg; k.fillRect(0, 0, W, HH);
            k.fillStyle = '#c2410c'; k.fillRect(X0 - 12, Y0 - 10, CW + 24, CH + 20);
            k.fillStyle = '#1e5fa8'; k.fillRect(X0, Y0, CW, CH);
            k.fillStyle = 'rgba(255,255,255,.04)';
            for (let i = 0; i < 12; i++) if (i % 2 === 0) k.fillRect(X0 + i * CW / 12, Y0, CW / 12, CH);
            function half() {
                k.strokeStyle = '#f8fafc'; k.lineWidth = 3;
                k.beginPath(); k.arc(X0, MY - GH, 108, -Math.PI / 2, 0); k.lineTo(X0 + 108, MY + GH); k.arc(X0, MY + GH, 108, 0, Math.PI / 2); k.stroke();
                k.fillStyle = '#f8fafc'; k.beginPath(); k.arc(X0 + 108, MY, 3, 0, 7); k.fill(); k.beginPath(); k.arc(X0 + 180, MY, 3, 0, 7); k.fill();
                k.fillStyle = 'rgba(255,255,255,.12)'; k.fillRect(X0 - 28, MY - GH, 28, GH * 2);
                k.strokeStyle = 'rgba(255,255,255,.55)'; k.lineWidth = 1;
                for (let y = MY - GH; y <= MY + GH; y += 8) { k.beginPath(); k.moveTo(X0 - 28, y); k.lineTo(X0, y); k.stroke(); }
                for (let x = X0 - 28; x <= X0; x += 7) { k.beginPath(); k.moveTo(x, MY - GH); k.lineTo(x, MY + GH); k.stroke(); }
                k.strokeStyle = '#f8fafc'; k.lineWidth = 5; k.beginPath(); k.moveTo(X0, MY - GH); k.lineTo(X0 - 28, MY - GH); k.lineTo(X0 - 28, MY + GH); k.lineTo(X0, MY + GH); k.stroke();
            }
            k.strokeStyle = '#f8fafc'; k.lineWidth = 3; k.strokeRect(X0, Y0, CW, CH);
            k.beginPath(); k.moveTo(400, Y0); k.lineTo(400, Y1); k.stroke();
            k.beginPath(); k.arc(400, MY, 54, 0, 7); k.stroke();
            k.fillStyle = '#f8fafc'; k.beginPath(); k.arc(400, MY, 4, 0, 7); k.fill();
            half(); k.save(); k.translate(W, 0); k.scale(-1, 1); half(); k.restore();
        })();
        function tText(t, x, y, size, col) {
            ctx.font = '800 ' + size + 'px system-ui,sans-serif'; ctx.textAlign = 'center';
            ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.strokeText(t, x, y); ctx.fillStyle = col || '#fff'; ctx.fillText(t, x, y);
        }
        function clockText() {
            const secs = G.clock / HALF * 1200 + (G.half - 1) * 1200, m = Math.floor(secs / 60), s = Math.floor(secs % 60);
            return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
        }
        function draw() {
            ctx.drawImage(court, 0, 0, W, HH);
            const sorted = all.slice().sort(function (a, b) { return a.y - b.y; });
            sorted.forEach(function (p) {
                const cheer = G.state === 'goal' && G.scorer === p.side;
                EF.drawPlayer(ctx, p.x, p.y, { kit: TM[p.side].def, scale: 0.82, dir: p.face, step: p.step, moving: p.moving, skin: p.skin, hair: p.hair, gk: p.gk, pose: cheer ? 'cheer' : '', jump: cheer ? Math.abs(Math.sin(G.t * 8)) * 5 : 0 });
                if (p === G.ctrl && G.state !== 'goal') {
                    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.moveTo(p.x, p.y - 46); ctx.lineTo(p.x - 6, p.y - 55); ctx.lineTo(p.x + 6, p.y - 55); ctx.closePath(); ctx.fill();
                    ctx.strokeStyle = 'rgba(253,224,71,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(p.x, p.y, 13, 5, 0, 0, 7); ctx.stroke();
                }
            });
            // bola
            const bx = ball.x, by = ball.y;
            ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(bx, by + 6, 6, 2.5, 0, 0, 7); ctx.fill();
            ctx.save(); ctx.translate(bx, by); ctx.rotate(ball.rot);
            ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - 1.57; ctx.lineTo(Math.cos(a) * 3, Math.sin(a) * 3); } ctx.closePath(); ctx.fill();
            ctx.restore();
            // placar
            ctx.fillStyle = 'rgba(6,16,30,.88)'; EF.rr(ctx, 230, 4, 340, 34, 10); ctx.fill();
            ctx.strokeStyle = 'rgba(74,222,128,.6)'; ctx.lineWidth = 1.5; ctx.stroke();
            tText(HOME.short + ' ' + G.score[0] + ' × ' + G.score[1] + ' ' + AWAY.short, 360, 28, 17);
            ctx.font = '700 12px system-ui'; ctx.fillStyle = '#86efac'; ctx.textAlign = 'center';
            ctx.fillText(G.half + 'º T  ' + clockText(), 516, 26);
            // mensagens
            if (G.msgT > 0 && G.msg) tText(G.msg, 400, 232, G.state === 'goal' ? 44 : 28, G.state === 'goal' ? '#fde047' : '#fff');
            else if (G.state === 'ready') tText('Prepare-se…', 400, 232, 26);
            if (G.state === 'half') tText('Fim do 1º tempo • descanso', 400, 232, 26);
        }

        // ----- fim de jogo -----
        function finishMatch() {
            played = true;
            const s = G.score;
            const res = s[0] > s[1] ? '🏆 Vitória do ' + HOME.name + '!' : s[0] < s[1] ? 'Vitória do ' + AWAY.name + '. Parabenize o adversário: isso é fair play!' : 'Empate! Todo mundo jogou bem.';
            A.say('<b>Fim de jogo: ' + HOME.name + ' ' + s[0] + ' × ' + s[1] + ' ' + AWAY.name + '.</b> ' + res, 'ok');
            A.badge('Partida concluída ✓', true);
            const slot = A.area.querySelector('.efx-slot');
            A.area.innerHTML =
                '<div class="efx-detail"><div class="efx-dn">Você sabia? (Futsal)</div>' +
                '<div class="efx-pl">Cada equipe joga com 5 atletas: 4 na linha e 1 goleiro.</div>' +
                '<div class="efx-pl">O futsal é jogado em quadra, com bola menor e com menos quique que a do futebol de campo.</div>' +
                '<div class="efx-pl">É um esporte de invasão: atacar, defender, passar e se desmarcar — como na Fase 8. Aqui o tempo foi acelerado.</div></div>' +
                '<div class="efx-nextrow between"><button type="button" class="efx-btn alt" data-again>⚽ Jogar outra partida</button><button type="button" class="efx-btn" data-c>Concluir Fase ➔</button></div>';
            A.area.querySelector('[data-again]').addEventListener('click', showSelect);
            const bc = A.area.querySelector('[data-c]');
            bc.addEventListener('click', function () {
                bc.disabled = true; bc.textContent = 'Fase Concluída ✓';
                A.say('<b>✓ Fase 9 concluída!</b> Boa aula livre de futsal!', 'ok');
                if (typeof window.completeCurrentPhase === 'function') window.completeCurrentPhase(9);
            });
        }

        // ----- laço principal -----
        setReady(0, 'Saída de bola: ' + HOME.name);
        let last = performance.now();
        function frame(now) {
            if (!A.alive()) { stopAll(); return; }
            const dt = Math.min(0.033, (now - last) / 1000); last = now;
            update(dt); draw();
            raf = requestAnimationFrame(frame);
        }
        raf = requestAnimationFrame(frame);
        window.__efFutsal = { G: G, ball: ball, TM: TM, update: update, draw: draw };
    }
    showSelect();
};

// ==========================================================================
// FASE 10 — AULA LIVRE: VÔLEI (visão lateral, 2 contra 2, 3 toques)
// ==========================================================================
EF.runs[10] = function (c) {
    const A = EF.mount(c, 10, { accent: '#fbbf24', replay: function () { stopAll(); EF.runs[10](c); } });
    const T = EF.TEAMS;
    let homeId = 'brasil', awayId = 'afogados', diff = 'calmo', raf = 0;
    const offs = [];
    function stopAll() { cancelAnimationFrame(raf); raf = 0; while (offs.length) offs.pop()(); }
    const byId = function (id) { return T.find(function (t) { return t.id === id; }); };

    function showSelect() {
        stopAll();
        A.step('AULA LIVRE • VÔLEI', 'Escolha os times e entre na quadra');
        A.badge('');
        A.say('Aula livre de <b>vôlei</b>! Aqui são 2 jogadores por time e o set vai até <b>7 pontos</b>. Escolha os times.');
        const btns = function (who) {
            return T.map(function (t) { return '<button type="button" class="efx-card" data-' + who + '="' + t.id + '" style="--cc:#fbbf24">' + EF.kitIcon(t, 38) + '<div class="efx-cl" style="font-size:11px">' + t.name + '</div></button>'; }).join('');
        };
        A.area.innerHTML =
            '<div class="efx-sub">Seu time</div><div class="efx-grid sm">' + btns('h') + '</div>' +
            '<div class="efx-sub">Adversário</div><div class="efx-grid sm">' + btns('a') + '</div>' +
            '<div class="efx-sub">Velocidade do adversário</div>' +
            '<div class="efx-nextrow" style="justify-content:flex-start"><button type="button" class="efx-btn alt" data-diff="calmo">🐢 Calmo</button><button type="button" class="efx-btn alt" data-diff="normal">⚡ Normal</button></div>' +
            '<div class="efx-pl" style="font-size:12px"><b>Como jogar:</b> mover = ◀ ▶ (ou A/D) • pular = ▲ (ou W / Espaço) • <b>X</b> = tocar na bola (sacar). O toque também acontece sozinho quando a bola chega perto. Cada time pode dar até <b>3 toques</b>: receber, levantar e atacar. Para atacar com força, pule perto da rede.</div>' +
            '<div class="efx-nextrow"><button type="button" class="efx-btn" data-start>🏐 Começar o set ➔</button></div>';
        function refresh() {
            if (homeId === awayId) awayId = T.find(function (t) { return t.id !== homeId; }).id;
            const h = byId(homeId), a = byId(awayId);
            A.scene('<div style="display:flex;align-items:center;gap:22px"><div style="text-align:center">' + EF.kitIcon(h, 64) + '<div style="font-weight:800">' + h.name + '</div></div><b style="font-size:20px">×</b><div style="text-align:center">' + EF.kitIcon(a, 64) + '<div style="font-weight:800">' + a.name + '</div></div></div>');
            A.area.querySelectorAll('[data-h]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-h') === homeId); });
            A.area.querySelectorAll('[data-a]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-a') === awayId); });
            A.area.querySelectorAll('[data-diff]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-diff') === diff); });
        }
        A.area.querySelectorAll('[data-h]').forEach(function (b) { b.addEventListener('click', function () { homeId = b.getAttribute('data-h'); refresh(); }); });
        A.area.querySelectorAll('[data-a]').forEach(function (b) { b.addEventListener('click', function () { awayId = b.getAttribute('data-a'); refresh(); }); });
        A.area.querySelectorAll('[data-diff]').forEach(function (b) { b.addEventListener('click', function () { diff = b.getAttribute('data-diff'); refresh(); }); });
        A.area.querySelector('[data-start]').addEventListener('click', startMatch);
        refresh();
    }

    function startMatch() {
        stopAll();
        const HOME = byId(homeId), AWAY = byId(awayId);
        const W = 800, HH = 420, FLOOR = 360, NETX = 400, NETTOP = FLOOR - 120, CL = 70, CR = 730, R = 13, GRAV = 1500, WIN = 7;
        const SPD = diff === 'normal' ? 1 : 0.78;
        A.step('AULA LIVRE • VÔLEI', HOME.name + ' × ' + AWAY.name);
        A.badge('');
        A.say('Receba, levante e ataque: <b>3 toques</b> por time. Aperte <b>X / Tocar</b> para sacar.');
        A.scene('<canvas class="efx-cv" width="1600" height="840" style="max-width:800px"></canvas>');
        A.area.innerHTML =
            '<div class="efx-ctl"><div style="display:flex;gap:8px"><button type="button" class="efx-dir" data-k="left">◀</button><button type="button" class="efx-dir" data-k="jump">▲</button><button type="button" class="efx-dir" data-k="right">▶</button></div>' +
            '<button type="button" class="efx-act" data-hit>TOCAR<br>(X)</button></div><div class="efx-slot"></div>';
        const cv = A.stage.querySelector('canvas'), ctx = cv.getContext('2d');
        ctx.setTransform(2, 0, 0, 2, 0, 0);

        // ----- entrada -----
        const keys = {}, hold = { left: false, right: false, jump: false };
        const kd = function (e) {
            if (!A.alive()) return;
            const k = e.key.toLowerCase();
            if (['arrowleft', 'arrowright', 'arrowup', ' '].indexOf(k) >= 0) e.preventDefault();
            if (!keys[k]) { keys[k] = true; if (k === 'x' || k === 'z') manualHit(); }
        };
        const ku = function (e) { keys[e.key.toLowerCase()] = false; };
        window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
        offs.push(function () { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); });
        A.area.querySelectorAll('[data-k]').forEach(function (b) {
            const k = b.getAttribute('data-k');
            b.addEventListener('pointerdown', function (e) { e.preventDefault(); hold[k] = true; });
            ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { hold[k] = false; }); });
        });
        A.area.querySelector('[data-hit]').addEventListener('pointerdown', function (e) { e.preventDefault(); manualHit(); });
        const inLeft = function () { return keys.arrowleft || keys.a || hold.left; };
        const inRight = function () { return keys.arrowright || keys.d || hold.right; };
        const inJump = function () { return keys.arrowup || keys.w || keys[' '] || hold.jump; };

        // ----- mundo -----
        function mkP(side, i) {
            const dirx = side === 0 ? 1 : -1;
            return { side: side, i: i, human: side === 0 && i === 0, x: NETX - dirx * (i === 0 ? 140 : 260), y: FLOOR, vy: 0, face: dirx, step: 0, moving: false, swing: 0, hitCd: 0, jumpCd: 0,
                skin: EF.SKINS[(i + side * 2) % 5], hair: EF.HAIRS[(i * 2 + side) % 5] };
        }
        const TM = [{ side: 0, def: HOME, dir: 1, players: [mkP(0, 0), mkP(0, 1)] }, { side: 1, def: AWAY, dir: -1, players: [mkP(1, 0), mkP(1, 1)] }];
        const all = TM[0].players.concat(TM[1].players);
        const ball = { x: 200, y: 200, vx: 0, vy: 0, side: 0, rot: 0 };
        const G = { state: 'serve', stateT: 0, score: [0, 0], server: null, serveSide: 0, touches: [0, 0], lastHitter: null, lastSide: 0, msg: '', msgT: 0, t: 0, serveWait: 0, over: false };
        const clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
        const other = function (p) { return TM[p.side].players[1 - p.i]; };

        function setServe(side) {
            G.state = 'serve'; G.serveSide = side; G.touches = [0, 0]; G.lastHitter = null; G.serveWait = 0;
            TM.forEach(function (tt) { tt.players.forEach(function (p, i) { p.x = NETX - tt.dir * (i === 0 ? 140 : 260); p.y = FLOOR; p.vy = 0; p.swing = 0; p.hitCd = 0; }); });
            const sv = TM[side].players[1]; sv.x = side === 0 ? 100 : 700; G.server = sv;
            ball.vx = ball.vy = 0; ball.side = side;
        }
        function point(side, why) {
            G.score[side]++; G.state = 'point'; G.stateT = 2; G.msg = 'Ponto: ' + TM[side].def.name + ' — ' + why; G.msgT = 2; G.next = side;
            if (G.score[side] >= WIN) { G.state = 'end'; finishMatch(side); }
        }
        // resolve lançamento para chegar em (tx,ty) em T segundos
        function aim(tx, ty, Tm) { ball.vx = (tx - ball.x) / Tm; ball.vy = (ty - ball.y - 0.5 * GRAV * Tm * Tm) / Tm; }
        function lob(tx, ty) {
            for (let Tm = 0.6; Tm <= 1.7; Tm += 0.05) {
                const vx = (tx - ball.x) / Tm, vy = (ty - ball.y - 0.5 * GRAV * Tm * Tm) / Tm, tc = (NETX - ball.x) / (vx || 1e-6);
                if (tc > 0 && tc < Tm) { const yc = ball.y + vy * tc + 0.5 * GRAV * tc * tc; if (yc < NETTOP - 26) { ball.vx = vx; ball.vy = vy; return; } }
                else { ball.vx = vx; ball.vy = vy; return; }
            }
            aim(tx, ty, 1.7);
        }
        function zone(p) {
            const a = Math.hypot(ball.x - p.x, ball.y - (p.y - 58)), b = Math.hypot(ball.x - (p.x + p.face * 16), ball.y - (p.y - 24));
            return Math.min(a, b) < (p.swing > 0 ? 54 : 40) + R * 0.5;
        }
        function depthFor(p) {
            const dirx = TM[p.side].dir;
            if (p.human) return 190 + ((inRight() ? 1 : 0) - (inLeft() ? 1 : 0)) * dirx * 100;
            return 90 + Math.random() * 200;
        }
        function contact(p, manual) {
            const side = p.side, dirx = TM[side].dir, n = G.touches[side];
            if (n >= 3) { if (manual) point(1 - side, 'quatro toques (só são permitidos 3)'); return; }
            if (p === G.lastHitter) return;
            const air = p.y < FLOOR - 30, near = Math.abs(p.x - NETX) < 170, mate = other(p);
            const tx = NETX + dirx * depthFor(p), ty = FLOOR - R;
            if (n >= 2 || (air && near && n >= 1)) {
                if (air && near && ball.y < NETTOP + 10) { aim(tx, ty, 0.4); G.msg = 'Cortada!'; G.msgT = 0.7; }
                else lob(tx, ty);
            } else if (n === 0) {
                aim(NETX - dirx * 95, FLOOR - 140, 0.95); G.msg = 'Recepção'; G.msgT = 0.6;
            } else { aim(NETX - dirx * 62, FLOOR - 160, 0.7); G.msg = 'Levantamento'; G.msgT = 0.6; }
            G.touches[side]++; G.lastHitter = p; G.lastSide = side; p.swing = 0.25; p.hitCd = 0.35; void mate;
        }
        function manualHit() {
            if (G.over) return;
            if (G.state === 'serve') { if (G.server.human) doServe(G.server); return; }
            if (G.state !== 'rally') return;
            const p = TM[0].players[0]; p.swing = 0.3;
            if (zone(p) && p.hitCd <= 0) contact(p, true);
        }
        function doServe(p) {
            const dirx = TM[p.side].dir;
            ball.x = p.x + p.face * 14; ball.y = p.y - 70;
            lob(NETX + dirx * (110 + Math.random() * 170), FLOOR - R);
            G.state = 'rally'; G.lastHitter = p; G.lastSide = p.side; G.touches = [0, 0]; p.swing = 0.3; p.hitCd = 0.6;
        }
        function predict(level) {
            const disc = ball.vy * ball.vy - 2 * GRAV * (ball.y - level);
            if (disc < 0) return { x: ball.x, t: 0 };
            const t = (-ball.vy + Math.sqrt(disc)) / GRAV;
            return { x: clamp(ball.x + ball.vx * t, 20, 780), t: t };
        }
        function moveTo(p, tx, dt, sp) {
            const d = tx - p.x; let v = Math.abs(d) < 5 ? 0 : Math.sign(d) * Math.min(sp, Math.abs(d) * 7);
            p.moving = Math.abs(v) > 10; if (p.moving) { p.step += Math.abs(v) * dt * 0.08; p.face = Math.sign(v); }
            p.x += v * dt;
        }
        function ai(p, dt) {
            const side = p.side, TT = TM[side], dirx = TT.dir, mate = other(p), sp = 270 * (side === 0 ? 1 : SPD);
            const err = (side === 1 ? (diff === 'normal' ? 14 : 34) : 8) * (p.noise || 0);
            if (G.state === 'serve') {
                if (G.server === p) {
                    G.serveWait += dt; moveTo(p, side === 0 ? 100 : 700, dt, sp);
                    if (G.serveWait > 1.1) doServe(p);
                } else moveTo(p, NETX - dirx * 150, dt, sp);
                return;
            }
            if (G.state !== 'rally') return;
            const lp = predict(FLOOR - 45), mySide = (lp.x < NETX) === (side === 0), n = G.touches[side];
            const setterSpot = NETX - dirx * 95, attackSpot = NETX - dirx * 85;
            let tx = NETX - dirx * (p.i === 0 ? 140 : 250), tryJump = false;
            if (mySide && ball.side === side) {
                const dMe = Math.abs(p.x - lp.x), dMate = Math.abs(mate.x - lp.x), mateHuman = mate.human;
                if (n === 0) { tx = (dMe <= dMate - (mateHuman ? 20 : 0) || (!mateHuman && dMe === dMate && p.i === 0)) ? lp.x + err : setterSpot; }
                else if (n === 1) { tx = p === G.lastHitter ? attackSpot : lp.x + err; }
                else { if (p === G.lastHitter) tx = NETX - dirx * 230; else { tx = lp.x + err; tryJump = true; } }
            }
            moveTo(p, clamp(tx, side === 0 ? 30 : NETX + 26, side === 0 ? NETX - 26 : 770), dt, sp);
            // salto para cortar
            if (tryJump && p.y >= FLOOR && p.jumpCd <= 0 && Math.abs(ball.x - p.x) < 70 && Math.abs(p.x - NETX) < 170) {
                const level = FLOOR - 178, disc = ball.vy * ball.vy - 2 * GRAV * (ball.y - level);
                if (disc > 0) { const tl = (-ball.vy + Math.sqrt(disc)) / GRAV; if (tl > 0.2 && tl < 0.5) { p.vy = -620; p.jumpCd = 1; } }
            }
            if (!p.human && p.hitCd <= 0 && n < 3 && zone(p)) contact(p, false);
        }
        function humanMove(p, dt) {
            const sp = 285, v = (inRight() ? 1 : 0) - (inLeft() ? 1 : 0);
            p.moving = v !== 0; if (v) { p.step += sp * dt * 0.08; p.face = v; }
            p.x = clamp(p.x + v * sp * dt, 30, NETX - 26);
            if (inJump() && p.y >= FLOOR && p.jumpCd <= 0) { p.vy = -620; p.jumpCd = 0.3; }
            if (G.state === 'rally' && p.hitCd <= 0 && G.touches[0] < 3 && zone(p)) contact(p, false);
        }
        function update(dt) {
            G.t += dt; if (G.msgT > 0) G.msgT -= dt;
            if (G.state === 'point') { G.stateT -= dt; if (G.stateT <= 0) setServe(G.next); return; }
            if (G.state === 'end') return;
            all.forEach(function (p) {
                p.swing = Math.max(0, p.swing - dt); p.hitCd = Math.max(0, p.hitCd - dt); p.jumpCd = Math.max(0, p.jumpCd - dt);
                if (p.human) humanMove(p, dt); else ai(p, dt);
                if (!p.human && G.state === 'rally' && Math.random() < dt * 0.8) p.noise = (Math.random() - 0.5) * 2;
                if (p.y < FLOOR || p.vy < 0) { p.vy += GRAV * dt; p.y += p.vy * dt; if (p.y >= FLOOR) { p.y = FLOOR; p.vy = 0; } }
                const mn = p.side === 0 ? 30 : NETX + 26, mx = p.side === 0 ? NETX - 26 : 770; p.x = clamp(p.x, mn, mx);
            });
            // pessoa humana saca com X; saque travado
            if (G.state === 'serve') {
                const s = G.server; ball.x = s.x + s.face * 14; ball.y = s.y - 70; ball.vx = ball.vy = 0;
                if (s.human) { G.serveWait += dt; if (G.serveWait > 8) doServe(s); }
                return;
            }
            // bola
            const px = ball.x;
            ball.vy += GRAV * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt; ball.rot += ball.vx * dt * 0.02;
            if (ball.x < 14) { ball.x = 14; ball.vx = Math.abs(ball.vx) * 0.6; }
            if (ball.x > 786) { ball.x = 786; ball.vx = -Math.abs(ball.vx) * 0.6; }
            const dx = ball.x - NETX;
            if (Math.abs(dx) < R + 2) {
                if (ball.y > NETTOP) { const sg = px < NETX ? -1 : 1; ball.x = NETX + sg * (R + 2); ball.vx = -ball.vx * 0.35 + sg * 20; }
                else if (ball.y + R > NETTOP) { ball.y = NETTOP - R; ball.vy = -Math.abs(ball.vy) * 0.45; }
            }
            const ns = ball.x < NETX ? 0 : 1;
            if (ns !== ball.side) { ball.side = ns; G.touches[ns] = 0; G.lastHitter = null; }
            if (ball.y + R >= FLOOR) {
                ball.y = FLOOR - R;
                if (ball.x < CL || ball.x > CR) point(1 - G.lastSide, 'bola fora da quadra');
                else point(ball.x < NETX ? 1 : 0, ball.x < NETX ? 'bola caiu na quadra de ' + TM[0].def.name : 'bola caiu na quadra de ' + TM[1].def.name);
            }
        }

        // ----- desenho -----
        function draw() {
            const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#1e293b'); g.addColorStop(1, '#0f172a');
            ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
            ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 8; i++) ctx.fillRect(40 + i * 96, 60, 60, 130);
            ctx.fillStyle = '#b4763c'; ctx.fillRect(0, FLOOR, W, HH - FLOOR);
            ctx.fillStyle = '#d6934f'; ctx.fillRect(CL, FLOOR, CR - CL, 14);
            ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(CL, FLOOR); ctx.lineTo(CL, FLOOR + 14); ctx.moveTo(CR, FLOOR); ctx.lineTo(CR, FLOOR + 14); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(CL, FLOOR + 14); ctx.lineTo(CR, FLOOR + 14); ctx.stroke();
            ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(NETX - 110, FLOOR + 7); ctx.lineTo(NETX - 110, FLOOR + 14); ctx.moveTo(NETX + 110, FLOOR + 7); ctx.lineTo(NETX + 110, FLOOR + 14); ctx.stroke();
            // rede
            ctx.fillStyle = '#e2e8f0'; ctx.fillRect(NETX - 4, NETTOP - 4, 8, FLOOR - NETTOP + 4);
            ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1;
            for (let y = NETTOP; y < FLOOR; y += 10) { ctx.beginPath(); ctx.moveTo(NETX - 4, y); ctx.lineTo(NETX + 4, y); ctx.stroke(); }
            ctx.fillStyle = '#f8fafc'; ctx.fillRect(NETX - 7, NETTOP - 6, 14, 6);
            // jogadores
            all.slice().sort(function (a, b) { return a.side - b.side; }).forEach(function (p) {
                const air = p.y < FLOOR - 4, pose = p.swing > 0 ? (air ? 'up' : 'bump') : (air ? 'up' : '');
                EF.drawPlayer(ctx, p.x, FLOOR + 4, { jump: FLOOR - p.y, kit: TM[p.side].def, scale: 1.4, dir: p.face, step: p.step, moving: p.moving, skin: p.skin, hair: p.hair, pose: pose });
                if (p.human) { ctx.fillStyle = '#fde047'; ctx.beginPath(); const yy = p.y - 82; ctx.moveTo(p.x, yy); ctx.lineTo(p.x - 7, yy - 10); ctx.lineTo(p.x + 7, yy - 10); ctx.closePath(); ctx.fill(); }
            });
            // bola
            ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(ball.x, FLOOR + 6, R * .9, 3, 0, 0, 7); ctx.fill();
            ctx.save(); ctx.translate(ball.x, ball.y); ctx.rotate(ball.rot);
            ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
            ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, R - 1, 0.2, 2.3); ctx.stroke();
            ctx.strokeStyle = '#eab308'; ctx.beginPath(); ctx.arc(0, 0, R - 1, 3.4, 5.4); ctx.stroke(); ctx.restore();
            // placar e toques
            ctx.fillStyle = 'rgba(6,16,30,.88)'; EF.rr(ctx, 250, 6, 300, 34, 10); ctx.fill();
            ctx.strokeStyle = 'rgba(251,191,36,.6)'; ctx.lineWidth = 1.5; ctx.stroke();
            txt(HOME.short + ' ' + G.score[0] + ' × ' + G.score[1] + ' ' + AWAY.short, 400, 30, 18);
            [0, 1].forEach(function (s) {
                let dots = ''; for (let i = 0; i < 3; i++) dots += i < G.touches[s] ? '● ' : '○ ';
                ctx.font = '700 13px system-ui'; ctx.fillStyle = '#fde68a'; ctx.textAlign = 'center';
                ctx.fillText('Toques ' + dots, s === 0 ? 235 : 565, 64);
            });
            ctx.font = '600 11px system-ui'; ctx.fillStyle = '#94a3b8'; ctx.fillText('1º a ' + WIN + ' pontos', 400, 52);
            if (G.state === 'serve') txt(G.server.human ? 'Seu saque: aperte X / Tocar' : 'Saque do adversário…', 400, 150, 22);
            else if (G.msgT > 0 && G.msg) txt(G.msg, 400, 130, G.state === 'point' ? 20 : 26, G.state === 'point' ? '#fde047' : '#fff');
        }
        function txt(t, x, y, size, col) {
            ctx.font = '800 ' + size + 'px system-ui,sans-serif'; ctx.textAlign = 'center';
            ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.strokeText(t, x, y); ctx.fillStyle = col || '#fff'; ctx.fillText(t, x, y);
        }

        function finishMatch(side) {
            G.over = true;
            const s = G.score;
            A.say('<b>Fim do set: ' + HOME.name + ' ' + s[0] + ' × ' + s[1] + ' ' + AWAY.name + '.</b> ' + (side === 0 ? '🏆 Vitória do ' + HOME.name + '!' : 'Vitória do ' + AWAY.name + '. Parabenize o adversário: isso é fair play!'), 'ok');
            A.badge('Set concluído ✓', true);
            A.area.innerHTML =
                '<div class="efx-detail"><div class="efx-dn">Você sabia? (Vôlei)</div>' +
                '<div class="efx-pl">Cada equipe pode dar até 3 toques antes de passar a bola para o outro lado.</div>' +
                '<div class="efx-pl">Os times ficam separados por uma rede e não há contato físico entre eles: é um esporte de rede.</div>' +
                '<div class="efx-pl">No vôlei oficial são 6 jogadores por time e os sets vão até 25 pontos (aqui foi um set curto).</div></div>' +
                '<div class="efx-nextrow between"><button type="button" class="efx-btn alt" data-again>🏐 Jogar outro set</button><button type="button" class="efx-btn" data-c>Concluir Fase ➔</button></div>';
            A.area.querySelector('[data-again]').addEventListener('click', showSelect);
            const bc = A.area.querySelector('[data-c]');
            bc.addEventListener('click', function () {
                bc.disabled = true; bc.textContent = 'Fase Concluída ✓';
                A.say('<b>✓ Fase 10 concluída!</b> Boa aula livre de vôlei!', 'ok');
                if (typeof window.completeCurrentPhase === 'function') window.completeCurrentPhase(10);
            });
        }

        setServe(0);
        let last = performance.now();
        function frame(now) {
            if (!A.alive()) { stopAll(); return; }
            const dt = Math.min(0.033, (now - last) / 1000); last = now;
            update(dt); draw();
            raf = requestAnimationFrame(frame);
        }
        raf = requestAnimationFrame(frame);
        window.__efVolei = { G: G, ball: ball, TM: TM, update: update };
    }
    showSelect();
};


window.phasesDatabase = window.phasesDatabase || {};

window.phasesDatabase['edfisica'] = {
    '1em': [
        // FASE 1: DO GINÁSIO À RUA — GINÁSTICAS DE COMPETIÇÃO E PRÁTICAS CORPORAIS DE AVENTURA URBANA
        {
            phase: 1,
            title: 'Do Ginásio à Rua: Ginásticas & Aventura Urbana',
            desc: 'Explore a historicidade, especificidades, regularidades e fundamentos das Ginásticas de Competição e das Práticas Corporais de Aventura Urbana.',
            type: 'custom',

            render: function(containerId) {
                const container = document.getElementById('gamePlayground') ||
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;

                let scene = 'walk_gym';
                let playerX = 48;
                let walkTimer = null;
                let hasGymGear = false;
                let hasUrbanGear = false;
                let viewedGym = new Set();
                let viewedUrban = new Set();

                const SVG_GEAR = {
                    gymGear: `<svg viewBox="0 0 96 96" class="w-16 h-16 mx-auto" fill="none">
                        <rect x="20" y="28" width="22" height="26" rx="5" fill="#0284c7" stroke="#38bdf8" stroke-width="2.2"/>
                        <rect x="20" y="34" width="22" height="6" fill="#e0f2fe"/>
                        <rect x="54" y="28" width="22" height="26" rx="5" fill="#0284c7" stroke="#38bdf8" stroke-width="2.2"/>
                        <rect x="54" y="34" width="22" height="6" fill="#e0f2fe"/>
                        <path d="M26 64H70L65 78H31L26 64Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
                        <circle cx="48" cy="60" r="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                        <text x="48" y="74" text-anchor="middle" fill="#0f172a" font-size="7" font-weight="900">MgCO₃</text>
                    </svg>`,
                    cleats: `<svg viewBox="0 0 96 96" class="w-16 h-16 mx-auto" fill="none">
                        <path d="M18 58C18 46 30 40 44 40L56 48H76C80 48 82 52 82 58V64H18V58Z" fill="#dc2626" stroke="#fecaca" stroke-width="2"/>
                        <path d="M24 64V70M36 64V70M48 64V70M62 64V70M74 64V70" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>
                        <path d="M36 46L46 53" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
                    </svg>`,
                    surfboard: `<svg viewBox="0 0 96 96" class="w-16 h-16 mx-auto" fill="none">
                        <path d="M48 14C62 28 64 56 54 82H42C32 56 34 28 48 14Z" fill="#fbbf24" stroke="#fef08a" stroke-width="2.2"/>
                        <line x1="48" y1="16" x2="48" y2="81" stroke="#0284c7" stroke-width="2.5"/>
                    </svg>`,
                    urbanHelmet: `<svg viewBox="0 0 96 96" class="w-16 h-16 shrink-0" fill="none">
                        <path d="M22 52C22 33 34 22 48 22C62 22 74 33 74 52H22Z" fill="#f97316" stroke="#fed7aa" stroke-width="2.4"/>
                        <path d="M32 52L40 68H56L64 52" stroke="#e2e8f0" stroke-width="2.4" stroke-linejoin="round"/>
                        <circle cx="48" cy="68" r="3" fill="#38bdf8"/>
                        <path d="M35 34H43M53 34H61" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
                    </svg>`
                };

                const GYM_MODALITIES = {
                    artistica: {
                        name: '1. Ginástica Artística (GA)',
                        tag: 'Aparelhos Fixos • Olímpica',
                        pillars: 'Historicidade: Sistematizada no séc. XIX (Escolas Alemã/Sueca) e presente desde Atenas 1896.',
                        detail: 'Especificidade: Provas em aparelhos fixos (solo, salto, barras, argolas, trave, cavalo). Fundamentos: Saltar, girar, balançar e equilibrar com força explosiva e controle corporal rigoroso.'
                    },
                    ritmica: {
                        name: '2. Ginástica Rítmica (GR)',
                        tag: 'Aparelhos Manuais & Música',
                        pillars: 'Historicidade: Surgiu na Europa no início do séc. XX unindo dança, música e ginástica; olímpica desde 1984.',
                        detail: 'Especificidade: Uso obrigatório de arco, bola, fita, maças ou corda em solo padronizado (13x13m). Fundamentos: Flexibilidade extrema, coordenação óculo-manual, ondas corporais e ritmo.'
                    },
                    trampolim: {
                        name: '3. Ginástica de Trampolim (GT)',
                        tag: 'Acrobacias Aéreas',
                        pillars: 'Historicidade: Criada por George Nissen nos anos 1930; estreou nos Jogos Olímpicos em Sydney 2000.',
                        detail: 'Especificidade: Sequências contínuas de 10 elementos acrobáticos em cama elástica (individual ou sincronizado). Fundamentos: Impulsão vertical, rotações nos eixos transversal/longitudinal e orientação espacial.'
                    },
                    regularidades: {
                        name: '4. Regularidades das Ginásticas Competitivas',
                        tag: 'O que todas têm em comum?',
                        pillars: 'Estrutura Institucional: Federação Internacional (FIG), códigos de pontuação rígidos e divisão por categorias.',
                        detail: 'Regularidades: 1) Ambiente fechado e aparelhos padronizados; 2) Ausência de oposição física direta (não há contato/bloqueio do rival); 3) Julgamento por bancas de árbitros (Nota D = Dificuldade + Nota E = Execução).'
                    }
                };

                const URBAN_MODALITIES = {
                    parkour: {
                        name: '1. Parkour (Arte do Deslocamento)',
                        tag: 'Transposição de Obstáculos',
                        pillars: 'Historicidade: Criado na França (anos 1980/90) por David Belle e os Yamakasi, inspirado no Método Natural de Georges Hébert.',
                        detail: 'Especificidade: Deslocar-se de um ponto A ao B com fluidez e eficiência usando apenas o corpo. Fundamentos: Saltos de precisão, rolamento de amortecimento (pk roll), escalada (climb-up) e leitura espacial.'
                    },
                    skate: {
                        name: '2. Skate (Street & Park)',
                        tag: 'Cultura Urbana • Olímpico',
                        pillars: 'Historicidade: Nasceu na Califórnia (anos 1950/60) com surfistas buscando "surfar o asfalto" em dias sem ondas.',
                        detail: 'Especificidade: Manobras em obstáculos urbanos (escadas, corrimãos, bancos) ou pistas (bowls). Fundamentos: Equilíbrio dinâmico, base (regular/goofy), impulsão (ollie) e deslizes (grinds/slides).'
                    },
                    slackline: {
                        name: '3. Slackline / Trickline',
                        tag: 'Equilíbrio em Fita Tensionada',
                        pillars: 'Historicidade: Surgiu no Vale de Yosemite (EUA, anos 1980) entre escaladores que equilibravam em correntes e fitas nos descansos.',
                        detail: 'Especificidade: Caminhar ou realizar saltos acrobáticos sobre fita de nylon elástica ancorada entre dois pontos. Fundamentos: Propriocepção, alinhamento do centro de gravidade e estabilização do core.'
                    },
                    regularidades_urb: {
                        name: '4. Regularidades da Aventura Urbana',
                        tag: 'Espaço Público & Risco Controlado',
                        pillars: 'Lógica Interna: Ressignificação da arquitetura da cidade (muros, praças, escadarias) como terreno de desafio.',
                        detail: 'Regularidades: 1) Adaptação constante a superfícies e condições imprevisíveis; 2) Gestão de risco calculado (uso de EPIs e progressão técnica); 3) Cultura colaborativa, autonomia e menor rigidez normativa que os esportes tradicionais.'
                    }
                };

                container.innerHTML = `
                    <style>
                        #ef-phase1-root, #ef-phase1-root * {
                            scrollbar-width: none !important;
                            -ms-overflow-style: none !important;
                        }
                        #ef-phase1-root::-webkit-scrollbar,
                        #ef-phase1-root *::-webkit-scrollbar {
                            display: none !important;
                            width: 0 !important;
                            height: 0 !important;
                        }
                        @keyframes efBobWalk {
                            0%, 100% { transform: translateY(0px); }
                            50% { transform: translateY(-4px); }
                        }
                        @keyframes efLegFront {
                            0%, 100% { transform: rotate(20deg); }
                            50% { transform: rotate(-20deg); }
                        }
                        @keyframes efLegBack {
                            0%, 100% { transform: rotate(-20deg); }
                            50% { transform: rotate(20deg); }
                        }
                        @keyframes efArmSwing {
                            0%, 100% { transform: rotate(-14deg); }
                            50% { transform: rotate(14deg); }
                        }
                        .ef-walking .ef-body-bob {
                            animation: efBobWalk 0.45s linear infinite;
                        }
                        .ef-walking .ef-leg-l {
                            transform-origin: 54px 124px;
                            animation: efLegFront 0.45s linear infinite;
                        }
                        .ef-walking .ef-leg-r {
                            transform-origin: 68px 124px;
                            animation: efLegBack 0.45s linear infinite;
                        }
                        .ef-walking .ef-arm-l {
                            transform-origin: 36px 82px;
                            animation: efArmSwing 0.45s linear infinite;
                        }
                        .ef-walking .ef-arm-r {
                            transform-origin: 86px 82px;
                            animation: efArmSwing 0.45s linear infinite reverse;
                        }
                        .ef-shell {
                            background: linear-gradient(180deg, #0b192e 0%, #06101e 100%);
                            border: 1px solid rgba(0, 210, 255, 0.35);
                            box-shadow: 0 12px 32px rgba(4, 10, 20, 0.65);
                        }
                        .ef-gym-wall {
                            background: radial-gradient(circle at 30% 20%, #16325c 0%, #0d2140 62%, #081529 100%);
                        }
                        .ef-urban-wall {
                            background: radial-gradient(circle at 70% 22%, #1e293b 0%, #0f172a 62%, #090d16 100%);
                        }
                        .ef-gym-floor {
                            background: linear-gradient(180deg, #0284c7 0%, #0369a1 100%);
                            border-top: 3px solid #38bdf8;
                        }
                        .ef-urban-floor {
                            background: linear-gradient(180deg, #475569 0%, #334155 100%);
                            border-top: 3px solid #f97316;
                        }
                        .ef-card {
                            background: rgba(11, 25, 46, 0.92);
                            border: 1.5px solid rgba(56, 189, 248, 0.28);
                            transition: all 0.18s ease;
                        }
                        .ef-card:hover {
                            border-color: #00d2ff;
                            transform: translateY(-2px);
                            box-shadow: 0 6px 14px rgba(0, 0, 0, 0.35);
                        }
                        .ef-card-active {
                            background: rgba(14, 38, 68, 0.98);
                            border: 2px solid #00d2ff !important;
                            box-shadow: 0 0 18px rgba(0, 210, 255, 0.25);
                        }
                    </style>

                    <div id="ef-phase1-root" class="ef-shell p-3 sm:p-4 max-w-4xl mx-auto rounded-2xl text-slate-100 flex flex-col gap-3 select-none font-sans overflow-hidden">
                        <div class="flex flex-wrap items-center justify-between gap-2 bg-[#06101e]/90 px-4 py-2.5 rounded-xl border border-cyan-500/30">
                            <div>
                                <span id="efStepPill" class="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                                    ATO 1 • GINÁSIO OLÍMPICO
                                </span>
                                <h2 id="efStepTitle" class="text-sm sm:text-base font-bold text-white mt-0.5">
                                    Caminhe pelo ginásio até o Banco de Aparelhos
                                </h2>
                            </div>
                            <div class="flex items-center gap-1.5 text-xs font-semibold">
                                <span id="efBadgeGym" class="px-2.5 py-1 rounded-lg bg-[#0f223d] border border-slate-600/80 text-slate-300">
                                    Ginásticas: 0/4
                                </span>
                                <span id="efBadgeUrban" class="px-2.5 py-1 rounded-lg bg-[#0f223d] border border-slate-600/80 text-slate-300">
                                    Aventura Urbana: 0/4
                                </span>
                            </div>
                        </div>

                        <div id="efStageBox" class="ef-gym-wall relative h-[200px] sm:h-[220px] rounded-xl overflow-hidden border-2 border-cyan-500/40">
                            <div id="efGymDecor" class="absolute inset-0 pointer-events-none">
                                <svg viewBox="0 0 120 110" class="w-24 h-22 absolute left-10 top-0" fill="none">
                                    <line x1="40" y1="0" x2="40" y2="55" stroke="#94a3b8" stroke-width="2.5"/>
                                    <line x1="80" y1="0" x2="80" y2="55" stroke="#94a3b8" stroke-width="2.5"/>
                                    <circle cx="40" cy="65" r="10" stroke="#fbbf24" stroke-width="3.5"/>
                                    <circle cx="80" cy="65" r="10" stroke="#fbbf24" stroke-width="3.5"/>
                                </svg>
                                <div class="hidden sm:flex flex-col items-center justify-center absolute left-40 top-6 px-3 py-1.5 rounded-lg bg-[#06101e]/80 border border-cyan-400/30">
                                    <span class="text-[9px] font-extrabold tracking-widest text-cyan-300 uppercase">Arena Ginástica</span>
                                    <span class="text-[10px] text-slate-300">Nota D + Nota E</span>
                                </div>
                            </div>

                            <div id="efUrbanDecor" class="hidden absolute inset-0 pointer-events-none">
                                <svg viewBox="0 0 360 150" class="w-80 h-36 absolute left-4 top-2 opacity-75" fill="none">
                                    <rect x="14" y="42" width="44" height="108" rx="3" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
                                    <rect x="24" y="54" width="8" height="8" fill="#fbbf24" opacity="0.7"/>
                                    <rect x="40" y="70" width="8" height="8" fill="#38bdf8" opacity="0.7"/>
                                    <rect x="68" y="24" width="52" height="126" rx="3" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
                                    <rect x="80" y="40" width="8" height="8" fill="#fbbf24" opacity="0.7"/>
                                    <rect x="98" y="58" width="8" height="8" fill="#fbbf24" opacity="0.7"/>
                                    <circle cx="290" cy="30" r="14" fill="#fde047" opacity="0.85"/>
                                </svg>
                            </div>

                            <div id="efFloorBar" class="ef-gym-floor absolute inset-x-0 bottom-0 h-8"></div>

                            <div id="efGymProp" class="absolute right-6 bottom-8 flex flex-col items-center">
                                <span class="px-2 py-0.5 rounded bg-cyan-950/90 border border-cyan-400/40 text-[10px] font-bold tracking-wider text-cyan-200 mb-1 uppercase">
                                    Estação Olímpica
                                </span>
                                <svg viewBox="0 0 140 90" class="w-32 h-22" fill="none">
                                    <rect x="18" y="34" width="104" height="22" rx="10" fill="#b45309" stroke="#fbbf24" stroke-width="2.2"/>
                                    <path d="M46 34V22C46 19 56 19 56 22V34" stroke="#e2e8f0" stroke-width="3"/>
                                    <path d="M84 34V22C84 19 94 19 94 22V34" stroke="#e2e8f0" stroke-width="3"/>
                                    <line x1="34" y1="56" x2="26" y2="86" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
                                    <line x1="106" y1="56" x2="114" y2="86" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
                                </svg>
                            </div>

                            <div id="efUrbanProp" class="hidden absolute right-6 bottom-8 flex-col items-center">
                                <span class="px-2 py-0.5 rounded bg-orange-950/90 border border-orange-400/50 text-[10px] font-bold tracking-wider text-orange-200 mb-1 uppercase">
                                    Spot Urbano
                                </span>
                                <svg viewBox="0 0 160 95" class="w-36 h-24" fill="none">
                                    <path d="M12 88L58 46H148V88H12Z" fill="#334155" stroke="#f97316" stroke-width="2.2"/>
                                    <line x1="20" y1="74" x2="138" y2="32" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                                    <line x1="42" y1="66" x2="42" y2="88" stroke="#94a3b8" stroke-width="2.5"/>
                                    <line x1="120" y1="38" x2="120" y2="88" stroke="#94a3b8" stroke-width="2.5"/>
                                </svg>
                            </div>

                            <div id="efCharacterWrapper" class="absolute bottom-5 left-0 z-10" style="transform: translateX(48px);">
                                <svg id="efCharacterSvg" viewBox="0 0 122 162" class="w-24 h-36 overflow-visible" fill="none">
                                    <g class="ef-body-bob">
                                        <ellipse cx="61" cy="154" rx="24" ry="5" fill="#040b16" opacity="0.6"/>

                                        <g class="ef-leg-l">
                                            <rect x="46" y="122" width="10" height="24" rx="4" fill="#1e293b"/>
                                            <path d="M40 144C40 140 45 138 51 138C57 138 61 140 61 144V150H40V144Z" fill="#00d2ff" stroke="#e0f2fe" stroke-width="1.5"/>
                                        </g>
                                        <g class="ef-leg-r">
                                            <rect x="66" y="122" width="10" height="24" rx="4" fill="#1e293b"/>
                                            <path d="M61 144C61 140 65 138 71 138C77 138 82 140 82 144V150H61V144Z" fill="#00d2ff" stroke="#e0f2fe" stroke-width="1.5"/>
                                        </g>

                                        <g class="ef-arm-l">
                                            <path d="M41 75L23 105L30 109L47 83Z" fill="#e6a87c" stroke="#c5855b" stroke-width="1.4" stroke-linejoin="round"/>
                                            <rect id="efWristL" x="23" y="100" width="8" height="6" rx="2" class="hidden" fill="#38bdf8"/>
                                        </g>

                                        <g class="ef-arm-r">
                                            <path d="M81 75L99 105L92 109L75 83Z" fill="#e6a87c" stroke="#c5855b" stroke-width="1.4" stroke-linejoin="round"/>
                                            <rect id="efWristR" x="91" y="100" width="8" height="6" rx="2" class="hidden" fill="#38bdf8"/>
                                        </g>

                                        <path id="efTorso" d="M41 72L52 68L61 78L70 68L81 72L85 125H37L41 72Z" fill="#0284c7" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
                                        <path d="M41 86H81" stroke="#fbbf24" stroke-width="2.5"/>
                                        <text x="61" y="108" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900" font-family="sans-serif">BR</text>

                                        <circle cx="61" cy="44" r="21" fill="#e6a87c" stroke="#38bdf8" stroke-width="1.6"/>
                                        <path d="M40 41C41 24 51 19 63 20C76 21 82 29 82 40C74 34 52 34 40 41Z" fill="#0f172a"/>
                                        <circle cx="51" cy="43" r="2.3" fill="#0f172a"/>
                                        <circle cx="71" cy="43" r="2.3" fill="#0f172a"/>
                                        <path d="M55 52C58 55 64 55 67 52" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>

                                        <g id="efHelmetOnChar" class="hidden">
                                            <path d="M39 40C39 24 49 16 61 16C73 16 83 24 83 40H39Z" fill="#f97316" stroke="#fed7aa" stroke-width="1.8"/>
                                        </g>
                                    </g>
                                </svg>
                            </div>
                        </div>

                        <div id="efMessageBox" class="bg-[#081529] border border-cyan-500/35 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-100 leading-snug">
                            Use os botões abaixo ou as setas para caminhar pelo ginásio até a <b class="text-cyan-300">Estação Olímpica</b>.
                        </div>

                        <div id="efInteractiveArea" class="flex flex-col gap-2.5"></div>

                        <div id="efMoveControls" class="grid grid-cols-3 gap-2">
                            <button id="efBtnLeft" type="button" class="py-2 rounded-xl bg-[#06101e] hover:bg-cyan-950/60 border border-cyan-700/60 text-cyan-200 font-bold text-xs cursor-pointer transition-all">
                                ◀ Esquerda
                            </button>
                            <button id="efBtnGoTarget" type="button" class="py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 text-cyan-200 font-bold text-xs cursor-pointer transition-all">
                                Caminhar até o Destino
                            </button>
                            <button id="efBtnRight" type="button" class="py-2 rounded-xl bg-[#06101e] hover:bg-cyan-950/60 border border-cyan-700/60 text-cyan-200 font-bold text-xs cursor-pointer transition-all">
                                Direita ▶
                            </button>
                        </div>
                    </div>
                `;

                const stageBox = container.querySelector('#efStageBox');
                const gymDecor = container.querySelector('#efGymDecor');
                const urbanDecor = container.querySelector('#efUrbanDecor');
                const floorBar = container.querySelector('#efFloorBar');
                const gymProp = container.querySelector('#efGymProp');
                const urbanProp = container.querySelector('#efUrbanProp');
                const charWrapper = container.querySelector('#efCharacterWrapper');
                const stepPill = container.querySelector('#efStepPill');
                const stepTitle = container.querySelector('#efStepTitle');
                const msgBox = container.querySelector('#efMessageBox');
                const interArea = container.querySelector('#efInteractiveArea');
                const moveControls = container.querySelector('#efMoveControls');
                const badgeGym = container.querySelector('#efBadgeGym');
                const badgeUrban = container.querySelector('#efBadgeUrban');

                function updateGearVisuals() {
                    const wristL = container.querySelector('#efWristL');
                    const wristR = container.querySelector('#efWristR');
                    const helmet = container.querySelector('#efHelmetOnChar');
                    const torso = container.querySelector('#efTorso');

                    if (hasGymGear) {
                        wristL.classList.remove('hidden');
                        wristR.classList.remove('hidden');
                    } else {
                        wristL.classList.add('hidden');
                        wristR.classList.add('hidden');
                    }

                    if (hasUrbanGear) {
                        helmet.classList.remove('hidden');
                        torso.setAttribute('fill', '#ea580c');
                        torso.setAttribute('stroke', '#fdba74');
                    } else {
                        helmet.classList.add('hidden');
                        torso.setAttribute('fill', '#0284c7');
                        torso.setAttribute('stroke', '#38bdf8');
                    }
                }

                function updateProgressBadges() {
                    badgeGym.textContent = `Ginásticas: ${viewedGym.size}/4`;
                    if (viewedGym.size === 4) {
                        badgeGym.className = 'px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-400 text-emerald-300 font-bold';
                    }
                    badgeUrban.textContent = `Aventura Urbana: ${viewedUrban.size}/4`;
                    if (viewedUrban.size === 4) {
                        badgeUrban.className = 'px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-400 text-emerald-300 font-bold';
                    }
                }

                function setCharacterPos(x, walking) {
                    const clampedX = Math.max(20, Math.min(415, x));
                    playerX = clampedX;
                    charWrapper.style.transform = `translateX(${playerX}px)`;
                    if (walking) {
                        charWrapper.classList.add('ef-walking');
                    } else {
                        charWrapper.classList.remove('ef-walking');
                    }
                }

                function syncEnvironment() {
                    if (scene === 'walk_urban' || scene === 'urban_gear' || scene === 'urban_explore') {
                        stageBox.classList.remove('ef-gym-wall', 'border-cyan-500/40');
                        stageBox.classList.add('ef-urban-wall', 'border-orange-500/45');
                        floorBar.classList.remove('ef-gym-floor');
                        floorBar.classList.add('ef-urban-floor');
                        gymDecor.classList.add('hidden');
                        gymProp.classList.add('hidden');
                        urbanDecor.classList.remove('hidden');
                        urbanProp.classList.remove('hidden');
                        urbanProp.classList.add('flex');
                    } else {
                        stageBox.classList.remove('ef-urban-wall', 'border-orange-500/45');
                        stageBox.classList.add('ef-gym-wall', 'border-cyan-500/40');
                        floorBar.classList.remove('ef-urban-floor');
                        floorBar.classList.add('ef-gym-floor');
                        urbanDecor.classList.add('hidden');
                        urbanProp.classList.add('hidden');
                        urbanProp.classList.remove('flex');
                        gymDecor.classList.remove('hidden');
                        gymProp.classList.remove('hidden');
                    }
                }

                function checkArrival() {
                    if (scene === 'walk_gym' && playerX >= 400) {
                        setCharacterPos(400, false);
                        scene = 'gym_gear';
                        moveControls.classList.add('hidden');
                        renderGymGearChoice();
                    } else if (scene === 'walk_urban' && playerX >= 400) {
                        setCharacterPos(400, false);
                        scene = 'urban_gear';
                        moveControls.classList.add('hidden');
                        renderUrbanGearStep();
                    }
                }

                function stepWalk(dx) {
                    if (scene !== 'walk_gym' && scene !== 'walk_urban') return;
                    setCharacterPos(Math.min(400, playerX + dx), true);
                    clearTimeout(walkTimer);
                    walkTimer = setTimeout(() => charWrapper.classList.remove('ef-walking'), 240);
                    checkArrival();
                }

                function walkToTarget() {
                    if (scene !== 'walk_gym' && scene !== 'walk_urban') return;
                    clearInterval(walkTimer);
                    charWrapper.classList.add('ef-walking');
                    walkTimer = setInterval(() => {
                        if (playerX < 400) {
                            setCharacterPos(Math.min(400, playerX + 16), true);
                        } else {
                            clearInterval(walkTimer);
                            charWrapper.classList.remove('ef-walking');
                            checkArrival();
                        }
                    }, 35);
                }

                function renderGymGearChoice() {
                    stepPill.textContent = 'ATO 1 • ESPECIFICIDADE DO EQUIPAMENTO';
                    stepTitle.textContent = 'Escolha o equipamento adequado para as Ginásticas de Competição';
                    msgBox.textContent = 'Clique no item usado pelos ginastas para melhorar a aderência e proteger os punhos nos aparelhos.';

                    interArea.innerHTML = `
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <button type="button" data-gear="cleats" class="ef-card p-3 rounded-xl flex flex-col items-center gap-1.5 cursor-pointer">
                                ${SVG_GEAR.cleats}
                                <span class="text-xs font-bold text-rose-300">Chuteira com Travas</span>
                                <span class="text-[10px] text-slate-400">Esporte de Invasão (Campo)</span>
                            </button>
                            <button type="button" data-gear="gymGear" class="ef-card p-3 rounded-xl flex flex-col items-center gap-1.5 cursor-pointer">
                                ${SVG_GEAR.gymGear}
                                <span class="text-xs font-bold text-cyan-300">Munhequeira + Magnésio</span>
                                <span class="text-[10px] text-emerald-300">Ginástica de Competição</span>
                            </button>
                            <button type="button" data-gear="surfboard" class="ef-card p-3 rounded-xl flex flex-col items-center gap-1.5 cursor-pointer">
                                ${SVG_GEAR.surfboard}
                                <span class="text-xs font-bold text-amber-300">Prancha de Surf</span>
                                <span class="text-[10px] text-slate-400">Aventura na Natureza</span>
                            </button>
                        </div>
                    `;

                    interArea.querySelectorAll('[data-gear]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const pick = btn.getAttribute('data-gear');
                            if (pick === 'cleats') {
                                msgBox.innerHTML = '<span class="text-amber-300 font-semibold">Chuteira com travas danifica o tablado e o solo do ginásio! Escolha o item específico da ginástica.</span>';
                            } else if (pick === 'surfboard') {
                                msgBox.innerHTML = '<span class="text-amber-300 font-semibold">Prancha é para práticas na natureza (ondas). Selecione o equipamento de aderência dos ginastas!</span>';
                            } else {
                                hasGymGear = true;
                                updateGearVisuals();
                                msgBox.innerHTML = '<span class="text-emerald-300 font-bold">✓ Munhequeira e Carbonato de Magnésio equipados!</span> O magnésio absorve o suor e garante firmeza nas barras, argolas e solo.';
                                interArea.innerHTML = `
                                    <button id="btnStartGymCards" type="button" class="self-end px-5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                        Explorar Ginásticas de Competição ➔
                                    </button>
                                `;
                                interArea.querySelector('#btnStartGymCards').addEventListener('click', renderGymModalities);
                            }
                        });
                    });
                }

                function renderGymModalities() {
                    scene = 'gym_explore';
                    setCharacterPos(220, false);
                    stepPill.textContent = 'ATO 1 • GINÁSTICAS DE COMPETIÇÃO';
                    stepTitle.textContent = 'Clique nos 4 painéis para dominar historicidade, especificidades e regularidades';
                    msgBox.innerHTML = `Explore os 4 cartões abaixo <strong class="text-cyan-300">(${viewedGym.size}/4 vistos)</strong> para liberar a transição para a cidade.`;

                    interArea.innerHTML = `
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            <button type="button" data-gym="artistica" class="ef-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-cyan-300">🤸 Gin. Artística</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Aparelhos & Acrobacia</div>
                            </button>
                            <button type="button" data-gym="ritmica" class="ef-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-pink-300">🎀 Gin. Rítmica</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Fita, Arco, Bola & Música</div>
                            </button>
                            <button type="button" data-gym="trampolim" class="ef-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-amber-300">🚀 Gin. Trampolim</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Saltos & Eixos Aéreos</div>
                            </button>
                            <button type="button" data-gym="regularidades" class="ef-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-emerald-300">📋 Regularidades</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Regras & Notas (D + E)</div>
                            </button>
                        </div>

                        <div id="efGymDetail" class="hidden bg-[#081529] border border-cyan-400/50 p-3.5 rounded-xl flex-col gap-1.5"></div>

                        <div id="efToUrbanRow" class="hidden justify-end pt-1">
                            <button id="btnGoUrbanAct" type="button" class="px-5 py-2 rounded-xl bg-orange-400 hover:bg-orange-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                Sair do Ginásio: Ir para a Praça Urbana ➔
                            </button>
                        </div>
                    `;

                    const detailBox = interArea.querySelector('#efGymDetail');
                    const nextRow = interArea.querySelector('#efToUrbanRow');

                    interArea.querySelectorAll('[data-gym]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const key = btn.getAttribute('data-gym');
                            const info = GYM_MODALITIES[key];
                            viewedGym.add(key);
                            updateProgressBadges();

                            interArea.querySelectorAll('[data-gym]').forEach(b => b.classList.remove('ef-card-active'));
                            btn.classList.add('ef-card-active');

                            detailBox.classList.remove('hidden');
                            detailBox.classList.add('flex');
                            detailBox.innerHTML = `
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <span class="text-sm font-bold text-cyan-300">${info.name}</span>
                                    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-cyan-500/20 text-cyan-200 border border-cyan-400/40">${info.tag}</span>
                                </div>
                                <div class="px-2.5 py-1 rounded-lg bg-[#06101e] border border-cyan-800/60 text-xs text-amber-200">
                                    ${info.pillars}
                                </div>
                                <p class="text-xs sm:text-sm text-slate-100 leading-snug">${info.detail}</p>
                            `;

                            msgBox.innerHTML = `Estudado: <b class="text-cyan-300">${info.name}</b> • <span class="text-emerald-300">(${viewedGym.size}/4 concluídos)</span>`;

                            if (viewedGym.size === 4) {
                                nextRow.classList.remove('hidden');
                                nextRow.classList.add('flex');
                            }
                        });
                    });

                    nextRow.querySelector('#btnGoUrbanAct').addEventListener('click', () => {
                        scene = 'walk_urban';
                        syncEnvironment();
                        setCharacterPos(48, false);
                        stepPill.textContent = 'ATO 2 • PRÁTICAS DE AVENTURA URBANA';
                        stepTitle.textContent = 'Caminhe pela praça até o Spot Urbano';
                        msgBox.innerHTML = 'Você saiu do ginásio padronizado e chegou à cidade! Caminhe até o <b class="text-orange-300">Spot Urbano</b>.';
                        interArea.innerHTML = '';
                        moveControls.classList.remove('hidden');
                    });
                }

                function renderUrbanGearStep() {
                    stepPill.textContent = 'ATO 2 • SEGURANÇA E RISCO CALCULADO';
                    stepTitle.textContent = 'Equipe o Capacete de Proteção para as Práticas Urbanas';
                    msgBox.textContent = 'Diferente do ginásio com colchões padronizados, a cidade exige gestão de risco e proteção contra impactos.';

                    interArea.innerHTML = `
                        <button id="btnEquipHelmet" type="button" class="ef-card p-3.5 rounded-xl flex items-center justify-center gap-4 cursor-pointer">
                            ${SVG_GEAR.urbanHelmet}
                            <div class="text-left">
                                <div class="text-sm font-bold text-orange-300">Capacete & Proteção Urbana</div>
                                <div class="text-xs text-slate-300">Clique para equipar e iniciar o percurso na cidade</div>
                            </div>
                        </button>
                    `;

                    interArea.querySelector('#btnEquipHelmet').addEventListener('click', () => {
                        hasUrbanGear = true;
                        updateGearVisuals();
                        msgBox.innerHTML = '<span class="text-emerald-300 font-bold">✓ Proteção equipada!</span> Agora explore os 4 pilares das Práticas Corporais de Aventura Urbana.';
                        interArea.innerHTML = `
                            <button id="btnStartUrbanCards" type="button" class="self-end px-5 py-2 rounded-xl bg-orange-400 hover:bg-orange-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                Explorar Modalidades Urbanas ➔
                            </button>
                        `;
                        interArea.querySelector('#btnStartUrbanCards').addEventListener('click', renderUrbanModalities);
                    });
                }

                function renderUrbanModalities() {
                    scene = 'urban_explore';
                    setCharacterPos(220, false);
                    stepPill.textContent = 'ATO 2 • AVENTURA URBANA';
                    stepTitle.textContent = 'Clique nos 4 temas para explorar história, fundamentos e regularidades urbanas';
                    msgBox.innerHTML = `Explore os 4 cartões abaixo <strong class="text-orange-300">(${viewedUrban.size}/4 vistos)</strong> para concluir a Fase 1.`;

                    interArea.innerHTML = `
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            <button type="button" data-urb="parkour" class="ef-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-orange-300">🏃 Parkour</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Saltos & Fluidez</div>
                            </button>
                            <button type="button" data-urb="skate" class="ef-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-sky-300">🛹 Skate</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Street & Equilíbrio</div>
                            </button>
                            <button type="button" data-urb="slackline" class="ef-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-amber-300">🪢 Slackline</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Fita & Propriocepção</div>
                            </button>
                            <button type="button" data-urb="regularidades_urb" class="ef-card p-2.5 rounded-xl text-center cursor-pointer">
                                <div class="text-xs font-extrabold text-emerald-300">🏙️ Regularidades</div>
                                <div class="text-[10px] text-slate-300 mt-0.5">Cidade & Autonomia</div>
                            </button>
                        </div>

                        <div id="efUrbanDetail" class="hidden bg-[#081529] border border-orange-400/50 p-3.5 rounded-xl flex-col gap-1.5"></div>

                        <div id="efFinishRow" class="hidden flex-wrap items-center justify-between gap-2 pt-1">
                            <button id="btnReplayEf1" type="button" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-bold text-xs cursor-pointer transition-all">
                                Jogar Novamente
                            </button>
                            <button id="btnCompleteEf1" type="button" class="px-5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#06101e] font-extrabold text-xs cursor-pointer transition-all shadow-lg">
                                Concluir Fase ➔
                            </button>
                        </div>
                    `;

                    const detailBox = interArea.querySelector('#efUrbanDetail');
                    const finishRow = interArea.querySelector('#efFinishRow');

                    interArea.querySelectorAll('[data-urb]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const key = btn.getAttribute('data-urb');
                            const info = URBAN_MODALITIES[key];
                            viewedUrban.add(key);
                            updateProgressBadges();

                            interArea.querySelectorAll('[data-urb]').forEach(b => b.classList.remove('ef-card-active'));
                            btn.classList.add('ef-card-active');

                            detailBox.classList.remove('hidden');
                            detailBox.classList.add('flex');
                            detailBox.innerHTML = `
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <span class="text-sm font-bold text-orange-300">${info.name}</span>
                                    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-orange-500/20 text-orange-200 border border-orange-400/40">${info.tag}</span>
                                </div>
                                <div class="px-2.5 py-1 rounded-lg bg-[#06101e] border border-orange-800/60 text-xs text-amber-200">
                                    ${info.pillars}
                                </div>
                                <p class="text-xs sm:text-sm text-slate-100 leading-snug">${info.detail}</p>
                            `;

                            msgBox.innerHTML = `Estudado: <b class="text-orange-300">${info.name}</b> • <span class="text-emerald-300">(${viewedUrban.size}/4 concluídos)</span>`;

                            if (viewedUrban.size === 4) {
                                finishRow.classList.remove('hidden');
                                finishRow.classList.add('flex');
                            }
                        });
                    });

                    finishRow.querySelector('#btnReplayEf1').addEventListener('click', () => {
                        scene = 'walk_gym';
                        hasGymGear = false;
                        hasUrbanGear = false;
                        viewedGym.clear();
                        viewedUrban.clear();
                        badgeGym.className = 'px-2.5 py-1 rounded-lg bg-[#0f223d] border border-slate-600/80 text-slate-300';
                        badgeGym.textContent = 'Ginásticas: 0/4';
                        badgeUrban.className = 'px-2.5 py-1 rounded-lg bg-[#0f223d] border border-slate-600/80 text-slate-300';
                        badgeUrban.textContent = 'Aventura Urbana: 0/4';
                        updateGearVisuals();
                        syncEnvironment();
                        setCharacterPos(48, false);
                        stepPill.textContent = 'ATO 1 • GINÁSIO OLÍMPICO';
                        stepTitle.textContent = 'Caminhe pelo ginásio até o Banco de Aparelhos';
                        msgBox.innerHTML = 'Use os botões abaixo ou as setas para caminhar pelo ginásio até a <b class="text-cyan-300">Estação Olímpica</b>.';
                        interArea.innerHTML = '';
                        moveControls.classList.remove('hidden');
                    });

                    finishRow.querySelector('#btnCompleteEf1').addEventListener('click', () => {
                        msgBox.innerHTML = '<span class="text-emerald-300 font-bold">✓ Fase 1 concluída!</span> Você dominou a historicidade, especificidades, regularidades e fundamentos das Ginásticas de Competição e das Práticas Corporais de Aventura Urbana.';
                        const btnDone = finishRow.querySelector('#btnCompleteEf1');
                        btnDone.disabled = true;
                        btnDone.textContent = 'Fase Concluída ✓';
                        btnDone.classList.add('opacity-70');
                        if (typeof window.completeCurrentPhase === 'function') {
                            window.completeCurrentPhase(1);
                        }
                    });
                }

                container.querySelector('#efBtnLeft').addEventListener('click', () => stepWalk(-32));
                container.querySelector('#efBtnRight').addEventListener('click', () => stepWalk(32));
                container.querySelector('#efBtnGoTarget').addEventListener('click', walkToTarget);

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

                updateGearVisuals();
                syncEnvironment();
                setCharacterPos(playerX, false);
            }
        },

        // FASE 2
        { phase: 2, title: 'Corpo em Ação: Anatomia & Segurança', desc: 'Sistema anatomofuncional e as alterações corporais promovidas pelas Ginásticas de Competição; Práticas Corporais de Aventura (urbana), equipamentos de proteção e comportamentos preventivos.', type: 'custom', render: function(id) { const c = EF.getContainer(id); if (c) EF.runs[2](c); } },
        // FASE 3
        { phase: 3, title: 'Valores em Campo: Atitudes do Atleta', desc: 'Conceitos, valores, hábitos e atitudes relacionados às Ginásticas de Competição.', type: 'custom', render: function(id) { const c = EF.getContainer(id); if (c) EF.runs[3](c); } },
        // FASE 4
        { phase: 4, title: 'Show Time: Festivais & Mostras', desc: 'Produção de festivais, mostras e eventos culturais e esportivos das Ginásticas de Competição e das Práticas Corporais de Aventura (urbana).', type: 'custom', render: function(id) { const c = EF.getContainer(id); if (c) EF.runs[4](c); } },
        // FASE 5
        { phase: 5, title: 'Roda do Brasil: Danças & Lutas', desc: 'Historicidade, especificidades, regularidades e fundamentos das Danças do Brasil (circulares, populares, de matriz indígena e africana) e das Lutas do Brasil (de matriz indígena e africana).', type: 'custom', render: function(id) { const c = EF.getContainer(id); if (c) EF.runs[5](c); } },
        // FASE 6
        { phase: 6, title: 'Palco Pernambucano: Frevo, Maracatu & Capoeira', desc: 'Historicidade, características e representações socioculturais das danças populares pernambucanas (Frevo, Maracatus, Cavalo-Marinho, Caboclinho), da Capoeira e da cultura da comunidade.', type: 'custom', render: function(id) { const c = EF.getContainer(id); if (c) EF.runs[6](c); } },
        // FASE 7
        { phase: 7, title: 'Dojô em Movimento: Capacidades das Lutas', desc: 'Capacidades físicas e coordenativas relacionadas às Lutas do Brasil, de matriz indígena e africana.', type: 'custom', render: function(id) { const c = EF.getContainer(id); if (c) EF.runs[7](c); } },
        // FASE 8
        { phase: 8, title: 'Praça dos Jogos: Invasão & Jogos Populares', desc: 'Historicidade, especificidades, regularidades e fundamentos dos Esportes de invasão e dos Jogos populares.', type: 'custom', render: function(id) { const c = EF.getContainer(id); if (c) EF.runs[8](c); } },
        // FASE 9
        { phase: 9, title: 'Aula Livre: Futsal', desc: 'Aula livre: jogue uma partida de futsal e escolha seu time (inclusive o Afogados FC).', type: 'custom', render: function(id) { const c = EF.getContainer(id); if (c) EF.runs[9](c); } },
        // FASE 10
        { phase: 10, title: 'Aula Livre: Vôlei', desc: 'Aula livre: jogue um set de vôlei com a regra dos 3 toques.', type: 'custom', render: function(id) { const c = EF.getContainer(id); if (c) EF.runs[10](c); } }
    ],
    '2em': [],
    '3em': []
};

// GATILHO AUTOMÁTICO PARA AS FASES CUSTOM DE EDUCAÇÃO FÍSICA
(function autoAttachEdFisicaPhaseRunner() {
    const TRIGGERS = {
        1: 'Do Ginásio à Rua', 2: 'Corpo em Ação', 3: 'Valores em Campo', 4: 'Show Time', 5: 'Roda do Brasil',
        6: 'Palco Pernambucano', 7: 'Dojô em Movimento', 8: 'Praça dos Jogos', 9: 'Aula Livre: Futsal', 10: 'Aula Livre: Vôlei'
    };
    const observer = new MutationObserver(() => {
        const gameModal = document.getElementById('gameSimModal');
        const playground = document.getElementById('gamePlayground');
        if (!gameModal || gameModal.classList.contains('hidden') || !playground) return;
        const phaseTitle = document.getElementById('gameModalTitle')?.textContent || '';
        const list = window.phasesDatabase['edfisica']['1em'];
        for (const ph of list) {
            const trg = TRIGGERS[ph.phase];
            if (trg && ph.render && phaseTitle.includes(trg)) {
                if (!playground.querySelector('#ef-phase' + ph.phase + '-root')) ph.render('gamePlayground');
                break;
            }
        }
    });

    if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            observer.observe(document.body, { childList: true, subtree: true, attributes: true });
        });
    }
})();
