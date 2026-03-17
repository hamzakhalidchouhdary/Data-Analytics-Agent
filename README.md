# 🧠 GenAI Data Analytics Agent (NLP → SQL → Insights)

Turn natural language into powerful data insights — no SQL required.

> Ask questions in plain English. Get instant visual reports.

## 🚀 Why This Matters

Non-technical users struggle to extract insights from databases.

This agent bridges that gap by allowing anyone to:

* Ask questions in plain English
* Automatically generate SQL queries
* Execute them safely
* Get visual, actionable insights

👉 Making data accessible to everyone — not just engineers.

## ⚡ Key Features

* 🧠 **Natural Language → SQL** (powered by Gemini AI)
* ⚙️ **Automated Query Execution** (PostgreSQL)
* 📊 **AI-Generated Reports & Visualizations**
* 🧩 **Modular Architecture (plug different LLMs easily)**

## 🎥 Demo

[Watch me](https://www.loom.com/share/dd521e7d976a49d2ae885ef6cc198dbe) for a quick tour

---

## 🛠 Tech Stack

* **Backend:** Node.js, TypeScript
* **AI:** Google Gemini API (LLMs, Prompt Engineering)
* **Database:** PostgreSQL
* **Architecture:** Modular agents (SQL + Reporting)

## 🧠 How It Works

1. User asks a question in natural language
2. LLM converts it into SQL
3. Query is executed on the database
4. Results are analyzed and visualized
5. A structured report is generated

## 📦 Example

```
>> What are the top 5 customers by revenue?

→ SQL generated
→ Query executed
→ Chart + insights returned
```

## 🧱 Architecture

* `SQLGenerator` → Converts NL → SQL
* `ReportingAgent` → Generates insights + charts
* `DBConnection` → Executes queries safely
* `GeminiLLM` → Handles AI interaction

## 🔐 Security Notes

* Uses database credentials with minimal permissions
* Designed for read-only analytics workflows
* Can be extended with query validation layer

## 🚀 Getting Started

```bash
git clone https://github.com/hamzakhalidchouhdary/Data-Analytics-Agent.git
cd data-analytics-agent
npm install
npm start
```

Add `.env`:

```env
PGDBURL=your_database_url
AI_STUDIO_API_KEY=your_api_key
```

---

## 🌍 Real-World Use Cases

* Business dashboards without BI tools
* Non-technical team analytics
* Internal AI assistants for companies
* SaaS analytics layer

## 📌 Built With a Startup Mindset

* Fast iteration
* Real-world usability
* Scalable architecture
* AI-first design

## 🤝 Open to Opportunities

I’m actively building AI-powered SaaS products and open to:

* AI-driven product roles
* Global opportunities

Let’s connect 👇
* [LinkedIn](https://www.linkedin.com/in/hamzakhalidchouhdary)
