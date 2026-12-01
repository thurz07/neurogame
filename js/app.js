// ESTADO GLOBAL
let currentUser = {
    name: 'Estudante',
    avatar: 'Cientista',
    avatarIcon: 'fa-user-astronaut',
    coins: 0,
    level: 1,
    completedPhases: []
};

let currentGrade = '1em';

// DEFINIÇÃO DAS MATÉRIAS (INCLUINDO MATEMÁTICA)
const subjects = [
    { id: 'matematica', name: 'Matemática', icon: 'fa-calculator', color: 'text-blue-400', border: 'border-blue-500/30' },
    { id: 'quimica', name: 'Química', icon: 'fa-flask', color: 'text-emerald-400', border: 'border-emerald-500/30' },
    { id: 'fisica', name: 'Física', icon: 'fa-atom', color: 'text-cyan-400', border: 'border-cyan-500/30' },
    { id: 'biologia', name: 'Biologia', icon: 'fa-dna', color: 'text-green-400', border: 'border-green-500/30' },
    { id: 'geografia', name: 'Geografia', icon: 'fa-earth-americas', color: 'text-amber-400', border: 'border-amber-500/30' },
    { id: 'historia', name: 'História', icon: 'fa-landmark', color: 'text-yellow-500', border: 'border-yellow-500/30' },
    { id: 'filosofia', name: 'Filosofia', icon: 'fa-brain', color: 'text-purple-400', border: 'border-purple-500/30' },
    { id: 'sociologia', name: 'Sociologia', icon: 'fa-users', color: 'text-indigo-400', border: 'border-indigo-500/30' },
    { id: 'portugues', name: 'Língua Portuguesa', icon: 'fa-book', color: 'text-rose-400', border: 'border-rose-500/30' },
    { id: 'artes', name: 'Artes', icon: 'fa-palette', color: 'text-fuchsia-400', border: 'border-fuchsia-500/30' },
    { id: 'ingles', name: 'Língua Inglesa', icon: 'fa-language', color: 'text-sky-400', border: 'border-sky-500/30' },
    { id: 'edfisica', name: 'Educação Física', icon: 'fa-person-running', color: 'text-orange-400', border: 'border-orange-500/30' }
];

function selectAvatar(name, icon) {
    AudioEngine.playClick();
    currentUser.avatar = name;
    currentUser.avatarIcon = icon;

    document.querySelectorAll('.avatar-option').forEach(btn => {
        btn.className = 'avatar-option p-3 rounded-2xl border-2 border-slate-700 bg-neuro-deep/50 flex flex-col items-center gap-1 transition-all';
        btn.querySelector('i').className = `fa-solid ${btn.querySelector('i').getAttribute('data-icon') || 'fa-user'} text-2xl text-slate-400`;
        btn.querySelector('span').className = 'text-[10px] font-bold text-slate-400';
    });

    const activeBtn = event.currentTarget;
    activeBtn.className = 'avatar-option p-3 rounded-2xl border-2 border-neuro-accent bg-neuro-blue flex flex-col items-center gap-1 transition-all';
    activeBtn.querySelector('i').className = `fa-solid ${icon} text-2xl text-neuro-accent`;
    activeBtn.querySelector('span').className = 'text-[10px] font-bold text-white';
}

function handleLogin(e) {
    e.preventDefault();
    AudioEngine.playSuccess();
    const nameInput = document.getElementById('userNameInput').value.trim();
    if (nameInput) currentUser.name = nameInput;

    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('dashboardScreen').classList.remove('hidden');

    updateUserInterface();
    renderSubjects();
}

function updateUserInterface() {
    document.getElementById('welcomeMessage').innerText = `Olá, ${currentUser.name}! Seja bem-vindo, vamos começar a sua jornada!`;
    
    const navArea = document.getElementById('navUserArea');
    navArea.innerHTML = `
        <div class="flex items-center gap-2 bg-neuro-darkCard border border-neuro-blue py-1.5 px-3 rounded-xl">
            <div class="w-8 h-8 rounded-lg bg-neuro-accent text-neuro-deep flex items-center justify-center font-black">
                <i class="fa-solid ${currentUser.avatarIcon}"></i>
            </div>
            <div class="text-left hidden sm:block">
                <span class="block text-xs font-bold text-white leading-tight">${currentUser.name}</span>
                <span class="block text-[10px] text-neuro-lightCyan">${currentUser.avatar}</span>
            </div>
        </div>
        <button onclick="logout()" title="Trocar Conta" class="w-9 h-9 rounded-xl bg-neuro-blue/60 hover:bg-rose-500/20 hover:text-rose-400 border border-neuro-blue text-slate-400 flex items-center justify-center transition-all">
            <i class="fa-solid fa-right-from-bracket"></i>
        </button>
    `;

    document.getElementById('userCoins').innerText = currentUser.coins;
    document.getElementById('userLevel').innerText = currentUser.level;
    document.getElementById('phasesCompleted').innerText = `${currentUser.completedPhases.length}/120`;
}

function logout() {
    AudioEngine.playClick();
    document.getElementById('dashboardScreen').classList.add('hidden');
    document.getElementById('loginScreen').classList.remove('hidden');
}

function changeGrade(grade) {
    AudioEngine.playClick();
    currentGrade = grade;
    document.querySelectorAll('.grade-btn').forEach(btn => {
        btn.className = 'grade-btn px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all bg-neuro-blue text-slate-300 hover:text-white';
    });
    const activeBtn = document.querySelector(`.grade-btn[data-grade="${grade}"]`);
    if(activeBtn) {
        activeBtn.className = 'grade-btn active px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all bg-neuro-accent text-neuro-deep font-extrabold';
    }
    renderSubjects();
}

function renderSubjects() {
    const grid = document.getElementById('subjectsGrid');
    grid.innerHTML = '';

    subjects.forEach(sub => {
        grid.innerHTML += `
            <div class="bg-neuro-darkCard border ${sub.border} hover:border-neuro-accent rounded-2xl p-5 transition-all flex flex-col justify-between group glow-card">
                <div>
                    <div class="flex items-center justify-between mb-3">
                        <div class="w-12 h-12 rounded-2xl bg-neuro-deep border border-neuro-blue flex items-center justify-center ${sub.color} text-2xl group-hover:scale-110 transition-transform">
                            <i class="fa-solid ${sub.icon}"></i>
                        </div>
                        <span class="px-2.5 py-1 rounded-full bg-neuro-deep text-[10px] font-bold text-neuro-accent border border-neuro-blue">10 Fases</span>
                    </div>
                    <h4 class="font-heading font-bold text-base text-white mb-1">${sub.name}</h4>
                    <p class="text-xs text-slate-400 line-clamp-2">Acesse simulações lúdicas e questões com suporte visual TEA.</p>
                </div>

                <button onclick="openPhasesList('${sub.id}')" class="mt-4 w-full py-2.5 bg-neuro-button hover:bg-neuro-accent hover:text-neuro-deep text-white font-heading font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2">
                    <span>Mapa de Fases</span>
                    <i class="fa-solid fa-chevron-right text-xs"></i>
                </button>
            </div>
        `;
    });
}

function openPhasesList(subjectId) {
    AudioEngine.playClick();
    const sub = subjects.find(s => s.id === subjectId) || subjects[0];
    
    // Busca na base de dados carregada
    const rawPhases = (window.phasesDatabase[subjectId] && window.phasesDatabase[subjectId][currentGrade]) ? window.phasesDatabase[subjectId][currentGrade] : [];
    
    // Garante 10 fases exibidas
    const phases = Array.from({length: 10}, (_, i) => {
        return rawPhases[i] || { phase: i + 1, title: `Fase ${i + 1}: Conteúdo Prático`, desc: 'Exercício gamificado adaptado.', type: 'generic_sim' };
    });

    document.getElementById('modalSubjectTitle').innerText = sub.name;
    document.getElementById('modalSubjectIcon').className = `w-10 h-10 rounded-xl bg-neuro-deep border border-neuro-accent flex items-center justify-center ${sub.color} text-xl`;
    document.getElementById('modalSubjectIcon').innerHTML = `<i class="fa-solid ${sub.icon}"></i>`;
    
    const gradeNames = { '1em': '1º Ano Ensino Médio', '2em': '2º Ano Ensino Médio', '3em': '3º EM (ENEM / SSA)' };
    document.getElementById('modalGradeBadge').innerText = gradeNames[currentGrade] || '1º Ano EM';

    const container = document.getElementById('phasesListContainer');
    container.innerHTML = '';

    phases.forEach(p => {
        const isCompleted = currentUser.completedPhases.includes(`${subjectId}_${currentGrade}_${p.phase}`);
        container.innerHTML += `
            <div class="p-4 rounded-2xl bg-neuro-navy border ${isCompleted ? 'border-emerald-500/50' : 'border-neuro-blue'} flex items-center justify-between gap-4 hover:border-neuro-accent/60 transition-all">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl ${isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-neuro-deep text-neuro-accent border border-neuro-blue'} flex items-center justify-center font-black text-sm shrink-0">
                        ${isCompleted ? '<i class="fa-solid fa-check"></i>' : p.phase}
                    </div>
                    <div>
                        <h5 class="font-bold text-sm text-white">${p.title}</h5>
                        <p class="text-xs text-slate-400 line-clamp-1">${p.desc}</p>
                    </div>
                </div>

                <button onclick="launchGame('${subjectId}', ${p.phase})" class="px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all shrink-0 ${isCompleted ? 'bg-neuro-blue text-slate-300 hover:bg-neuro-accent hover:text-neuro-deep' : 'bg-neuro-accent text-neuro-deep hover:bg-white'}">
                    ${isCompleted ? 'Refazer' : 'Jogar'}
                </button>
            </div>
        `;
    });

    document.getElementById('phasesModal').classList.remove('hidden');
}

function closePhasesModal() {
    AudioEngine.playClick();
    document.getElementById('phasesModal').classList.add('hidden');
}

function closeGameModal() {
    AudioEngine.playClick();
    document.getElementById('gameSimModal').classList.add('hidden');
}

function launchGame(subjectId, phaseNum) {
    AudioEngine.playClick();
    closePhasesModal();

    const rawPhases = (window.phasesDatabase[subjectId] && window.phasesDatabase[subjectId][currentGrade]) ? window.phasesDatabase[subjectId][currentGrade] : [];
    const p = rawPhases.find(item => item.phase === phaseNum) || { phase: phaseNum, title: `Fase ${phaseNum}`, desc: 'Atividade prática de fixação.', type: 'generic_sim' };

    document.getElementById('gameModalPhaseNum').innerText = `${subjectId.toUpperCase()} • FASE ${phaseNum}`;
    document.getElementById('gameModalTitle').innerText = p.title;

    const playground = document.getElementById('gamePlayground');
    playground.innerHTML = '';

    renderGenericGame(playground, subjectId, phaseNum, p.title, p.desc);
    document.getElementById('gameSimModal').classList.remove('hidden');
}

function renderGenericGame(container, subId, phaseNum, title, desc) {
    container.innerHTML = `
        <div class="space-y-4 text-center my-auto">
            <div class="w-16 h-16 rounded-2xl bg-neuro-blue/50 border border-neuro-accent mx-auto flex items-center justify-center text-neuro-accent text-3xl mb-2">
                <i class="fa-solid fa-gamepad"></i>
            </div>
            <h4 class="font-bold text-lg text-white">${title}</h4>
            <p class="text-xs text-slate-300 max-w-md mx-auto">${desc}</p>

            <div class="bg-neuro-navy p-4 rounded-2xl border border-neuro-blue text-left space-y-2 max-w-md mx-auto my-4">
                <span class="text-[10px] font-bold text-neuro-accent uppercase tracking-wider">Questão de Fixação ENEM / SSA:</span>
                <p class="text-xs text-slate-200">Qual o princípio pedagógico fundamental aplicável a este módulo didático?</p>

                <div class="space-y-1.5 pt-2">
                    <button onclick="completePhase('${subId}', ${phaseNum})" class="w-full text-left p-2.5 bg-neuro-deep hover:bg-neuro-blue border border-neuro-blue rounded-xl text-xs text-slate-200 hover:text-white transition-all flex items-center justify-between">
                        <span>A) Aplicação prática e raciocínio lógico gamificado</span>
                        <i class="fa-solid fa-check text-emerald-400"></i>
                    </button>
                    <button onclick="AudioEngine.playError()" class="w-full text-left p-2.5 bg-neuro-deep border border-neuro-blue rounded-xl text-xs text-slate-400">
                        <span>B) Memorização mecânica sem contexto</span>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function completePhase(subjectId, phaseNum) {
    AudioEngine.playSuccess();
    const phaseKey = `${subjectId}_${currentGrade}_${phaseNum}`;
    if (!currentUser.completedPhases.includes(phaseKey)) {
        currentUser.completedPhases.push(phaseKey);
        currentUser.coins += 50;
        currentUser.level = Math.floor(currentUser.completedPhases.length / 5) + 1;
    }

    updateUserInterface();
    closeGameModal();
}

window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('loginScreen').classList.remove('hidden');
});