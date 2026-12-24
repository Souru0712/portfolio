/* The 5 groups from the old Skills.jsx, without the self-given 1-to-5 levels.
   Kafka and Spark were on the résumé and in two repos but missing from the old site. */
window.CONTENT = Object.assign(window.CONTENT || {}, {
  skills: [
    { group: 'Languages', items: ['Python', 'SQL'] },
    { group: 'Data and warehouse', items: ['dbt', 'Snowflake', 'DuckDB', 'PostgreSQL', 'AWS S3'] },
    { group: 'Orchestration and streaming', items: ['Airflow', 'Dagster', 'Kafka', 'Spark'] },
    { group: 'Infra and DevOps', items: ['Docker', 'AWS', 'GitHub Actions'] },
    { group: 'AI and automation', items: ['OpenAI API', 'LangChain', 'Prompt engineering', 'Zapier', 'n8n'] },
  ],
});
