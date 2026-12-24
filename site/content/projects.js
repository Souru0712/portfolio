/* Projects. Every tool listed here was checked against the code in the repo, not only its README.

   slug    must match the repo name in lowercase, with - instead of _
   status  "live" or "wip"
   tools   real tools only. Each one becomes a chip and a line in the lineage map
   page    optional. A section of this site that tells the whole story
   walk    optional. The steps of "Follow the data". Every number in it is in the repo's own
           README, KNOWN_CHARACTERISTICS.md, TUNING.md or code. If the repo changes, change it here too. */
window.CONTENT = Object.assign(window.CONTENT || {}, {
  projects: [
    {
      slug: 'vontry',
      title: 'Vontry',
      status: 'wip',
      blurb: 'Inventory app for small cafés. Sales, deliveries and counts all go into one ledger, so every number can be explained.',
      tools: ['Python', 'SQL', 'PostgreSQL', 'Square API', 'FastAPI', 'Docker', 'GitHub Actions'],
      page: '#vontry',
      demo: null,
      repo: 'https://github.com/Souru0712/Vontry',
    },
    {
      slug: 'mta-subway-reliability-tracker',
      title: 'MTA Subway Reliability Tracker',
      status: 'live',
      blurb: 'Tracks and analyzes NYC MTA subway reliability metrics with automated data pipelines.',
      tools: ['Python', 'SQL', 'Kafka', 'Spark', 'AWS S3', 'Snowflake', 'dbt', 'GitHub Actions', 'Docker'],
      demo: null,
      video: 'https://www.youtube.com/watch?v=uCKDGxDRbjI',
      repo: 'https://github.com/Souru0712/MTA-subway-reliability-tracker',
      walk: {
        question: 'How late is each subway line, really?',
        steps: [
          {
            name: 'Source',
            tool: 'MTA live feeds',
            what: 'The MTA publishes 8 live feeds and updates them every 30 seconds.',
            why: 'It keeps no history for each station. Flights have delay statistics, the subway does not. That is the gap I wanted to fill.',
          },
          {
            name: 'Stream',
            tool: 'Redpanda (Kafka)',
            what: 'A Python producer reads the feeds and sends each stop update to Redpanda, which works like Kafka.',
            why: 'It runs on a small server for about $7 a month and holds the messages, so nothing is lost while Spark is off.',
          },
          {
            name: 'Store',
            tool: 'Spark to AWS S3',
            what: 'Spark writes every raw event to S3 as Parquet files, split by date.',
            why: 'The data is small, so the real cost is thousands of tiny files. Writing every 2 minutes makes about 4 to 5 times fewer of them.',
          },
          {
            name: 'Load',
            tool: 'Snowflake',
            what: 'GitHub Actions loads the new files into Snowflake once a day.',
            why: 'The delay field is filled in for only 1 line out of 30. Trusting it would have shown 29 lines as 100% on time, so I work out delays from the schedule instead.',
          },
          {
            name: 'Model',
            tool: 'dbt',
            what: 'dbt keeps the last prediction before each arrival and measures it against the schedule.',
            why: 'I found three problems here: about 176 copies of each arrival, a 4-hour time zone gap, and trains after midnight landing on the wrong day. The small midnight error that is left is written down in the repo.',
          },
          {
            name: 'Check',
            tool: 'SQL',
            what: 'The L is the one line that reports its own delays, so I compared mine with it. The median difference is 15 seconds, and 90% are within 30 seconds.',
            why: 'The other 29 lines use the same method, but only the L can prove it. I say that in the README instead of hiding it.',
          },
        ],
      },
    },
    {
      slug: 'nyc-311-service-equity',
      title: 'NYC 311 Service Equity',
      status: 'live',
      blurb: 'Dashboard analyzing NYC 311 service request equity across city boroughs.',
      tools: ['Python', 'SQL', 'AWS S3', 'Snowflake', 'dbt', 'GitHub Actions', 'Streamlit'],
      demo: 'https://nyc-311-service-equity.streamlit.app/',
      video: 'https://www.youtube.com/watch?v=LVyPK4nCmE4',
      repo: 'https://github.com/Souru0712/NYC-311-service-equity',
      walk: {
        question: 'If you live in Brownsville vs the Upper East Side, does the city respond to your 311 calls at the same speed?',
        steps: [
          {
            name: 'Source',
            tool: 'NYC Open Data, US Census',
            what: 'About 21 million 311 requests since 2020, plus the income of every census tract in the city.',
            why: 'One source has the response times and the other has the income. The question needs both.',
          },
          {
            name: 'Ingest',
            tool: 'Python',
            what: 'Every day, Python fetches the requests that changed and matches each one to a census tract by its location.',
            why: 'It always looks back 48 hours, because the city sends some updates late. dbt then removes the repeats.',
          },
          {
            name: 'Store',
            tool: 'AWS S3 and Snowflake',
            what: 'The files land in S3 as Parquet, then load into Snowflake as they are.',
            why: 'The first load covers every month since 2020 and takes 2 to 3 hours. Each month overwrites its own file, so if it stops halfway I can run it again safely.',
          },
          {
            name: 'Model',
            tool: 'dbt',
            what: 'dbt works in three layers: clean the raw data, work out response times, then build the final tables.',
            why: 'A tract with only a few complaints can look extreme by chance, so it needs at least 30 of one type before it counts.',
          },
          {
            name: 'Schedule',
            tool: 'GitHub Actions',
            what: 'GitHub Actions runs the whole pipeline once a day.',
            why: 'There is no server to run or pay for. I estimate all the jobs together at about 860 minutes a month.',
          },
          {
            name: 'Answer',
            tool: 'Streamlit',
            what: 'At the median, every income group waits about the same. The gap is inside noise complaints: among the slowest 10%, the poorest tracts wait 1.5 to 2 times longer than the richest.',
            why: 'Adding up every complaint pointed the other way, because rich and poor areas report different problems. So I compare one type at a time.',
          },
        ],
      },
    },
    {
      slug: 'inventory-management',
      title: 'Inventory Management',
      status: 'live',
      blurb: 'Docker-orchestrated system for automatic inventory management and sales reporting.',
      tools: ['Python', 'Docker', 'Airflow', 'Square API'],
      demo: null,
      repo: 'https://github.com/Souru0712/Inventory_Management',
    },
    {
      slug: 'vitals-realtime-datastream',
      title: 'Vitals Realtime Datastream',
      status: 'live',
      blurb: 'Real-time vitals data streaming pipeline using event-driven architecture.',
      tools: ['Python', 'Kafka', 'Spark', 'Airflow', 'AWS S3', 'Docker'],
      demo: null,
      repo: 'https://github.com/Souru0712/Vitals-Realtime-Datastream',
    },
    {
      slug: 'local-buzz-event-awareness',
      title: 'Local Buzz Event Awareness',
      status: 'wip',
      blurb: 'ETL pipeline for aggregating and surfacing local event awareness data.',
      tools: ['Python'],
      demo: null,
      repo: 'https://github.com/Souru0712/Local-buzz-event-awareness',
    },
    {
      slug: 'reddit-posts-engineering',
      title: 'Reddit Posts Engineering',
      status: 'live',
      blurb: 'Data engineering pipeline for ingesting and analyzing Reddit posts at scale.',
      tools: ['Python', 'Reddit API', 'Airflow', 'AWS S3', 'Docker'],
      demo: null,
      repo: 'https://github.com/Souru0712/Reddit_Posts_Engineering',
    },
  ],

  /* GitHub topics and languages that count as tools, spelled the way their makers do.
     A topic that is not here (etl, streaming, data-engineering) is left out of the chips and the map. */
  toolNames: {
    python: 'Python', sql: 'SQL', plpgsql: 'SQL', javascript: 'JavaScript', typescript: 'TypeScript', shell: 'Bash', bash: 'Bash',
    dbt: 'dbt', snowflake: 'Snowflake', duckdb: 'DuckDB', postgres: 'PostgreSQL', postgresql: 'PostgreSQL',
    aws: 'AWS', s3: 'AWS S3', 'aws-s3': 'AWS S3', airflow: 'Airflow', 'apache-airflow': 'Airflow', dagster: 'Dagster',
    kafka: 'Kafka', 'apache-kafka': 'Kafka', redpanda: 'Kafka', spark: 'Spark', pyspark: 'Spark', 'apache-spark': 'Spark',
    docker: 'Docker', dockerfile: 'Docker', 'github-actions': 'GitHub Actions', streamlit: 'Streamlit', plotly: 'Plotly',
    pandas: 'Pandas', fastapi: 'FastAPI', react: 'React', 'great-expectations': 'Great Expectations',
    'reddit-api': 'Reddit API', 'square-api': 'Square API', 'openai-api': 'OpenAI API', openai: 'OpenAI API', langchain: 'LangChain',
  },
});
