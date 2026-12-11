// Terminal command data
const commandData = {
  help: {
    description: "Show available commands",
    output: `
Available commands:
  <span class="cmd-highlight">skills</span>      - List all my technical skills
  <span class="cmd-highlight">languages</span>   - Programming languages I know
  <span class="cmd-highlight">web</span>         - Web technologies
  <span class="cmd-highlight">databases</span>   - Database technologies
  <span class="cmd-highlight">tools</span>       - Tools & Frameworks
  <span class="cmd-highlight">certs</span>       - My certifications
  <span class="cmd-highlight">projects</span>    - View my projects
  <span class="cmd-highlight">education</span>   - My educational background
  <span class="cmd-highlight">experience</span>  - Work experience
  <span class="cmd-highlight">contact</span>     - Get my contact info
  <span class="cmd-highlight">about</span>       - Learn about me
  <span class="cmd-highlight">clear</span>       - Clear the terminal
  <span class="cmd-highlight">secret</span>      - Find the easter egg!
`,
  },

  skills: {
    description: "List all technical skills",
    output: `
<span style="color: #e63946;">═══ TECHNICAL KNOWLEDGE ═══</span>

<span style="color: #e63946;">Languages:</span>      Java, Python, C, C++, JavaScript, VB.NET
<span style="color: #e63946;">Databases:</span>      MySQL, PostgreSQL, Oracle, Microsoft Access
<span style="color: #e63946;">Web Tech:</span>       HTML, CSS, React.js, Django REST Framework, jQuery, ASP.NET
<span style="color: #e63946;">Tools/ML:</span>       TensorFlow, Keras, CNN, Git, Linux, Windows, macOS
`,
  },

  languages: {
    description: "Programming languages",
    output: `
<span style="color: #e63946;">═══ PROGRAMMING LANGUAGES ═══</span>

  ▸ <span style="color: #fff;">Java</span>         - Primary language, OOP expert
  ▸ <span style="color: #fff;">Python</span>       - ML/AI, Django, scripting
  ▸ <span style="color: #fff;">C</span>            - Systems programming
  ▸ <span style="color: #fff;">C++</span>          - Data structures, algorithms
  ▸ <span style="color: #fff;">JavaScript</span>   - React.js, ES6+, jQuery
  ▸ <span style="color: #fff;">VB.NET</span>       - Desktop applications
`,
  },

  web: {
    description: "Web technologies",
    output: `
<span style="color: #e63946;">═══ WEB TECHNOLOGIES ═══</span>

  ▸ <span style="color: #fff;">HTML/CSS</span>           - Semantic markup, responsive design
  ▸ <span style="color: #fff;">React.js</span>           - Frontend development, SPA
  ▸ <span style="color: #fff;">Django REST</span>        - Backend APIs, Python
  ▸ <span style="color: #fff;">jQuery</span>             - DOM manipulation
  ▸ <span style="color: #fff;">ASP.NET</span>            - Enterprise web applications
`,
  },

  frameworks: {
    description: "Frameworks and libraries",
    output: `
<span style="color: #e63946;">═══ TOOLS & FRAMEWORKS ═══</span>

  ▸ <span style="color: #fff;">TensorFlow</span>   - Machine learning
  ▸ <span style="color: #fff;">Keras</span>        - Neural networks
  ▸ <span style="color: #fff;">CNN</span>          - Convolutional Neural Networks
  ▸ <span style="color: #fff;">Git</span>          - Version control
  ▸ <span style="color: #fff;">Linux</span>        - Server administration
`,
  },

  databases: {
    description: "Database technologies",
    output: `
<span style="color: #e63946;">═══ DATABASES ═══</span>

  ▸ <span style="color: #fff;">MySQL</span>        - Web applications
  ▸ <span style="color: #fff;">PostgreSQL</span>   - Production databases
  ▸ <span style="color: #fff;">Oracle</span>       - Enterprise systems
  ▸ <span style="color: #fff;">MS Access</span>    - Desktop applications
`,
  },

  tools: {
    description: "Development tools",
    output: `
<span style="color: #e63946;">═══ TOOLS & FRAMEWORKS ═══</span>

  ▸ <span style="color: #fff;">TensorFlow</span>   - Machine learning frameworks
  ▸ <span style="color: #fff;">Keras</span>        - Deep learning API
  ▸ <span style="color: #fff;">CNN</span>          - Convolutional Neural Networks
  ▸ <span style="color: #fff;">Git</span>          - Version control
  ▸ <span style="color: #fff;">Linux</span>        - Operating system
  ▸ <span style="color: #fff;">Windows</span>      - Operating system
  ▸ <span style="color: #fff;">macOS</span>        - Operating system
`,
  },

  certs: {
    description: "Certifications",
    output: `
<span style="color: #e63946;">═══ CERTIFICATIONS ═══</span>

  ▸ <span style="color: #fff;">Advanced Learning Algorithms</span>
    <span style="color: #888;">Coursera</span>

  ▸ <span style="color: #fff;">Supervised Machine Learning: Regression and Classification</span>
    <span style="color: #888;">Coursera</span>

  ▸ <span style="color: #fff;">Python and Django Full Stack Web Development</span>
    <span style="color: #888;">Udemy</span>
`,
  },

  projects: {
    description: "View projects",
    output: `
<span style="color: #e63946;">═══ FEATURED PROJECTS ═══</span>

<span style="color: #e63946;">1. Vantage</span> - Interactive AI Documentary Engine (HackPrinceton, Nov 2026)
   • Multi-agent pipeline: Director, Researcher, Narrator, Fact-checker
   • Grounded in 50+ curated sources, shows where they disagree
   <span style="color: #888;">Tech: FastAPI, React, ChromaDB, Gemini, ElevenLabs</span>

<span style="color: #e63946;">2. aartee.</span> - AI Rent Agent for NYC Tenants (DivHacks, Sep 2026)
   • Splits ConEd bills, pays rent on its own in RLUSD on the XRPL
   • Pays only the verified landlord, never an illegal fee
   <span style="color: #888;">Tech: Next.js, Gemini, XRPL, Photon</span>

<span style="color: #e63946;">3. Grounded RAG Fact-Checker</span> - Immigration &amp; Tax Law (CS6180, Aug 2026)
   • Hybrid retrieval with cross-encoder rerank + authority prior
   • Mechanical quote verification, fully local on Ollama
   <span style="color: #888;">Tech: Python, Ollama, FAISS, BM25</span>

<span style="color: #e63946;">4. MedBuddy</span> - Healthcare Prescription Management (Jan 2026)
   • Integrated 6 Azure AI services
   • 80% reduction in manual prescription entry
   • Supports 5 user roles, 10+ languages
   <span style="color: #888;">Tech: Django REST, React.js, Azure AI</span>

<span style="color: #e63946;">5. VideoGen.AI</span> - AI Video Generation (Nov 2025)
   • Video creation in under 90 seconds
   • 95% API reliability, 100+ daily requests
   <span style="color: #888;">Tech: Stability AI, Replicate API, Flask</span>

<span style="color: #e63946;">6. Book-E-Pedia</span> - Digital Library (2024)
   • 40% faster content search
   • 25% boost in user engagement
   <span style="color: #888;">Tech: React.js, Django REST, PostgreSQL</span>

<span style="color: #e63946;">7. Skin Disease Prediction</span> - ML Research (Jan 2025)
   • 87.6% accuracy with CNN
   • Custom dataset of 5,000+ images
   <span style="color: #888;">Tech: TensorFlow, Keras, CNN, Python</span>
`,
  },

  education: {
    description: "Educational background",
    output: `
<span style="color: #e63946;">═══ EDUCATION ═══</span>

<span style="color: #fff;">Northeastern University, Boston, MA</span>
  Master of Science in Computer Science
  GPA: 3.33/4.0 | Sept 2025 - May 2027
  Khoury College of Computer Sciences
  <span style="color: #888;">Courses: Programming Design Paradigm, Algorithms,
           Databases, Machine Learning</span>

<span style="color: #fff;">St. Xavier's College, Ahmedabad, India</span>
  Bachelor of Computer Applications (BCA)
  GPA: 8.98/10.0 (Top 3%) | Graduated Apr 2025
  <span style="color: #888;">Courses: Data Structures, Java, Python, Algorithms,
           Operating Systems, Databases, Web Development</span>
`,
  },

  experience: {
    description: "Work experience",
    output: `
<span style="color: #e63946;">═══ WORK EXPERIENCE ═══</span>

<span style="color: #fff;">Software Developer Intern</span>
<span style="color: #e63946;">Silver Touch Technologies</span> | Ahmedabad, India
Jun 2024 - Apr 2025

  ▸ <span style="color: #fff;">40%</span> reduction in content search time
    Developed Book-E-Pedia with React.js, Django REST, PostgreSQL

  ▸ <span style="color: #fff;">25%</span> boost in user engagement
    Integrated 4 media formats in single responsive interface

  ▸ <span style="color: #fff;">50%</span> faster report preparation
    Built Customer Insights Dashboard

  ▸ <span style="color: #fff;">100%</span> digital analytics distribution
    Implemented CSV/PDF export with PapaParse & jsPDF
`,
  },

  contact: {
    description: "Contact information",
    output: `
<span style="color: #7f5af0;">Contact Information:</span>

  📧 Email:    <a href="mailto:khatri.kas@northeastern.edu" style="color: #2cb67d;">khatri.kas@northeastern.edu</a>
  📱 Phone:    <span style="color: #2cb67d;">+1 (617) 375-9210</span>
  📍 Location: <span style="color: #2cb67d;">Boston, MA 02215</span>
  🔗 LinkedIn: <a href="https://linkedin.com/in/kashishkhatri" style="color: #2cb67d;">linkedin.com/in/kashishkhatri</a>
  💻 GitHub:   <a href="https://github.com/kashishkhatri" style="color: #2cb67d;">github.com/kashishkhatri</a>

Available for <span style="color: #ff8906;">Summer 2026 Internships</span>!
`,
  },

  about: {
    description: "About me",
    output: `
<span style="color: #7f5af0;">About Kashish Khatri:</span>

I'm a passionate software developer pursuing my Master's
in Computer Science at Northeastern University.

I love turning complex problems into elegant solutions,
whether it's building full-stack applications or
training machine learning models.

When I'm not coding, I'm exploring the latest in AI,
contributing to research, or building side projects.

<span style="color: #2cb67d;">Fun fact:</span> I built this terminal from scratch using
vanilla JavaScript! Try typing 'secret' 😉
`,
  },

  secret: {
    description: "Easter egg",
    output: `
<span style="color: #ff8906;">🎉 You found the easter egg! 🎉</span>

         ⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
       ⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
      ⣿⣿⣿⠟⠉⠉⠉⠉⠉⠉⠻⣿⣿⣿
     ⣿⣿⡟⠁ Hello World! ⢻⣿⣿
     ⣿⣿⡇   < Code >     ⣿⣿⣿
     ⣿⣿⡇    Repeat       ⣿⣿⣿
      ⣿⣿⣿⡄            ⢀⣾⣿⣿
       ⣿⣿⣿⣿⣄⣀⣀⣀⣀⣠⣾⣿⣿⣿
         ⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿

Thanks for exploring my portfolio!
Let's connect: khatri.kas@northeastern.edu
`,
  },

  whoami: {
    description: "Who am I",
    output: "kashish@portfolio",
  },

  pwd: {
    description: "Print working directory",
    output: "/home/kashish/portfolio",
  },

  ls: {
    description: "List directory",
    output: "about.txt  contact.txt  projects/  skills/  resume.pdf",
  },

  date: {
    description: "Current date",
    output: new Date().toString(),
  },

  clear: {
    description: "Clear terminal",
    action: "clear",
  },
};

// Command aliases
const aliases = {
  h: "help",
  "?": "help",
  sk: "skills",
  lang: "languages",
  fw: "frameworks",
  db: "databases",
  proj: "projects",
  edu: "education",
  exp: "experience",
  c: "contact",
  cls: "clear",
};

/**
 * Initialize the terminal
 */
export const initTerminal = () => {
  const terminalInput = document.getElementById("terminalInput");
  const terminalOutput = document.getElementById("terminalOutput");

  if (!terminalInput || !terminalOutput) {
    return;
  }

  // Command history
  const commandHistory = [];
  let historyIndex = -1;

  /**
   * Process and execute a command
   * @param {string} input - User input command
   */
  const executeCommand = (input) => {
    const trimmedInput = input.trim().toLowerCase();

    // Add user input to display
    addLine(
      `<span class="prompt">$</span> <span style="color: #fffffe;">${escapeHtml(input)}</span>`
    );

    if (!trimmedInput) {
      return;
    }

    // Add to history
    commandHistory.push(trimmedInput);
    historyIndex = commandHistory.length;

    // Check for alias
    const command = aliases[trimmedInput] || trimmedInput;

    // Execute command
    if (commandData[command]) {
      const cmd = commandData[command];

      if (cmd.action === "clear") {
        clearTerminal();
      } else if (cmd.output) {
        // Dynamic date handling
        const output = command === "date" ? new Date().toString() : cmd.output;
        addLine(`<span class="output">${output}</span>`);
      }
    } else {
      // Command not found
      addLine(
        `<span style="color: #e06c75;">Command not found: ${escapeHtml(trimmedInput)}</span>`
      );
      addLine(
        '<span class="output">Type <span class="cmd-highlight">help</span> for available commands.</span>'
      );
    }
  };

  /**
   * Add a line to terminal output
   * @param {string} html - HTML content to add
   */
  const addLine = (html) => {
    const line = document.createElement("div");
    line.className = "terminal-line";
    line.innerHTML = html;
    terminalOutput.appendChild(line);
    scrollToBottom();
  };

  /**
   * Clear the terminal
   */
  const clearTerminal = () => {
    terminalOutput.innerHTML = "";
    addLine(
      '<span class="prompt">$</span> <span class="output">Terminal cleared. Type <span class="cmd-highlight">help</span> for commands.</span>'
    );
  };

  /**
   * Scroll terminal to bottom
   */
  const scrollToBottom = () => {
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  };

  /**
   * Escape HTML to prevent XSS
   * @param {string} text - Text to escape
   * @returns {string} Escaped text
   */
  const escapeHtml = (text) => {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  };

  /**
   * Handle keydown events
   * @param {KeyboardEvent} event - Keyboard event
   */
  const handleKeyDown = (event) => {
    switch (event.key) {
      case "Enter":
        executeCommand(terminalInput.value);
        terminalInput.value = "";
        break;

      case "ArrowUp":
        event.preventDefault();
        if (historyIndex > 0) {
          historyIndex--;
          terminalInput.value = commandHistory[historyIndex];
        }
        break;

      case "ArrowDown":
        event.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
          historyIndex++;
          terminalInput.value = commandHistory[historyIndex];
        } else {
          historyIndex = commandHistory.length;
          terminalInput.value = "";
        }
        break;

      case "Tab":
        event.preventDefault();
        autoComplete();
        break;

      case "l":
        if (event.ctrlKey) {
          event.preventDefault();
          clearTerminal();
        }
        break;
    }
  };

  /**
   * Auto-complete command
   */
  const autoComplete = () => {
    const input = terminalInput.value.toLowerCase();
    if (!input) return;

    const allCommands = Object.keys(commandData);
    const matches = allCommands.filter((cmd) => cmd.startsWith(input));

    if (matches.length === 1) {
      terminalInput.value = matches[0];
    } else if (matches.length > 1) {
      addLine(`<span class="prompt">$</span> ${escapeHtml(input)}`);
      addLine(`<span class="output">Suggestions: ${matches.join(", ")}</span>`);
    }
  };

  // Event listeners
  terminalInput.addEventListener("keydown", handleKeyDown);

  // Focus terminal on click
  document.querySelector(".terminal").addEventListener("click", () => {
    terminalInput.focus();
  });

  // Handle skill category clicks to auto-fill terminal
  document.querySelectorAll(".skill-category").forEach((category) => {
    category.addEventListener("click", () => {
      const categoryName = category.dataset.category;
      if (categoryName && commandData[categoryName]) {
        terminalInput.value = categoryName;
        terminalInput.focus();
        executeCommand(categoryName);
        terminalInput.value = "";
      }
    });
  });
};
