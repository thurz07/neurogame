// GEOGRAFIA
window.phasesDatabase = window.phasesDatabase || {};

window.phasesDatabase['geografia'] = {
    '1em': [
        // FASE 1
        {
            phase: 1,
            title: 'A Vida na Pré-História',
            desc: 'Organize a rotina dos primeiros humanos nômades na ordem cronológica correta.',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                let userSequence = [];
                const correctSequence = ['frio', 'fogo', 'carne'];

                const cardData = {
                    'frio': { label: 'Sentir Frio', icon: '❄️', desc: 'Os humanos nômades buscam abrigo nas cavernas para se proteger do frio.' },
                    'fogo': { label: 'Acender Fogo', icon: '🪨', desc: 'Usando pedras e atrito, eles aprenderam a dominar e controlar o fogo.' },
                    'carne': { label: 'Assar a Carne', icon: '🍖', desc: 'Com a fogueira acesa, eles assam a caça e se aquecem em comunidade.' }
                };

                container.innerHTML = `
                    <div class="p-6 max-w-4xl mx-auto rounded-xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-6">
                        <div class="flex flex-col md:flex-row items-center gap-6 bg-[#06101e] p-5 rounded-lg border border-cyan-900/50">
                            <div class="w-32 h-32 flex-shrink-0 bg-[#1c4a85]/30 rounded-full flex items-center justify-center glow-accent p-2">
                                <svg viewBox="0 0 100 100" class="w-full h-full">
                                    <path d="M10,90 Q15,20 50,15 Q85,20 90,90 Z" fill="#1c2d42" />
                                    <path d="M20,90 Q25,30 50,25 Q75,30 80,90 Z" fill="#0b192e" />
                                    <circle cx="35" cy="82" r="7" fill="#64748b" />
                                    <circle cx="50" cy="85" r="8" fill="#475569" />
                                    <circle cx="65" cy="82" r="7" fill="#64748b" />
                                    <rect x="30" y="75" width="40" height="6" rx="3" fill="#78350f" transform="rotate(15, 50, 78)" />
                                    <rect x="30" y="75" width="40" height="6" rx="3" fill="#92400e" transform="rotate(-15, 50, 78)" />
                                    <path d="M50,45 Q62,65 58,78 Q50,85 42,78 Q38,65 50,45 Z" fill="#f97316" />
                                    <path d="M50,55 Q58,68 55,78 Q50,82 45,78 Q42,68 50,55 Z" fill="#facc15" />
                                </svg>
                            </div>
                            <div>
                                <h2 class="text-2xl font-bold text-cyan-400 mb-2">A Vida na Pré-História</h2>
                                <p class="text-sm text-slate-300 leading-relaxed">
                                    <strong class="text-cyan-300">Fato Concreto:</strong> Os primeiros humanos não tinham casa fixa (eram <strong>nômades</strong>). 
                                    Eles mudavam de lugar para caçar animais e colher frutas, além de aprender a acender o fogo para se aquecer e cozinhar.
                                </p>
                            </div>
                        </div>

                        <div class="text-center">
                            <h3 class="text-lg font-semibold text-slate-200">Atividade: Rotina da Caverna</h3>
                            <p class="text-xs text-slate-400">Clique nos cards abaixo para organizá-los na ordem cronológica correta (1º, 2º e 3º):</p>
                        </div>

                        <div id="slots-container" class="grid grid-cols-1 md:grid-cols-3 gap-4"></div>

                        <div class="flex flex-col items-center gap-3">
                            <div id="feedback-msg" class="h-6 text-sm font-semibold transition-all"></div>
                            <button id="btn-reset" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-600 text-sm cursor-pointer hidden">
                                Reiniciar Ordem
                            </button>
                        </div>
                    </div>
                `;

                const slotsContainer = container.querySelector('#slots-container');
                const feedbackMsg = container.querySelector('#feedback-msg');
                const btnReset = container.querySelector('#btn-reset');

                function renderCards() {
                    slotsContainer.innerHTML = '';
                    const options = ['carne', 'frio', 'fogo'];

                    options.forEach(key => {
                        const isSelected = userSequence.includes(key);
                        const orderIndex = userSequence.indexOf(key);

                        const cardEl = document.createElement('div');
                        cardEl.className = `p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 flex flex-col items-center text-center select-none ${
                            isSelected 
                                ? 'bg-cyan-950/60 border-cyan-400 glow-accent transform scale-105' 
                                : 'bg-[#06101e] border-slate-700 hover:border-slate-500'
                        }`;

                        cardEl.innerHTML = `
                            <div class="text-4xl mb-2">${cardData[key].icon}</div>
                            <div class="font-bold text-sm text-cyan-300 mb-1">${cardData[key].label}</div>
                            <div class="text-xs text-slate-400">${cardData[key].desc}</div>
                            ${isSelected ? `<span class="mt-3 px-2 py-0.5 bg-cyan-500 text-[#06101e] font-extrabold text-xs rounded-full">${orderIndex + 1}º</span>` : ''}
                        `;

                        cardEl.onclick = () => handleCardClick(key);
                        slotsContainer.appendChild(cardEl);
                    });
                }

                function handleCardClick(key) {
                    if (userSequence.includes(key)) {
                        userSequence = userSequence.filter(item => item !== key);
                    } else if (userSequence.length < 3) {
                        userSequence.push(key);
                    }

                    if (userSequence.length > 0) {
                        btnReset.classList.remove('hidden');
                    } else {
                        btnReset.classList.add('hidden');
                    }

                    checkSequence();
                    renderCards();
                }

                function checkSequence() {
                    if (userSequence.length === 3) {
                        const isCorrect = userSequence.every((val, index) => val === correctSequence[index]);
                        if (isCorrect) {
                            feedbackMsg.className = 'h-6 text-sm font-semibold text-emerald-400 glow-accent';
                            feedbackMsg.textContent = '🎉 Excelente! Você organizou a Rotina da Caverna na ordem cronológica correta!';
                        } else {
                            feedbackMsg.className = 'h-6 text-sm font-semibold text-rose-400';
                            feedbackMsg.textContent = '❌ A ordem ainda não está certa. Lembre-se: primeiro sentimos frio, depois acendemos o fogo!';
                        }
                    } else {
                        feedbackMsg.textContent = '';
                    }
                }

                btnReset.onclick = () => {
                    userSequence = [];
                    feedbackMsg.textContent = '';
                    btnReset.classList.add('hidden');
                    renderCards();
                };

                renderCards();
            }
        },
        
        // FASE 2
        {
            phase: 2,
            title: 'Cartografia: O Mapeador de Mundos',
            desc: 'Ajuste a escala e o zoom para mapear desde o bairro local até o mapa-múndi sem perder o nível de detalhe correto.',
            type: 'custom',
            
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || 
                                  (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);

                if (!container) return;

                let currentZoom = 1;
                let selectedScaleType = null;

                const zoomLevels = {
                    1: {
                        name: 'Visão Global (Mapa-Múndi)',
                        desc: 'Área imensa visualizada. Detalhes reduzidos (apenas continentes e oceanos).',
                        scaleRatio: '1 : 50.000.000',
                        graphicBar: '0 _____ 500 km',
                        correctScale: 'pequena',
                        svgContent: `
                            <rect width="100%" height="100%" fill="#06101e" />
                            <path d="M 40 40 Q 60 20 80 45 T 120 40 T 160 70" fill="none" stroke="#00d2ff" stroke-width="2" />
                            <circle cx="70" cy="50" r="15" fill="#132d54" stroke="#70e4ff" />
                            <circle cx="130" cy="65" r="22" fill="#132d54" stroke="#70e4ff" />
                            <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#70e4ff" font-size="12" font-weight="bold">🌍 Américas & Oceanos</text>
                        `
                    },
                    2: {
                        name: 'Visão Regional (Município)',
                        desc: 'Área intermediária. Visibilidade de rodovias, rios e limites da cidade.',
                        scaleRatio: '1 : 100.000',
                        graphicBar: '0 __ 1 km',
                        correctScale: null,
                        svgContent: `
                            <rect width="100%" height="100%" fill="#0b192e" />
                            <path d="M 20 80 Q 80 20 180 90" fill="none" stroke="#ffd700" stroke-width="3" />
                            <rect x="70" y="40" width="40" height="30" rx="5" fill="#10223d" stroke="#00d2ff" />
                            <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffd700" font-size="11" font-weight="bold">🏙️ Zona Urbana e Rodovias</text>
                        `
                    },
                    3: {
                        name: 'Visão Local (Bairro & Ruas)',
                        desc: 'Área pequena visualizada. Rico em detalhes (casas, ruas, praças e edifícios).',
                        scaleRatio: '1 : 5.000',
                        graphicBar: '0 _ 50m',
                        correctScale: 'grande',
                        svgContent: `
                            <rect width="100%" height="100%" fill="#10223d" />
                            <line x1="20" y1="50" x2="180" y2="50" stroke="#64748b" stroke-width="8" />
                            <line x1="100" y1="10" x2="100" y2="90" stroke="#64748b" stroke-width="8" />
                            <rect x="30" y="15" width="25" height="25" fill="#00d2ff" rx="3" />
                            <rect x="120" y="15" width="25" height="25" fill="#2563eb" rx="3" />
                            <rect x="30" y="60" width="25" height="25" fill="#ffd700" rx="3" />
                            <circle cx="132" cy="72" r="10" fill="#10b981" />
                            <text x="50%" y="90%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="bold">🏡 Detalhamento de Ruas e Casas</text>
                        `
                    }
                };

                container.innerHTML = `
                    <div class="p-5 max-w-4xl mx-auto rounded-2xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-5 select-none">
                        <div class="bg-neuro-navy border border-neuro-accent/40 rounded-xl p-3.5 flex items-center gap-3 shadow-md">
                            <div class="w-10 h-10 rounded-full bg-neuro-accent/20 border border-neuro-accent flex items-center justify-center text-neuro-accent shrink-0">
                                <i class="fa-solid fa-robot text-lg"></i>
                            </div>
                            <div class="text-xs">
                                <span class="font-bold text-neuro-accent block uppercase tracking-wider">Dica da IA Cartógrafa:</span>
                                <p class="text-slate-300">"Lembre-se: quanto <strong>maior o denominador</strong> da escala (ex: 1:50.000.000), <strong>menor é o detalhe</strong> e maior a área mostrada!"</p>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                            <div class="md:col-span-2 bg-[#06101e] border-2 border-neuro-blue rounded-2xl p-4 flex flex-col items-center justify-between gap-3 shadow-inner relative min-h-[260px]">
                                <div class="w-full flex items-center justify-between border-b border-neuro-blue/50 pb-2">
                                    <span id="mapTitle" class="text-xs font-bold text-neuro-lightCyan uppercase tracking-wider"></span>
                                    <span id="scaleRatioDisplay" class="text-xs font-mono bg-neuro-blue px-2.5 py-1 rounded text-neuro-gold font-bold"></span>
                                </div>

                                <div class="w-full h-40 bg-[#06101e] rounded-xl overflow-hidden border border-slate-700/60 relative flex items-center justify-center">
                                    <svg id="svgViewport" class="w-full h-full transition-all duration-300"></svg>
                                </div>

                                <div class="flex items-center gap-4 bg-neuro-navy px-4 py-2 rounded-xl border border-neuro-blue">
                                    <button id="btnZoomOut" class="w-8 h-8 rounded-lg bg-neuro-blue hover:bg-neuro-buttonHover text-white flex items-center justify-center font-bold text-base transition-all disabled:opacity-40">
                                        <i class="fa-solid fa-magnifying-glass-minus"></i>
                                    </button>
                                    <span class="text-xs font-bold text-slate-300">Zoom: <span id="zoomLevelNum" class="text-neuro-accent">1</span>x</span>
                                    <button id="btnZoomIn" class="w-8 h-8 rounded-lg bg-neuro-blue hover:bg-neuro-buttonHover text-white flex items-center justify-center font-bold text-base transition-all disabled:opacity-40">
                                        <i class="fa-solid fa-magnifying-glass-plus"></i>
                                    </button>
                                </div>
                            </div>

                            <div class="bg-neuro-navy p-4 rounded-2xl border border-neuro-blue flex flex-col gap-3 justify-between h-full">
                                <div class="text-center">
                                    <span class="text-xs font-bold text-slate-300 uppercase tracking-wider block">Classificação da Escala</span>
                                    <p class="text-[11px] text-slate-400 mt-0.5">Selecione a lupa correspondente à visão atual:</p>
                                </div>

                                <div class="space-y-2.5">
                                    <button id="btnScalePequena" class="w-full p-3 rounded-xl border-2 border-slate-700 bg-[#06101e] hover:border-neuro-accent transition-all flex items-center gap-3 text-left">
                                        <div class="w-8 h-8 rounded-lg bg-neuro-blue/40 flex items-center justify-center text-neuro-accent text-sm">
                                            <i class="fa-solid fa-globe"></i>
                                        </div>
                                        <div>
                                            <span class="block text-xs font-bold text-white">Pequena Escala</span>
                                            <span class="block text-[10px] text-slate-400">Área Grande / Pouco Detalhe</span>
                                        </div>
                                    </button>

                                    <button id="btnScaleGrande" class="w-full p-3 rounded-xl border-2 border-slate-700 bg-[#06101e] hover:border-neuro-accent transition-all flex items-center gap-3 text-left">
                                        <div class="w-8 h-8 rounded-lg bg-neuro-blue/40 flex items-center justify-center text-neuro-accent text-sm">
                                            <i class="fa-solid fa-house"></i>
                                        </div>
                                        <div>
                                            <span class="block text-xs font-bold text-white">Grande Escala</span>
                                            <span class="block text-[10px] text-slate-400">Área Pequena / Muito Detalhe</span>
                                        </div>
                                    </button>
                                </div>

                                <div id="feedbackBox" class="text-center min-h-[30px] flex items-center justify-center">
                                    <span class="text-xs text-slate-400">Ajuste a escala para validar.</span>
                                </div>
                            </div>
                        </div>

                        <div id="postPhaseExplanation" class="hidden bg-neuro-navy/90 border border-emerald-500/50 rounded-2xl p-4 space-y-3 animate-fade-in">
                            <div class="flex items-center gap-2 text-emerald-400 font-heading font-bold text-sm border-b border-emerald-500/30 pb-2">
                                <i class="fa-solid fa-circle-check text-lg"></i>
                                <span>Mapeamento Concluído com Sucesso!</span>
                            </div>
                            
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
                                <div class="bg-[#06101e] p-3 rounded-xl border border-neuro-blue">
                                    <h5 class="font-bold text-neuro-accent mb-1 flex items-center gap-1.5">
                                        <i class="fa-solid fa-hashtag"></i> Escala Numérica
                                    </h5>
                                    <p class="leading-relaxed text-[11px] text-slate-300">
                                        Expressa por uma fração (ex: <strong>1:50.000</strong>). Significa que cada 1 cm medido no papel/tela representa 50.000 cm (ou 500 metros) no mundo real.
                                    </p>
                                </div>

                                <div class="bg-[#06101e] p-3 rounded-xl border border-neuro-blue">
                                    <h5 class="font-bold text-neuro-accent mb-1 flex items-center gap-1.5">
                                        <i class="fa-solid fa-ruler-horizontal"></i> Escala Gráfica
                                    </h5>
                                    <p class="leading-relaxed text-[11px] text-slate-300">
                                        Representada por uma régua desenhada (<span class="font-mono text-neuro-gold">0 __ 1 km</span>). A sua grande vantagem é que ela não perde a proporção se a imagem for ampliada ou reduzida.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;

                const btnZoomOut = container.querySelector('#btnZoomOut');
                const btnZoomIn = container.querySelector('#btnZoomIn');
                const btnScalePequena = container.querySelector('#btnScalePequena');
                const btnScaleGrande = container.querySelector('#btnScaleGrande');

                function adjustZoom(delta) {
                    const newZoom = currentZoom + delta;
                    if (newZoom >= 1 && newZoom <= 3) {
                        currentZoom = newZoom;
                        selectedScaleType = null;
                        updateMapUI();
                    }
                }

                function selectScale(type) {
                    selectedScaleType = type;
                    validateAnswer();
                }

                function updateMapUI() {
                    const data = zoomLevels[currentZoom];
                    container.querySelector('#mapTitle').textContent = data.name;
                    container.querySelector('#scaleRatioDisplay').textContent = data.scaleRatio;
                    container.querySelector('#zoomLevelNum').textContent = currentZoom;
                    container.querySelector('#svgViewport').innerHTML = data.svgContent;

                    btnZoomOut.disabled = (currentZoom === 1);
                    btnZoomIn.disabled = (currentZoom === 3);

                    btnScalePequena.className = "w-full p-3 rounded-xl border-2 border-slate-700 bg-[#06101e] hover:border-neuro-accent transition-all flex items-center gap-3 text-left";
                    btnScaleGrande.className = "w-full p-3 rounded-xl border-2 border-slate-700 bg-[#06101e] hover:border-neuro-accent transition-all flex items-center gap-3 text-left";

                    const feedbackBox = container.querySelector('#feedbackBox');
                    feedbackBox.innerHTML = `<span class="text-xs text-slate-400">${data.desc}</span>`;
                    container.querySelector('#postPhaseExplanation').classList.add('hidden');
                }

                function validateAnswer() {
                    const data = zoomLevels[currentZoom];
                    const feedbackBox = container.querySelector('#feedbackBox');

                    if (selectedScaleType === 'pequena') {
                        btnScalePequena.className = "w-full p-3 rounded-xl border-2 border-neuro-accent bg-neuro-blue/40 transition-all flex items-center gap-3 text-left glow-accent";
                        btnScaleGrande.className = "w-full p-3 rounded-xl border-2 border-slate-700 bg-[#06101e] transition-all flex items-center gap-3 text-left";
                    } else if (selectedScaleType === 'grande') {
                        btnScaleGrande.className = "w-full p-3 rounded-xl border-2 border-neuro-accent bg-neuro-blue/40 transition-all flex items-center gap-3 text-left glow-accent";
                        btnScalePequena.className = "w-full p-3 rounded-xl border-2 border-slate-700 bg-[#06101e] transition-all flex items-center gap-3 text-left";
                    }

                    if (currentZoom === 2) {
                        feedbackBox.innerHTML = `<span class="text-xs text-amber-400 font-semibold">Esta é uma escala intermediária. Experimente dar mais Zoom In ou Zoom Out!</span>`;
                        return;
                    }

                    if (selectedScaleType === data.correctScale) {
                        feedbackBox.innerHTML = `<span class="text-xs text-emerald-400 font-bold">🎉 Correto! Escala identificada perfeitamente.</span>`;
                        container.querySelector('#postPhaseExplanation').classList.remove('hidden');
                    } else {
                        feedbackBox.innerHTML = `<span class="text-xs text-rose-400 font-semibold">❌ Incorreto. Lembre-se: Mais detalhes = Grande Escala; Menos detalhes = Pequena Escala.</span>`;
                    }
                }

                btnZoomOut.addEventListener('click', () => adjustZoom(-1));
                btnZoomIn.addEventListener('click', () => adjustZoom(1));
                btnScalePequena.addEventListener('click', () => selectScale('pequena'));
                btnScaleGrande.addEventListener('click', () => selectScale('grande'));

                updateMapUI();
            }
        },

        // FASE 3
        {
            phase: 3,
            title: "Coordenadas Geográficas e Fusos Horários",
            desc: "Ajuste a Latitude e a Longitude no radar para localizar a ilha secreta e sincronizar o relógio de bordo!",
            type: 'custom',
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;

                const targetLat = -20;
                const targetLng = -40;

                let currentLat = 0;
                let currentLng = 0;
                let currentTimezone = 0;
                let isCompleted = false;

                container.innerHTML = `
                    <div class="w-full max-w-4xl mx-auto p-4 bg-[#06101e] text-slate-100 rounded-xl shadow-2xl border border-slate-800 flex flex-col gap-6 font-sans">
                        <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#0b192e] p-4 rounded-lg border border-cyan-900/40">
                            <div>
                                <h2 class="text-xl font-bold text-cyan-400 flex items-center gap-2">
                                    <span>✈️</span> O Resgate no Planeta: Localize a Ilha Secreta
                                </h2>
                                <p class="text-xs md:text-sm text-slate-300 mt-1">
                                    O radar de navegação desregulou! Sintonize a Latitude e Longitude exatas da ilha para calcular a hora local de pouso.
                                </p>
                            </div>
                            <button id="btnAiHint" class="px-3 py-1.5 bg-cyan-950 hover:bg-cyan-900 text-cyan-300 text-xs font-semibold rounded border border-cyan-700/50 transition-colors flex items-center gap-1 shrink-0">
                                💡 Dica da IA
                            </button>
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                            <div class="lg:col-span-2 bg-[#0b192e] p-3 rounded-lg border border-slate-800 flex flex-col items-center">
                                <div class="w-full flex justify-between items-center text-xs text-slate-400 mb-2 px-1">
                                    <span>Norte / Sul (Latitude)</span>
                                    <span>Oeste / Leste (Longitude)</span>
                                </div>
                                <div class="relative w-full aspect-video bg-[#030914] rounded border border-slate-700/80 overflow-hidden flex items-center justify-center">
                                    <canvas id="radarCanvas" width="600" height="300" class="w-full h-full block cursor-crosshair"></canvas>
                                </div>
                            </div>

                            <div class="bg-[#0b192e] p-4 rounded-lg border border-slate-800 flex flex-col gap-4">
                                <h3 class="text-sm font-semibold text-slate-200 uppercase tracking-wider border-b border-slate-700 pb-2">
                                    Painel de Ajuste
                                </h3>

                                <div class="flex flex-col gap-1">
                                    <div class="flex justify-between text-xs font-medium">
                                        <label for="sliderLat" class="text-slate-300">Latitude (N/S):</label>
                                        <span id="valLat" class="text-cyan-400 font-mono font-bold">0°</span>
                                    </div>
                                    <input type="range" id="sliderLat" min="-90" max="90" value="0" step="10" class="w-full accent-cyan-400 cursor-pointer">
                                    <div class="flex justify-between text-[10px] text-slate-500">
                                        <span>90°S (Sul)</span>
                                        <span>0° (Equador)</span>
                                        <span>90°N (Norte)</span>
                                    </div>
                                </div>

                                <div class="flex flex-col gap-1">
                                    <div class="flex justify-between text-xs font-medium">
                                        <label for="sliderLng" class="text-slate-300">Longitude (E/W):</label>
                                        <span id="valLng" class="text-cyan-400 font-mono font-bold">0°</span>
                                    </div>
                                    <input type="range" id="sliderLng" min="-180" max="180" value="0" step="15" class="w-full accent-cyan-400 cursor-pointer">
                                    <div class="flex justify-between text-[10px] text-slate-500">
                                        <span>180°W (Oeste)</span>
                                        <span>0° (Greenwich)</span>
                                        <span>180°E (Leste)</span>
                                    </div>
                                </div>

                                <div class="mt-2 bg-[#06101e] p-3 rounded border border-slate-800 flex flex-col items-center justify-center">
                                    <span class="text-[11px] text-slate-400 uppercase tracking-wider">Hora Estimada no Ponto (UTC)</span>
                                    <span id="clockDisplay" class="text-xl font-mono font-bold text-amber-400 mt-1">12:00 (UTC 0)</span>
                                </div>

                                <button id="btnConfirm" class="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded transition-colors shadow-lg shadow-cyan-950/50 mt-1 text-sm">
                                    Sincronizar e Travar Rota
                                </button>
                            </div>
                        </div>

                        <div id="postPhaseFeedback" class="hidden flex-col gap-4 bg-[#0b192e] p-5 rounded-lg border border-emerald-600/50">
                            <div class="flex items-center gap-3">
                                <div class="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg">✓</div>
                                <div>
                                    <h3 class="text-lg font-bold text-emerald-400">Pouso Concluído com Sucesso!</h3>
                                    <p class="text-xs text-slate-300">Sinal de radar sintonizado em 20°S, 40°W (Fuso UTC-3).</p>
                                </div>
                            </div>
                            
                            <div class="bg-[#06101e] p-4 rounded border border-slate-800 text-xs text-slate-300 leading-relaxed flex flex-col gap-2">
                                <p class="font-semibold text-cyan-400">Entenda a Geografia por trás da missão:</p>
                                <p>
                                    • <strong>Coordenadas Geográficas:</strong> Formam uma rede imaginária. A <em>Latitude</em> mede a distância em graus ao Norte ou Sul da Linha do Equador (0°). A <em>Longitude</em> mede a distância a Leste ou Oeste do Meridiano de Greenwich (0°).
                                </p>
                                <p>
                                    • <strong>Fusos Horários:</strong> A Terra possui 360° de circunferência e leva 24 horas para dar uma volta completa (360° ÷ 24 = 15°). Assim, cada 15° de longitude correspondem a 1 hora de fuso. Para Oeste de Greenwich os horários diminuem, e para Leste aumentam.
                                </p>
                            </div>
                        </div>
                    </div>
                `;

                const canvas = container.querySelector('#radarCanvas');
                const ctx = canvas.getContext('2d');
                const sliderLat = container.querySelector('#sliderLat');
                const sliderLng = container.querySelector('#sliderLng');
                const valLat = container.querySelector('#valLat');
                const valLng = container.querySelector('#valLng');
                const clockDisplay = container.querySelector('#clockDisplay');
                const btnConfirm = container.querySelector('#btnConfirm');
                const btnAiHint = container.querySelector('#btnAiHint');
                const postPhaseFeedback = container.querySelector('#postPhaseFeedback');

                function updateTimezone(lng) {
                    const offset = Math.round(lng / 15);
                    currentTimezone = offset;
                    let calculatedHour = 12 + offset;
                    if (calculatedHour < 0) calculatedHour += 24;
                    if (calculatedHour >= 24) calculatedHour -= 24;

                    const formattedHour = String(calculatedHour).padStart(2, '0');
                    const sign = offset >= 0 ? `+${offset}` : `${offset}`;
                    clockDisplay.textContent = `${formattedHour}:00 (UTC ${sign})`;
                }

                function drawRadar() {
                    const w = canvas.width;
                    const h = canvas.height;

                    ctx.fillStyle = '#030914';
                    ctx.fillRect(0, 0, w, h);

                    ctx.strokeStyle = '#1e293b';
                    ctx.lineWidth = 1;

                    for (let x = 0; x <= w; x += w / 12) {
                        ctx.beginPath();
                        ctx.moveTo(x, 0);
                        ctx.lineTo(x, h);
                        ctx.stroke();
                    }

                    for (let y = 0; y <= h; y += h / 6) {
                        ctx.beginPath();
                        ctx.moveTo(0, y);
                        ctx.lineTo(w, y);
                        ctx.stroke();
                    }

                    ctx.strokeStyle = '#334155';
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.moveTo(0, h / 2);
                    ctx.lineTo(w, h / 2);
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.moveTo(w / 2, 0);
                    ctx.lineTo(w / 2, h);
                    ctx.stroke();

                    const targetX = ((targetLng + 180) / 360) * w;
                    const targetY = ((-targetLat + 90) / 180) * h;

                    ctx.strokeStyle = isCompleted ? '#10b981' : '#f59e0b';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(targetX, targetY, 8, 0, Math.PI * 2);
                    ctx.stroke();

                    ctx.fillStyle = isCompleted ? '#10b981' : '#f59e0b';
                    ctx.beginPath();
                    ctx.arc(targetX, targetY, 3, 0, Math.PI * 2);
                    ctx.fill();

                    const currentX = ((currentLng + 180) / 360) * w;
                    const currentY = ((-currentLat + 90) / 180) * h;

                    ctx.strokeStyle = '#22d3ee';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(currentX, currentY, 6, 0, Math.PI * 2);
                    ctx.stroke();

                    ctx.fillStyle = '#22d3ee';
                    ctx.beginPath();
                    ctx.arc(currentX, currentY, 2, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.setLineDash([4, 4]);
                    ctx.strokeStyle = 'rgba(34, 211, 238, 0.4)';
                    ctx.beginPath();
                    ctx.moveTo(currentX, currentY);
                    ctx.lineTo(targetX, targetY);
                    ctx.stroke();
                    ctx.setLineDash([]);
                }

                function handleInputChange() {
                    currentLat = parseInt(sliderLat.value, 10);
                    currentLng = parseInt(sliderLng.value, 10);

                    const latDirection = currentLat >= 0 ? 'N' : 'S';
                    const lngDirection = currentLng >= 0 ? 'E' : 'W';

                    valLat.textContent = `${Math.abs(currentLat)}°${latDirection}`;
                    valLng.textContent = `${Math.abs(currentLng)}°${lngDirection}`;

                    updateTimezone(currentLng);
                    drawRadar();
                }

                sliderLat.addEventListener('input', handleInputChange);
                sliderLng.addEventListener('input', handleInputChange);

                btnAiHint.addEventListener('click', () => {
                    alert("💡 Dica da IA: Olhe para o meridiano de Greenwich como o marco zero (0°) e conte as horas para leste (+) ou oeste (-). A ilha está no Hemisfério Sul (Latitude Negativa) e a Oeste de Greenwich (Longitude Negativa)!");
                });

                btnConfirm.addEventListener('click', () => {
                    if (currentLat === targetLat && currentLng === targetLng) {
                        isCompleted = true;
                        drawRadar();
                        btnConfirm.disabled = true;
                        btnConfirm.classList.remove('bg-cyan-600', 'hover:bg-cyan-500');
                        btnConfirm.classList.add('bg-emerald-600', 'text-slate-950', 'cursor-not-allowed');
                        btnConfirm.textContent = "Sincronizado!";
                        postPhaseFeedback.classList.remove('hidden');
                        postPhaseFeedback.classList.add('flex');
                    } else {
                        alert("❌ Coordenadas incorretas! Sinal de radar desalinhado. Ajuste a Latitude e Longitude.");
                    }
                });

                handleInputChange();
            }
        },

        // FASE 4
        {
            phase: 4,
            title: 'Estrutura Interna da Terra e Tectônica de Placas',
            desc: 'Interaja com o Reator das Camadas para descobrir o interior do planeta e simular a colisão de placas tectônicas.',
            type: 'custom',
            render: function(containerId) {
                const container = document.getElementById('gamePlayground') || (typeof containerId === 'string' ? document.getElementById(containerId) : containerId);
                if (!container) return;

                let selectedLayer = null;
                const clickedLayers = new Set();
                let tectonicsActive = false;

                const layersData = {
                    crosta: {
                        name: 'Crosta Terrestre',
                        temp: '0°C a 400°C',
                        composition: 'Rochas sólidas (Granito, Basalto)',
                        desc: 'A camada mais fina e exterior, onde vivemos. É dividida em placas tectônicas que "flutuam" sobre o manto.',
                        color: '#10b981',
                        bgClass: 'bg-emerald-500/20',
                        borderClass: 'border-emerald-500'
                    },
                    manto: {
                        name: 'Manto Terrestre',
                        temp: '1000°C a 3700°C',
                        composition: 'Magma viscoso (Rochas derretidas)',
                        desc: 'Camada intermediária e de grande espessura. Funciona como uma "sopa grossa fervendo" cujas correntes de convecção movem as placas acima.',
                        color: '#f97316',
                        bgClass: 'bg-orange-500/20',
                        borderClass: 'border-orange-500'
                    },
                    nucleo: {
                        name: 'Núcleo (Externo e Interno)',
                        temp: '4400°C a 6000°C+',
                        composition: 'Ferro e Níquel',
                        desc: 'O coração superaquecido do planeta. O núcleo externo é líquido (gera o campo magnético) e o interno é sólido devido à altíssima pressão.',
                        color: '#ef4444',
                        bgClass: 'bg-red-500/20',
                        borderClass: 'border-red-500'
                    }
                };

                container.innerHTML = `
                    <div class="p-6 max-w-4xl mx-auto rounded-xl bg-[#0b192e] glow-card text-slate-100 flex flex-col gap-6 select-none">
                        <div class="flex flex-col md:flex-row items-center gap-4 bg-[#06101e] p-4 rounded-lg border border-cyan-900/50">
                            <div class="w-12 h-12 flex-shrink-0 bg-cyan-950 border border-cyan-500/40 rounded-full flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/20">
                                🤖
                            </div>
                            <div>
                                <h4 class="text-xs font-bold uppercase tracking-wider text-cyan-400">Dica da IA Assistente</h4>
                                <p class="text-sm text-slate-300 italic">
                                    "Pense no Manto como uma sopa grossa fervendo que empurra a casquinha de cima (a crosta)."
                                </p>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                            <div class="flex flex-col items-center justify-center p-6 bg-[#06101e] rounded-xl border border-slate-800 relative min-h-[320px]">
                                <span class="text-xs font-semibold text-slate-400 mb-2">CLIQUE NAS CAMADAS PARA CORTAR O REATOR</span>
                                <div class="relative w-64 h-64 flex items-center justify-center">
                                    <svg viewBox="0 0 200 200" class="w-full h-full drop-shadow-2xl">
                                        <circle id="layer-nucleo" cx="100" cy="100" r="30" fill="#ef4444" class="cursor-pointer hover:opacity-80 transition-all duration-200 stroke-red-300 stroke-2" />
                                        <circle id="layer-manto" cx="100" cy="100" r="65" fill="none" stroke="#f97316" stroke-width="32" class="cursor-pointer hover:opacity-80 transition-all duration-200 opacity-90" />
                                        <circle id="layer-crosta" cx="100" cy="100" r="90" fill="none" stroke="#10b981" stroke-width="12" class="cursor-pointer hover:opacity-80 transition-all duration-200" />
                                        <line x1="100" y1="10" x2="100" y2="190" stroke="#06101e" stroke-width="2" stroke-dasharray="4" />
                                        <line x1="10" y1="100" x2="190" y2="100" stroke="#06101e" stroke-width="2" stroke-dasharray="4" />
                                    </svg>
                                </div>
                            </div>

                            <div id="layer-info-panel" class="p-5 bg-[#06101e] rounded-xl border border-slate-800 min-h-[320px] flex flex-col justify-between">
                                <div id="layer-info-content">
                                    <div class="flex items-center gap-2 mb-3">
                                        <span class="w-3 h-3 rounded-full bg-cyan-500 animate-ping"></span>
                                        <h3 class="text-lg font-bold text-cyan-400">Selecione uma Camada</h3>
                                    </div>
                                    <p class="text-sm text-slate-400 leading-relaxed">
                                        Clique sobre a <strong>Crosta</strong>, <strong>Manto</strong> ou <strong>Núcleo</strong> no diagrama ao lado para examinar a composição interna da Terra.
                                    </p>
                                </div>
                                <div id="progress-indicator" class="text-xs text-slate-500 font-mono mt-4 pt-3 border-t border-slate-800">
                                    Camadas exploradas: <span id="explored-count" class="text-cyan-400 font-bold">0</span>/3
                                </div>
                            </div>
                        </div>

                        <div id="tectonics-section" class="hidden flex-col gap-4 p-5 bg-[#06101e] rounded-xl border border-cyan-900/40">
                            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <h3 class="text-base font-bold text-cyan-300">Simulador de Tectônica de Placas</h3>
                                    <p class="text-xs text-slate-400">Ative o choque entre duas placas continentais impulsionadas pela convecção do Manto.</p>
                                </div>
                                <button id="btn-simulate" class="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-[#06101e] font-extrabold rounded-lg transition-all glow-accent cursor-pointer text-sm">
                                    💥 Colidir Placas Tectônicas
                                </button>
                            </div>

                            <div class="relative h-40 bg-[#0b192e] rounded-lg border border-slate-800 overflow-hidden flex items-end justify-center p-4">
                                <div class="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-orange-600 to-orange-500/40 flex justify-around items-center opacity-60">
                                    <span class="text-xs font-bold text-amber-200 animate-pulse">🔥 Correntes de Convecção (Manto) 🔥</span>
                                </div>

                                <div id="plate-left" class="absolute bottom-10 left-8 w-36 h-10 bg-slate-700 border-t-4 border-emerald-500 rounded-l flex items-center justify-end pr-2 transition-all duration-1000">
                                    <span id="arrow-left" class="text-cyan-400 font-bold text-xl opacity-0 transition-opacity">➡️</span>
                                </div>

                                <div id="plate-right" class="absolute bottom-10 right-8 w-36 h-10 bg-slate-700 border-t-4 border-emerald-500 rounded-r flex items-center justify-start pl-2 transition-all duration-1000">
                                    <span id="arrow-right" class="text-cyan-400 font-bold text-xl opacity-0 transition-opacity">⬅️</span>
                                </div>

                                <div id="mountain-formation" class="absolute bottom-10 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[0px] border-b-amber-700 transition-all duration-1000 opacity-0 z-10"></div>
                            </div>
                        </div>

                        <div id="post-phase-explanation" class="hidden p-5 bg-emerald-950/40 border border-emerald-500/40 rounded-xl flex flex-col gap-2">
                            <h4 class="text-base font-bold text-emerald-400 flex items-center gap-2">
                                <span>🎓</span> Explicação Científica: A Dinâmica Interna
                            </h4>
                            <p class="text-sm text-slate-300 leading-relaxed">
                                O calor intenso do <strong>Núcleo</strong> aquece o magma do <strong>Manto</strong>, gerando correntes de convecção. Esse movimento constante empurra os blocos da <strong>Crosta Terrestre</strong> (as placas tectônicas). Quando duas placas se chocam (limite convergente), a rocha é dobrada e elevada para cima, dando origem a imensas cadeias de montanhas (como o Himalaia e os Andes) e provocando terremotos e vulcanismo!
                            </p>
                        </div>
                    </div>
                `;

                const layerCrosta = container.querySelector('#layer-crosta');
                const layerManto = container.querySelector('#layer-manto');
                const layerNucleo = container.querySelector('#layer-nucleo');
                const layerInfoPanel = container.querySelector('#layer-info-panel');
                const layerInfoContent = container.querySelector('#layer-info-content');
                const exploredCountEl = container.querySelector('#explored-count');
                
                const tectonicsSection = container.querySelector('#tectonics-section');
                const btnSimulate = container.querySelector('#btn-simulate');
                const plateLeft = container.querySelector('#plate-left');
                const plateRight = container.querySelector('#plate-right');
                const arrowLeft = container.querySelector('#arrow-left');
                const arrowRight = container.querySelector('#arrow-right');
                const mountainFormation = container.querySelector('#mountain-formation');
                const postPhaseExplanation = container.querySelector('#post-phase-explanation');

                function selectLayer(key) {
                    selectedLayer = key;
                    clickedLayers.add(key);
                    
                    const data = layersData[key];
                    exploredCountEl.textContent = clickedLayers.size;

                    layerInfoContent.innerHTML = `
                        <div class="p-3 rounded-lg ${data.bgClass} border ${data.borderClass} mb-3">
                            <h3 class="text-lg font-bold" style="color: ${data.color}">${data.name}</h3>
                            <div class="flex gap-4 text-xs font-mono mt-1 text-slate-300">
                                <span>🌡️ Temp: <strong>${data.temp}</strong></span>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <p class="text-slate-200"><strong>Composição:</strong> ${data.composition}</p>
                            <p class="text-slate-300 leading-relaxed">${data.desc}</p>
                        </div>
                    `;

                    if (clickedLayers.size === 3) {
                        tectonicsSection.classList.remove('hidden');
                        tectonicsSection.classList.add('flex');
                    }
                }

                layerCrosta.addEventListener('click', () => selectLayer('crosta'));
                layerManto.addEventListener('click', () => selectLayer('manto'));
                layerNucleo.addEventListener('click', () => selectLayer('nucleo'));

                btnSimulate.addEventListener('click', () => {
                    if (tectonicsActive) return;
                    tectonicsActive = true;
                    btnSimulate.disabled = true;
                    btnSimulate.classList.add('opacity-50', 'cursor-not-allowed');

                    arrowLeft.classList.remove('opacity-0');
                    arrowRight.classList.remove('opacity-0');

                    setTimeout(() => {
                        plateLeft.style.transform = 'translateX(90px)';
                        plateRight.style.transform = 'translateX(-90px)';
                    }, 300);

                    setTimeout(() => {
                        mountainFormation.classList.remove('opacity-0');
                        mountainFormation.style.borderBottomWidth = '70px';
                    }, 1100);

                    setTimeout(() => {
                        postPhaseExplanation.classList.remove('hidden');
                        postPhaseExplanation.scrollIntoView({ behavior: 'smooth' });
                    }, 2000);
                });
            }
        },

        // OUTRAS FASES REGISTADAS
        { phase: 5, title: 'Pirâmide Etária Brasileira', desc: 'Ajuste taxas de natalidade e expectativa de vida.', type: 'generic_sim' },
        { phase: 6, title: 'Placas Tectônicas', desc: 'Encaixe placas para identificar vulcanismo.', type: 'generic_sim' },
        { phase: 7, title: 'Biomas do Nordeste', desc: 'Identifique adaptações da Caatinga.', type: 'generic_sim' },
        { phase: 8, title: 'Urbanização & Conurbação', desc: 'Conecte cidades para formar metrópoles.', type: 'generic_sim' },
        { phase: 9, title: 'Energias Renováveis', desc: 'Posicione aerogeradores de energia eólica.', type: 'generic_sim' },
        { phase: 10, title: 'Geopolítica Global', desc: 'Associe blocos econômicos.', type: 'generic_sim' }
    ],
    '2em': [],
    '3em': []
};

// GATILHO AUTOMÁTICO OTIMIZADO PARA GEOGRAFIA
(function autoAttachPhaseRunner() {
    function tryRenderGeoPhase() {
        const gameModal = document.getElementById('gameSimModal');
        const playground = document.getElementById('gamePlayground');
        
        if (gameModal && !gameModal.classList.contains('hidden') && playground) {
            const phaseTitle = document.getElementById('gameModalTitle')?.textContent || '';
            const geoPhases = window.phasesDatabase?.['geografia']?.['1em'];
            if (!geoPhases) return;
            
            if (phaseTitle.includes('A Vida na Pré-História') && !playground.querySelector('#slots-container')) {
                geoPhases[0].render('gamePlayground');
            } else if (phaseTitle.includes('Cartografia: O Mapeador de Mundos') && !playground.querySelector('#mapTitle')) {
                geoPhases[1].render('gamePlayground');
            } else if (phaseTitle.includes('Coordenadas Geográficas') && !playground.querySelector('#radarCanvas')) {
                geoPhases[2].render('gamePlayground');
            } else if (phaseTitle.includes('Estrutura Interna da Terra') && !playground.querySelector('#layer-info-panel')) {
                geoPhases[3].render('gamePlayground');
            }
        }
    }

    const initObserver = () => {
        const gameModal = document.getElementById('gameSimModal');
        if (!gameModal) return;
        const observer = new MutationObserver(tryRenderGeoPhase);
        observer.observe(gameModal, { attributes: true, attributeFilter: ['class'] });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initObserver);
    } else {
        initObserver();
    }
})();