function getDB() {
    const saved = localStorage.getItem('academic_v23_db');
    if (saved) return new Map(JSON.parse(saved));
    return new Map(studentRaw.map(s => [s.id, { 
        ...s, 
        subjects: facultySubjects.reduce((acc, sub) => ({ 
            ...acc, 
            [sub]: { attendance: {}, dailyTests: {}, midProject: 0, endProject: 0, assignment: 0, externalExam: 0 } 
        }), {}) 
    }]));
}

let StudentDB = getDB();
let currentRole = 'student', activeSubject = '', activeModule = 'attendance', loggedInUID = '';

function sync() { localStorage.setItem('academic_v23_db', JSON.stringify(Array.from(StudentDB.entries()))); }

function handleLogin(e) {
    e.preventDefault();
    const id = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();
    if (currentRole === 'faculty') {
        const sub = facultySubjects.find(s => s.toLowerCase() === id.toLowerCase());
        if (sub && pass === id) { activeSubject = sub; initPortal(`${sub} Faculty`, sub.slice(0, 3), 'faculty'); }
        else alert("Access Denied");
    } else {
        const roll = id.padStart(2, '0');
        if (StudentDB.has(roll) && pass === roll) { loggedInUID = roll; initPortal(StudentDB.get(roll).name, roll, 'student'); }
        else alert("Invalid Roll No");
    }
}

function initPortal(name, id, role) {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('portal-screen').classList.remove('hidden');
    document.getElementById('welcome-msg').innerText = name.split(' ')[0];
    document.getElementById('user-display').innerText = id;
    const nav = document.getElementById('nav-menu');
    if (role === 'faculty') {
        document.getElementById('role-tag').innerText = `Lead Faculty: ${activeSubject}`;
        nav.innerHTML = `
            <button onclick="switchModule('attendance')" class="w-full flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-white/10 font-black text-[11px] uppercase transition-all"><i data-lucide="calendar"></i> Attendance</button>
            <button onclick="switchModule('daily-test')" class="w-full flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-white/10 font-black text-[11px] uppercase transition-all"><i data-lucide="edit-3"></i> Daily Tests (30%)</button>
            <button onclick="switchModule('mid-project')" class="w-full flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-white/10 font-black text-[11px] uppercase transition-all"><i data-lucide="layers"></i> Mid Project (10)</button>
            <button onclick="switchModule('end-project')" class="w-full flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-white/10 font-black text-[11px] uppercase transition-all"><i data-lucide="box"></i> End Project (20)</button>
            <button onclick="switchModule('assignment')" class="w-full flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-white/10 font-black text-[11px] uppercase transition-all"><i data-lucide="book-open"></i> Assignment (10)</button>
            <button onclick="switchModule('external')" class="w-full flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-white/10 font-black text-[11px] uppercase transition-all"><i data-lucide="graduation-cap"></i> External (100)</button>`;
        document.getElementById('faculty-view').classList.remove('hidden');
        switchModule('attendance');
    } else {
        document.getElementById('role-tag').innerText = 'Student Profile';
        nav.innerHTML = `<button class="w-full flex items-center gap-4 px-6 py-4 rounded-2xl bg-white/10 font-black text-[11px] uppercase transition-all"><i data-lucide="layout"></i> Analytics</button>`;
        document.getElementById('student-view').classList.remove('hidden');
        renderStudentAnalytics();
    }
    lucide.createIcons();
}

function switchModule(mod) {
    activeModule = mod;
    document.getElementById('module-title').innerText = mod.replace('-', ' ') + " Ledger";
    document.getElementById('attendance-controls').style.display = mod === 'attendance' ? 'flex' : 'none';
    document.getElementById('date-picker-container').style.display = (mod === 'attendance' || mod === 'daily-test') ? 'flex' : 'none';
    document.getElementById('action-slot').style.display = (mod === 'attendance') ? 'block' : 'none';
    renderRoster();
}

function renderRoster() {
    const body = document.getElementById('roster-body');
    const date = document.getElementById('action-date').value || new Date().toISOString().split('T')[0];
    const slot = document.getElementById('action-slot').value;
    body.innerHTML = Array.from(StudentDB.values()).map(s => {
        const data = s.subjects[activeSubject];
        let controlHTML = '';
        
        if (activeModule === 'attendance') {
            const status = data.attendance[`${date}-${slot}`];
            controlHTML = `<div class="flex items-center justify-center gap-2">
                <button onclick="updateAttendance('${s.id}', true)" class="w-10 h-10 rounded-xl font-black ${status === true ? 'btn-active-p' : 'bg-slate-100 text-slate-400'}">P</button>
                <button onclick="updateAttendance('${s.id}', false)" class="w-10 h-10 rounded-xl font-black ${status === false ? 'btn-active-a' : 'bg-slate-100 text-slate-400'}">A</button>
            </div>`;
        } else if (activeModule === 'daily-test') {
            const val = data.dailyTests[date] || { score: '', total: '' };
            controlHTML = `<div class="flex items-center justify-center gap-2"><input type="number" value="${val.score}" onchange="updateDailyTest('${s.id}',this.value,'score')" class="w-16 p-2 bg-slate-50 text-center rounded-lg border"> / <input type="number" value="${val.total}" onchange="updateDailyTest('${s.id}',this.value,'total')" class="w-16 p-2 bg-slate-50 text-center rounded-lg border"></div>`;
        } else {
            let val = 0, max = 100;
            if (activeModule === 'mid-project') { val = data.midProject; max = 10; }
            else if (activeModule === 'end-project') { val = data.endProject; max = 20; }
            else if (activeModule === 'assignment') { val = data.assignment; max = 10; }
            else if (activeModule === 'external') { val = data.externalExam; max = 100; }
            controlHTML = `<div class="flex items-center justify-center gap-2"><input type="number" max="${max}" value="${val}" onchange="updateGeneric('${s.id}',this.value)" class="w-24 p-2 bg-slate-50 text-center rounded-lg border"> <span class="text-slate-400">/ ${max}</span></div>`;
        }
        return `<tr class="bg-white rounded-2xl shadow-sm"><td class="px-6 py-4 text-indigo-600">${s.id}</td><td class="px-6 py-4 uppercase">${s.name}</td><td class="text-center">${controlHTML}</td></tr>`;
    }).join('');
}

function updateAttendance(roll, status) {
    const date = document.getElementById('action-date').value || new Date().toISOString().split('T')[0];
    const slot = document.getElementById('action-slot').value;
    StudentDB.get(roll).subjects[activeSubject].attendance[`${date}-${slot}`] = status;
    sync(); renderRoster();
}

function quickFill(status) {
    const date = document.getElementById('action-date').value || new Date().toISOString().split('T')[0];
    const slot = document.getElementById('action-slot').value;
    StudentDB.forEach(s => s.subjects[activeSubject].attendance[`${date}-${slot}`] = status);
    sync(); renderRoster();
}

function bulkUndo() {
    const date = document.getElementById('action-date').value || new Date().toISOString().split('T')[0];
    const slot = document.getElementById('action-slot').value;
    StudentDB.forEach(s => delete s.subjects[activeSubject].attendance[`${date}-${slot}`]);
    sync(); renderRoster();
}

function updateDailyTest(roll, val, field) {
    const date = document.getElementById('action-date').value || new Date().toISOString().split('T')[0];
    const s = StudentDB.get(roll).subjects[activeSubject];
    if (!s.dailyTests[date]) s.dailyTests[date] = { score: 0, total: 100 };
    s.dailyTests[date][field] = parseFloat(val) || 0;
    sync();
}

function updateGeneric(roll, val) {
    const s = StudentDB.get(roll).subjects[activeSubject];
    const num = parseFloat(val) || 0;
    if (activeModule === 'mid-project') s.midProject = num;
    else if (activeModule === 'end-project') s.endProject = num;
    else if (activeModule === 'assignment') s.assignment = num;
    else if (activeModule === 'external') s.externalExam = num;
    sync();
}

function renderStudentAnalytics() {
    const s = StudentDB.get(loggedInUID);
    const container = document.getElementById('student-stats-container');
    let totalGPA = 0;

    container.innerHTML = Object.keys(s.subjects).map(sub => {
        const d = s.subjects[sub], att = Object.values(d.attendance);
        const attP = att.length > 0 ? (att.filter(v=>v).length/att.length*100).toFixed(0) : 0;
        
        // Calculations (Stay internal but hidden from detailed UI cards)
        const allTestPercentages = Object.values(d.dailyTests).map(t => (t.score / t.total) * 100);
        const top5 = allTestPercentages.sort((a, b) => b - a).slice(0, 5);
        const avgTop5 = top5.length > 0 ? (top5.reduce((a, b) => a + b, 0) / top5.length) : 0;
        const dailyTestWeight = (avgTop5 / 100) * 30; 

        const externalWeight = (d.externalExam / 100) * 30; // 30% of 100 marks

        const midP = d.midProject || 0; 
        const endP = d.endProject || 0; 
        const asgn = d.assignment || 0; 

        const totalMarks = dailyTestWeight + externalWeight + midP + endP + asgn;
        const subGPA = totalMarks / 10;
        totalGPA += subGPA;

        // Hidden externalExam score card from grid
        return `<div class="glass-card rounded-[3rem] overflow-hidden shadow-xl border border-slate-100">
            <div class="accent-gradient p-8 text-white flex justify-between items-center">
                <div><h3 class="text-2xl font-black italic uppercase">${sub}</h3><p class="text-[9px] opacity-70 font-bold uppercase tracking-widest">Performance Metrics</p></div>
                <div class="text-4xl font-black italic">${subGPA.toFixed(2)}</div>
            </div>
            <div class="p-8 grid grid-cols-2 md:grid-cols-5 gap-4">
                <div class="bg-slate-50 p-4 rounded-2xl text-center">
                    <p class="text-[8px] uppercase font-black text-slate-400">Attendance</p>
                    <p class="font-black text-lg text-indigo-600">${attP}%</p>
                </div>
                <div class="bg-slate-50 p-4 rounded-2xl text-center">
                    <p class="text-[8px] uppercase font-black text-slate-400">Tests (30%)</p>
                    <p class="font-black text-lg text-slate-700">${dailyTestWeight.toFixed(1)}</p>
                </div>
                <div class="bg-slate-50 p-4 rounded-2xl text-center">
                    <p class="text-[8px] uppercase font-black text-slate-400">Mid Proj (10)</p>
                    <p class="font-black text-lg text-slate-700">${midP}</p>
                </div>
                <div class="bg-slate-50 p-4 rounded-2xl text-center">
                    <p class="text-[8px] uppercase font-black text-slate-400">End Proj (20)</p>
                    <p class="font-black text-lg text-slate-700">${endP}</p>
                </div>
                <div class="bg-slate-50 p-4 rounded-2xl text-center">
                    <p class="text-[8px] uppercase font-black text-slate-400">Asgn (10)</p>
                    <p class="font-black text-lg text-slate-700">${asgn}</p>
                </div>
            </div>
        </div>`;
    }).join('');
    
    const finalIndex = (totalGPA / 7).toFixed(2);
    document.getElementById('student-gpa-val').innerText = finalIndex;
    lucide.createIcons();
}

function setRole(role) {
    currentRole = role;
    document.getElementById('btn-std').className = `flex-1 py-3 text-[10px] font-black rounded-xl ${role === 'student' ? 'bg-white text-indigo-600' : 'opacity-50 text-white'}`;
    document.getElementById('btn-fac').className = `flex-1 py-3 text-[10px] font-black rounded-xl ${role === 'faculty' ? 'bg-white text-indigo-600' : 'opacity-50 text-white'}`;
}
