// ARTES E CULTURA DE PERNAMBUCO
window.phasesDatabase = window.phasesDatabase || {};

window.phasesDatabase['artes'] = {
    '1em': [
        // =========================================================================
        // FASE 1: O EXPLORADOR DAS LINGUAGENS ARTÍSTICAS
        // =========================================================================
        {
            phase: 1,
            title: 'O Explorador das Linguagens Artísticas',
            desc: 'Caminhe pela galeria-estúdio, inspecione as 4 estações de linguagens artísticas (PE × Mundo) com leitura em voz alta e responda à síntese.',
            type: 'custom',
            render: function(containerId) {
                const container = (typeof containerId === 'string' ? document.getElementById(containerId) : containerId) || 
                                  document.getElementById('gamePlayground');
                if (!container) return;

                if (window._art1Raf) cancelAnimationFrame(window._art1Raf);
                if (window._art1Keys) {
                    window.removeEventListener('keydown', window._art1Keys.down);
                    window.removeEventListener('keyup', window._art1Keys.up);
                }

                const stations = [
                    {
                        id: 0, x: 110, name: 'Artes Visuais', color: '#22d3ee', border: 'border-cyan-400', textCls: 'text-cyan-300',
                        pe: 'Xilogravura de J. Borges (Bezerros-PE) — matriz entalhada em madeira com traços contrastados e narrativas populares.',
                        world: 'Pop Art & Arte Urbana Contemporânea — reprodução gráfica, cores vibrantes e comunicação visual crítica.',
                        support: 'Suporte: Imagem, linha, cor e superfície física ou digital.'
                    },
                    {
                        id: 1, x: 260, name: 'Música', color: '#c084fc', border: 'border-purple-400', textCls: 'text-purple-300',
                        pe: 'Banda de Pífanos de Caruaru — timbre agudo das flautas de taboca dialogando com o ritmo da zabumba e pratos.',
                        world: 'Música Minimalista e Eletrônica — repetição de padrões rítmicos, timbres sintetizados e camadas sonoras.',
                        support: 'Suporte: Onda sonora, timbre, altura, duração e ritmo.'
                    },
                    {
                        id: 2, x: 410, name: 'Dança', color: '#fbbf24', border: 'border-amber-400', textCls: 'text-amber-300',
                        pe: 'Frevo e Caboclinho — agilidade nos pés (tesoura, ferrolho) e precisão coreográfica ligada à resistência cultural.',
                        world: 'Danças Urbanas (Breaking / Vogue) — freezes, giros de solo, linhas geométricas corporais e expressão identitária.',
                        support: 'Suporte: Corpo em movimento no espaço e no tempo.'
                    },
                    {
                        id: 3, x: 560, name: 'Teatro', color: '#34d399', border: 'border-emerald-400', textCls: 'text-emerald-300',
                        pe: 'Teatro de Mamulengos (Glória do Goitá-PE) — bonecos populares, improviso cômico e crítica social na praça.',
                        world: 'Teatro Ritualístico Kathakali (Índia) — codificação gestual (mudras), maquiagem simbólica e narrativa épica.',
                        support: 'Suporte: Ação cênica, presença, gesto e relação com o público.'
                    }
                ];

                let avatarX = 60;
                let moveDir = 0;
                let walkPhase = 0;
                let visited = [false, false, false, false];
                let activeStation = null;

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Arte • Fase 1 • EM13LGG104AR02PEa / EM13CO21</span>
                            <span id="art1Counter" class="text-xs font-mono font-bold text-amber-300 bg-[#06101e] px-3 py-1 rounded-full border border-slate-700">Estações inspecionadas: 0 / 4</span>
                        </div>

                        <div class="bg-[#06101e] border border-cyan-900/60 rounded-xl p-3.5 flex items-center justify-between gap-3">
                            <div class="text-xs text-slate-200 leading-relaxed">
                                <strong class="text-cyan-300 block">GUIA PASSO A PASSO:</strong>
                                Caminhe até cada uma das <strong>4 estações iluminadas</strong> (◀ ▶) e clique em <strong>"Inspecionar Linguagem"</strong> (ou Espaço) para desbloquear a pergunta final.
                            </div>
                            <button type="button" id="art1SpeakBtn" onclick="speakArt1Station()" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-cyan-300 shrink-0 cursor-pointer flex items-center gap-1.5">
                                <i class="fa-solid fa-volume-high"></i> Ouvir Estação
                            </button>
                        </div>

                        <div class="bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 flex flex-col gap-3">
                            <canvas id="art1Canvas" width="660" height="175" class="w-full rounded-xl bg-[#040b16]"></canvas>

                            <div class="flex flex-wrap justify-center items-center gap-2.5">
                                <button type="button" id="art1Left" class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-100 cursor-pointer">◀ Esquerda</button>
                                <button type="button" onclick="inspectArt1Nearest()" class="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#06101e] font-extrabold text-xs uppercase tracking-wider cursor-pointer glow-accent">
                                    <i class="fa-solid fa-magnifying-glass"></i> Inspecionar Linguagem (Espaço)
                                </button>
                                <button type="button" id="art1Right" class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-100 cursor-pointer">Direita ▶</button>
                            </div>
                        </div>

                        <div id="art1CardBox" class="bg-[#06101e] border border-slate-700 rounded-2xl p-4 text-xs text-slate-300 min-h-[92px] flex items-center justify-center text-center">
                            Aproxime o explorador de uma estação (Ciano, Lilás, Âmbar ou Esmeralda) e clique em Inspecionar.
                        </div>

                        <div id="art1QuizBox" class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3 opacity-60 pointer-events-none transition-all">
                            <div class="text-center">
                                <span id="art1LockMsg" class="text-[11px] font-bold text-amber-400 uppercase block mb-1">🔒 Inspecione as 4 estações para liberar a questão síntese</span>
                                <h3 class="text-sm font-bold text-slate-100">Como cada linguagem artística produz sentido crítico ao conectar o repertório local de Pernambuco ao mundial?</h3>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="answerArt1(1)" id="art1Opt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer transition-all">
                                    <span class="text-xs font-bold text-cyan-300 block">Suportes diferentes, diálogo cultural</span>
                                    <span class="text-[11px] text-slate-300">Cada linguagem usa seu suporte próprio (imagem, som, corpo, cena) para expressar identidades sem hierarquia.</span>
                                </button>
                                <button type="button" onclick="answerArt1(2)" id="art1Opt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer transition-all">
                                    <span class="text-xs font-bold text-cyan-300 block">Apenas a arte internacional tem técnica</span>
                                    <span class="text-[11px] text-slate-300">As manifestações populares locais não possuem estrutura estética ou autoria.</span>
                                </button>
                                <button type="button" onclick="answerArt1(3)" id="art1Opt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer transition-all">
                                    <span class="text-xs font-bold text-cyan-300 block">Todas usam exatamente o mesmo material</span>
                                    <span class="text-[11px] text-slate-300">Não há diferença entre o suporte sonoro da música e o suporte corporal da dança.</span>
                                </button>
                            </div>
                            <div id="art1Feedback" class="min-h-[24px] text-center text-xs font-bold"></div>
                        </div>
                    </div>
                `;

                const cv = container.querySelector('#art1Canvas');
                const ctx = cv.getContext('2d');

                function getNearest() {
                    let best = stations[0], minD = 999;
                    stations.forEach(s => {
                        const d = Math.abs(avatarX - s.x);
                        if (d < minD) { minD = d; best = s; }
                    });
                    return minD < 65 ? best : null;
                }

                window.inspectArt1Nearest = function() {
                    const st = getNearest() || stations.reduce((a, b) => Math.abs(avatarX - a.x) < Math.abs(avatarX - b.x) ? a : b);
                    avatarX = st.x;
                    activeStation = st;
                    visited[st.id] = true;

                    const count = visited.filter(Boolean).length;
                    container.querySelector('#art1Counter').textContent = `Estações inspecionadas: ${count} / 4`;

                    const card = container.querySelector('#art1CardBox');
                    card.className = `bg-[#06101e] border-2 ${st.border} rounded-2xl p-4 text-xs text-slate-200 flex flex-col gap-2 text-left transition-all`;
                    card.innerHTML = `
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-extrabold ${st.textCls} uppercase">${st.name}</span>
                            <span class="text-[11px] font-mono text-slate-400">${st.support}</span>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                            <div class="p-2.5 rounded-xl bg-[#0b192e] border border-slate-800">
                                <strong class="text-amber-300 block mb-0.5">📍 Repertório Pernambuco:</strong>
                                <span>${st.pe}</span>
                            </div>
                            <div class="p-2.5 rounded-xl bg-[#0b192e] border border-slate-800">
                                <strong class="text-sky-300 block mb-0.5">🌍 Diálogo Mundial:</strong>
                                <span>${st.world}</span>
                            </div>
                        </div>
                    `;

                    if (count === 4) {
                        const qBox = container.querySelector('#art1QuizBox');
                        qBox.classList.remove('opacity-60', 'pointer-events-none');
                        container.querySelector('#art1LockMsg').textContent = '🔓 Todas as 4 estações concluídas! Responda abaixo:';
                        container.querySelector('#art1LockMsg').className = 'text-[11px] font-bold text-emerald-400 uppercase block mb-1';
                    }
                };

                window.speakArt1Station = function() {
                    if (!('speechSynthesis' in window)) return;
                    window.speechSynthesis.cancel();
                    const text = activeStation
                        ? `${activeStation.name}. ${activeStation.support}. Em Pernambuco: ${activeStation.pe}. No mundo: ${activeStation.world}`
                        : 'Caminhe até uma das quatro estações iluminadas e clique em Inspecionar Linguagem.';
                    const u = new SpeechSynthesisUtterance(text);
                    u.lang = 'pt-BR';
                    window.speechSynthesis.speak(u);
                };

                window.answerArt1 = function(opt) {
                    const fb = container.querySelector('#art1Feedback');
                    [1, 2, 3].forEach(n => {
                        const b = container.querySelector(`#art1Opt${n}`);
                        b.className = n === opt
                            ? 'p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 text-left cursor-pointer'
                            : 'p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] opacity-60 text-left cursor-pointer';
                    });
                    if (opt === 1) {
                        fb.className = 'min-h-[24px] text-center text-xs font-bold text-emerald-400';
                        fb.textContent = '🎉 Excelente! Cada linguagem artística mobiliza suportes específicos (imagem, som, corpo, cena) e dialoga de igual para igual entre Pernambuco e o mundo!';
                        if (window.gameProgress) window.gameProgress.completePhase('artes', '1em', 1);
                    } else {
                        fb.className = 'min-h-[24px] text-center text-xs font-bold text-rose-400';
                        fb.textContent = '❌ Observe os cards das 4 estações: cada linguagem possui seu próprio suporte expressivo e valoriza tanto a cultura pernambucana quanto a mundial.';
                    }
                };

                const holdBtn = (sel, dir) => {
                    const b = container.querySelector(sel);
                    if (b) {
                        b.addEventListener('pointerdown', () => { moveDir = dir; });
                        b.addEventListener('pointerup', () => { moveDir = 0; });
                        b.addEventListener('pointerleave', () => { moveDir = 0; });
                    }
                };
                holdBtn('#art1Left', -1);
                holdBtn('#art1Right', 1);

                const onDown = (e) => {
                    if (!cv.isConnected) return;
                    if (e.key === 'ArrowLeft' || e.key === 'a') moveDir = -1;
                    if (e.key === 'ArrowRight' || e.key === 'd') moveDir = 1;
                    if (e.key === ' ') { e.preventDefault(); inspectArt1Nearest(); }
                };
                const onUp = (e) => {
                    if (['ArrowLeft', 'a', 'ArrowRight', 'd'].includes(e.key)) moveDir = 0;
                };
                window.addEventListener('keydown', onDown);
                window.addEventListener('keyup', onUp);
                window._art1Keys = { down: onDown, up: onUp };

                function loop() {
                    if (!cv.isConnected) return;
                    if (moveDir !== 0) {
                        avatarX = Math.max(40, Math.min(620, avatarX + moveDir * 3.5));
                        walkPhase += 0.25;
                    }
                    ctx.clearRect(0, 0, cv.width, cv.height);
                    ctx.fillStyle = '#0f233f';
                    ctx.fillRect(0, 145, cv.width, 30);

                    stations.forEach(s => {
                        const near = Math.abs(avatarX - s.x) < 55;
                        ctx.save();
                        ctx.strokeStyle = s.color;
                        ctx.lineWidth = near ? 3 : 1.5;
                        ctx.fillStyle = visited[s.id] ? 'rgba(52,211,153,0.14)' : 'rgba(15,23,42,0.85)';
                        ctx.beginPath();
                        ctx.roundRect(s.x - 48, 32, 96, 98, 10);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = s.color;
                        ctx.font = 'bold 11px sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText(s.name, s.x, 54);

                        ctx.fillStyle = visited[s.id] ? '#34d399' : '#94a3b8';
                        ctx.font = 'bold 10px sans-serif';
                        ctx.fillText(visited[s.id] ? '✓ Lido' : (near ? '▶ Espaço' : 'Estação ' + (s.id + 1)), s.x, 116);
                        ctx.restore();
                    });

                    // Avatar explorador
                    const bob = moveDir !== 0 ? Math.abs(Math.sin(walkPhase)) * 4 : 0;
                    ctx.save();
                    ctx.translate(avatarX, 145 - bob);
                    ctx.fillStyle = '#38bdf8';
                    ctx.beginPath();
                    ctx.roundRect(-10, -34, 20, 24, 6);
                    ctx.fill();
                    ctx.fillStyle = '#fde68a';
                    ctx.beginPath();
                    ctx.arc(0, -44, 9, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#cbd5e1';
                    ctx.fillRect(-7, -10, 5, 10);
                    ctx.fillRect(2, -10, 5, 10);
                    ctx.restore();

                    window._art1Raf = requestAnimationFrame(loop);
                }
                window._art1Raf = requestAnimationFrame(loop);
            }
        },

        // =========================================================================
        // FASE 2: MAPA VIVO DO PATRIMÔNIO MATERIAL E IMATERIAL DE PERNAMBUCO
        // =========================================================================
        {
            phase: 2,
            title: 'Mapa Vivo do Patrimônio Material e Imaterial de PE',
            desc: 'Classifique 6 bens culturais pernambucanos entre Patrimônio Material e Imaterial por clique acessível e responda ao desafio de cidadania digital.',
            type: 'custom',
            render: function(containerId) {
                const container = (typeof containerId === 'string' ? document.getElementById(containerId) : containerId) || 
                                  document.getElementById('gamePlayground');
                if (!container) return;

                const items = [
                    { id: 'capela', name: 'Capela Dourada (Recife)', cat: 'material', fact: 'Construída entre os séculos XVII e XVIII, é um bem físico e arquitetônico ícone do barroco brasileiro.' },
                    { id: 'frevo', name: 'Frevo (Música e Dança)', cat: 'imaterial', fact: 'Patrimônio Cultural Imaterial da Humanidade (UNESCO), transmitido por mestres, passistas e orquestras.' },
                    { id: 'olinda', name: 'Centro Histórico de Olinda', cat: 'material', fact: 'Conjunto arquitetônico, urbanístico e paisagístico tombado pelo IPHAN e pela UNESCO.' },
                    { id: 'maracatu', name: 'Maracatu Nação e Rural', cat: 'imaterial', fact: 'Celebração afro-pernambucana viva com cortejos, baques de alfaia, calungas e saberes ancestrais.' },
                    { id: 'catimbau', name: 'Vale do Catimbau (Buíque-PE)', cat: 'material', fact: 'Patrimônio arqueológico e natural com sítios rupestres milenares e formações rochosas físicas.' },
                    { id: 'pifanos', name: 'Bandas de Pífano / Cavalo Marinho', cat: 'imaterial', fact: 'Saberes, modos de fazer instrumentos e folguedos populares da Zona da Mata e Agreste.' }
                ];

                let selectedId = null;
                let placed = {};

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Arte • Fase 2 • EM13LGG601AR13PEa / EM13CO25</span>
                            <span id="art2Count" class="text-xs font-mono font-bold text-emerald-300 bg-[#06101e] px-3 py-1 rounded-full border border-slate-700">Selos IPHAN: 0 / 6</span>
                        </div>

                        <div class="bg-[#06101e] border border-cyan-900/60 rounded-xl p-3 text-xs text-slate-200">
                            <strong class="text-cyan-300">ACESSIBILIDADE MOTORA (SEM ARRASTAR OBRIGATÓRIO):</strong> Toque em um cartão cultural abaixo para selecioná-lo e depois toque na zona <strong>Patrimônio Material</strong> ou <strong>Patrimônio Imaterial</strong>.
                        </div>

                        <div id="art2Pool" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5"></div>

                        <div id="art2HintBox" class="min-h-[38px] bg-[#06101e] border border-slate-800 rounded-xl px-4 py-2 text-xs text-center flex items-center justify-center text-slate-300">
                            Selecione um bem cultural acima para começar a classificação.
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div onclick="placeArt2Zone('material')" class="p-4 rounded-2xl border-2 border-dashed border-amber-400/70 bg-[#06101e] hover:bg-amber-950/20 cursor-pointer flex flex-col gap-2 min-h-[150px] transition-all">
                                <div class="flex items-center justify-between">
                                    <span class="text-sm font-extrabold text-amber-300"><i class="fa-solid fa-landmark"></i> Patrimônio Material</span>
                                    <span class="text-[10px] font-mono text-slate-400">Bens físicos e arquitetônicos</span>
                                </div>
                                <div id="art2ZoneMaterial" class="flex flex-col gap-1.5 text-xs"></div>
                            </div>

                            <div onclick="placeArt2Zone('imaterial')" class="p-4 rounded-2xl border-2 border-dashed border-cyan-400/70 bg-[#06101e] hover:bg-cyan-950/20 cursor-pointer flex flex-col gap-2 min-h-[150px] transition-all">
                                <div class="flex items-center justify-between">
                                    <span class="text-sm font-extrabold text-cyan-300"><i class="fa-solid fa-masks-theater"></i> Patrimônio Imaterial</span>
                                    <span class="text-[10px] font-mono text-slate-400">Saberes, festas e expressões vivas</span>
                                </div>
                                <div id="art2ZoneImaterial" class="flex flex-col gap-1.5 text-xs"></div>
                            </div>
                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">Se alguém publicar comentários desvalorizando o Maracatu ou o Cavalo Marinho em uma rede social, qual postura respeitosa e crítica você deve adotar?</h3>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="answerArt2(1)" id="art2Opt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Argumentar com respeito e repertório</span>
                                    <span class="text-[11px] text-slate-300">Apresentar o valor histórico, identitário e o reconhecimento como patrimônio cultural sem ofensas.</span>
                                </button>
                                <button type="button" onclick="answerArt2(2)" id="art2Opt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Responder com ataques pessoais</span>
                                    <span class="text-[11px] text-slate-300">Ofender a pessoa para tentar vencer a discussão na internet.</span>
                                </button>
                                <button type="button" onclick="answerArt2(3)" id="art2Opt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Concordar que cultura popular não importa</span>
                                    <span class="text-[11px] text-slate-300">Dizer que apenas monumentos de pedra têm valor para a história.</span>
                                </button>
                            </div>
                            <div id="art2Feedback" class="min-h-[24px] text-center text-xs font-bold"></div>
                        </div>
                    </div>
                `;

                function renderArt2() {
                    const pool = container.querySelector('#art2Pool');
                    const zMat = container.querySelector('#art2ZoneMaterial');
                    const zIma = container.querySelector('#art2ZoneImaterial');
                    if (!pool || !zMat || !zIma) return;
                    pool.innerHTML = '';
                    zMat.innerHTML = '';
                    zIma.innerHTML = '';

                    items.forEach(it => {
                        if (!placed[it.id]) {
                            const btn = document.createElement('button');
                            btn.type = 'button';
                            btn.className = selectedId === it.id
                                ? 'p-3 rounded-xl border-2 border-cyan-400 bg-cyan-950/60 text-left text-xs font-bold text-white cursor-pointer glow-accent'
                                : 'p-3 rounded-xl border border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left text-xs font-semibold text-slate-200 cursor-pointer';
                            btn.textContent = it.name;
                            btn.onclick = () => {
                                selectedId = it.id;
                                const hintBox = container.querySelector('#art2HintBox');
                                if (hintBox) hintBox.innerHTML = `Selecionado: <strong class="text-cyan-300 mx-1">${it.name}</strong> — agora clique na caixa Material ou Imaterial abaixo.`;
                                renderArt2();
                            };
                            pool.appendChild(btn);
                        } else {
                            const badge = document.createElement('div');
                            badge.className = 'p-2 rounded-lg bg-emerald-950/50 border border-emerald-500/40 text-emerald-200 flex items-center justify-between';
                            badge.innerHTML = `<span>🏅 <strong>${it.name}</strong></span><span class="text-[10px] font-mono text-emerald-400">IPHAN ✓</span>`;
                            (it.cat === 'material' ? zMat : zIma).appendChild(badge);
                        }
                    });
                    const countEl = container.querySelector('#art2Count');
                    if (countEl) countEl.textContent = `Selos IPHAN: ${Object.keys(placed).length} / 6`;
                }

                window.placeArt2Zone = function(zone) {
                    const hint = container.querySelector('#art2HintBox');
                    if (!hint) return;
                    if (!selectedId) {
                        hint.textContent = 'Primeiro toque em um cartão cultural na lista acima para selecioná-lo.';
                        return;
                    }
                    const item = items.find(i => i.id === selectedId);
                    if (item.cat === zone) {
                        placed[item.id] = true;
                        selectedId = null;
                        hint.className = 'min-h-[38px] bg-emerald-950/40 border border-emerald-500/40 rounded-xl px-4 py-2 text-xs text-center flex items-center justify-center text-emerald-300 font-semibold';
                        hint.textContent = `🏅 Selo IPHAN conquistado! ${item.fact}`;
                        renderArt2();
                    } else {
                        hint.className = 'min-h-[38px] bg-amber-950/40 border border-amber-500/40 rounded-xl px-4 py-2 text-xs text-center flex items-center justify-center text-amber-300 font-semibold';
                        hint.textContent = zone === 'material'
                            ? `💡 Dica: "${item.name}" não é uma construção física fixa — trata-se de uma prática cultural viva (Imaterial)!`
                            : `💡 Dica: "${item.name}" possui suporte físico palpável (arquitetônico ou arqueológico), sendo Patrimônio Material!`;
                    }
                };

                window.answerArt2 = function(opt) {
                    const fb = container.querySelector('#art2Feedback');
                    [1, 2, 3].forEach(n => {
                        const b = container.querySelector(`#art2Opt${n}`);
                        if (b) {
                            b.className = n === opt
                                ? 'p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 text-left cursor-pointer'
                                : 'p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] opacity-60 text-left cursor-pointer';
                        }
                    });
                    if (fb) {
                        if (opt === 1) {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-emerald-400';
                            fb.textContent = '🎉 Perfeito! Dialogar com empatia, respeito e informação histórica combate o preconceito cultural nas redes digitais.';
                            if (window.gameProgress) window.gameProgress.completePhase('artes', '1em', 2);
                        } else {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-rose-400';
                            fb.textContent = '❌ Lembre-se da competência EM13CO25: o ambiente virtual exige respeito às diferenças culturais e argumentação fundamentada.';
                        }
                    }
                };

                renderArt2();
            }
        },

        // =========================================================================
        // FASE 3: ATELIÊ DE FOTOGRAFIA ARTESANAL E ARTE URBANA (ARTES HÍBRIDAS)
        // =========================================================================
        {
            phase: 3,
            title: 'Ateliê de Fotografia Artesanal e Arte Urbana',
            desc: 'Combine suporte físico, técnica híbrida (Cianotipia, Stencil ou Lambe-lambe) e mensagem poética em tempo real no muro-painel.',
            type: 'custom',
            render: function(containerId) {
                const container = (typeof containerId === 'string' ? document.getElementById(containerId) : containerId) || 
                                  document.getElementById('gamePlayground');
                if (!container) return;

                let support = 'brick'; 
                let tech = 'stencil';  
                let poem = 'Preservar os rios de Pernambuco';

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Arte • Fase 3 • EM13LGG201AR04PEa / EM13CO22</span>
                            <span class="text-xs font-mono text-amber-300">ATELIÊ DE ARTES HÍBRIDAS</span>
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div class="lg:col-span-5 bg-[#06101e] border border-slate-800 rounded-2xl p-4 flex flex-col gap-3 text-xs">
                                <div>
                                    <span class="font-bold text-cyan-300 block mb-1.5">Camada 1 — Suporte / Fundo:</span>
                                    <div class="grid grid-cols-2 gap-2">
                                        <button type="button" onclick="setArt3('support','brick')" id="a3SupBrick" class="p-2.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 font-bold text-white cursor-pointer">🧱 Muro de Tijolos</button>
                                        <button type="button" onclick="setArt3('support','cyano')" id="a3SupCyano" class="p-2.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer">🔵 Papel Cianotipia</button>
                                    </div>
                                </div>

                                <div>
                                    <span class="font-bold text-amber-300 block mb-1.5">Camada 2 — Técnica Visual:</span>
                                    <div class="grid grid-cols-3 gap-1.5">
                                        <button type="button" onclick="setArt3('tech','stencil')" id="a3TechStencil" class="p-2 rounded-xl border-2 border-amber-400 bg-amber-950/40 font-bold text-amber-200 cursor-pointer">Stencil</button>
                                        <button type="button" onclick="setArt3('tech','lambe')" id="a3TechLambe" class="p-2 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer">Lambe</button>
                                        <button type="button" onclick="setArt3('tech','pinhole')" id="a3TechPinhole" class="p-2 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer">Pinhole</button>
                                    </div>
                                </div>

                                <div>
                                    <span class="font-bold text-emerald-300 block mb-1.5">Camada 3 — Poética / Mensagem:</span>
                                    <div class="flex flex-col gap-1.5">
                                        <button type="button" onclick="setArt3('poem','Preservar os rios de Pernambuco')" class="p-2 rounded-xl border border-slate-700 bg-[#0b192e] hover:border-emerald-400 text-left cursor-pointer">🌊 "Preservar os rios de Pernambuco"</button>
                                        <button type="button" onclick="setArt3('poem','Arte é identidade e resistência')" class="p-2 rounded-xl border border-slate-700 bg-[#0b192e] hover:border-emerald-400 text-left cursor-pointer">✊ "Arte é identidade e resistência"</button>
                                        <button type="button" onclick="setArt3('poem','A cidade é tela viva do povo')" class="p-2 rounded-xl border border-slate-700 bg-[#0b192e] hover:border-emerald-400 text-left cursor-pointer">🏙️ "A cidade é tela viva do povo"</button>
                                    </div>
                                </div>
                            </div>

                            <div class="lg:col-span-7 bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 flex flex-col justify-between">
                                <div class="flex justify-between text-[11px] font-mono text-slate-400 pb-2">
                                    <span>PAINEL DE EXPOSIÇÃO EM TEMPO REAL</span>
                                    <span id="art3Label" class="text-cyan-300">Tijolos + Stencil</span>
                                </div>
                                <canvas id="art3Canvas" width="420" height="230" class="w-full rounded-xl"></canvas>
                            </div>
                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">O que diferencia processos artesanais e híbridos (como cianotipia, pinhole e stencil) de imagens digitais padronizadas por filtros prontos?</h3>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="answerArt3(1)" id="art3Opt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">A materialidade do suporte integra o sentido</span>
                                    <span class="text-[11px] text-slate-300">A textura do muro ou a reação química à luz criam obras únicas ligadas ao espaço e à autoria.</span>
                                </button>
                                <button type="button" onclick="answerArt3(2)" id="art3Opt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Não têm nenhuma intenção comunicativa</span>
                                    <span class="text-[11px] text-slate-300">São técnicas feitas ao acaso sem escolha de tema ou suporte.</span>
                                </button>
                                <button type="button" onclick="answerArt3(3)" id="art3Opt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">São idênticas em qualquer superfície</span>
                                    <span class="text-[11px] text-slate-300">O suporte onde a arte é aplicada não interfere no resultado visual.</span>
                                </button>
                            </div>
                            <div id="art3Feedback" class="min-h-[24px] text-center text-xs font-bold"></div>
                        </div>
                    </div>
                `;

                const cv = container.querySelector('#art3Canvas');
                if (!cv) return;
                const ctx = cv.getContext('2d');

                function drawArt3() {
                    ctx.clearRect(0, 0, cv.width, cv.height);
                    if (support === 'brick') {
                        ctx.fillStyle = '#5c2b21';
                        ctx.fillRect(0, 0, cv.width, cv.height);
                        ctx.strokeStyle = '#3b1812';
                        ctx.lineWidth = 2;
                        for (let y = 0; y < cv.height; y += 22) {
                            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cv.width, y); ctx.stroke();
                            const offset = (y / 22) % 2 === 0 ? 0 : 24;
                            for (let x = offset; x < cv.width; x += 48) {
                                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 22); ctx.stroke();
                            }
                        }
                    } else {
                        const grad = ctx.createLinearGradient(0, 0, cv.width, cv.height);
                        grad.addColorStop(0, '#0a2e5c');
                        grad.addColorStop(1, '#1d4ed8');
                        ctx.fillStyle = grad;
                        ctx.fillRect(0, 0, cv.width, cv.height);
                        ctx.strokeStyle = 'rgba(224,242,254,0.35)';
                        ctx.lineWidth = 6;
                        ctx.strokeRect(10, 10, cv.width - 20, cv.height - 20);
                    }

                    if (tech === 'lambe') {
                        ctx.save();
                        ctx.translate(210, 110);
                        ctx.rotate(-0.04);
                        ctx.fillStyle = '#fef3c7';
                        ctx.fillRect(-155, -75, 310, 150);
                        ctx.restore();
                    }

                    ctx.save();
                    ctx.translate(210, 95);
                    if (tech === 'stencil') {
                        ctx.fillStyle = support === 'brick' ? '#fbbf24' : '#e0f2fe';
                        ctx.beginPath(); ctx.arc(0, -18, 28, 0, Math.PI * 2); ctx.fill();
                        ctx.fillStyle = '#06101e';
                        ctx.fillRect(-35, -14, 70, 5);
                        ctx.fillRect(-35, -3, 70, 5);
                    } else if (tech === 'pinhole') {
                        ctx.strokeStyle = '#ffffff';
                        ctx.lineWidth = 3;
                        ctx.beginPath(); ctx.arc(0, -10, 38, 0, Math.PI * 2); ctx.stroke();
                        ctx.fillStyle = 'rgba(255,255,255,0.25)';
                        ctx.fill();
                    } else {
                        ctx.fillStyle = '#0f172a';
                        ctx.beginPath(); ctx.arc(0, -18, 24, 0, Math.PI * 2); ctx.fill();
                    }
                    ctx.restore();

                    ctx.save();
                    ctx.fillStyle = tech === 'lambe' ? '#0f172a' : '#ffffff';
                    ctx.font = 'bold 15px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(poem.toUpperCase(), 210, 162);
                    ctx.restore();

                    const lbl = container.querySelector('#art3Label');
                    if (lbl) lbl.textContent = `${support === 'brick' ? 'Muro' : 'Cianotipia'} + ${tech.toUpperCase()}`;
                }

                window.setArt3 = function(key, val) {
                    if (key === 'support') {
                        support = val;
                        const b1 = container.querySelector('#a3SupBrick');
                        const b2 = container.querySelector('#a3SupCyano');
                        if (b1) b1.className = val === 'brick' ? 'p-2.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 font-bold text-white cursor-pointer' : 'p-2.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer';
                        if (b2) b2.className = val === 'cyano' ? 'p-2.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 font-bold text-white cursor-pointer' : 'p-2.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer';
                    }
                    if (key === 'tech') {
                        tech = val;
                        ['stencil', 'lambe', 'pinhole'].forEach(t => {
                            const b = container.querySelector('#a3Tech' + t.charAt(0).toUpperCase() + t.slice(1));
                            if (b) b.className = val === t ? 'p-2 rounded-xl border-2 border-amber-400 bg-amber-950/40 font-bold text-amber-200 cursor-pointer' : 'p-2 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer';
                        });
                    }
                    if (key === 'poem') poem = val;
                    drawArt3();
                };

                window.answerArt3 = function(opt) {
                    const fb = container.querySelector('#art3Feedback');
                    [1, 2, 3].forEach(n => {
                        const b = container.querySelector(`#art3Opt${n}`);
                        if (b) b.className = n === opt ? 'p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 text-left cursor-pointer' : 'p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] opacity-60 text-left cursor-pointer';
                    });
                    if (fb) {
                        if (opt === 1) {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-emerald-400';
                            fb.textContent = '🎉 Muito bem! Nas artes híbridas e artesanais, o suporte (muro, papel fotossensível) e a técnica manual constroem o sentido poético da obra.';
                            if (window.gameProgress) window.gameProgress.completePhase('artes', '1em', 3);
                        } else {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-rose-400';
                            fb.textContent = '❌ Observe no painel como mudar de Muro para Cianotipia transforma toda a leitura visual e estética da obra.';
                        }
                    }
                };

                drawArt3();
            }
        },

        // =========================================================================
        // FASE 4: ESTÚDIO DE PAISAGENS SONORAS E PERCUSSÃO CORPORAL
        // =========================================================================
        {
            phase: 4,
            title: 'Estúdio de Paisagens Sonoras e Percussão Corporal',
            desc: 'Dispare 4 canais sonoros sintetizados via AudioContext (Sino/Chuva, Alfaia grave, Pífano agudo e Palma corporal) e visualize as ondas.',
            type: 'custom',
            render: function(containerId) {
                const container = (typeof containerId === 'string' ? document.getElementById(containerId) : containerId) || 
                                  document.getElementById('gamePlayground');
                if (!container) return;

                if (window._art4Raf) cancelAnimationFrame(window._art4Raf);

                let audioCtx = null;
                let waveFreq = 2;
                let waveAmp = 24;
                let waveColor = '#22d3ee';
                let waveLabel = 'Clique em um canal para ouvir e ver a onda sonora';
                let tempo = 'normal';

                function playSynth(type) {
                    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                    if (audioCtx.state === 'suspended') audioCtx.resume();
                    const now = audioCtx.currentTime;
                    const durScale = tempo === 'fast' ? 0.65 : 1.0;

                    const osc = audioCtx.createOscillator();
                    const gain = audioCtx.createGain();
                    osc.connect(gain);
                    gain.connect(audioCtx.destination);

                    if (type === 'sino') {
                        osc.type = 'sine';
                        osc.frequency.setValueAtTime(1046, now);
                        osc.frequency.exponentialRampToValueAtTime(523, now + 0.4 * durScale);
                        gain.gain.setValueAtTime(0.25, now);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45 * durScale);
                        osc.start(now); osc.stop(now + 0.45 * durScale);
                        waveFreq = 6; waveAmp = 26; waveColor = '#38bdf8';
                        waveLabel = 'Canal 1: Som Cotidiano (Sino de feira — timbre metálico)';
                    } else if (type === 'alfaia') {
                        osc.type = 'triangle';
                        osc.frequency.setValueAtTime(110, now);
                        osc.frequency.exponentialRampToValueAtTime(48, now + 0.35 * durScale);
                        gain.gain.setValueAtTime(0.45, now);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38 * durScale);
                        osc.start(now); osc.stop(now + 0.38 * durScale);
                        waveFreq = 1.6; waveAmp = 42; waveColor = '#fbbf24';
                        waveLabel = 'Canal 2: Alfaia de Maracatu (Frequência GRAVE / Alta intensidade)';
                    } else if (type === 'pifano') {
                        osc.type = 'sine';
                        osc.frequency.setValueAtTime(880, now);
                        osc.frequency.setValueAtTime(987, now + 0.15 * durScale);
                        gain.gain.setValueAtTime(0.22, now);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35 * durScale);
                        osc.start(now); osc.stop(now + 0.35 * durScale);
                        waveFreq = 9; waveAmp = 24; waveColor = '#c084fc';
                        waveLabel = 'Canal 3: Pífano (Frequência AGUDA / Timbre de sopro)';
                    } else if (type === 'palma') {
                        osc.type = 'square';
                        osc.frequency.setValueAtTime(320, now);
                        osc.frequency.exponentialRampToValueAtTime(90, now + 0.12 * durScale);
                        gain.gain.setValueAtTime(0.25, now);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14 * durScale);
                        osc.start(now); osc.stop(now + 0.14 * durScale);
                        waveFreq = 4.5; waveAmp = 34; waveColor = '#34d399';
                        waveLabel = 'Canal 4: Percussão Corporal (Estalo e palma em contratempo)';
                    }
                    const wl = container.querySelector('#art4WaveLabel');
                    if (wl) wl.textContent = waveLabel;
                }

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Arte (Música) • Fase 4 • EM13LGG201AR04PEa</span>
                            <div class="flex items-center gap-1.5 text-xs">
                                <span class="text-slate-400 font-bold">Andamento:</span>
                                <button type="button" onclick="setArt4Tempo('normal')" id="a4TmpNorm" class="px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400 text-cyan-200 font-bold cursor-pointer">Moderado</button>
                                <button type="button" onclick="setArt4Tempo('fast')" id="a4TmpFast" class="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 font-bold cursor-pointer">Acelerado</button>
                            </div>
                        </div>

                        <div class="bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-4 flex flex-col gap-3">
                            <div id="art4WaveLabel" class="text-center text-xs font-bold text-cyan-300">Clique em um dos 4 canais sonoros abaixo para ouvir e observar a onda</div>
                            <canvas id="art4Canvas" width="640" height="110" class="w-full rounded-xl bg-[#040b16]"></canvas>

                            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                                <button type="button" onclick="triggerArt4('sino')" class="p-3.5 rounded-xl bg-sky-950/50 hover:bg-sky-900/60 border-2 border-sky-400 text-left cursor-pointer transition-all active:scale-95">
                                    <span class="text-xs font-extrabold text-sky-300 block">🔔 Canal 1</span>
                                    <span class="text-[11px] text-slate-200">Sino / Som Cotidiano</span>
                                </button>
                                <button type="button" onclick="triggerArt4('alfaia')" class="p-3.5 rounded-xl bg-amber-950/50 hover:bg-amber-900/60 border-2 border-amber-400 text-left cursor-pointer transition-all active:scale-95">
                                    <span class="text-xs font-extrabold text-amber-300 block">🥁 Canal 2</span>
                                    <span class="text-[11px] text-slate-200">Alfaia (Grave / Pulso)</span>
                                </button>
                                <button type="button" onclick="triggerArt4('pifano')" class="p-3.5 rounded-xl bg-purple-950/50 hover:bg-purple-900/60 border-2 border-purple-400 text-left cursor-pointer transition-all active:scale-95">
                                    <span class="text-xs font-extrabold text-purple-300 block">🪈 Canal 3</span>
                                    <span class="text-[11px] text-slate-200">Pífano (Agudo / Melodia)</span>
                                </button>
                                <button type="button" onclick="triggerArt4('palma')" class="p-3.5 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/60 border-2 border-emerald-400 text-left cursor-pointer transition-all active:scale-95">
                                    <span class="text-xs font-extrabold text-emerald-300 block">👏 Canal 4</span>
                                    <span class="text-[11px] text-slate-200">Percussão Corporal</span>
                                </button>
                            </div>
                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">Quais parâmetros do som diferenciam a voz aguda do pífano da batida grave da alfaia, e o que caracteriza uma paisagem sonora?</h3>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="answerArt4(1)" id="art4Opt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Altura e Timbre + Sons do ambiente</span>
                                    <span class="text-[11px] text-slate-300">Altura (grave/agudo) e Timbre (identidade sonora) diferenciam os instrumentos; paisagem sonora reúne os sons de um lugar.</span>
                                </button>
                                <button type="button" onclick="answerArt4(2)" id="art4Opt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Apenas o volume máximo</span>
                                    <span class="text-[11px] text-slate-300">Pífano e alfaia têm exatamente a mesma frequência sonora.</span>
                                </button>
                                <button type="button" onclick="answerArt4(3)" id="art4Opt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Paisagem sonora é somente silêncio</span>
                                    <span class="text-[11px] text-slate-300">Sons do cotidiano não podem ser usados como material musical.</span>
                                </button>
                            </div>
                            <div id="art4Feedback" class="min-h-[24px] text-center text-xs font-bold"></div>
                        </div>
                    </div>
                `;

                window.triggerArt4 = playSynth;
                window.setArt4Tempo = function(t) {
                    tempo = t;
                    const tn = container.querySelector('#a4TmpNorm');
                    const tf = container.querySelector('#a4TmpFast');
                    if (tn) tn.className = t === 'normal' ? 'px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400 text-cyan-200 font-bold cursor-pointer' : 'px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 font-bold cursor-pointer';
                    if (tf) tf.className = t === 'fast' ? 'px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400 text-cyan-200 font-bold cursor-pointer' : 'px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 font-bold cursor-pointer';
                };

                window.answerArt4 = function(opt) {
                    const fb = container.querySelector('#art4Feedback');
                    [1, 2, 3].forEach(n => {
                        const b = container.querySelector(`#art4Opt${n}`);
                        if (b) b.className = n === opt ? 'p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 text-left cursor-pointer' : 'p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] opacity-60 text-left cursor-pointer';
                    });
                    if (fb) {
                        if (opt === 1) {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-emerald-400';
                            fb.textContent = '🎉 Exato! Altura (grave × agudo) e Timbre distinguem a alfaia do pífano, enquanto a paisagem sonora integra sons cotidianos à criação musical.';
                            if (window.gameProgress) window.gameProgress.completePhase('artes', '1em', 4);
                        } else {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-rose-400';
                            fb.textContent = '❌ Teste os Canais 2 e 3: note como a onda da alfaia é larga (grave) e a do pífano é rápida e estreita (aguda).';
                        }
                    }
                };

                const cv = container.querySelector('#art4Canvas');
                if (!cv) return;
                const ctx = cv.getContext('2d');
                let phase = 0;
                function drawWave() {
                    if (!cv.isConnected) return;
                    phase += tempo === 'fast' ? 0.16 : 0.08;
                    waveAmp = Math.max(6, waveAmp * 0.985);
                    ctx.clearRect(0, 0, cv.width, cv.height);
                    ctx.strokeStyle = waveColor;
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    for (let x = 0; x < cv.width; x += 4) {
                        const y = 55 + Math.sin((x / 35) * waveFreq + phase) * waveAmp;
                        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                    }
                    ctx.stroke();
                    window._art4Raf = requestAnimationFrame(drawWave);
                }
                window._art4Raf = requestAnimationFrame(drawWave);
            }
        },

        // =========================================================================
        // FASE 5: RADAR MULTICULTURAL — DO MOVIMENTO ARMORIAL AO MANGUEBEAT
        // =========================================================================
        {
            phase: 5,
            title: 'Radar Multicultural: Do Armorial ao Manguebeat',
            desc: 'Conecte os 4 movimentos culturais pernambucanos às suas características estéticas e analise o multiculturalismo crítico.',
            type: 'custom',
            render: function(containerId) {
                const container = (typeof containerId === 'string' ? document.getElementById(containerId) : containerId) || 
                                  document.getElementById('gamePlayground');
                if (!container) return;

                const movements = [
                    { id: 'armorial', title: 'Movimento Armorial (Ariano Suassuna)', desc: 'Une a cultura popular nordestina (cordel, rabeca, xilogravura) à música de câmara e arte erudita.' },
                    { id: 'mangue', title: 'Manguebeat (Chico Science & Nação Zumbi)', desc: 'Funde ritmos tradicionais (maracatu, coco) com rock, hip-hop e crítica social urbana ("antena na lama").' },
                    { id: 'ceramica', title: 'Cerâmica Figurativa do Alto do Moura', desc: 'Mestre Vitalino e Mulheres do Barro retratam o cotidiano, profissões e festas populares na argila.' },
                    { id: 'urbano', title: 'Brega-Funk e Grafite Recifense', desc: 'Expressões urbanas periféricas contemporâneas de dança, música eletrônica e ocupação visual.' }
                ];

                let selLeft = null;
                let matched = {};

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Arte • Fase 5 • EM13LGG602AR15PE / EM13CO19</span>
                            <span id="art5Count" class="text-xs font-mono font-bold text-emerald-300">Conexões: 0 / 4</span>
                        </div>

                        <div id="art5Status" class="bg-[#06101e] border border-cyan-900/50 rounded-xl p-3 text-xs text-center text-cyan-200">
                            Toque em um <strong>Movimento Cultural</strong> à esquerda e depois na sua <strong>Característica Estética</strong> à direita.
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div class="flex flex-col gap-2" id="art5LeftCol"></div>
                            <div class="flex flex-col gap-2" id="art5RightCol"></div>
                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">De que modo o multiculturalismo crítico em Pernambuco supera a divisão entre "alta cultura" e "cultura popular"?</h3>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="answerArt5(1)" id="art5Opt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Valoriza matrizes indígenas, africanas e europeias</span>
                                    <span class="text-[11px] text-slate-300">Reconhece a potência estética e intelectual das tradições populares em diálogo igualitário.</span>
                                </button>
                                <button type="button" onclick="answerArt5(2)" id="art5Opt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Substitui tradições por cópias estrangeiras</span>
                                    <span class="text-[11px] text-slate-300">Abandona o maracatu e o cordel para imitar padrões externos.</span>
                                </button>
                                <button type="button" onclick="answerArt5(3)" id="art5Opt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Impede qualquer mistura entre estilos</span>
                                    <span class="text-[11px] text-slate-300">Proíbe que ritmos tradicionais dialoguem com tecnologias atuais.</span>
                                </button>
                            </div>
                            <div id="art5Feedback" class="min-h-[24px] text-center text-xs font-bold"></div>
                        </div>
                    </div>
                `;

                const rightOrder = [movements[2], movements[0], movements[3], movements[1]];

                function renderArt5() {
                    const lCol = container.querySelector('#art5LeftCol');
                    const rCol = container.querySelector('#art5RightCol');
                    if (!lCol || !rCol) return;
                    lCol.innerHTML = '';
                    rCol.innerHTML = '';

                    movements.forEach(m => {
                        const b = document.createElement('button');
                        b.type = 'button';
                        b.className = matched[m.id]
                            ? 'p-3.5 rounded-xl border-2 border-emerald-400 bg-emerald-950/40 text-left text-xs font-bold text-emerald-200'
                            : selLeft === m.id
                                ? 'p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/60 text-left text-xs font-bold text-white cursor-pointer glow-accent'
                                : 'p-3.5 rounded-xl border border-slate-700 bg-[#06101e] hover:border-cyan-400 text-left text-xs font-bold text-slate-200 cursor-pointer';
                        b.textContent = (matched[m.id] ? '✓ ' : '') + m.title;
                        b.onclick = () => {
                            if (matched[m.id]) return;
                            selLeft = m.id;
                            const st = container.querySelector('#art5Status');
                            if (st) st.textContent = `Selecionado: ${m.title}. Agora clique na característica correspondente à direita.`;
                            renderArt5();
                        };
                        lCol.appendChild(b);
                    });

                    rightOrder.forEach(m => {
                        const b = document.createElement('button');
                        b.type = 'button';
                        b.className = matched[m.id]
                            ? 'p-3.5 rounded-xl border-2 border-emerald-400 bg-emerald-950/40 text-left text-xs text-emerald-200'
                            : 'p-3.5 rounded-xl border border-slate-700 bg-[#06101e] hover:border-amber-400 text-left text-xs text-slate-300 cursor-pointer';
                        b.textContent = m.desc;
                        b.onclick = () => {
                            if (matched[m.id] || !selLeft) return;
                            const st = container.querySelector('#art5Status');
                            const cnt = container.querySelector('#art5Count');
                            if (selLeft === m.id) {
                                matched[m.id] = true;
                                selLeft = null;
                                if (st) st.textContent = '🎉 Conexão correta! Hibridismo estético identificado.';
                                if (cnt) cnt.textContent = `Conexões: ${Object.keys(matched).length} / 4`;
                                renderArt5();
                            } else {
                                if (st) st.textContent = '💡 Ainda não é essa característica. Leia os elementos artísticos citados e tente novamente.';
                            }
                        };
                        rCol.appendChild(b);
                    });
                }

                window.answerArt5 = function(opt) {
                    const fb = container.querySelector('#art5Feedback');
                    [1, 2, 3].forEach(n => {
                        const b = container.querySelector(`#art5Opt${n}`);
                        if (b) b.className = n === opt ? 'p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 text-left cursor-pointer' : 'p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] opacity-60 text-left cursor-pointer';
                    });
                    if (fb) {
                        if (opt === 1) {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-emerald-400';
                            fb.textContent = '🎉 Perfeito! Do Armorial ao Manguebeat, a arte pernambucana mostra que saberes populares e contemporâneos têm igual legitimidade estética.';
                            if (window.gameProgress) window.gameProgress.completePhase('artes', '1em', 5);
                        } else {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-rose-400';
                            fb.textContent = '❌ O multiculturalismo crítico promove diálogo horizontal entre matrizes indígenas, africanas e europeias sem inferiorizar a cultura popular.';
                        }
                    }
                };

                renderArt5();
            }
        },

        // =========================================================================
        // FASE 6: PALCO DE MAMULENGOS E TEATRO DE FORMAS ANIMADAS
        // =========================================================================
        {
            phase: 6,
            title: 'Palco de Mamulengos e Teatro de Formas Animadas',
            desc: 'Dirija uma microcena na empanada: ordene Prólogo, Conflito e Epílogo, alterne entre luz frontal e Teatro de Sombras e ajuste o gesto cênico.',
            type: 'custom',
            render: function(containerId) {
                const container = (typeof containerId === 'string' ? document.getElementById(containerId) : containerId) || 
                                  document.getElementById('gamePlayground');
                if (!container) return;

                let lightMode = 'front'; 
                let lampDist = 60;
                let gesture = 'saudacao';
                let actIndex = 0;
                const acts = [
                    '1. Prólogo: Mestre Benedito abre a empanada e saúda a plateia na praça.',
                    '2. Conflito Central: Disputa cômica entre Benedito e o Capitão João Redondo.',
                    '3. Epílogo: Desfecho festivo, cantoria de despedida e fechamento da cortina.'
                ];

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Arte (Teatro) • Fase 6 • EM13LGG603AR16PE</span>
                            <span class="text-xs font-mono text-amber-300">TEATRO DE FORMAS ANIMADAS</span>
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div class="lg:col-span-7 bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 flex flex-col gap-2">
                                <div class="text-center text-xs font-bold text-amber-300" id="art6ActBanner">${acts[0]}</div>
                                <canvas id="art6Canvas" width="420" height="210" class="w-full rounded-xl bg-[#040b16]"></canvas>
                            </div>

                            <div class="lg:col-span-5 bg-[#06101e] border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3 text-xs">
                                <div>
                                    <span class="font-bold text-cyan-300 block mb-1">Etapa 1 — Estrutura Dramática:</span>
                                    <div class="grid grid-cols-3 gap-1.5">
                                        <button type="button" onclick="setArt6Act(0)" class="p-2 rounded-lg bg-cyan-950/60 border border-cyan-400 font-bold text-cyan-200 cursor-pointer">Prólogo</button>
                                        <button type="button" onclick="setArt6Act(1)" class="p-2 rounded-lg bg-slate-800 border border-slate-700 font-bold text-slate-200 cursor-pointer">Conflito</button>
                                        <button type="button" onclick="setArt6Act(2)" class="p-2 rounded-lg bg-slate-800 border border-slate-700 font-bold text-slate-200 cursor-pointer">Epílogo</button>
                                    </div>
                                </div>

                                <div>
                                    <span class="font-bold text-amber-300 block mb-1">Etapa 2 — Iluminação Cênica:</span>
                                    <div class="grid grid-cols-2 gap-1.5 mb-2">
                                        <button type="button" onclick="setArt6Light('front')" class="p-2 rounded-lg bg-amber-950/50 border border-amber-400 font-bold text-amber-200 cursor-pointer">💡 Mamulengo</button>
                                        <button type="button" onclick="setArt6Light('shadow')" class="p-2 rounded-lg bg-slate-800 border border-slate-700 font-bold text-slate-200 cursor-pointer">🌑 Sombras</button>
                                    </div>
                                    <label class="text-[11px] text-slate-400 flex justify-between">
                                        <span>Distância da lanterna (escala da sombra):</span>
                                        <span id="art6LampVal" class="font-mono text-cyan-300">60%</span>
                                    </label>
                                    <input type="range" min="30" max="100" value="60" oninput="setArt6Lamp(this.value)" class="w-full accent-amber-400 cursor-pointer">
                                </div>

                                <div>
                                    <span class="font-bold text-emerald-300 block mb-1">Etapa 3 — Gesto Extracotidiano:</span>
                                    <div class="grid grid-cols-2 gap-1.5">
                                        <button type="button" onclick="setArt6Gest('saudacao')" class="p-2 rounded-lg bg-slate-800 border border-slate-600 font-bold cursor-pointer">🙌 Saudação Ampla</button>
                                        <button type="button" onclick="setArt6Gest('espanto')" class="p-2 rounded-lg bg-slate-800 border border-slate-600 font-bold cursor-pointer">😲 Espanto Cômico</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">Qual é a função do Prólogo e do Epílogo no texto dramático e por que o Teatro de Mamulengos é patrimônio vivo de Pernambuco?</h3>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="answerArt6(1)" id="art6Opt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Apresentar, encerrar e manter a memória oral</span>
                                    <span class="text-[11px] text-slate-300">O prólogo situa o público e o epílogo conclui a cena; o mamulengo preserva o improviso e o humor crítico popular.</span>
                                </button>
                                <button type="button" onclick="answerArt6(2)" id="art6Opt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Substituir totalmente os personagens</span>
                                    <span class="text-[11px] text-slate-300">O texto dramático não precisa de conflito nem de relação com o público.</span>
                                </button>
                                <button type="button" onclick="answerArt6(3)" id="art6Opt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Impedir a participação da plateia</span>
                                    <span class="text-[11px] text-slate-300">O mamulengo é encenado sem diálogo com os espectadores.</span>
                                </button>
                            </div>
                            <div id="art6Feedback" class="min-h-[24px] text-center text-xs font-bold"></div>
                        </div>
                    </div>
                `;

                const cv = container.querySelector('#art6Canvas');
                if (!cv) return;
                const ctx = cv.getContext('2d');

                function drawArt6() {
                    ctx.clearRect(0, 0, cv.width, cv.height);
                    const scale = lightMode === 'shadow' ? (1.65 - lampDist / 130) : 1.0;

                    if (lightMode === 'shadow') {
                        const grad = ctx.createRadialGradient(210, 105, 15, 210, 105, 190);
                        grad.addColorStop(0, '#fef08a');
                        grad.addColorStop(1, '#92400e');
                        ctx.fillStyle = grad;
                        ctx.fillRect(25, 15, 370, 165);
                    } else {
                        ctx.fillStyle = '#1e1b4b';
                        ctx.fillRect(25, 15, 370, 165);
                    }

                    ctx.fillStyle = '#b91c1c';
                    ctx.fillRect(25, 165, 370, 35);

                    ctx.save();
                    ctx.translate(210, 165);
                    ctx.scale(scale, scale);
                    const isShadow = lightMode === 'shadow';

                    ctx.fillStyle = isShadow ? '#090d16' : '#0284c7';
                    ctx.beginPath();
                    ctx.moveTo(-26, 0); ctx.lineTo(-18, -58); ctx.lineTo(18, -58); ctx.lineTo(26, 0);
                    ctx.closePath(); ctx.fill();

                    ctx.strokeStyle = isShadow ? '#090d16' : '#fde68a';
                    ctx.lineWidth = 7;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    if (gesture === 'saudacao') {
                        ctx.moveTo(-18, -48); ctx.lineTo(-46, -78);
                        ctx.moveTo(18, -48); ctx.lineTo(46, -78);
                    } else {
                        ctx.moveTo(-18, -48); ctx.lineTo(-42, -32);
                        ctx.moveTo(18, -48); ctx.lineTo(42, -32);
                    }
                    ctx.stroke();

                    ctx.fillStyle = isShadow ? '#090d16' : '#f59e0b';
                    ctx.beginPath(); ctx.arc(0, -74, 16, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = isShadow ? '#090d16' : '#78350f';
                    ctx.fillRect(-22, -90, 44, 6);
                    ctx.fillRect(-12, -104, 24, 14);
                    ctx.restore();
                }

                window.setArt6Act = function(i) {
                    actIndex = i;
                    const ab = container.querySelector('#art6ActBanner');
                    if (ab) ab.textContent = acts[i];
                };
                window.setArt6Light = function(m) { lightMode = m; drawArt6(); };
                window.setArt6Lamp = function(v) {
                    lampDist = Number(v);
                    const lv = container.querySelector('#art6LampVal');
                    if (lv) lv.textContent = `${v}%`;
                    drawArt6();
                };
                window.setArt6Gest = function(g) { gesture = g; drawArt6(); };

                window.answerArt6 = function(opt) {
                    const fb = container.querySelector('#art6Feedback');
                    [1, 2, 3].forEach(n => {
                        const b = container.querySelector(`#art6Opt${n}`);
                        if (b) b.className = n === opt ? 'p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 text-left cursor-pointer' : 'p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] opacity-60 text-left cursor-pointer';
                    });
                    if (fb) {
                        if (opt === 1) {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-emerald-400';
                            fb.textContent = '🎉 Excelente! O prólogo abre o pacto cênico, o epílogo encerra a narrativa e o Teatro de Mamulengos mantém viva a dramaturgia popular pernambucana.';
                            if (window.gameProgress) window.gameProgress.completePhase('artes', '1em', 6);
                        } else {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-rose-400';
                            fb.textContent = '❌ No Teatro de Mamulengos, a interação direta com a plateia desde o prólogo até o epílogo é parte essencial da cena.';
                        }
                    }
                };

                drawArt6();
            }
        },

        // =========================================================================
        // FASE 7: LABORATÓRIO COREOGRÁFICO E FATORES DO MOVIMENTO
        // =========================================================================
        {
            phase: 7,
            title: 'Laboratório Coreográfico e Fatores do Movimento',
            desc: 'Programe Tempo, Nível Espacial e Intenção Expressiva para animar o dançarino articulado entre o Frevo e a Dança Contemporânea.',
            type: 'custom',
            render: function(containerId) {
                const container = (typeof containerId === 'string' ? document.getElementById(containerId) : containerId) || 
                                  document.getElementById('gamePlayground');
                if (!container) return;

                if (window._art7Raf) cancelAnimationFrame(window._art7Raf);

                let tempo = 'fast';   
                let level = 'high';   
                let intent = 'Alegria e celebração do Carnaval';
                let tAnim = 0;

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Arte (Dança) • Fase 7 • EM13LGG603AR16PE</span>
                            <span id="art7IntentBadge" class="text-xs font-bold text-amber-300">Intenção: Alegria e celebração</span>
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div class="lg:col-span-6 bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3 flex flex-col items-center">
                                <canvas id="art7Canvas" width="340" height="210" class="w-full rounded-xl bg-[#040b16]"></canvas>
                            </div>

                            <div class="lg:col-span-6 bg-[#06101e] border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3 text-xs">
                                <div>
                                    <span class="font-bold text-cyan-300 block mb-1">1. Fator Tempo (Laban / Frevo):</span>
                                    <div class="grid grid-cols-2 gap-2">
                                        <button type="button" onclick="setArt7('tempo','fast')" id="a7TmpFast" class="p-2.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 font-bold text-white cursor-pointer">⚡ Rápido / Cortado (Frevo)</button>
                                        <button type="button" onclick="setArt7('tempo','slow')" id="a7TmpSlow" class="p-2.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer">🌊 Lento / Sustentado</button>
                                    </div>
                                </div>

                                <div>
                                    <span class="font-bold text-amber-300 block mb-1">2. Nível Espacial:</span>
                                    <div class="grid grid-cols-2 gap-2">
                                        <button type="button" onclick="setArt7('level','high')" id="a7LvlHigh" class="p-2.5 rounded-xl border-2 border-amber-400 bg-amber-950/40 font-bold text-amber-200 cursor-pointer">☂️ Nível Alto (Salto)</button>
                                        <button type="button" onclick="setArt7('level','low')" id="a7LvlLow" class="p-2.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer">👟 Nível Baixo (Agachado)</button>
                                    </div>
                                </div>

                                <div>
                                    <span class="font-bold text-emerald-300 block mb-1">3. Intenção Expressiva:</span>
                                    <div class="grid grid-cols-2 gap-2">
                                        <button type="button" onclick="setArt7('intent','Alegria e celebração')" class="p-2 rounded-xl border border-slate-700 bg-[#0b192e] hover:border-emerald-400 font-bold cursor-pointer">🎉 Celebração</button>
                                        <button type="button" onclick="setArt7('intent','Resistência e identidade')" class="p-2 rounded-xl border border-slate-700 bg-[#0b192e] hover:border-emerald-400 font-bold cursor-pointer">✊ Resistência</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">Por que a dança vai muito além da repetição mecânica de passos decorados?</h3>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="answerArt7(1)" id="art7Opt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Articula corporeidade, afeto e história</span>
                                    <span class="text-[11px] text-slate-300">O gesto carrega memória cultural, intenção expressiva e consciência do corpo no espaço.</span>
                                </button>
                                <button type="button" onclick="answerArt7(2)" id="art7Opt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Serve apenas como exercício físico isolado</span>
                                    <span class="text-[11px] text-slate-300">Os fatores de tempo e espaço não comunicam emoções nem contexto social.</span>
                                </button>
                                <button type="button" onclick="answerArt7(3)" id="art7Opt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Exige que todos os corpos façam tudo igual</span>
                                    <span class="text-[11px] text-slate-300">A expressão individual não faz parte da criação coreográfica.</span>
                                </button>
                            </div>
                            <div id="art7Feedback" class="min-h-[24px] text-center text-xs font-bold"></div>
                        </div>
                    </div>
                `;

                window.setArt7 = function(k, v) {
                    if (k === 'tempo') {
                        tempo = v;
                        const t1 = container.querySelector('#a7TmpFast');
                        const t2 = container.querySelector('#a7TmpSlow');
                        if (t1) t1.className = v === 'fast' ? 'p-2.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 font-bold text-white cursor-pointer' : 'p-2.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer';
                        if (t2) t2.className = v === 'slow' ? 'p-2.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 font-bold text-white cursor-pointer' : 'p-2.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer';
                    }
                    if (k === 'level') {
                        level = v;
                        const l1 = container.querySelector('#a7LvlHigh');
                        const l2 = container.querySelector('#a7LvlLow');
                        if (l1) l1.className = v === 'high' ? 'p-2.5 rounded-xl border-2 border-amber-400 bg-amber-950/40 font-bold text-amber-200 cursor-pointer' : 'p-2.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer';
                        if (l2) l2.className = v === 'low' ? 'p-2.5 rounded-xl border-2 border-amber-400 bg-amber-950/40 font-bold text-amber-200 cursor-pointer' : 'p-2.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] font-bold text-slate-300 cursor-pointer';
                    }
                    if (k === 'intent') {
                        intent = v;
                        const ib = container.querySelector('#art7IntentBadge');
                        if (ib) ib.textContent = `Intenção: ${v}`;
                    }
                };

                window.answerArt7 = function(opt) {
                    const fb = container.querySelector('#art7Feedback');
                    [1, 2, 3].forEach(n => {
                        const b = container.querySelector(`#art7Opt${n}`);
                        if (b) b.className = n === opt ? 'p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 text-left cursor-pointer' : 'p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] opacity-60 text-left cursor-pointer';
                    });
                    if (fb) {
                        if (opt === 1) {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-emerald-400';
                            fb.textContent = '🎉 Perfeito! A dança integra consciência corporal, fatores do movimento (tempo, espaço, peso, fluência) e história cultural.';
                            if (window.gameProgress) window.gameProgress.completePhase('artes', '1em', 7);
                        } else {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-rose-400';
                            fb.textContent = '❌ Lembre-se: dançar envolve expressividade, afeto e identidade cultural, não apenas repetição mecânica.';
                        }
                    }
                };

                const cv = container.querySelector('#art7Canvas');
                if (!cv) return;
                const ctx = cv.getContext('2d');
                function drawDancer() {
                    if (!cv.isConnected) return;
                    tAnim += tempo === 'fast' ? 0.14 : 0.04;
                    ctx.clearRect(0, 0, cv.width, cv.height);
                    ctx.fillStyle = '#0f233f';
                    ctx.fillRect(0, 178, cv.width, 32);

                    const jump = level === 'high' ? Math.abs(Math.sin(tAnim)) * 28 : -24;
                    const hipY = 122 - jump;
                    const legSwing = Math.sin(tAnim) * (tempo === 'fast' ? 24 : 12);

                    ctx.save();
                    ctx.translate(170, hipY);

                    ctx.strokeStyle = '#38bdf8';
                    ctx.lineWidth = 6;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    ctx.moveTo(0, 0); ctx.lineTo(-14 - legSwing, 26); ctx.lineTo(-10, 54 + jump * 0.5);
                    ctx.moveTo(0, 0); ctx.lineTo(14 + legSwing, 26); ctx.lineTo(12, 54 + jump * 0.5);
                    ctx.stroke();

                    ctx.strokeStyle = '#f8fafc';
                    ctx.lineWidth = 7;
                    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -36); ctx.stroke();

                    ctx.strokeStyle = '#fbbf24';
                    ctx.lineWidth = 5;
                    ctx.beginPath();
                    ctx.moveTo(0, -30); ctx.lineTo(-26, -46 + Math.cos(tAnim) * 10);
                    ctx.moveTo(0, -30); ctx.lineTo(24, -52);
                    ctx.stroke();

                    ctx.fillStyle = '#ef4444';
                    ctx.beginPath(); ctx.arc(24, -64, 18, Math.PI, 0); ctx.fill();
                    ctx.fillStyle = '#22c55e';
                    ctx.beginPath(); ctx.arc(24, -64, 11, Math.PI, 0); ctx.fill();

                    ctx.fillStyle = '#fde68a';
                    ctx.beginPath(); ctx.arc(0, -48, 10, 0, Math.PI * 2); ctx.fill();
                    ctx.restore();

                    window._art7Raf = requestAnimationFrame(drawDancer);
                }
                window._art7Raf = requestAnimationFrame(drawDancer);
            }
        },

        // =========================================================================
        // FASE 8: ESTÚDIO DE RELEITURA, CITAÇÃO E APROPRIAÇÃO ARTÍSTICA
        // =========================================================================
        {
            phase: 8,
            title: 'Estúdio de Releitura, Citação e Apropriação Artística',
            desc: 'Compare a obra regional de referência com sua releitura em Pop Art, Surrealismo ou Expressionismo e diferencie autoria crítica de cópia.',
            type: 'custom',
            render: function(containerId) {
                const container = (typeof containerId === 'string' ? document.getElementById(containerId) : containerId) || 
                                  document.getElementById('gamePlayground');
                if (!container) return;

                let styleMode = 'pop';
                const notes = {
                    pop: 'Pop Art: Mantém a silhueta do trabalhador e das pontes do Recife, aplicando cores vibrantes de alto contraste e repetição gráfica.',
                    surreal: 'Surrealismo: Mantém a paisagem do Rio Capibaribe, inserindo barcos flutuando no céu e relógios simbólicos sobre o tempo.',
                    exp: 'Expressionismo: Mantém a figura humana central, intensificando pinceladas dramáticas e cores quentes para expressar emoção.'
                };

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Arte (Artes Visuais) • Fase 8 • EM13LGG603AR16PE</span>
                            <div class="flex gap-1.5 text-xs">
                                <button type="button" onclick="setArt8('pop')" id="a8BtnPop" class="px-3 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400 text-cyan-200 font-bold cursor-pointer">Pop Art</button>
                                <button type="button" onclick="setArt8('surreal')" id="a8BtnSurreal" class="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-bold cursor-pointer">Surrealismo</button>
                                <button type="button" onclick="setArt8('exp')" id="a8BtnExp" class="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-bold cursor-pointer">Expressionismo</button>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-3">
                            <div class="flex flex-col gap-1.5">
                                <span class="text-[11px] font-mono text-slate-400 text-center">OBRA DE REFERÊNCIA (CAPIBARIBE & TRABALHADOR)</span>
                                <canvas id="art8Orig" width="300" height="175" class="w-full rounded-xl bg-[#040b16]"></canvas>
                            </div>
                            <div class="flex flex-col gap-1.5">
                                <span class="text-[11px] font-mono text-amber-300 text-center">SUA RELEITURA AUTORAL</span>
                                <canvas id="art8New" width="300" height="175" class="w-full rounded-xl bg-[#040b16]"></canvas>
                            </div>
                        </div>

                        <div id="art8Analysis" class="bg-[#06101e] border border-cyan-900/50 rounded-xl p-3 text-xs text-cyan-200 text-center">
                            ${notes.pop}
                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">Qual é a diferença fundamental entre cópia/plágio e releitura artística?</h3>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="answerArt8(1)" id="art8Opt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Dialoga com a referência criando novo sentido</span>
                                    <span class="text-[11px] text-slate-300">A releitura reconhece a obra original, mas transforma estilo, contexto e leitura crítica com autoria.</span>
                                </button>
                                <button type="button" onclick="answerArt8(2)" id="art8Opt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Reproduzir exatamente igual sem citar a fonte</span>
                                    <span class="text-[11px] text-slate-300">Copiar linha por linha e assinar como criação totalmente inédita.</span>
                                </button>
                                <button type="button" onclick="answerArt8(3)" id="art8Opt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Apagar qualquer ligação com a história da arte</span>
                                    <span class="text-[11px] text-slate-300">Não há relação visual nem temática com a obra de partida.</span>
                                </button>
                            </div>
                            <div id="art8Feedback" class="min-h-[24px] text-center text-xs font-bold"></div>
                        </div>
                    </div>
                `;

                function drawBaseScene(ctx, mode) {
                    if (!ctx) return;
                    ctx.clearRect(0, 0, 300, 175);
                    ctx.fillStyle = mode === 'orig' ? '#1e3a8a' : mode === 'pop' ? '#ec4899' : mode === 'surreal' ? '#312e81' : '#7f1d1d';
                    ctx.fillRect(0, 0, 300, 110);
                    ctx.fillStyle = mode === 'orig' ? '#0284c7' : mode === 'pop' ? '#facc15' : mode === 'surreal' ? '#0d9488' : '#ea580c';
                    ctx.fillRect(0, 110, 300, 65);
                    ctx.fillStyle = mode === 'pop' ? '#22d3ee' : '#fde047';
                    ctx.beginPath(); ctx.arc(235, 38, 18, 0, Math.PI * 2); ctx.fill();

                    if (mode === 'surreal') {
                        ctx.fillStyle = '#f8fafc';
                        ctx.beginPath(); ctx.moveTo(60, 48); ctx.lineTo(115, 48); ctx.lineTo(102, 62); ctx.lineTo(72, 62); ctx.closePath(); ctx.fill();
                    }
                    if (mode === 'exp') {
                        ctx.strokeStyle = 'rgba(254,240,138,0.45)';
                        ctx.lineWidth = 4;
                        for (let i = 0; i < 6; i++) {
                            ctx.beginPath(); ctx.moveTo(20 + i * 45, 18); ctx.lineTo(45 + i * 45, 95); ctx.stroke();
                        }
                    }
                    ctx.fillStyle = mode === 'pop' ? '#06101e' : '#78350f';
                    ctx.beginPath(); ctx.moveTo(85, 128); ctx.lineTo(195, 128); ctx.lineTo(178, 146); ctx.lineTo(102, 146); ctx.closePath(); ctx.fill();
                    ctx.fillStyle = mode === 'pop' ? '#4ade80' : '#f8fafc';
                    ctx.beginPath(); ctx.arc(135, 102, 9, 0, Math.PI * 2); ctx.fill();
                    ctx.fillRect(128, 112, 14, 16);
                }

                window.setArt8 = function(m) {
                    styleMode = m;
                    const an = container.querySelector('#art8Analysis');
                    if (an) an.textContent = notes[m];
                    ['pop', 'surreal', 'exp'].forEach(k => {
                        const b = container.querySelector('#a8Btn' + k.charAt(0).toUpperCase() + k.slice(1));
                        if (b) b.className = k === m ? 'px-3 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400 text-cyan-200 font-bold cursor-pointer' : 'px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-bold cursor-pointer';
                    });
                    const cNew = container.querySelector('#art8New');
                    if (cNew) drawBaseScene(cNew.getContext('2d'), m);
                };

                window.answerArt8 = function(opt) {
                    const fb = container.querySelector('#art8Feedback');
                    [1, 2, 3].forEach(n => {
                        const b = container.querySelector(`#art8Opt${n}`);
                        if (b) b.className = n === opt ? 'p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 text-left cursor-pointer' : 'p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] opacity-60 text-left cursor-pointer';
                    });
                    if (fb) {
                        if (opt === 1) {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-emerald-400';
                            fb.textContent = '🎉 Muito bem! A releitura estabelece diálogo criativo e crítico com a obra de referência, gerando novos significados autorais.';
                            if (window.gameProgress) window.gameProgress.completePhase('artes', '1em', 8);
                        } else {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-rose-400';
                            fb.textContent = '❌ Cópia apenas duplica sem transformar; a releitura reinterpreta a obra de referência com olhar crítico e estilo próprio.';
                        }
                    }
                };

                const cOrig = container.querySelector('#art8Orig');
                const cNew = container.querySelector('#art8New');
                if (cOrig) drawBaseScene(cOrig.getContext('2d'), 'orig');
                if (cNew) drawBaseScene(cNew.getContext('2d'), 'pop');
            }
        },

        // =========================================================================
        // FASE 9: CURADORIA E MAPA CONCEITUAL DAS MATRIZES ESTÉTICAS
        // =========================================================================
        {
            phase: 9,
            title: 'Curadoria e Mapa Conceitual das Matrizes Estéticas',
            desc: 'Monte o mapa conceitual node-graph conectando as matrizes Indígena, Africana e Europeia/Ibérica à arte pernambucana.',
            type: 'custom',
            render: function(containerId) {
                const container = (typeof containerId === 'string' ? document.getElementById(containerId) : containerId) || 
                                  document.getElementById('gamePlayground');
                if (!container) return;

                const branches = {
                    indigena: { label: 'Matriz Indígena', desc: 'Toré, grafismos corporais, arte plumária e cerâmica utilitária.', color: '#34d399', connected: false },
                    africana: { label: 'Matriz Africana', desc: 'Maracatu Nação, Afoxé, tambores e Ciranda de Lia de Itamaracá.', color: '#fbbf24', connected: false },
                    europeia: { label: 'Matriz Europeia / Ibérica', desc: 'Literatura de cordel (romances ibéricos), barroco e bandas marciais.', color: '#38bdf8', connected: false }
                };

                let selectedCard = null;

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-4 select-none">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">Arte • Fase 9 • EM13CO21 / EM13LGG602AR15PE</span>
                            <span id="art9Count" class="text-xs font-mono font-bold text-emerald-300">Ramos conectados: 0 / 3</span>
                        </div>

                        <div id="art9Status" class="bg-[#06101e] border border-cyan-900/50 rounded-xl p-3 text-xs text-center text-cyan-200">
                            Selecione um card de repertório cultural abaixo e clique no ramo correspondente do Mapa Conceitual.
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5" id="art9Cards"></div>

                        <div class="bg-[#06101e] border-2 border-[#1c4a85] rounded-2xl p-4 flex flex-col items-center gap-4">
                            <div class="px-5 py-2.5 rounded-2xl bg-cyan-500/20 border-2 border-cyan-400 text-sm font-extrabold text-cyan-200 glow-accent">
                                🌐 Arte e Cultura de Pernambuco
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 w-full" id="art9Nodes"></div>
                        </div>

                        <div class="bg-[#06101e] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">Como os mapas conceituais ajudam a comunicar informações culturais complexas?</h3>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="answerArt9(1)" id="art9Opt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Organizam conceitos e mostram conexões</span>
                                    <span class="text-[11px] text-slate-300">Estruturam visualmente as matrizes sem apagar o encontro histórico entre os povos.</span>
                                </button>
                                <button type="button" onclick="answerArt9(2)" id="art9Opt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Eliminam todas as diferenças culturais</span>
                                    <span class="text-[11px] text-slate-300">Afirmam que Pernambuco teve apenas uma única origem cultural.</span>
                                </button>
                                <button type="button" onclick="answerArt9(3)" id="art9Opt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-cyan-300 block">Servem apenas para decorar listas soltas</span>
                                    <span class="text-[11px] text-slate-300">Não estabelecem relação entre um nó central e seus ramos.</span>
                                </button>
                            </div>
                            <div id="art9Feedback" class="min-h-[24px] text-center text-xs font-bold"></div>
                        </div>
                    </div>
                `;

                function renderArt9() {
                    const cardsDiv = container.querySelector('#art9Cards');
                    const nodesDiv = container.querySelector('#art9Nodes');
                    if (!cardsDiv || !nodesDiv) return;
                    cardsDiv.innerHTML = '';
                    nodesDiv.innerHTML = '';

                    ['africana', 'europeia', 'indigena'].forEach(key => {
                        const b = branches[key];
                        if (!b.connected) {
                            const btn = document.createElement('button');
                            btn.type = 'button';
                            btn.className = selectedCard === key
                                ? 'p-3 rounded-xl border-2 border-cyan-400 bg-cyan-950/60 text-left text-xs text-white cursor-pointer glow-accent'
                                : 'p-3 rounded-xl border border-slate-700 bg-[#0b192e] hover:border-cyan-400 text-left text-xs text-slate-200 cursor-pointer';
                            btn.textContent = b.desc;
                            btn.onclick = () => {
                                selectedCard = key;
                                const st = container.querySelector('#art9Status');
                                if (st) st.textContent = 'Card selecionado! Clique agora no ramo da matriz correspondente abaixo.';
                                renderArt9();
                            };
                            cardsDiv.appendChild(btn);
                        }
                    });

                    Object.entries(branches).forEach(([key, b]) => {
                        const node = document.createElement('button');
                        node.type = 'button';
                        node.className = b.connected
                            ? 'p-3.5 rounded-xl border-2 border-emerald-400 bg-emerald-950/40 text-left text-xs flex flex-col gap-1'
                            : 'p-3.5 rounded-xl border-2 border-dashed border-slate-600 bg-[#0b192e] hover:border-cyan-400 text-left text-xs flex flex-col gap-1 cursor-pointer';
                        node.innerHTML = `
                            <span class="font-extrabold text-cyan-300">${b.connected ? '🔗 ' : '⭕ '}${b.label}</span>
                            <span class="text-[11px] text-slate-300">${b.connected ? b.desc : 'Clique aqui para encaixar o card correspondente'}</span>
                        `;
                        node.onclick = () => {
                            if (b.connected || !selectedCard) return;
                            const st = container.querySelector('#art9Status');
                            const cnt = container.querySelector('#art9Count');
                            if (selectedCard === key) {
                                b.connected = true;
                                selectedCard = null;
                                const total = Object.values(branches).filter(x => x.connected).length;
                                if (cnt) cnt.textContent = `Ramos conectados: ${total} / 3`;
                                if (st) st.textContent = total === 3
                                    ? '🎉 Mapa Conceitual completo! Todas as matrizes estéticas foram conectadas.'
                                    : '✓ Ramo conectado com sucesso!';
                                renderArt9();
                            } else {
                                if (st) st.textContent = '💡 Esse card pertence a outra matriz cultural. Observe as manifestações citadas.';
                            }
                        };
                        nodesDiv.appendChild(node);
                    });
                }

                window.answerArt9 = function(opt) {
                    const fb = container.querySelector('#art9Feedback');
                    [1, 2, 3].forEach(n => {
                        const b = container.querySelector(`#art9Opt${n}`);
                        if (b) b.className = n === opt ? 'p-3.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 text-left cursor-pointer' : 'p-3.5 rounded-xl border-2 border-slate-700 bg-[#0b192e] opacity-60 text-left cursor-pointer';
                    });
                    if (fb) {
                        if (opt === 1) {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-emerald-400';
                            fb.textContent = '🎉 Exato! Mapas conceituais tornam visíveis as conexões entre conceitos-chave, facilitando a síntese crítica e acessível.';
                            if (window.gameProgress) window.gameProgress.completePhase('artes', '1em', 9);
                        } else {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-rose-400';
                            fb.textContent = '❌ O mapa conceitual organiza e conecta diferentes matrizes históricas sem reduzi-las a uma única origem.';
                        }
                    }
                };

                renderArt9();
            }
        },

        // =========================================================================
        // FASE 10: MOSTRA MULTIMÍDIA COLABORATIVA NEUROLINE
        // =========================================================================
        {
            phase: 10,
            title: 'Mostra Multimídia Colaborativa Neuroline',
            desc: 'Atue como produtor cultural escolar integrando Cenografia, Sonoplastia, Cena/Dança e Acessibilidade Comunicacional para abrir a cortina da mostra.',
            type: 'custom',
            render: function(containerId) {
                const container = (typeof containerId === 'string' ? document.getElementById(containerId) : containerId) || 
                                  document.getElementById('gamePlayground');
                if (!container) return;

                const pillars = {
                    visual: false,
                    music: false,
                    stage: false,
                    access: false
                };

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0d1d33] glow-card text-slate-100 flex flex-col gap-4 select-none">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                            <div>
                                <span class="text-[11px] font-bold text-sky-300 uppercase tracking-widest block">ARTE • FASE 10 • EM13LGG603AR17PE / EM13CO18</span>
                                <h2 class="text-base sm:text-lg font-extrabold text-slate-50">Produção da Mostra Multimídia Colaborativa</h2>
                            </div>
                            <span id="art10Badge" class="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-bold">Pilares ativos: 0 / 4</span>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            <button type="button" onclick="toggleArt10('visual')" id="a10BtnVisual" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#081322] hover:border-cyan-400 text-left cursor-pointer transition-all">
                                <span class="font-extrabold text-cyan-300 block">🎨 1. Artes Visuais & Cenografia</span>
                                <span class="text-slate-300">Painel digital inspirado nas cores de Olinda e na xilogravura.</span>
                            </button>
                            <button type="button" onclick="toggleArt10('music')" id="a10BtnMusic" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#081322] hover:border-purple-400 text-left cursor-pointer transition-all">
                                <span class="font-extrabold text-purple-300 block">🎵 2. Música & Sonoplastia</span>
                                <span class="text-slate-300">Trilha híbrida de rabeca nordestina e batida eletrônica.</span>
                            </button>
                            <button type="button" onclick="toggleArt10('stage')" id="a10BtnStage" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#081322] hover:border-amber-400 text-left cursor-pointer transition-all">
                                <span class="font-extrabold text-amber-300 block">🎭 3. Teatro & Dança</span>
                                <span class="text-slate-300">Performance cênica coletiva sobre identidade e juventude pernambucana.</span>
                            </button>
                            <button type="button" onclick="toggleArt10('access')" id="a10BtnAccess" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#081322] hover:border-emerald-400 text-left cursor-pointer transition-all">
                                <span class="font-extrabold text-emerald-300 block">♿ 4. Acessibilidade Comunicacional</span>
                                <span class="text-slate-300">Audiodescrição de cena e legendagem sincronizada para todos os públicos.</span>
                            </button>
                        </div>

                        <div id="art10StageBox" class="bg-[#081322] border-2 border-[#1e4373] rounded-2xl p-5 text-center flex flex-col items-center justify-center gap-2 min-h-[135px] transition-all">
                            <span class="text-2xl">🎭</span>
                            <p class="text-xs text-slate-300">Ative os <strong>4 pilares da produção</strong> acima para abrir a cortina virtual da Mostra Neuroline.</p>
                        </div>

                        <div class="bg-[#081322] p-4 rounded-2xl border border-slate-800 space-y-3">
                            <div class="text-center">
                                <h3 class="text-sm font-bold text-slate-100">Como a integração entre linguagens artísticas e recursos digitais colaborativos transforma uma mostra cultural?</h3>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <button type="button" onclick="answerArt10(1)" id="art10Opt1" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0d1d33] hover:border-sky-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-sky-300 block">Potencializa a criação coletiva e democratiza o acesso</span>
                                    <span class="text-[11px] text-slate-300">Combina diferentes formas de expressão e garante fruição inclusiva por meio da acessibilidade.</span>
                                </button>
                                <button type="button" onclick="answerArt10(2)" id="art10Opt2" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0d1d33] hover:border-sky-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-sky-300 block">Restringe a arte a apenas um público específico</span>
                                    <span class="text-[11px] text-slate-300">Recursos de legenda e audiodescrição reduzem o alcance da obra.</span>
                                </button>
                                <button type="button" onclick="answerArt10(3)" id="art10Opt3" class="p-3.5 rounded-xl border-2 border-slate-700 bg-[#0d1d33] hover:border-sky-400 text-left cursor-pointer">
                                    <span class="text-xs font-bold text-sky-300 block">Dispensa o planejamento entre as equipes</span>
                                    <span class="text-[11px] text-slate-300">Cada linguagem acontece isolada sem diálogo ou cronograma.</span>
                                </button>
                            </div>
                            <div id="art10Feedback" class="min-h-[24px] text-center text-xs font-bold"></div>
                        </div>
                    </div>
                `;

                window.toggleArt10 = function(key) {
                    pillars[key] = !pillars[key];
                    const mapBtn = { visual: 'a10BtnVisual', music: 'a10BtnMusic', stage: 'a10BtnStage', access: 'a10BtnAccess' };
                    const btn = container.querySelector('#' + mapBtn[key]);
                    if (btn) {
                        btn.className = pillars[key]
                            ? 'p-3.5 rounded-xl border-2 border-emerald-400 bg-emerald-950/40 text-left cursor-pointer transition-all'
                            : 'p-3.5 rounded-xl border-2 border-slate-700 bg-[#081322] text-left cursor-pointer transition-all';
                    }

                    const activeCount = Object.values(pillars).filter(Boolean).length;
                    const badge = container.querySelector('#art10Badge');
                    if (badge) badge.textContent = `Pilares ativos: ${activeCount} / 4`;

                    const stage = container.querySelector('#art10StageBox');
                    if (stage) {
                        if (activeCount === 4) {
                            stage.className = 'bg-gradient-to-r from-cyan-950/60 via-indigo-950/60 to-emerald-950/60 border-2 border-emerald-400 rounded-2xl p-5 text-center flex flex-col items-center justify-center gap-2 min-h-[135px] transition-all';
                            stage.innerHTML = `
                                <span class="text-xs font-extrabold uppercase tracking-widest text-emerald-300">✨ CORTINA ABERTA • ESPETÁCULO EM EXIBIÇÃO ✨</span>
                                <p class="text-xs text-slate-100 max-w-xl">Cenário xilográfico de Olinda iluminado • Trilha de rabeca + beat eletrônico ativa • Performance cênica no palco</p>
                                <div class="px-3 py-1 rounded-lg bg-black/50 border border-emerald-400/50 text-[11px] font-mono text-emerald-200">
                                    [CC Legenda & Audiodescrição]: "Dançarinos e bonecos ocupam o palco colorido celebrando a juventude e a cultura de Pernambuco."
                                </div>
                            `;
                            if ('speechSynthesis' in window) {
                                window.speechSynthesis.cancel();
                                const u = new SpeechSynthesisUtterance('Cortina aberta! Mostra Multimídia Colaborativa Neuroline em exibição com audiodescrição e legenda ativa.');
                                u.lang = 'pt-BR';
                                window.speechSynthesis.speak(u);
                            }
                        } else {
                            stage.className = 'bg-[#081322] border-2 border-[#1e4373] rounded-2xl p-5 text-center flex flex-col items-center justify-center gap-2 min-h-[135px]';
                            stage.innerHTML = `<span class="text-2xl">🎭</span><p class="text-xs text-slate-300">Faltam <strong>${4 - activeCount}</strong> pilar(es) para abrir a cortina virtual da Mostra.</p>`;
                        }
                    }
                };

                window.answerArt10 = function(opt) {
                    const fb = container.querySelector('#art10Feedback');
                    [1, 2, 3].forEach(n => {
                        const b = container.querySelector(`#art10Opt${n}`);
                        if (b) b.className = n === opt ? 'p-3.5 rounded-xl border-2 border-sky-400 bg-sky-950/50 text-left cursor-pointer' : 'p-3.5 rounded-xl border-2 border-slate-700 bg-[#0d1d33] opacity-60 text-left cursor-pointer';
                    });
                    if (fb) {
                        if (opt === 1) {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-emerald-300';
                            fb.textContent = '🎉 Parabéns! Você concluiu todas as 10 fases de Arte e Cultura de Pernambuco com foco em autoria coletiva e acessibilidade!';
                            if (window.gameProgress) window.gameProgress.completePhase('artes', '1em', 10);
                        } else {
                            fb.className = 'min-h-[24px] text-center text-xs font-bold text-amber-300';
                            fb.textContent = '❌ Projetos culturais colaborativos integram linguagens e usam recursos de acessibilidade para incluir todas as pessoas.';
                        }
                    }
                };
            }
        }
    ],
    '2em': [],
    '3em': []
};

// =========================================================================
// APOIO DE PROGRESSO E NAVEGAÇÃO POR ABAS
// =========================================================================
(function artesPhaseSupport() {
    function showPreviewToast(msg) {
        let toast = document.getElementById('previewToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'previewToast';
            toast.className = 'fixed bottom-5 right-5 bg-emerald-500 text-slate-950 font-extrabold text-xs px-4 py-3 rounded-xl shadow-2xl transform translate-y-20 opacity-0 transition-all duration-300 flex items-center gap-2 z-50';
            toast.innerHTML = '<i class="fa-solid fa-trophy text-base"></i><span id="previewToastMsg"></span>';
            document.body.appendChild(toast);
        }
        const tMsg = document.getElementById('previewToastMsg');
        if (tMsg) tMsg.textContent = msg;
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
})();

(function(){
    var phases = window.phasesDatabase['artes']['1em'];
    var tabs = document.getElementById('tabs');
    var pg = document.getElementById('gamePlayground');
    if (!tabs || !phases) return;

    function show(i){
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        const titleEl = document.getElementById('gameModalTitle');
        if (titleEl) titleEl.textContent = phases[i].title;
        if (pg) {
            pg.innerHTML = '';
            try { 
                phases[i].render(pg); 
            } catch(e) { 
                pg.innerHTML = '<p class="text-rose-400 text-sm p-4">Erro: '+e.message+'</p>'; 
            }
        }
        Array.prototype.forEach.call(tabs.children, function(b,j){ b.classList.toggle('on', j===i); });
    }

    phases.forEach(function(p,i){
        var b = document.createElement('button');
        b.className = 'tab'; 
        b.textContent = 'Fase ' + p.phase;
        b.onclick = function(){ show(i); };
        tabs.appendChild(b);
    });

    if (phases.length > 0) show(0);
})();