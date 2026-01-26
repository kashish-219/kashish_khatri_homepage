# Kashish Khatri - [Home Page](https://kashish-219.github.io/kashish_khatri_homepage/)

![Portfolio Preview](./images/screenshot.png)

## 👤 Author

**Kashish Khatri**  
MS Computer Science @ Northeastern University  
📧 khatri.kas@northeastern.edu  
🔗 [LinkedIn](https://www.linkedin.com/in/kashish-khatri-b5a762271/)  
💻 [GitHub](https://github.com/kashish-219)

## 🎓 Class

**CS5610 - Web Development**  
Northeastern University, Khoury College of Computer Sciences  
Spring 2026  
**Class Link:** [CS5610 Course Page](https://johnguerra.co/classes/webDevelopment_online_spring_2026/)

## 🎯 Project Objective

Created a personal portfolio website that showcases my skills, projects, and experience as a software developer. The website serves as a digital resume and demonstrates my proficiency in modern web technologies including HTML5, CSS3, and vanilla JavaScript (ES6+).

### Key Goals:

- Present professional background and technical skills
- Showcase completed projects with live demos
- Provide an interactive and engaging user experience
- Demonstrate modern web development practices

## ✨ Features

### 🖥️ Interactive Terminal (Unique Component)

The standout feature of this portfolio is a **fully functional command-line interface** that allows visitors to explore my skills interactively:

- **15+ commands**: `skills`, `languages`, `frameworks`, `projects`, `education`, `experience`, `contact`, and more
- **Command history**: Use arrow keys to navigate previous commands
- **Easter eggs**: Try the `secret` command!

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
│       ├── terminal.js     # Interactive terminal 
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

- npm (v9 or higher)

### Setup

```bash
# Clone the repository
git clone https://github.com/kashish-219/kashish_khatri_homepage.git
cd kashish_khatri_homepage

# Install dev dependencies (for formatting/linting)
npm install

# Format code with Prettier
npm run format

# Run ESLint
npm run lint
```

### Running Locally

Simply open `index.html` in a modern web browser. No build process required.

For live reload during development:

```bash
Reload -b
```

### Deployment

The site is deployed on GitHub Pages:

1. Push to `main` branch
2. Enable GitHub Pages in repository settings
3. Site available at `https://kashish-219.github.io/kashish_khatri_homepage/`


## GenAI Usage Documentation

### Model Used
- **Model:** Claude Opus 4.5 (Anthropic)
- **Interface:** Claude.ai chat interface
- **Date:** January 2026

### How AI Was Used

AI was used as a **guidance and planning tool**, NOT for generating complete code. I asked Claude for advice on structure, best practices, and what components I would need - then implemented the code myself.

#### Prompt 1: Project Structure Planning

**Prompt:** "What sections should I include in a portfolio website? How should I organize my files and folders?"

**Result:** Received suggestions for sections (hero, about, experience, projects, skills, contact).

#### Prompt 2: Terminal Component Guidance

**Prompt:** "I want to create an interactive terminal component. What features would make it unique? What JavaScript concepts would I need?"

**Result:** Received suggestions for features (command history, easter eggs) and concepts to research (event listeners, switch statements, arrays for history).

#### Prompt 3: Animation Approach

**Prompt:** "What's the best way to add scroll animations without a library?"

**Result:** Learned about IntersectionObserver API and CSS transitions approach.

#### Prompt 4: AI Assistant Page Ideas

**Prompt:** "How could I create a chat interface without using external APIs?"

**Result:** Received guidance on keyword matching approach and knowledge base structure.

#### Prompt 5: Debugging Help

**Prompt:** "I'm getting this ESLint error / W3C validation error - what does it mean?"

**Result:** Received explanations of errors and how to fix them.


### AI Ethics Statement

AI was used as a learning companion and planning assistant, similar to asking a mentor for advice. All actual code implementation, design decisions, and content creation were done by me. AI helped me understand concepts and troubleshoot issues, but did not write the codebase.

All AI-generated code was thoroughly reviewed, tested, and modified to ensure:

1. Code quality and correctness
2. Compliance with course requirements
3. Accessibility standards
4. Personal creative expression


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

[Watch the demo on YouTube](https://drive.google.com/file/d/14Knhcw2OjRVfMCs-UgAOQElMs5Q-GkVU/view?usp=sharing)

_3-minute narrated walkthrough demonstrating all features including the interactive terminal._

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google Fonts](https://fonts.google.com/) - Inter & JetBrains Mono
- [Anthropic Claude](https://claude.ai/) - AI assistance
- John Alexis Guerra Gomez 

---

Made by Kashish Khatri
