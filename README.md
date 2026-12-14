# Abhinav Gupta — Portfolio

My personal portfolio website showcasing my work in software engineering, applied AI, machine learning, and data engineering. I am pursuing a B.E. in Computer Science and Engineering at Nitte Meenakshi Institute of Technology, Bengaluru.

The website is built using HTML, CSS, and vanilla JavaScript, without a frontend framework or build system.

## Features

- Responsive layout for desktops, tablets, and mobile devices.
- Dark theme with glassmorphism cards, animated gradients, and a terminal-inspired hero section.
- Scroll reveal animations, animated statistics, and a reading progress indicator.
- Mobile navigation and active section highlighting.
- Interactive card hover effects and pointer-based animations.
- Dedicated sections for education, technical skills, projects, leadership, and certifications.
- Downloadable résumé and direct contact links.
- Keyboard navigation support and reduced-motion handling.

## Featured projects

| Project | Description | Technologies |
| --- | --- | --- |
| PhishGuard | Phishing URL detection using a Random Forest classifier, URL feature extraction, REST APIs, and scan history. | Python, Flask, scikit-learn, SQLite |
| DSA Revision RAG | Retrieval-augmented revision assistant for Hindi DSA videos, returning relevant timestamps and YouTube deep links. | Python, Qdrant, Groq, yt-dlp, Argos Translate |
| Real-Time Twitter Sentiment Analysis | Streaming pipeline that processes tweet data and classifies sentiment using keyword matching. | Python, Scala, Apache Kafka, Spark Structured Streaming |

These projects are presented in the portfolio. Their application source code is not included in this repository.

## Tech stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure and portfolio content |
| CSS3 | Responsive layouts, styling, transitions, and animations |
| JavaScript (ES6+) | Navigation, scroll events, counters, and interactive effects |
| Google Fonts | Sora, Inter, Instrument Serif, and JetBrains Mono |
| Inline SVG | Icons and decorative visual elements |

## Project structure

```text
portfolio/
├── index.html          # Main page and portfolio content
├── styles.css          # Layout, theme, responsive styles, and animations
├── script.js           # Client-side interactions
├── abhinav_resume.pdf  # Downloadable résumé
└── README.md           # Project documentation
```

## Getting started

No npm packages, database, API keys, or build steps are required.

1. Download and extract this repository, or copy its clone URL from GitHub and run:

   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```

   Run the following steps from the directory containing `index.html`.

2. Open `index.html` in your browser, or start a local HTTP server using Python 3:

   ```bash
   python -m http.server 8000
   ```

3. Visit [http://localhost:8000](http://localhost:8000).

An internet connection is needed to load Google Fonts and follow external links. Local fallback fonts are defined in the stylesheet.

## Deployment

The website can be hosted on Vercel, Netlify, or GitHub Pages as a static site.

For Vercel:

1. Push the project files to a GitHub repository.
2. Import the repository into Vercel as a new project.
3. Select **Other** as the framework preset.
4. Use the directory containing `index.html` as the project root. No build command is required.
5. Deploy the project.

Keep the HTML, CSS, JavaScript, and résumé PDF in the same directory so that the relative file paths continue to work.

## Customization

- Edit `index.html` to update the profile, project descriptions, education, skills, and contact links.
- Edit the CSS custom properties in `styles.css` to change the colors, fonts, and spacing.
- Edit `script.js` to change the interactive behavior and animations.
- Replace `abhinav_resume.pdf` when updating the résumé.

## Contact

**Abhinav Gupta**  
Computer Science and Engineering | Bengaluru, India

- GitHub: [nmit-1nt23cs006](https://github.com/nmit-1nt23cs006)
- LinkedIn: [Abhinav Gupta](https://linkedin.com/in/abhinav-gupta99109)
- Résumé: [Download PDF](./abhinav_resume.pdf)
