/**
 * Interactive Terminal Emulator
 * Command Parser & Interactive Shell
 */

(function () {
  const terminalInput = document.getElementById('terminal-input');
  const terminalHistory = document.getElementById('terminal-history');
  const terminalBody = document.getElementById('terminal-body');
  const clearBtn = document.getElementById('term-clear-btn');
  const pills = document.querySelectorAll('.cmd-pill');

  if (!terminalInput || !terminalHistory) return;

  // Command History Buffer
  const cmdHistory = [];
  let historyIndex = -1;

  // Available commands database
  const commands = {
    help: () => `
<div class="term-line"><span class="term-text-cyan">Available Commands:</span></div>
<div class="term-line">  <span class="term-text-yellow">about</span>        - Summary of background & engineering focus</div>
<div class="term-line">  <span class="term-text-yellow">skills</span>       - Key technologies and technical proficiencies</div>
<div class="term-line">  <span class="term-text-yellow">projects</span>     - Showcase of featured software engineering works</div>
<div class="term-line">  <span class="term-text-yellow">experience</span>   - Career history and milestones</div>
<div class="term-line">  <span class="term-text-yellow">contact</span>      - Reach out directly via email / socials</div>
<div class="term-line">  <span class="term-text-yellow">resume</span>       - View resume highlights and download link</div>
<div class="term-line">  <span class="term-text-yellow">socials</span>      - GitHub, LinkedIn, Twitter links</div>
<div class="term-line">  <span class="term-text-yellow">whoami</span>       - Display active terminal visitor profile</div>
<div class="term-line">  <span class="term-text-yellow">matrix</span>       - Trigger cyberpunk terminal rain effect</div>
<div class="term-line">  <span class="term-text-yellow">date</span>         - Display current timestamp & timezone</div>
<div class="term-line">  <span class="term-text-yellow">clear</span>        - Clear the terminal screen</div>
`,

    about: () => `
<div class="term-line"><span class="term-text-purple">Achal Mathew</span> - Software Developer</div>
<div class="term-line">Software Developer at Expectation Walkers GenAI Research and Services Pvt Ltd.</div>
`,

    skills: () => `
<div class="term-line">Languages: Python, JavaScript, TypeScript (.ts, .tsx)</div>
<div class="term-line">Frontend: React, HTML, CSS, Bootstrap</div>
<div class="term-line">Backend: Django, Flask, FastAPI</div>
<div class="term-line">Databases: MySQL, PostgreSQL, Supabase</div>
<div class="term-line">Tools: Git, Docker, Firebase, Supabase</div>
<div class="term-line">AI APIs: OpenAI API, Sarvam API</div>
<div class="term-line">RAG: Contributed to an in-house RAG system at work.</div>
<div class="term-line">Model tools: Ollama, Hugging Face</div>
<div class="term-line">AI coding tools: Antigravity, Cursor, Devin AI, Claude</div>
`,

    projects: () => `
<div class="term-line"><span class="term-text-cyan">Master PDF</span> - Privacy-focused PDF toolkit (React, TypeScript, FastAPI)</div>
<div class="term-line"><span class="term-text-yellow">QuickBite</span> - Food ordering web application (Django, Bootstrap)</div>
<div class="term-line"><span class="term-text-red">EmpowHer</span> - Women's self-defense and safety education website (Flask)</div>
<div class="term-line">💡 Tip: Visit the <span class="term-text-cyan">#projects</span> section to open each GitHub repository.</div>
`,

    experience: () => `
<div class="term-line"><span class="term-text-green">Software Developer</span> @ Expectation Walkers GenAI Research and Services Pvt Ltd (Current)</div>
<div class="term-line"><span class="term-text-cyan">Software Developer Intern</span> @ Expectation Walkers GenAI Research and Services Pvt Ltd (May 4 – November 4, 2026)</div>
<div class="term-line">Completed a six-month internship at the same company before moving into the current role.</div>
`,

    contact: () => `
<div class="term-line"><span class="term-text-cyan">Email:</span> achalmathew3@gmail.com (or use the contact form below!)</div>
<div class="term-line"><span class="term-text-purple">LinkedIn:</span> linkedin.com/in/achal-mathew</div>
<div class="term-line"><span class="term-text-green">GitHub:</span> github.com/mathewachal</div>
<div class="term-line">Status: <span class="term-text-green">🟢 Open to Full-time Opportunities & High-impact Contracts</span></div>
`,

    socials: () => `
<div class="term-line"><span class="term-text-cyan">GitHub:</span>   https://github.com/mathewachal</div>
<div class="term-line"><span class="term-text-purple">LinkedIn:</span> https://www.linkedin.com/in/achal-mathew/</div>
`,

    resume: () => `
<div class="term-line"><span class="term-text-green">📄 Achal Mathew Resume Summary</span></div>
<div class="term-line">Software Developer at Expectation Walkers GenAI Research and Services Pvt Ltd</div>
<div class="term-line">Completed a six-month internship at the same company from May 4 to November 4, 2026.</div>
`,

    whoami: () => `
<div class="term-line">Visitor User: <span class="term-text-green">guest@portfolio-guestbook</span></div>
<div class="term-line">Access Level: <span class="term-text-yellow">Read-Only Explorer</span></div>
<div class="term-line">IP: <span class="term-text-dim">127.0.0.1 (Localhost Guest)</span></div>
`,

    date: () => `
<div class="term-line">${new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'long' })}</div>
`,

    matrix: () => {
      triggerMatrixEffect();
      return `<div class="term-line term-text-green">Wake up, Neo... The matrix effect has initialized. 🕶️</div>`;
    },

    sudo: () => `<div class="term-line term-text-red">Permission denied: You are not in the sudoers file. This incident will be reported to Achal. 😉</div>`,

    clear: () => {
      terminalHistory.innerHTML = '';
      return '';
    }
  };

  function executeCommand(input) {
    const rawCmd = input.trim();
    if (!rawCmd) return;

    cmdHistory.push(rawCmd);
    historyIndex = cmdHistory.length;

    // Render command input row
    const userLine = document.createElement('div');
    userLine.className = 'term-cmd-entry';
    userLine.innerHTML = `
      <span class="term-prompt-symbol">➜</span>
      <span class="term-path">~/achal-portfolio</span>
      <span class="term-text-dim">$</span>
      <span>${escapeHtml(rawCmd)}</span>
    `;
    terminalHistory.appendChild(userLine);

    const cmdKey = rawCmd.toLowerCase();
    const resultBox = document.createElement('div');
    resultBox.className = 'terminal-line';

    if (commands[cmdKey]) {
      const output = commands[cmdKey]();
      if (cmdKey !== 'clear') {
        resultBox.innerHTML = output;
        terminalHistory.appendChild(resultBox);
      }
    } else {
      resultBox.innerHTML = `
        <span class="term-text-red">zsh: command not found: ${escapeHtml(rawCmd)}.</span>
        <span class="term-text-dim">Type <span class="term-text-cyan">help</span> to view available commands.</span>
      `;
      terminalHistory.appendChild(resultBox);
    }

    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
  }

  function triggerMatrixEffect() {
    terminalBody.style.color = '#22c55e';
    terminalBody.style.textShadow = '0 0 8px #22c55e';
    setTimeout(() => {
      terminalBody.style.color = '';
      terminalBody.style.textShadow = '';
    }, 4000);
  }

  // Key event handling
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      executeCommand(terminalInput.value);
      terminalInput.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = cmdHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < cmdHistory.length - 1) {
        historyIndex++;
        terminalInput.value = cmdHistory[historyIndex];
      } else {
        historyIndex = cmdHistory.length;
        terminalInput.value = '';
      }
    }
  });

  // Suggestion pill click handling
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      const cmd = pill.getAttribute('data-cmd') || pill.innerText;
      terminalInput.value = cmd;
      executeCommand(cmd);
      terminalInput.value = '';
      if (window.matchMedia('(pointer: fine)').matches) terminalInput.focus();
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      terminalHistory.innerHTML = '';
      if (window.matchMedia('(pointer: fine)').matches) terminalInput.focus();
    });
  }

  // Focus input when clicking anywhere in terminal
  terminalBody.addEventListener('click', (event) => {
    if (event.target === terminalBody && window.matchMedia('(pointer: fine)').matches) terminalInput.focus();
  });
})();
