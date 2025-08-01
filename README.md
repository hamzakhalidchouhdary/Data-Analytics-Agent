# Data Analytics Agent 🤖📊

An intelligent data analytics agent that converts natural language queries into SQL, executes them against your database, and generates insightful reports with visualizations.

## 🌟 Features

- **Natural Language to SQL**: Convert plain English questions into optimized SQL queries using Google's Gemini AI
- **Automated Query Execution**: Safely execute generated SQL queries against PostgreSQL databases
- **Intelligent Reporting**: Generate comprehensive reports with recommended visualizations
- **Interactive CLI**: User-friendly command-line interface for seamless interaction
- **Extensible Architecture**: Modular design supporting multiple AI models and databases

## 🚀 Quick Start

### Prerequisites

- Node.js (v20 or higher)
- PostgreSQL database
- Google AI Studio API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd data-analytics-agent
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   # Database Configuration
   PGDBURL=postgresql://username:password@localhost:5432/your_database

   # AI Configuration
   AI_STUDIO_API_KEY=your_google_ai_studio_api_key
   ```

4. **Database Setup**
   You can use this application with any database schema—simply specify your schema in `prompts/dbSchema.js`.

### Running the Application

```bash
npm start
```

## 💬 Usage Examples

Once the application is running, you can ask natural language questions about your data:

```
>> What are the top 5 customers by total order value?
generating sql...
sql generated
executing sql...
sql executed
generating report...
report generated
[Generated HTML visualization with customer data]

>> Show me monthly sales trends for the last year
[AI generates appropriate SQL and creates a line chart visualization]

>> Which products are most popular in each region?
[AI creates a regional analysis with bar chart recommendations]
```

### Commands

- Type your question in natural language and press Enter
- Type `exit` to quit the application

## 🏗️ Project Structure

```
data-analytics-agent/
├── agents/                     # AI agent implementations
│   ├── reportingAgent.js      # Handles report generation and visualization
│   └── sqlGenerator.js        # Converts natural language to SQL
├── aiModels/                   # AI model integrations
│   └── geminiLLM.js           # Google Gemini AI implementation
├── prompts/                    # AI prompts and configuration
│   ├── dbSchema.js            # Database schema definition
│   └── systemPrompts/         # System prompts for different agents
│       ├── reportAgent.js     # Report generation prompts
│       └── sqlAgent.js        # SQL generation prompts
├── utilities/                  # Helper utilities
│   └── cli-prompter.js        # CLI input handling
├── dbConnection.js            # Database connection management
├── index.js                   # Main application entry point
└── package.json              # Project configuration
```

## 🔧 Configuration

### Database Schema

You can use this application with any database schema—simply specify your schema in `prompts/dbSchema.js`.

### AI Model Configuration

Currently supports Google's Gemini AI model. The system prompts can be customized in the `prompts/systemPrompts/` directory to adjust AI behavior for:

- SQL query generation accuracy
- Report formatting preferences
- Visualization recommendations

## 🛡️ Security Considerations

⚠️ **Important Security Notes:**

- The application currently executes AI-generated SQL queries directly
- Ensure your database user has minimal required permissions
- Consider implementing query validation and sanitization
- Use read-only database credentials when possible
- Monitor and log all executed queries

## 🔄 API Reference

### SQLGenerator Class

```javascript
const sqlGenerator = new SQLGenerator(databaseSchema);
const sqlQuery = await sqlGenerator.generateSQL("natural language question");
```

### ReportingAgent Class

```javascript
const reportAgent = new ReportingAgent();
const report = await reportAgent.generateReport(queryResults, originalQuestion);
```

### DBConnection Class

```javascript
const db = new DBConnection();
const results = await db.query(sqlQuery);
```

## 🧪 Development

### Adding New AI Models

1. Create a new class extending the base AI model interface
2. Implement required methods: `ask()`, `setContext()`
3. Update agent constructors to use the new model

### Customizing Reports

1. Modify `prompts/systemPrompts/reportAgent.js`
2. Add new visualization types to the supported chart options
3. Extend the ReportingAgent class for custom formatting

### Database Support

Currently supports PostgreSQL. To add other databases:

1. Create a new connection class implementing the same interface
2. Update the query method to handle database-specific syntax
3. Modify SQL generation prompts for database compatibility

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow existing code style and structure
- Add proper error handling for new features
- Include JSDoc comments for public methods
- Test with various natural language inputs
- Ensure database security best practices

## 🐛 Troubleshooting

### Common Issues

**"Database connection failed"**
- Verify your `PGDBURL` environment variable
- Ensure PostgreSQL is running and accessible
- Check database credentials and permissions

**"AI request failed"**
- Verify your `AI_STUDIO_API_KEY` is valid
- Check internet connectivity
- Monitor API rate limits

**"Invalid SQL generated"**
- Rephrase your question with more specific details
- Ensure your question relates to the available database schema
- Check that table/column names in your question match the schema

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](https://github.com/hamzakhalidchouhdary/Data-Analytics-Agent/blob/main/LICENSE) file for details.

## 🙏 Acknowledgments

- Google AI Studio for Gemini API
- PostgreSQL community
- Node.js ecosystem contributors

## 📞 Support

For support, please open an issue in the GitHub repository or contact the maintainers.

---

**Note**: This is an experimental tool. Always review generated SQL queries before executing them in production environments.