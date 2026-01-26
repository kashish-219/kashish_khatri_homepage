# Kashish Khatri - Home Page

![Portfolio Preview](./images/screenshot.png)

## 👤 Author

**Kashish Khatri**  
MS Computer Science @ Northeastern University  
📧 khatri.kas@northeastern.edu  
🔗 [LinkedIn](https://www.linkedin.com/in/kashish-khatri-b5a762271/)  
💻 [GitHub]([https://github.com/kashishkhatri](https://github.com/kashish-219))

## 🎓 Class

**CS5610 - Web Development**  
Northeastern University, Khoury College of Computer Sciences  
Spring 2026  
**Class Link:** [CS5610 Course Page]([https://johnguerra.co/classes/webDevelopment_spring_2026/](https://johnguerra.co/classes/webDevelopment_online_spring_2026/))

## 🎯 Project Objective

Create a personal portfolio website that showcases my skills, projects, and experience as a software developer. The website serves as a digital resume and demonstrates my proficiency in modern web technologies including HTML5, CSS3, and vanilla JavaScript (ES6+).

### Key Goals:

- Present professional background and technical skills
- Showcase completed projects with live demos
- Provide an interactive and engaging user experience
- Demonstrate modern web development practices

## ✨ Features

### 🖥️ Interactive Terminal (Unique Component)

The standout feature of this portfolio is a **fully functional command-line interface** that allows visitors to explore my skills interactively:

- **15+ commands**: `skills`, `languages`, `frameworks`, `projects`, `education`, `experience`, `contact`, and more
- **Tab auto-completion**: Press Tab to complete commands
- **Command history**: Use arrow keys to navigate previous commands
- **Easter eggs**: Try the `secret` command!
- **Click-to-execute**: Click skill categories to auto-populate terminal commands

### 🤖 AI Assistant Page

A conversational AI interface that answers questions about my background, built entirely with vanilla JavaScript.

### 🎨 Design Highlights

- Dark theme with purple/teal accent colors
- Smooth scroll animations and reveal effects
- Responsive design (mobile, tablet, desktop)
- Glassmorphism and gradient effects
- Animated typing effect in hero section

## 📸 Screenshots

### Homepage

![Homepage](./images/screenshot-home.png)

### Interactive Terminal

![Terminal](./images/screenshot-terminal.png)

### Projects Section

![Projects](./images/screenshot-projects.png)

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Grid, Flexbox, Custom Properties, Animations
- **JavaScript (ES6+)** - Modules, Classes, Async/Await
- **No frameworks** - Pure vanilla implementation

## 📁 Project Structure

```
portfolio/
├── index.html              # Main homepage
├── css/
│   ├── styles.css          # Main stylesheet
│   └── resume.css          # Resume page styles
├── js/
│   ├── main.js             # ES6 module entry point
│   └── modules/
│       ├── typing.js       # Hero typing animation
│       ├── navigation.js   # Header & mobile menu
│       ├── terminal.js     # Interactive terminal (400+ lines)
│       ├── scrollReveal.js # Scroll animations
│       ├── contactForm.js  # Form validation
│       └── counters.js     # Animated counters
├── pages/
│   ├── resume.html         # Resume page
│   └── ai-assistant.html   # AI chatbot page
├── images/
│   └── projects/           # Project screenshots
├── docs/
│   └── design-document.pdf # Design documentation
├── package.json
├── .prettierrc
├── .eslintrc.json
├── LICENSE
└── README.md
```

## 🚀 Build Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Setup

```bash
# Clone the repository
git clone https://github.com/kashishkhatri/portfolio.git
cd portfolio

# Install dev dependencies (for formatting/linting)
npm install

# Format code with Prettier
npm run format

# Run ESLint
npm run lint
```

### Running Locally

Simply open `index.html` in a modern web browser. No build process required!

For live reload during development:

```bash
# Using VS Code Live Server extension
# Or any static file server
npx serve .
```

### Deployment

The site is deployed on GitHub Pages:

1. Push to `main` branch
2. Enable GitHub Pages in repository settings
3. Site available at `https://kashishkhatri.github.io/portfolio`

## 🤖 GenAI Usage Documentation

### Models Used

- **Claude Opus 4.5** (Anthropic)
- Accessed via Claude.ai web interface (https://claude.ai)
- Date of use: January 2026

### How AI Was Used

#### 1. Initial Structure & Boilerplate (Prompt 1)

**Prompt:**

```
Create a personal portfolio website structure with HTML5, CSS3, and ES6 modules.
Include sections for hero, about, experience, projects, skills, and contact.
Use a dark theme with red accents and bold editorial typography style.
```

**Result:** Generated base HTML structure, CSS framework with variables, and ES6 module organization.

#### 2. Interactive Terminal Component (Prompt 2)

**Prompt:**

```
Create an interactive terminal component in vanilla JavaScript that responds to
typed commands. Include command history (arrow keys), tab completion, and
skill-related commands like 'skills', 'projects', 'education', 'experience'.
```

**Result:** Generated terminal.js module (~450 lines) with full functionality including:

- Command parsing and execution
- History navigation
- Auto-completion
- Easter egg command

#### 3. Animations & Effects (Prompt 3)

**Prompt:**

```
Add smooth scroll reveal animations using IntersectionObserver and CSS transitions.
Include typing effect for hero section.
```

**Result:** Generated scrollReveal.js and typing.js modules with performant animations.

#### 4. AI Assistant Page (Prompt 4)

**Prompt:**

```
Create a chat interface page that simulates an AI assistant answering questions
about my portfolio, using keyword matching in vanilla JavaScript. No external APIs.
```

**Result:** Generated ai-assistant.html with knowledge base and chat functionality.

#### 5. Resume Content Integration (Prompt 5)

**Prompt:**

```
Update the portfolio with all details from my resume: [uploaded resume PDF]
Include exact education, experience, projects, and skills as listed.
```

**Result:** Updated all sections with accurate resume content.

### Manual Modifications Made After AI Generation

- Customized color scheme to match bold editorial design reference
- Updated content to match actual resume exactly
- Added personal project details, GitHub links, and demo URLs
- Fine-tuned CSS animations and timing
- Adjusted responsive breakpoints for better mobile experience
- Added accessibility improvements (ARIA labels, alt text, focus states)
- Fixed W3C validation errors
- Formatted code with Prettier

### AI Ethics Statement

All AI-generated code was thoroughly reviewed, tested, and modified to ensure:

1. Code quality and correctness
2. Compliance with course requirements
3. Accessibility standards
4. Personal creative expression

The final implementation reflects my understanding of the code and personal design choices. I can explain and modify any part of this codebase.

## 📋 Validation & Quality

### W3C Compliance

- HTML validated at [validator.w3.org](https://validator.w3.org/)
- CSS validated at [jigsaw.w3.org/css-validator](https://jigsaw.w3.org/css-validator/)

### Code Quality

- Formatted with Prettier
- Linted with ESLint (no errors)
- Follows ES6+ best practices

### Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Alt text on all images
- Keyboard navigation support
- Reduced motion media query

## 🎬 Video Demo

[Watch the demo on YouTube](https://youtube.com/watch?v=YOUR_VIDEO_ID)

_3-minute narrated walkthrough demonstrating all features including the interactive terminal._

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google Fonts](https://fonts.google.com/) - Inter & JetBrains Mono
- [Anthropic Claude](https://claude.ai/) - AI assistance
- CS5610 Course Staff - Project guidance

---

Made with ☕ and 💻 by Kashish Khatri
