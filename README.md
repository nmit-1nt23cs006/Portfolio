# Abhinav Gupta

**Computer Science and Engineering · NMIT Bengaluru · Class of 2027**

[View portfolio](https://portfolio-nu-smoky-34.vercel.app) · [Download résumé](./abhinav_resume.pdf) · [LinkedIn](https://linkedin.com/in/abhinav-gupta99109)

I build software that helps people search lecture recordings, inspect suspicious URLs and understand how streaming systems process data. My current focus is retrieval and machine learning for web applications.

## Selected projects

| Project | What to explore | Links |
| --- | --- | --- |
| **Loopnotes** | Ask a DSA question and inspect the lecture timestamps retrieved with MiniLM. Qwen generates the explanation. | [Live app](https://dsa-revision-rag.vercel.app) · [Source](https://github.com/nmit-1nt23cs006/DSA-revision-RAG) |
| **PhishGuard** | Inspect the 12 URL features behind a Random Forest prediction. | [Live app](https://ml-based-phishing-url-detector.vercel.app) · [Source](https://github.com/nmit-1nt23cs006/ML_Based_Phishing_URL_Detector) |
| **Twitter sentiment analysis** | Trace a simulated tweet through the browser demo or run the Kafka and Spark pipeline locally. | [Demo](https://real-time-twitter-sentiment-analysi.vercel.app) · [Source](https://github.com/nmit-1nt23cs006/Real-Time-Twitter-Sentiment-Analysis) |
| **VectorDB in C++** | Compare HNSW, KD-tree and brute-force nearest-neighbor search. | [Source and setup](https://github.com/nmit-1nt23cs006/VectorDB_froms_scratch_Cpp) |

## Run the portfolio locally

```bash
git clone https://github.com/nmit-1nt23cs006/Portfolio.git
cd Portfolio
python -m http.server 8000
```

Open [localhost on port 8000](http://localhost:8000). The site uses HTML, CSS and JavaScript. Vercel serves the repository root directly.

## Site structure

| File | Responsibility |
| --- | --- |
| [index.html](./index.html) | Project cards, education, experience and contact links |
| [styles.css](./styles.css) | Responsive layout, theme and reduced-motion styles |
| [script.js](./script.js) | Navigation, scroll effects and interactions |
