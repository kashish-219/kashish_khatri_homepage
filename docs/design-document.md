# Portfolio Website Design Document

**Author:** Kashish Rahulbhai Khatri  
**Course:** CS5610 Web Development  
**Date:** January 2026

---

## Table of Contents

1. [Project Description](#1-project-description)
2. [User Personas](#2-user-personas)
3. [User Stories](#3-user-stories)
4. [Design Mockups](#4-design-mockups)
5. [Technical Specifications](#5-technical-specifications)

---

## 1. Project Description

### 1.1 Overview

The website showcases technical skills, professional experience, and personal projects to potential employers, recruiters, and collaborators.

### 1.2 Goals

- Present professional background in an engaging, modern format
- Demonstrate full-stack development capabilities through the website itself
- Provide easy access to resume, projects, and contact information
- Stand out from typical portfolio websites with unique interactive features

### 1.3 Target Audience

- Technical recruiters at software companies
- Hiring managers and engineering leads
- Fellow developers and potential collaborators
- Academic advisors and professors

### 1.4 Unique Value Proposition

The **Interactive Terminal** component differentiates this portfolio from others. Visitors can explore skills and information using familiar command-line syntax, appealing to technical audiences while demonstrating JavaScript proficiency.

---

## 2. User Personas

### Persona 1: Sarah Chen - Technical Recruiter

**Demographics:**

- Age: 32
- Location: San Francisco, CA
- Occupation: Senior Technical Recruiter at a Series B startup
- Experience: 6 years in tech recruiting

**Background:**
Sarah reviews 50-100 candidate portfolios weekly. She specializes in recruiting for full-stack and backend positions. She has a non-technical background but has developed strong pattern recognition for quality engineering work.

**Goals:**

- Quickly assess candidate's technical skill level
- Find specific information (experience, education, tech stack)
- Verify claims on resume with evidence of work
- Determine cultural fit through personal presentation

**Pain Points:**

- Portfolios that take too long to load
- Difficulty finding basic information (contact, resume download)
- Websites that look like everyone else's
- Broken links or unfinished projects

**Behavior:**

- Spends 30-60 seconds on initial scan
- Opens resume in new tab immediately
- Checks GitHub links for code quality
- Notes unique features that show creativity

**Quote:**
_"I see hundreds of portfolios. The ones I remember are either beautifully designed or have something unique that makes me want to explore more."_

---

### Persona 2: Michael Rodriguez - Engineering Manager

**Demographics:**

- Age: 41
- Location: Boston, MA
- Occupation: Engineering Manager at a Fortune 500 company
- Experience: 15 years in software development, 5 in management

**Background:**
Michael leads a team of 12 engineers and is actively involved in hiring decisions. He has a strong technical background and values clean code, good architecture, and problem-solving abilities. He reviews candidates after initial recruiter screening.

**Goals:**

- Evaluate technical depth and breadth
- Assess code quality through project examples
- Understand candidate's problem-solving approach
- Gauge communication skills through writing

**Pain Points:**

- Overly designed sites that sacrifice usability
- Claims without evidence or metrics
- Poor mobile experience when reviewing on phone
- Lack of technical detail in project descriptions

**Behavior:**

- Reads project descriptions thoroughly
- Opens GitHub repos to review code structure
- Tests interactive features to gauge attention to detail
- Checks for accessibility and performance

**Quote:**
_"Show me you can build something that works well. The portfolio itself is your first code review."_

---

### Persona 3: Priya Sharma - Fellow CS Graduate Student

**Demographics:**

- Age: 24
- Location: Boston, MA
- Occupation: MS Computer Science student at another Boston university
- Experience: 2 years of internship experience

**Background:**
Priya is building her own portfolio and looks at others for inspiration. She's interested in networking with other students working on similar projects. She's technical and appreciates elegant solutions to common problems.

**Goals:**

- Find inspiration for her own portfolio
- Learn new techniques and approaches
- Connect with peers for collaboration
- Compare projects and skill presentations

**Pain Points:**

- Portfolios that use templates without customization
- Lack of code availability or explanation
- Missing contact information or social links
- Sites that don't explain how things work

**Behavior:**

- Inspects source code using browser dev tools
- Tries to understand implementation details
- Looks for open-source availability
- Checks LinkedIn for networking

**Quote:**
_"I want to see how others solve the same problems I'm facing. A portfolio that teaches me something is one I'll remember."_

---

## 3. User Stories

### Navigation & General

**US-01: Quick Navigation**

> As a recruiter, I want to navigate directly to specific sections so that I can find relevant information quickly without scrolling through the entire page.

_Acceptance Criteria:_

- Fixed navigation header visible at all times
- Smooth scroll to sections when clicking links
- Current section highlighted in navigation

---

**US-02: Resume Access**

> As a hiring manager, I want to download a PDF resume so that I can share it with my team and keep it in our applicant tracking system.

_Acceptance Criteria:_

- Prominent "Resume" button in navigation
- One-click PDF download
- Resume page also available for online viewing
- PDF matches website content

---

**US-03: Mobile Experience**

> As a recruiter reviewing candidates on my phone during commute, I want the website to work well on mobile so that I can assess candidates anywhere.

_Acceptance Criteria:_

- Fully responsive design
- Hamburger menu on mobile
- Touch-friendly interactions
- Fast load times on mobile networks

---

### About & Experience

**US-04: Professional Summary**

> As an engineering manager, I want to quickly understand the candidate's background so that I can determine if they match our requirements.

_Acceptance Criteria:_

- Clear professional headline
- Key metrics highlighted (GPA, achievements)
- Availability status visible
- Current education/role prominent

---

**US-05: Experience Timeline**

> As a recruiter, I want to see work experience in chronological order so that I can understand the candidate's career progression.

_Acceptance Criteria:_

- Visual timeline format
- Company, role, dates clearly shown
- Key achievements with metrics
- Technologies used per role

---

### Projects

**US-06: Project Overview**

> As a hiring manager, I want to see a portfolio of projects with descriptions so that I can evaluate technical skills and interests.

_Acceptance Criteria:_

- Project cards with images
- Brief description of each project
- Technologies/stack listed
- Impact metrics where available

---

**US-07: Project Details**

> As a fellow developer, I want to access project code and live demos so that I can evaluate code quality and see projects in action.

_Acceptance Criteria:_

- GitHub link for each project
- Live demo link where applicable

---

### Skills (Interactive Terminal)

**US-08: Skills Discovery**

> As a recruiter, I want to see technical skills organized by category so that I can quickly match against job requirements.

_Acceptance Criteria:_

- Skills grouped (Languages, Frameworks, Databases, Tools)
- Visual skill cards with icons
- Interactive exploration option
- Comprehensive but not overwhelming

---

**US-09: Interactive Exploration**

> As a fellow developer, I want to explore the portfolio through a unique interface so that I can experience the candidate's creativity and technical ability.

_Acceptance Criteria:_

- Functional command-line terminal
- Multiple commands available
- Help command explains options
- Keyboard navigation (arrows, tab)

---

**US-10: Terminal Commands**

> As a technical user, I want the terminal to respond to various commands so that I can explore information in a familiar way.

_Acceptance Criteria:_

- `help` shows all commands
- `skills` shows all technical skills
- `projects` lists project details
- Command history with arrow keys

---

### Contact

**US-11: Easy Contact**

> As a recruiter, I want multiple ways to contact the candidate so that I can reach out through my preferred channel.

_Acceptance Criteria:_

- Email address visible and clickable
- Phone number available
- LinkedIn profile linked
- GitHub profile linked
- Contact form as alternative

---

**US-12: Form Submission**

> As someone interested in collaboration, I want to send a message without opening my email client so that I can reach out quickly.

_Acceptance Criteria:_

- Contact form with name, email, message
- Form validation before submission
- Success confirmation on submit
- Required fields clearly marked

---

## 4. Design Mockups

### 4.1 Color Palette

| Color Name     | Hex Code | Usage               |
| -------------- | -------- | ------------------- |
| Background     | #0a0a0b  | Page background     |
| Surface        | #121214  | Cards, sections     |
| Primary        | #7f5af0  | Buttons, accents    |
| Secondary      | #2cb67d  | Success, highlights |
| Text Primary   | #fffffe  | Headings, body      |
| Text Secondary | #94a1b2  | Muted text          |

### 4.2 Typography

| Element | Font           | Weight | Size   |
| ------- | -------------- | ------ | ------ |
| H1      | Inter          | 800    | 3.5rem |
| H2      | Inter          | 700    | 2.5rem |
| H3      | Inter          | 600    | 1.5rem |
| Body    | Inter          | 400    | 1rem   |
| Code    | JetBrains Mono | 400    | 0.9rem |

### 4.3 Layout Wireframes

```
┌─────────────────────────────────────────────────────────────┐
│  NAVIGATION                                                 │
│  [Logo]  About  Experience  Projects  Skills  Contact [CTA] │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  HERO SECTION                                               │
│  ┌─────────────────────────────────┐  ┌──────────────────┐  │
│  │                                 │  │                  │  │
│  │  Hi, I'm Kashish               │  │   [Code Card]    │  │
│  │  Full Stack Developer          │  │                  │  │
│  │                                 │  │   // profile     │  │
│  │  [Typing Animation]            │  │   skills: []     │  │
│  │                                 │  │   projects: []   │  │
│  │  [CTA Button]                  │  │                  │  │
│  │                                 │  │                  │  │
│  └─────────────────────────────────┘  └──────────────────┘  │
│                                                             │
│                    [Scroll Indicator]                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ABOUT SECTION                                              │
│  ┌────────────────────┐  ┌─────────────────────────────┐    │
│  │                    │  │                             │    │
│  │   [Profile         │  │  About text paragraph       │    │
│  │    Image]          │  │                             │    │
│  │                    │  │  ┌─────┐ ┌─────┐ ┌─────┐   │    │
│  │                    │  │  │Stat │ │Stat │ │Stat │   │    │
│  │                    │  │  └─────┘ └─────┘ └─────┘   │    │
│  └────────────────────┘  └─────────────────────────────┘    │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  EXPERIENCE TIMELINE                                        │
│                                                             │
│      ●────────────────────────────────────────────●         │
│      │                                            │         │
│  ┌───┴───┐                                    ┌───┴───┐     │
│  │ NEU   │                                    │Silver │     │
│  │ MS CS │                                    │Touch  │     │
│  └───────┘                                    └───────┘     │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  PROJECTS GRID                                              │
│  ┌─────────────────────────────┐  ┌─────────────────────┐   │
│  │                             │  │                     │   │
│  │   FEATURED PROJECT          │  │  Project 2          │   │
│  │   MedBuddy                  │  │  VideoGen.AI        │   │
│  │                             │  │                     │   │
│  │   [Large Card]              │  │                     │   │
│  │                             │  └─────────────────────┘   │
│  │                             │  ┌─────────────────────┐   │
│  │                             │  │  Project 3          │   │
│  └─────────────────────────────┘  └─────────────────────┘   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  SKILLS - INTERACTIVE TERMINAL                              │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  ● ● ●   kashish@portfolio: ~                       │    │
│  │  $ skills                                           │    │
│  │  > Languages: Java, Python, JavaScript...           │    │
│  │  > Frameworks: React, Django, TensorFlow...         │    │
│  │  $ _                                                │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                             │
│  [Languages]  [Frameworks]  [Databases]  [Tools]            │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  CONTACT                                                    │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐            │
│  │   Email     │ │   Phone     │ │   Location  │            │
│  └─────────────┘ └─────────────┘ └─────────────┘            │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐    │
│  │   Contact Form                                      │    │
│  │   [Name]  [Email]                                   │    │
│  │   [Message                                   ]      │    │
│  │   [Send Message]                                    │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  FOOTER                                                     │
│  © 2026 Kashish Khatri   [LinkedIn] [GitHub]               │
└─────────────────────────────────────────────────────────────┘
```

### 4.4 Mobile Layout (375px)

```
┌───────────────────────┐
│ [Logo]          [☰]  │
├───────────────────────┤
│                       │
│  Hi, I'm              │
│  Kashish              │
│                       │
│  Full Stack Developer │
│                       │
│  [Typing Animation]   │
│                       │
│  [CTA Button]         │
│                       │
│  ┌─────────────────┐  │
│  │   Code Card     │  │
│  └─────────────────┘  │
│                       │
├───────────────────────┤
│                       │
│  ┌─────────────────┐  │
│  │  Profile Image  │  │
│  └─────────────────┘  │
│                       │
│  About text...        │
│                       │
│  ┌─────┐ ┌─────┐     │
│  │Stat │ │Stat │     │
│  └─────┘ └─────┘     │
│                       │
├───────────────────────┤
│                       │
│  Timeline (vertical)  │
│  │                    │
│  ●─────────────────   │
│  │ NEU MS CS          │
│  │                    │
│  ●─────────────────   │
│  │ Silver Touch       │
│  │                    │
│                       │
├───────────────────────┤
│                       │
│  ┌─────────────────┐  │
│  │  Project Card   │  │
│  │  (Full Width)   │  │
│  └─────────────────┘  │
│                       │
│  ┌─────────────────┐  │
│  │  Project Card   │  │
│  └─────────────────┘  │
│                       │
└───────────────────────┘
```

### 4.5 Component Specifications

#### Terminal Component

```
┌──────────────────────────────────────────────────────────┐
│  ● ● ●   kashish@portfolio: ~/skills                     │  ← Header bar
├──────────────────────────────────────────────────────────┤
│                                                          │
│  Welcome! Type 'help' to see available commands.         │  ← Welcome message
│                                                          │
│  $ skills                                                │  ← User input
│                                                          │
│  ┌─ Technical Skills ──────────────────────────────────┐ │
│  │                                                     │ │  ← Output box
│  │  Languages: Java, Python, JavaScript, C, C++        │ │
│  │  Frameworks: React.js, Django, TensorFlow           │ │
│  │  Databases: MySQL, PostgreSQL, Oracle               │ │
│  │  Tools: Git, Linux, Docker                          │ │
│  │                                                     │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                          │
│  $ _                                                     │  ← Blinking cursor
│                                                          │
└──────────────────────────────────────────────────────────┘

Features:
- Tab auto-completion
- Up/Down arrow for history
- Click skill categories to execute commands
- 15+ commands available
- Easter egg command: 'secret'
```

---

## 5. Technical Specifications

### 5.1 Technology Stack

- **HTML5**: Semantic markup, accessibility
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **JavaScript ES6+**: Modules, classes, async/await

### 5.2 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 5.3 Performance Targets

- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Lighthouse Performance: > 90

### 5.4 Accessibility Standards

- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader compatible
- Reduced motion support

---

**Document Version:** 1.0  
**Last Updated:** January 2026  
**Author:** Kashish Khatri
