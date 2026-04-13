// ===== STATE =====
let examData = null;
let currentQuestions = [];
let currentIndex = 0;
let answers = {};
let areaStats = {};
let questionsPerArea = 10;
let transversalQtyPerArea = 10;
let realesQtyPerArea = 15;
let internetQtyPerArea = 15;
let practicaQtyPerArea = 15;
let isTransversalExam = false;
let lastExamQuestions = []; // saved copy for retry
let lastExamAreaStats = {};

// ===== COUNTDOWN =====
function updateCountdown() {
  const examDate = new Date('2026-03-27T09:00:00');
  const now = new Date();
  const diff = examDate - now;
  const el = document.getElementById('countdown');
  if (diff <= 0) {
    el.textContent = 'El examen es hoy. Mucho éxito!';
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  el.textContent = `Faltan ${days} días y ${hours} horas para tu examen`;
}
updateCountdown();
setInterval(updateCountdown, 60000);

// ===== NAVIGATION =====
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function goHome() {
  showScreen('main-menu');
}

// ===== EXAM MENU =====
function showExamMenu() {
  showScreen('exam-menu');
}

// ===== EXAM SETUP =====
function startExamSetup() {
  showScreen('exam-setup');
}

function changeQty(delta) {
  questionsPerArea = Math.max(5, Math.min(100, questionsPerArea + delta));
  document.getElementById('qty-display').textContent = questionsPerArea;
}

// ===== MODULE EXAM =====
let selectedModuleKey = '';
let moduleQty = 15;

async function showModules() {
  showScreen('modules-screen');
  try {
    const res = await fetch('/api/modules');
    const data = await res.json();
    const container = document.getElementById('modules-list');
    container.innerHTML = '';

    const icons = {
      redes: '&#127760;',
      metodologias: '&#9881;',
      calidad: '&#9989;',
      empresarial: '&#127970;',
      basesdatos: '&#128451;',
      seguridad: '&#128274;',
      proyectos: '&#128203;',
      programacion: '&#128187;'
    };

    selectedModules = {};
    allModulesData = {};
    moduleQty = 15;
    document.getElementById('module-qty-display').textContent = moduleQty;
    const btn = document.getElementById('modules-start-btn');
    btn.disabled = true;
    btn.textContent = 'Selecciona al menos un módulo';

    Object.entries(data).forEach(([key, mod]) => {
      allModulesData[key] = null; // will fetch on demand
      const card = document.createElement('div');
      card.className = 'module-card';
      card.dataset.key = key;
      card.innerHTML = `
        <div class="module-check-icon">&#10003;</div>
        <div style="font-size:2rem;margin-bottom:8px">${icons[key] || '&#128218;'}</div>
        <h3>${mod.name}</h3>
        <p class="module-count">${mod.total} preguntas disponibles</p>
      `;
      card.onclick = () => toggleModule(key);
      container.appendChild(card);
    });
  } catch (e) {
    document.getElementById('modules-list').innerHTML = '<p>Error al cargar los módulos</p>';
  }
}

let selectedModules = {};
let allModulesData = {};

function toggleModule(key) {
  if (selectedModules[key]) {
    delete selectedModules[key];
  } else {
    selectedModules[key] = true;
  }

  // Update card visual
  const card = document.querySelector(`.module-card[data-key="${key}"]`);
  if (card) card.classList.toggle('selected', !!selectedModules[key]);

  // Update button state
  const count = Object.keys(selectedModules).length;
  const btn = document.getElementById('modules-start-btn');
  if (count > 0) {
    btn.disabled = false;
    btn.textContent = `Iniciar ${count} módulo${count > 1 ? 's' : ''} seleccionado${count > 1 ? 's' : ''}`;
  } else {
    btn.disabled = true;
    btn.textContent = 'Selecciona al menos un módulo';
  }
}

function changeModuleQty(delta) {
  moduleQty = Math.max(5, Math.min(50, moduleQty + delta));
  document.getElementById('module-qty-display').textContent = moduleQty;
}

async function startModuleExam() {
  const keys = Object.keys(selectedModules);
  if (keys.length === 0) return;

  isTransversalExam = false;
  currentQuestions = [];
  areaStats = {};
  answers = {};

  try {
    for (const key of keys) {
      if (!allModulesData[key]) {
        const res = await fetch('/api/modules/' + key);
        allModulesData[key] = await res.json();
      }
      const data = allModulesData[key];
      const qs = data.questions.slice(0, moduleQty);
      areaStats[key] = { name: data.name, total: qs.length, correct: 0 };
      qs.forEach(q => {
        currentQuestions.push({ ...q, area: key, areaName: data.name });
      });
    }

    for (let i = currentQuestions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [currentQuestions[i], currentQuestions[j]] = [currentQuestions[j], currentQuestions[i]];
    }

    currentIndex = 0;
    showScreen('exam-screen');
    renderQuestion();
  } catch (e) {
    alert('Error al cargar las preguntas del módulo');
  }
}

// ===== REAL EXAM SETUP =====
function startRealesSetup() {
  showScreen('reales-setup');
}

function changeRealesQty(delta) {
  realesQtyPerArea = Math.max(5, Math.min(84, realesQtyPerArea + delta));
  document.getElementById('reales-qty-display').textContent = realesQtyPerArea;
}

async function startRealesExam() {
  const checked = document.querySelectorAll('#reales-setup .area-check input:checked');
  const selectedAreas = Array.from(checked).map(c => c.value);

  if (selectedAreas.length === 0) {
    alert('Selecciona al menos un área');
    return;
  }

  try {
    const res = await fetch('/api/exam-reales');
    examData = await res.json();
  } catch (e) {
    alert('Error al cargar las preguntas');
    return;
  }

  isTransversalExam = false;
  currentQuestions = [];
  areaStats = {};
  answers = {};

  selectedAreas.forEach(area => {
    const areaData = examData[area];
    if (!areaData) return;
    const qs = areaData.questions.slice(0, realesQtyPerArea);
    areaStats[area] = { name: areaData.name, total: qs.length, correct: 0 };
    qs.forEach(q => {
      currentQuestions.push({ ...q, area: area, areaName: areaData.name });
    });
  });

  for (let i = currentQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentQuestions[i], currentQuestions[j]] = [currentQuestions[j], currentQuestions[i]];
  }

  currentIndex = 0;
  showScreen('exam-screen');
  renderQuestion();
}

// ===== PRACTICA CENEVAL SETUP =====
function startPracticaSetup() {
  showScreen('practica-setup');
}

function changePracticaQty(delta) {
  practicaQtyPerArea = Math.max(5, Math.min(50, practicaQtyPerArea + delta));
  document.getElementById('practica-qty-display').textContent = practicaQtyPerArea;
}

async function startPracticaExam() {
  const checked = document.querySelectorAll('#practica-setup .area-check input:checked');
  const selectedAreas = Array.from(checked).map(c => c.value);

  if (selectedAreas.length === 0) {
    alert('Selecciona al menos un área');
    return;
  }

  try {
    const res = await fetch('/api/exam-practica');
    examData = await res.json();
  } catch (e) {
    alert('Error al cargar las preguntas');
    return;
  }

  isTransversalExam = false;
  currentQuestions = [];
  areaStats = {};
  answers = {};

  selectedAreas.forEach(area => {
    const areaData = examData[area];
    if (!areaData) return;
    const qs = areaData.questions.slice(0, practicaQtyPerArea);
    areaStats[area] = { name: areaData.name, total: qs.length, correct: 0 };
    qs.forEach(q => {
      currentQuestions.push({ ...q, area: area, areaName: areaData.name });
    });
  });

  for (let i = currentQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentQuestions[i], currentQuestions[j]] = [currentQuestions[j], currentQuestions[i]];
  }

  currentIndex = 0;
  showScreen('exam-screen');
  renderQuestion();
}

// ===== CENEVAL EXAM SETUP =====
function startCenevalSetup() {
  showScreen('ceneval-setup');
}

async function startCenevalExam() {
  const checked = document.querySelectorAll('#ceneval-setup .area-check input:checked');
  const selectedAreas = Array.from(checked).map(c => c.value);

  if (selectedAreas.length === 0) {
    alert('Selecciona al menos un area');
    return;
  }

  try {
    const res = await fetch('/api/exam-ceneval');
    examData = await res.json();
  } catch (e) {
    alert('Error al cargar las preguntas');
    return;
  }

  isTransversalExam = false;
  currentQuestions = [];
  areaStats = {};
  answers = {};

  selectedAreas.forEach(area => {
    const areaData = examData[area];
    if (!areaData) return;
    const qs = areaData.questions;
    areaStats[area] = { name: areaData.name, total: qs.length, correct: 0 };
    qs.forEach(q => {
      currentQuestions.push({ ...q, area: area, areaName: areaData.name });
    });
  });

  for (let i = currentQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentQuestions[i], currentQuestions[j]] = [currentQuestions[j], currentQuestions[i]];
  }

  currentIndex = 0;
  showScreen('exam-screen');
  renderQuestion();
}

// ===== INTERNET EXAM SETUP =====
function startInternetSetup() {
  showScreen('internet-setup');
}

function changeInternetQty(delta) {
  internetQtyPerArea = Math.max(5, Math.min(50, internetQtyPerArea + delta));
  document.getElementById('internet-qty-display').textContent = internetQtyPerArea;
}

async function startInternetExam() {
  const checked = document.querySelectorAll('#internet-setup .area-check input:checked');
  const selectedAreas = Array.from(checked).map(c => c.value);

  if (selectedAreas.length === 0) {
    alert('Selecciona al menos un area');
    return;
  }

  try {
    const res = await fetch('/api/exam-internet');
    examData = await res.json();
  } catch (e) {
    alert('Error al cargar las preguntas');
    return;
  }

  isTransversalExam = false;
  currentQuestions = [];
  areaStats = {};
  answers = {};

  selectedAreas.forEach(area => {
    const areaData = examData[area];
    if (!areaData) return;
    const qs = areaData.questions.slice(0, internetQtyPerArea);
    areaStats[area] = { name: areaData.name, total: qs.length, correct: 0 };
    qs.forEach(q => {
      currentQuestions.push({ ...q, area: area, areaName: areaData.name });
    });
  });

  for (let i = currentQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentQuestions[i], currentQuestions[j]] = [currentQuestions[j], currentQuestions[i]];
  }

  currentIndex = 0;
  showScreen('exam-screen');
  renderQuestion();
}

// ===== TRANSVERSAL EXAM SETUP =====
function startTransversalSetup() {
  showScreen('transversal-setup');
}

function changeTransversalQty(delta) {
  transversalQtyPerArea = Math.max(5, Math.min(100, transversalQtyPerArea + delta));
  document.getElementById('transversal-qty-display').textContent = transversalQtyPerArea;
}

async function startTransversalExam() {
  const checked = document.querySelectorAll('#transversal-setup .area-check input:checked');
  const selectedAreas = Array.from(checked).map(c => c.value);

  if (selectedAreas.length === 0) {
    alert('Selecciona al menos un area');
    return;
  }

  try {
    const res = await fetch('/api/exam-transversal');
    examData = await res.json();
  } catch (e) {
    alert('Error al cargar las preguntas');
    return;
  }

  isTransversalExam = true;
  currentQuestions = [];
  areaStats = {};
  answers = {};

  selectedAreas.forEach(area => {
    const areaData = examData[area];
    if (!areaData) return;
    const qs = areaData.questions.slice(0, transversalQtyPerArea);
    areaStats[area] = { name: areaData.name, total: qs.length, correct: 0 };
    qs.forEach(q => {
      currentQuestions.push({ ...q, area: area, areaName: areaData.name });
    });
  });

  for (let i = currentQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentQuestions[i], currentQuestions[j]] = [currentQuestions[j], currentQuestions[i]];
  }

  currentIndex = 0;
  showScreen('exam-screen');
  renderQuestion();
}

// ===== START EXAM =====
async function startExam() {
  const checked = document.querySelectorAll('#exam-setup .area-check input:checked');
  const selectedAreas = Array.from(checked).map(c => c.value);

  if (selectedAreas.length === 0) {
    alert('Selecciona al menos un área');
    return;
  }

  try {
    const res = await fetch('/api/exam');
    examData = await res.json();
  } catch (e) {
    alert('Error al cargar las preguntas');
    return;
  }

  isTransversalExam = false;
  currentQuestions = [];
  areaStats = {};
  answers = {};

  selectedAreas.forEach(area => {
    const areaData = examData[area];
    if (!areaData) return;
    const qs = areaData.questions.slice(0, questionsPerArea);
    areaStats[area] = { name: areaData.name, total: qs.length, correct: 0 };
    qs.forEach(q => {
      currentQuestions.push({ ...q, area: area, areaName: areaData.name });
    });
  });

  // Shuffle all questions
  for (let i = currentQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentQuestions[i], currentQuestions[j]] = [currentQuestions[j], currentQuestions[i]];
  }

  currentIndex = 0;
  showScreen('exam-screen');
  renderQuestion();
}

// ===== RENDER QUESTION =====
function renderQuestion() {
  // Save exam state for retry on first question
  if (currentIndex === 0) {
    lastExamQuestions = currentQuestions.map(q => ({...q, options: {...q.options}}));
    lastExamAreaStats = {};
    Object.entries(areaStats).forEach(([k, v]) => {
      lastExamAreaStats[k] = { name: v.name, total: v.total, correct: 0 };
    });
  }

  const q = currentQuestions[currentIndex];
  const total = currentQuestions.length;

  document.getElementById('current-area-name').textContent = q.areaName;
  document.getElementById('question-counter').textContent = `Pregunta ${currentIndex + 1} de ${total}`;
  document.getElementById('progress-fill').style.width = `${((currentIndex) / total) * 100}%`;
  const qTextEl = document.getElementById('question-text');
  const safeHtml = q.question
    .replace(/\n/g, '<br>')
    .replace(/<(?!\/?(?:table|tr|td|th|img|br|strong|em|b|i|code|pre|p|figure|sup|sub|span)\b)[^>]*>/g, '');
  qTextEl.innerHTML = `${currentIndex + 1}. ${safeHtml}`;

  const container = document.getElementById('options-container');
  container.innerHTML = '';

  ['a', 'b', 'c', 'd'].filter(key => q.options[key] !== undefined).forEach(key => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    const optText = q.options[key];
    const isCode = optText.includes('for') && optText.includes('{') || optText.includes('SELECT') && optText.includes('FROM');
    if (isCode) {
      btn.innerHTML = `
        <span class="option-letter">${key}</span>
        <pre class="option-code">${optText}</pre>
      `;
    } else {
      btn.innerHTML = `
        <span class="option-letter">${key}</span>
        <span>${optText}</span>
      `;
    }
    btn.onclick = () => selectAnswer(key, q);
    container.appendChild(btn);
  });

  document.getElementById('feedback').className = 'feedback hidden';
  document.getElementById('next-btn').classList.add('hidden');

  // Re-animate
  const card = document.getElementById('question-card');
  card.style.animation = 'none';
  card.offsetHeight; // trigger reflow
  card.style.animation = 'slideIn 0.3s ease';
}

// ===== SELECT ANSWER =====
function selectAnswer(selected, q) {
  answers[currentIndex] = selected;
  const buttons = document.querySelectorAll('.option-btn');
  const isCorrect = selected === q.correct;

  // Disable all buttons
  buttons.forEach((btn, i) => {
    btn.classList.add('disabled');
    btn.onclick = null;
    const key = ['a', 'b', 'c', 'd'].filter(k => q.options[k] !== undefined)[i];
    if (key === q.correct) {
      btn.classList.add('correct');
    }
    if (key === selected && !isCorrect) {
      btn.classList.add('incorrect');
    }
  });

  // Update stats
  if (isCorrect) {
    areaStats[q.area].correct++;
  } else {
    addFeedbackItem(q, selected);
  }

  // Show feedback
  const feedback = document.getElementById('feedback');
  const ttsExpl = q.explanation.replace(/`/g, "'").replace(/\\/g, "\\\\");
  if (isCorrect) {
    feedback.className = 'feedback correct-feedback';
    feedback.innerHTML = `
      <div class="feedback-title">¡Correcto! <button class="btn-tts" onclick="speakExplanation(this, \`${ttsExpl}\`)" title="Escuchar explicación">&#128264;</button></div>
      <div>${q.explanation}</div>
    `;
  } else {
    feedback.className = 'feedback incorrect-feedback';
    feedback.innerHTML = `
      <div class="feedback-title">Incorrecto <button class="btn-tts" onclick="speakExplanation(this, \`${ttsExpl}\`)" title="Escuchar explicación">&#128264;</button></div>
      <div>${q.explanation}</div>
    `;
  }

  // Show next button
  document.getElementById('next-btn').classList.remove('hidden');

  // Update progress
  const total = currentQuestions.length;
  document.getElementById('progress-fill').style.width = `${((currentIndex + 1) / total) * 100}%`;
}

// ===== NEXT QUESTION =====
function nextQuestion() {
  stopTts();
  currentIndex++;
  if (currentIndex >= currentQuestions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

// ===== SHOW RESULTS =====
function retryExam() {
  if (lastExamQuestions.length === 0) return;
  currentQuestions = lastExamQuestions.map(q => ({...q, options: {...q.options}}));
  areaStats = {};
  Object.entries(lastExamAreaStats).forEach(([k, v]) => {
    areaStats[k] = { name: v.name, total: v.total, correct: 0 };
  });
  answers = {};
  currentIndex = 0;
  showScreen('exam-screen');
  renderQuestion();
}

function showResults() {
  showScreen('results-screen');

  let totalCorrect = 0;
  let totalQuestions = 0;

  Object.values(areaStats).forEach(a => {
    totalCorrect += a.correct;
    totalQuestions += a.total;
  });

  const percent = Math.round((totalCorrect / totalQuestions) * 100);

  // Score circle
  const circle = document.getElementById('score-circle');
  circle.className = 'score-circle';
  if (percent >= 80) circle.classList.add('excellent');
  else if (percent >= 60) circle.classList.add('good');
  else if (percent >= 40) circle.classList.add('average');
  else circle.classList.add('poor');

  // Animate score
  let current = 0;
  const scoreEl = document.getElementById('score-percent');
  const interval = setInterval(() => {
    current++;
    scoreEl.textContent = current + '%';
    if (current >= percent) clearInterval(interval);
  }, 20);

  // Message
  const msgEl = document.getElementById('score-message');
  if (percent >= 80) msgEl.textContent = `¡Excelente! ${totalCorrect}/${totalQuestions} respuestas correctas. ¡Estás muy bien preparado!`;
  else if (percent >= 60) msgEl.textContent = `¡Buen trabajo! ${totalCorrect}/${totalQuestions} correctas. Sigue practicando las áreas débiles.`;
  else if (percent >= 40) msgEl.textContent = `Regular. ${totalCorrect}/${totalQuestions} correctas. Necesitas repasar más los temas.`;
  else msgEl.textContent = `${totalCorrect}/${totalQuestions} correctas. Te recomendamos estudiar a fondo antes del examen.`;

  // Area results
  const areaContainer = document.getElementById('area-results');
  areaContainer.innerHTML = '';

  const areaEntries = Object.entries(areaStats).sort((a, b) => {
    const pA = (a[1].correct / a[1].total) * 100;
    const pB = (b[1].correct / b[1].total) * 100;
    return pA - pB;
  });

  areaEntries.forEach(([key, data]) => {
    const areaPercent = Math.round((data.correct / data.total) * 100);
    let level = 'poor';
    if (areaPercent >= 80) level = 'excellent';
    else if (areaPercent >= 60) level = 'good';
    else if (areaPercent >= 40) level = 'average';

    const card = document.createElement('div');
    card.className = `area-result-card ${level}`;
    card.innerHTML = `
      <h3>${data.name}</h3>
      <div class="area-score">${areaPercent}%</div>
      <div class="area-detail">${data.correct} de ${data.total} correctas</div>
      <div class="area-bar">
        <div class="area-bar-fill" style="width: 0%"></div>
      </div>
    `;
    areaContainer.appendChild(card);

    // Animate bar
    setTimeout(() => {
      card.querySelector('.area-bar-fill').style.width = areaPercent + '%';
    }, 300);
  });

  // Improvement tips
  const tipsContainer = document.getElementById('improvement-tips');
  const weakAreas = areaEntries.filter(([, data]) => {
    return (data.correct / data.total) < 0.7;
  });

  if (weakAreas.length > 0) {
    let tipsHTML = '<h2>Áreas por Mejorar</h2><ul>';
    weakAreas.forEach(([, data]) => {
      const areaPercent = Math.round((data.correct / data.total) * 100);
      tipsHTML += `<li><strong>${data.name}</strong> (${areaPercent}%) - Dedica más tiempo de estudio a esta área. Revisa los conceptos básicos y practica con más preguntas.</li>`;
    });
    tipsHTML += '</ul>';
    tipsContainer.innerHTML = tipsHTML;
    tipsContainer.style.display = 'block';
  } else {
    tipsContainer.innerHTML = '<h2 style="color: var(--success);">¡Felicidades! Dominas todas las áreas.</h2><p style="color: var(--text-muted); margin-top: 8px;">Sigue practicando para mantener tu nivel. ¡Mucho éxito en el examen!</p>';
    tipsContainer.style.display = 'block';
  }
}

// ===== RESOURCES =====
async function showResources() {
  showScreen('resources-screen');
  try {
    const res = await fetch('/api/resources');
    const data = await res.json();

    const container = document.getElementById('resources-list');
    container.innerHTML = '';

    Object.entries(data).forEach(([key, area]) => {
      let html = `<div class="resource-area"><h2>${area.name}</h2><div class="resource-list">`;
      area.resources.forEach(r => {
        html += `
          <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="resource-item">
            <div class="resource-info">
              <h3>${r.title}</h3>
            </div>
            <span class="resource-type">${r.type}</span>
          </a>
        `;
      });
      html += '</div></div>';
      container.innerHTML += html;
    });
  } catch (e) {
    document.getElementById('resources-list').innerHTML = '<p>Error al cargar los recursos</p>';
  }
}

// ===== FEEDBACK (RETROALIMENTACIÓN) =====
const FEEDBACK_KEY = 'egel_feedback';

function getFeedbackItems() {
  try {
    return JSON.parse(localStorage.getItem(FEEDBACK_KEY)) || [];
  } catch { return []; }
}

function saveFeedbackItems(items) {
  localStorage.setItem(FEEDBACK_KEY, JSON.stringify(items));
  updateFeedbackBadge();
}

function addFeedbackItem(question, selectedAnswer) {
  const items = getFeedbackItems();
  // Avoid duplicates by question text
  if (items.some(item => item.question === question.question)) return;
  items.push({
    id: Date.now() + Math.random(),
    question: question.question,
    options: question.options,
    correct: question.correct,
    selected: selectedAnswer,
    explanation: question.explanation,
    areaName: question.areaName,
    date: new Date().toLocaleDateString('es-MX')
  });
  saveFeedbackItems(items);
}

function dismissFeedback(id) {
  const items = getFeedbackItems().filter(item => item.id !== id);
  saveFeedbackItems(items);
  showFeedback();
}

function clearAllFeedback() {
  if (confirm('¿Seguro que quieres eliminar toda la retroalimentación?')) {
    saveFeedbackItems([]);
    showFeedback();
  }
}

function updateFeedbackBadge() {
  const count = getFeedbackItems().length;
  const badge = document.getElementById('feedback-badge');
  if (count > 0) {
    badge.textContent = count;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

function openFeedbackModal() {
  const body = document.getElementById('feedback-modal-body');
  const questions = lastExamQuestions;

  if (questions.length === 0) {
    body.innerHTML = '<p style="text-align:center;padding:40px;color:var(--text-muted)">No hay preguntas para mostrar.</p>';
    document.getElementById('feedback-modal').classList.remove('hidden');
    return;
  }

  let html = '';
  let wrongCount = 0;
  questions.forEach((q, idx) => {
    const selected = answers[idx];
    const isCorrect = selected === q.correct;
    if (isCorrect) return;
    wrongCount++;

    const optionsHtml = ['a', 'b', 'c', 'd']
      .filter(k => q.options[k] !== undefined)
      .map(k => {
        let cls = 'fb-option';
        if (k === q.correct) cls += ' fb-correct';
        if (k === selected) cls += ' fb-wrong';
        return `<div class="${cls}"><span class="fb-letter">${k}</span> ${q.options[k]}</div>`;
      }).join('');

    html += `
      <div class="fb-card">
        <div class="fb-header">
          <span class="fb-area">${q.areaName}</span>
        </div>
        <h3 class="fb-question">${q.question}</h3>
        <div class="fb-options">${optionsHtml}</div>
        <div class="fb-explanation">
          <strong>Explicación:</strong> ${q.explanation || 'Sin explicación disponible.'}
        </div>
      </div>
    `;
  });

  if (wrongCount === 0) {
    html = '<p style="text-align:center;padding:40px;color:var(--success)">¡Respondiste todo correctamente! No hay errores que revisar.</p>';
  }

  body.innerHTML = html;
  document.getElementById('feedback-modal').classList.remove('hidden');
  body.scrollTop = 0;
}

function closeFeedbackModal() {
  document.getElementById('feedback-modal').classList.add('hidden');
}

function showFeedback() {
  showScreen('feedback-screen');
  const items = getFeedbackItems();
  const listEl = document.getElementById('feedback-list');
  const emptyEl = document.getElementById('feedback-empty');

  if (items.length === 0) {
    emptyEl.classList.remove('hidden');
    listEl.innerHTML = '';
    return;
  }

  emptyEl.classList.add('hidden');
  let html = `<div style="text-align:right;margin-bottom:16px">
    <button class="btn-clear-all" onclick="clearAllFeedback()">Limpiar todo</button>
  </div>`;

  items.forEach(item => {
    const optionsHtml = ['a', 'b', 'c', 'd']
      .filter(k => item.options[k] !== undefined)
      .map(k => {
        let cls = 'fb-option';
        if (k === item.correct) cls += ' fb-correct';
        else if (k === item.selected) cls += ' fb-wrong';
        return `<div class="${cls}"><span class="fb-letter">${k}</span> ${item.options[k]}</div>`;
      }).join('');

    html += `
      <div class="fb-card">
        <div class="fb-header">
          <span class="fb-area">${item.areaName}</span>
          <span class="fb-date">${item.date}</span>
        </div>
        <h3 class="fb-question">${item.question}</h3>
        <div class="fb-options">${optionsHtml}</div>
        <div class="fb-explanation">
          <strong>Explicación:</strong> ${item.explanation}
          <button class="btn-tts" onclick="speakExplanation(this, \`${item.explanation.replace(/`/g, "'").replace(/\\/g, "\\\\")}\`)" title="Escuchar explicación">&#128264;</button>
        </div>
        <button class="btn-entendido" onclick="dismissFeedback(${item.id})">Entendido</button>
      </div>
    `;
  });

  listEl.innerHTML = html;
}

let ttsAudio = null;
let ttsActiveBtn = null;

function stopTts() {
  if (ttsAudio) { ttsAudio.pause(); ttsAudio.src = ''; ttsAudio = null; }
  if (ttsActiveBtn) { ttsActiveBtn.innerHTML = '&#128264;'; ttsActiveBtn = null; }
}

function speakExplanation(btn, text) {
  if (ttsActiveBtn === btn && ttsAudio) {
    stopTts();
    return;
  }
  stopTts();
  ttsActiveBtn = btn;
  btn.innerHTML = '&#128263;';

  ttsAudio = new Audio('/api/tts?text=' + encodeURIComponent(text));
  ttsAudio.onended = () => { if (ttsActiveBtn === btn) { btn.innerHTML = '&#128264;'; ttsActiveBtn = null; ttsAudio = null; } };
  ttsAudio.onerror = () => { if (ttsActiveBtn === btn) { btn.innerHTML = '&#128264;'; ttsActiveBtn = null; ttsAudio = null; } };
  ttsAudio.play().catch(() => { btn.innerHTML = '&#128264;'; ttsActiveBtn = null; ttsAudio = null; });
}

// Update badge on page load
updateFeedbackBadge();

// ===== CONCEPTS =====
let conceptsData = null;
let activeConceptArea = 'area1';

async function showConcepts() {
  showScreen('concepts-screen');

  if (!conceptsData) {
    try {
      const res = await fetch('/api/concepts');
      conceptsData = await res.json();
    } catch (e) {
      document.getElementById('concepts-list').innerHTML = '<p>Error al cargar los conceptos</p>';
      return;
    }
  }

  // Render tabs
  const tabsContainer = document.getElementById('concepts-tabs');
  tabsContainer.innerHTML = '';
  Object.entries(conceptsData).forEach(([key, area]) => {
    const btn = document.createElement('button');
    btn.className = `concept-tab ${key === activeConceptArea ? 'active' : ''}`;
    btn.textContent = area.name;
    btn.onclick = () => {
      activeConceptArea = key;
      renderConceptTabs();
      renderConcepts();
    };
    tabsContainer.appendChild(btn);
  });

  renderConcepts();
}

function renderConceptTabs() {
  document.querySelectorAll('.concept-tab').forEach((tab, i) => {
    const keys = Object.keys(conceptsData);
    tab.className = `concept-tab ${keys[i] === activeConceptArea ? 'active' : ''}`;
  });
}

function renderConcepts() {
  const area = conceptsData[activeConceptArea];
  if (!area) return;

  const container = document.getElementById('concepts-list');
  let html = '<div class="concepts-grid">';
  area.concepts.forEach(c => {
    const ttsText = `${c.title}. ${c.description}`.replace(/`/g, "'").replace(/\\/g, "\\\\");
    html += `
      <div class="concept-card">
        <div class="concept-header">
          <h3>${c.title}</h3>
          <button class="btn-tts" onclick="speakExplanation(this, \`${ttsText}\`)" title="Escuchar concepto">&#128264;</button>
        </div>
        <p>${c.description}</p>
      </div>
    `;
  });
  html += '</div>';
  container.innerHTML = html;
}
