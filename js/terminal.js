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
<div class="term-line"><span class="term-text-purple">Achal Mathew</span> - Full-Stack Engineer & System Architect</div>
<div class="term-line">Specialized in building high-throughput web applications, cloud-native architectures, and intuitive modern interfaces.</div>
<div class="term-line">Passionate about clean code, high availability, AI integration, and developer velocity.</div>
`,

    skills: () => `
<div class="term-line"><span class="term-text-cyan">Languages:</span> TypeScript, JavaScript (ESNext), Python, Go, SQL, HTML5/CSS3</div>
<div class="term-line"><span class="term-text-purple">Frontend:</span> React, Next.js, Vue, TailwindCSS, WebGL/Three.js, Redux Toolkit</div>
<div class="term-line"><span class="term-text-green">Backend & APIs:</span> Node.js, Express, FastAPI, Django, GraphQL, REST, gRPC</div>
<div class="term-line"><span class="term-text-yellow">Cloud & DevOps:</span> AWS (Lambda, ECS, S3, RDS), Docker, Kubernetes, CI/CD GitHub Actions, Terraform</div>
<div class="term-line"><span class="term-text-red">Databases:</span> PostgreSQL, MongoDB, Redis, MySQL, Pinecone (Vector DB)</div>
`,

    projects: () => `
<div class="term-line"><span class="term-text-cyan">Master PDF</span> - Privacy-focused PDF toolkit (React, TypeScript, FastAPI)</div>
<div class="term-line"><span class="term-text-yellow">QuickBite</span> - Food ordering web application (Django, Bootstrap)</div>
<div class="term-line"><span class="term-text-red">EmpowHer</span> - Women's self-defense and safety education website (Flask)</div>
<div class="term-line">💡 Tip: Visit the <span class="term-text-cyan">#projects</span> section to open each GitHub repository.</div>
`,

    experience: () => `
<div class="term-line"><span class="term-text-green">Senior Full-Stack Engineer</span> @ Nexus Systems (2023 - Present)</div>
<div class="term-line">  - Spearheaded cloud architecture and microservices scaling to 500k+ MAU.</div>
<div class="term-line"><span class="term-text-cyan">Software Engineer</span> @ Apex Digital Labs (2021 - 2023)</div>
<div class="term-line">  - Built real-time collaborative applications and high-performance frontend micro-frontends.</div>
<div class="term-line"><span class="term-text-yellow">Full-Stack Developer</span> @ TechCore Solutions (2019 - 2021)</div>
<div class="term-line">  - Designed resilient RESTful APIs, relational databases, and automated testing pipelines.</div>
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
<div class="term-line">5+ Years Software Engineering Experience | Full-Stack & Cloud Architecture</div>
<div class="term-line">To download complete PDF resume, click the <span class="term-text-cyan">'Download CV'</span> button in the header or hero section.</div>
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
      terminalInput.focus();
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      terminalHistory.innerHTML = '';
      terminalInput.focus();
    });
  }

  // Focus input when clicking anywhere in terminal
  terminalBody.addEventListener('click', () => {
    terminalInput.focus();
  });
})();
