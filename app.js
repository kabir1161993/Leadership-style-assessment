/**
 * LEAD Leadership Style & Adaptability Assessment - Application Logic
 */

const scenariosData = [
  {
    id: 1,
    situation: "Your subordinates are not responding lately to your friendly conversation and obvious concern for their welfare. Their performance is declining rapidly.",
    options: [
      { letter: "A", text: "Emphasize the use of uniform procedure and the necessity for task accomplishment.", quadrant: "S1", points: 2 },
      { letter: "B", text: "Make yourself available for discussion but don't push your involvement.", quadrant: "S3", points: -1 },
      { letter: "C", text: "Talk with subordinates and then set goals.", quadrant: "S2", points: 1 },
      { letter: "D", text: "Intentionally do not intervene.", quadrant: "S4", points: -2 }
    ]
  },
  {
    id: 2,
    situation: "The observable performance of your group is increasing. You have been making sure that all members were aware of their responsibilities and expected standards of performance.",
    options: [
      { letter: "A", text: "Engage in friendly interaction but continue to make sure that all members are aware of their responsibilities and expected standards of performance.", quadrant: "S2", points: 2 },
      { letter: "B", text: "Take no definite actions.", quadrant: "S4", points: -2 },
      { letter: "C", text: "Do what you can to make the group feel important and involved.", quadrant: "S3", points: 1 },
      { letter: "D", text: "Emphasize the importance of deadlines and tasks.", quadrant: "S1", points: -1 }
    ]
  },
  {
    id: 3,
    situation: "Members of your group are unable to solve a problem themselves. You have normally left them alone. Group performance and interpersonal relations have been good.",
    options: [
      { letter: "A", text: "Work with the group and together engage in problem solving.", quadrant: "S2", points: 1 },
      { letter: "B", text: "Let the group work it out.", quadrant: "S4", points: -1 },
      { letter: "C", text: "Act quickly and firmly to correct and redirect.", quadrant: "S1", points: -2 },
      { letter: "D", text: "Encourage the group to work on problem and be supportive of their efforts.", quadrant: "S3", points: 2 }
    ]
  },
  {
    id: 4,
    situation: "You are considering a change. Your subordinates have a fine record of accomplishment. They respect the need for change.",
    options: [
      { letter: "A", text: "Allow group involvement in developing the change but don’t be too directive.", quadrant: "S3", points: 1 },
      { letter: "B", text: "Announce changes and then implement with close supervision.", quadrant: "S1", points: -2 },
      { letter: "C", text: "Allow group to formulate its own supervision.", quadrant: "S4", points: 2 },
      { letter: "D", text: "Incorporate group recommendations, but you direct the change.", quadrant: "S2", points: -1 }
    ]
  },
  {
    id: 5,
    situation: "The performance of your group has been dropping during the last few months. Members have been unconcerned with meeting objectives. Redefining roles and responsibilities have helped in the past. They have continually needed reminding to have their tasks done on time.",
    options: [
      { letter: "A", text: "Allow group to formulate its own direction.", quadrant: "S4", points: -2 },
      { letter: "B", text: "Incorporate group recommendations but see that objectives are met.", quadrant: "S2", points: 1 },
      { letter: "C", text: "Redefine roles and responsibilities carefully.", quadrant: "S1", points: 2 },
      { letter: "D", text: "Allow group involvement in determining roles and responsibilities but don’t be too directive.", quadrant: "S3", points: -1 }
    ]
  },
  {
    id: 6,
    situation: "You have recruited three new members in your organization. They come from companies where they were tightly controlled. You want to maintain a productive situation, but would like to begin humanizing the environment.",
    options: [
      { letter: "A", text: "Do what you can to make them feel important and involved.", quadrant: "S3", points: -1 },
      { letter: "B", text: "Emphasize the importance of deadlines and tasks.", quadrant: "S1", points: 1 },
      { letter: "C", text: "Intentionally do not intervene.", quadrant: "S4", points: -2 },
      { letter: "D", text: "Get them involved in decision-making.", quadrant: "S2", points: 2 }
    ]
  },
  {
    id: 7,
    situation: "You are considering changing to a structure that will be new to your group. Members of your group have made suggestions about needed change. The group has been productive and demonstrated flexibility in its operations.",
    options: [
      { letter: "A", text: "Define the change and supervise carefully.", quadrant: "S1", points: -2 },
      { letter: "B", text: "Participate with the group in developing the change but allow members to organize the implementation.", quadrant: "S3", points: 2 },
      { letter: "C", text: "Be willing to make changes as recommended.", quadrant: "S2", points: -1 },
      { letter: "D", text: "Avoid confrontation; leave things alone.", quadrant: "S4", points: 1 }
    ]
  },
  {
    id: 8,
    situation: "Group performance and inter-personal relations are good. You feel somewhat unsure about your lack of direction of the group.",
    options: [
      { letter: "A", text: "Leave the group alone.", quadrant: "S4", points: 2 },
      { letter: "B", text: "Discuss the situation with the group and then you initiate necessary changes.", quadrant: "S2", points: -1 },
      { letter: "C", text: "Take steps to direct subordinates towards working in a well-defined manner.", quadrant: "S1", points: -2 },
      { letter: "D", text: "Be supportive in discussing the situation with the group but not too directive.", quadrant: "S3", points: 1 }
    ]
  },
  {
    id: 9,
    situation: "You have taken up a challenge to head a task force that is far overdue in making requested recommendations for change. The group is not clear on its goals. Attendance at sessions has been poor. These meeting have turned into social gatherings. Potentially they have talent necessary to help.",
    options: [
      { letter: "A", text: "Let the group work out its problems.", quadrant: "S4", points: -2 },
      { letter: "B", text: "Incorporate group recommendations, but see that objectives are met.", quadrant: "S2", points: 1 },
      { letter: "C", text: "Redefine goals and supervise carefully.", quadrant: "S1", points: 2 },
      { letter: "D", text: "Allow group involvement in setting goals but don’t push.", quadrant: "S3", points: -1 }
    ]
  },
  {
    id: 10,
    situation: "Your subordinates are usually able to take responsibility. They are not responding to your recent redefining of standards.",
    options: [
      { letter: "A", text: "Allow group involvement in redefining standards but don’t take control.", quadrant: "S3", points: 1 },
      { letter: "B", text: "Redefine standards and supervise carefully.", quadrant: "S1", points: -2 },
      { letter: "C", text: "Avoid confrontation by not applying pressure; leave situation alone.", quadrant: "S4", points: -1 },
      { letter: "D", text: "Incorporate group recommendations, but see that new standards are met.", quadrant: "S2", points: 2 }
    ]
  },
  {
    id: 11,
    situation: "You have taken leadership of a new team. The previous Manager/Leader were uninvolved in the affairs of the group. The group has adequately handled its tasks and direction. Groups inter-relations are good.",
    options: [
      { letter: "A", text: "Take steps to direct subordinates towards working in a well-defined manner.", quadrant: "S1", points: -2 },
      { letter: "B", text: "Involve subordinates in decision-making and reinforce good contributions.", quadrant: "S3", points: 2 },
      { letter: "C", text: "Discuss past performance with the group and then you examine the need for the practices.", quadrant: "S2", points: -1 },
      { letter: "D", text: "Leave the group alone and take no action.", quadrant: "S4", points: 1 }
    ]
  },
  {
    id: 12,
    situation: "Recent information indicates some internal difficulties among subordinates/team members. The group has remarkable record of accomplishment. Members have effectively maintained long-range goals.",
    options: [
      { letter: "A", text: "Try out your solution with subordinates/ team members and examine the need for new practices.", quadrant: "S2", points: -1 },
      { letter: "B", text: "Allow group members to work it out themselves.", quadrant: "S4", points: 2 },
      { letter: "C", text: "Act quickly and firmly to correct and redirect.", quadrant: "S1", points: -2 },
      { letter: "D", text: "Participate in problem discussion while providing support to subordinates.", quadrant: "S3", points: 1 }
    ]
  }
];

// App State
let currentIndex = 0;
let userAnswers = {}; // { scenarioId: 'A' | 'B' | 'C' | 'D' }

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  loadSavedState();

  document.getElementById('start-btn')?.addEventListener('click', startAssessment);
  document.getElementById('prev-btn')?.addEventListener('click', prevQuestion);
  document.getElementById('next-btn')?.addEventListener('click', nextQuestion);
  document.getElementById('retake-btn')?.addEventListener('click', retakeAssessment);
  document.getElementById('print-btn')?.addEventListener('click', () => window.print());
}

function loadSavedState() {
  try {
    const saved = localStorage.getItem('lead_assessment_answers');
    if (saved) {
      userAnswers = JSON.parse(saved);
    }
  } catch (e) {
    console.error("Failed to load saved state", e);
  }
}

function saveState() {
  try {
    localStorage.setItem('lead_assessment_answers', JSON.stringify(userAnswers));
  } catch (e) {
    console.error("Failed to save state", e);
  }
}

function startAssessment() {
  document.getElementById('intro-screen').style.display = 'none';
  document.getElementById('results-screen').style.display = 'none';
  document.getElementById('quiz-screen').style.display = 'block';
  
  currentIndex = 0;
  renderQuestion();
}

function renderQuestion() {
  const scenario = scenariosData[currentIndex];
  const total = scenariosData.length;

  // Progress Bar
  const percent = Math.round(((currentIndex + 1) / total) * 100);
  document.getElementById('progress-text').innerText = `Question ${currentIndex + 1} of ${total}`;
  document.getElementById('progress-percent').innerText = `${percent}% Completed`;
  document.getElementById('progress-fill').style.width = `${percent}%`;

  // Scenario Text
  document.getElementById('scenario-num').innerText = `Situation ${scenario.id} of ${total}`;
  document.getElementById('scenario-text').innerText = scenario.situation;

  // Options
  const optionsList = document.getElementById('options-list');
  optionsList.innerHTML = '';

  const selectedLetter = userAnswers[scenario.id];

  scenario.options.forEach(opt => {
    const card = document.createElement('div');
    card.className = `option-card ${selectedLetter === opt.letter ? 'selected' : ''}`;
    card.setAttribute('role', 'radio');
    card.setAttribute('aria-checked', selectedLetter === opt.letter ? 'true' : 'false');
    card.tabIndex = 0;

    card.innerHTML = `
      <div class="option-radio"></div>
      <div class="option-letter">${opt.letter}.</div>
      <div class="option-text">${opt.text}</div>
    `;

    const selectOption = () => {
      userAnswers[scenario.id] = opt.letter;
      saveState();
      renderQuestion();
    };

    card.addEventListener('click', selectOption);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectOption();
      }
    });

    optionsList.appendChild(card);
  });

  // Buttons state
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  prevBtn.disabled = currentIndex === 0;

  if (currentIndex === total - 1) {
    nextBtn.innerText = 'View Results ✨';
  } else {
    nextBtn.innerText = 'Next Question →';
  }

  nextBtn.disabled = !userAnswers[scenario.id];
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
}

function nextQuestion() {
  const scenario = scenariosData[currentIndex];
  if (!userAnswers[scenario.id]) return;

  if (currentIndex < scenariosData.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    calculateAndShowResults();
  }
}

function calculateAndShowResults() {
  document.getElementById('quiz-screen').style.display = 'none';
  document.getElementById('results-screen').style.display = 'block';

  // 1. Calculate Quadrant Counts
  const counts = { S1: 0, S2: 0, S3: 0, S4: 0 };
  let adaptabilityScore = 0;

  scenariosData.forEach(scenario => {
    const answerLetter = userAnswers[scenario.id];
    const option = scenario.options.find(o => o.letter === answerLetter);
    if (option) {
      counts[option.quadrant]++;
      adaptabilityScore += option.points;
    }
  });

  // Render Matrix
  renderMatrixGrid(counts);

  // Render Adaptability Score
  renderAdaptabilityScore(adaptabilityScore);

  // Render Style Summary Cards
  renderStyleCards(counts);
}

function renderMatrixGrid(counts) {
  const svg = document.getElementById('matrix-svg');
  if (!svg) return;

  // Grid quadrant positions (2x2)
  // S3 (Top-Left: High Rel, Low Task)    | S2 (Top-Right: High Rel, High Task)
  // S4 (Bottom-Left: Low Rel, Low Task)  | S1 (Bottom-Right: Low Rel, High Task)
  
  svg.innerHTML = `
    <rect x="0" y="0" width="360" height="360" fill="#ffffff" rx="12" stroke="#e2e8f0" stroke-width="2"/>
    
    <!-- Quadrant Backgrounds -->
    <!-- S3: Top-Left -->
    <rect x="10" y="10" width="165" height="165" fill="#f0fdf4" rx="8" />
    <!-- S2: Top-Right -->
    <rect x="185" y="10" width="165" height="165" fill="#fffbeb" rx="8" />
    <!-- S4: Bottom-Left -->
    <rect x="10" y="185" width="165" height="165" fill="#eef2ff" rx="8" />
    <!-- S1: Bottom-Right -->
    <rect x="185" y="185" width="165" height="165" fill="#fef2f2" rx="8" />

    <!-- Center Axes -->
    <line x1="180" y1="10" x2="180" y2="350" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4"/>
    <line x1="10" y1="180" x2="350" y2="180" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4"/>

    <!-- Labels -->
    <!-- S3 -->
    <text x="25" y="40" font-weight="700" font-size="14" fill="#10b981">S3: Participating</text>
    <text x="25" y="58" font-size="11" fill="#64748b">High Rel / Low Task</text>
    <text x="92" y="120" font-weight="800" font-size="36" fill="#047857" text-anchor="middle">${counts.S3}</text>

    <!-- S2 -->
    <text x="200" y="40" font-weight="700" font-size="14" fill="#f59e0b">S2: Selling</text>
    <text x="200" y="58" font-size="11" fill="#64748b">High Rel / High Task</text>
    <text x="267" y="120" font-weight="800" font-size="36" fill="#b45309" text-anchor="middle">${counts.S2}</text>

    <!-- S4 -->
    <text x="25" y="215" font-weight="700" font-size="14" fill="#6366f1">S4: Delegating</text>
    <text x="25" y="233" font-size="11" fill="#64748b">Low Rel / Low Task</text>
    <text x="92" y="295" font-weight="800" font-size="36" fill="#4338ca" text-anchor="middle">${counts.S4}</text>

    <!-- S1 -->
    <text x="200" y="215" font-weight="700" font-size="14" fill="#ef4444">S1: Telling</text>
    <text x="200" y="233" font-size="11" fill="#64748b">Low Rel / High Task</text>
    <text x="267" y="295" font-weight="800" font-size="36" fill="#b91c1c" text-anchor="middle">${counts.S1}</text>
  `;
}

function renderAdaptabilityScore(score) {
  const scoreDisplay = document.getElementById('adaptability-score');
  const levelBadge = document.getElementById('score-level');
  const fill = document.getElementById('gauge-fill');
  const desc = document.getElementById('score-desc');

  scoreDisplay.innerText = score > 0 ? `+${score}` : `${score}`;

  // Normalized score for fill bar (-24 to +24 -> 0% to 100%)
  const percentage = Math.max(0, Math.min(100, ((score + 24) / 48) * 100));
  fill.style.width = `${percentage}%`;

  if (score >= 13) {
    levelBadge.className = 'score-level-badge level-high';
    levelBadge.innerText = 'High Adaptability';
    fill.style.background = '#10b981';
    desc.innerText = 'Excellent situational leadership! You accurately evaluate your team’s readiness level (R1 to R4) and adjust your task and relationship behavior accordingly.';
  } else if (score >= 0) {
    levelBadge.className = 'score-level-badge level-moderate';
    levelBadge.innerText = 'Moderate Adaptability';
    fill.style.background = '#f59e0b';
    desc.innerText = 'Good baseline leadership style flexibility. While you frequently match your leadership approach to the situational needs, there is room to refine your responses for low-readiness or high-readiness teams.';
  } else {
    levelBadge.className = 'score-level-badge level-low';
    levelBadge.innerText = 'Low Adaptability';
    fill.style.background = '#ef4444';
    desc.innerText = 'Your leadership responses may often rely on personal preference rather than the specific readiness level of your followers. Focusing on follower maturity will increase your overall effectiveness.';
  }
}

function renderStyleCards(counts) {
  document.getElementById('s1-count').innerText = `${counts.S1} / 12`;
  document.getElementById('s2-count').innerText = `${counts.S2} / 12`;
  document.getElementById('s3-count').innerText = `${counts.S3} / 12`;
  document.getElementById('s4-count').innerText = `${counts.S4} / 12`;

  const total = 12;
  document.getElementById('s1-pct').innerText = `${Math.round((counts.S1/total)*100)}% of responses`;
  document.getElementById('s2-pct').innerText = `${Math.round((counts.S2/total)*100)}% of responses`;
  document.getElementById('s3-pct').innerText = `${Math.round((counts.S3/total)*100)}% of responses`;
  document.getElementById('s4-pct').innerText = `${Math.round((counts.S4/total)*100)}% of responses`;
}

function retakeAssessment() {
  userAnswers = {};
  localStorage.removeItem('lead_assessment_answers');
  document.getElementById('results-screen').style.display = 'none';
  document.getElementById('intro-screen').style.display = 'block';
}
