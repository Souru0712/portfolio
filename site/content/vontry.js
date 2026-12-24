/* Vontry. Every claim was checked against the code and docs in github.com/Souru0712/Vontry (December 2026).
   The screenshots come from its own demo (scripts/demo.py): a made-up café with made-up numbers.
   If the repo changes, change it here too. */
window.CONTENT = Object.assign(window.CONTENT || {}, {
  vontry: {
    name: 'Vontry',
    label: 'Latest project',
    tagline: 'Stock counts a café owner can trust.',
    lead: 'A web app that keeps a small café’s stock up to date from its sales, deliveries and counts. When a number looks wrong, it can show why.',
    status: 'In development, no customers yet. The café in these screens is made up.',
    dates: 'Sep 2026 - Present',
    repo: 'https://github.com/Souru0712/Vontry',
    shot: {
      wide: 'assets/images/vontry/dashboard.webp',
      phone: 'assets/images/vontry/dashboard-phone.webp',
      alt: 'The Vontry dashboard for a demo café. A list called Needs attention shows count differences, where they happened and the money at stake.',
    },

    walk: {
      title: 'Follow one latte',
      question: 'What happens after someone buys a latte?',
      steps: [
        {
          name: 'Order',
          tool: 'Square API',
          what: 'The café rings up a latte on Square. Every 5 minutes, Vontry asks Square which orders changed.',
          why: 'It always looks 10 minutes further back than last time, because an order can arrive late. Reading the same order twice changes nothing.',
          shot: { wide: 'assets/images/vontry/orders.webp', phone: 'assets/images/vontry/orders-phone.webp', alt: 'The Square connection page: last successful read, 0 failed reads in 24 hours, and every order read recorded as a sale.' },
        },
        {
          name: 'Recipe',
          tool: 'PostgreSQL',
          what: 'The recipe says what a 16 oz latte uses: 20 g of beans, 12 fl oz of milk, a cup, a lid and a sleeve.',
          why: 'A recipe is never edited, only followed by a new version. This one went from 18 g to 20 g of beans, and lattes sold before that still count 18 g.',
          shot: { wide: 'assets/images/vontry/recipe.webp', phone: 'assets/images/vontry/recipe-phone.webp', alt: 'The recipe for a 16 oz latte, version 2: 20 g espresso beans, 12 fl oz whole milk, one cup, one lid and one sleeve.' },
        },
        {
          name: 'Ledger',
          tool: 'SQLAlchemy',
          what: 'Each ingredient leaves stock as its own row. The stock on hand is the sum of every row.',
          why: 'The first version kept one number per item and wrote over it, so nobody could explain a wrong number. Now every change has a time and a reason.',
          shot: { wide: 'assets/images/vontry/ledger.webp', phone: 'assets/images/vontry/ledger-phone.webp', alt: 'The history of whole milk: each sale takes a little out, with the balance after it and its value.' },
        },
        {
          name: 'Check',
          tool: 'Background jobs',
          what: 'Every night, Vontry adds up all the rows again and compares them with the stock on screen. It also checks the last 3 closed days against Square’s own count of orders.',
          why: 'If the stock does not match its rows, Vontry reports it and changes nothing. A person decides what happened.',
          shot: { wide: 'assets/images/vontry/checks.webp', phone: 'assets/images/vontry/checks-phone.webp', alt: 'The sync history: a list of order reads and daily checks, each with its result and how many orders differed.' },
        },
        {
          name: 'Report',
          tool: 'SQL',
          what: 'The 90-day report adds up daily totals instead of every single row.',
          why: 'I tested it with 660,034 rows for one business and the report was far too slow. With daily totals, two new indexes and fewer repeated reads, it takes 1.7 seconds on my laptop.',
          shot: { wide: 'assets/images/vontry/report.webp', phone: 'assets/images/vontry/report-phone.webp', alt: 'A report of what left stock in the last 30 days: sales, production, waste and the total for each item.' },
        },
        {
          name: 'Restock',
          tool: 'Python',
          what: 'The reorder page says how much to buy and shows the math behind each number.',
          why: 'Vontry never places the order itself. When the owner can see the math, they can see when it is wrong.',
          shot: { wide: 'assets/images/vontry/reorder.webp', phone: 'assets/images/vontry/reorder-phone.webp', alt: 'The reorder page: for each item, the stock on hand, daily use, how much to order and how that number was worked out.' },
        },
      ],
    },

    /* The demo uses the same amounts as the recipe screen above. */
    ledger: {
      title: 'Try the ledger',
      intro: 'Vontry never writes over a stock number. Every change is a new row, and the stock is the sum of the rows. Press the buttons and watch the rows.',
      note: 'A small copy of Vontry’s real rules, running in your browser with made-up numbers.',
      start: { milk: 128, beans: 500 },
      latte: { milk: 12, beans: 20 },
      delivery: 128,
      missing: 4,
    },

    skillsTitle: 'What I used to build it',
    skills: [
      {
        skill: 'Data modeling',
        tools: ['PostgreSQL', 'SQLAlchemy', 'Alembic'],
        did: [
          'Modeled stock as a ledger: rows are only added, never edited, and the stock on hand is their sum.',
          'Kept every version of a recipe, so changing one never changes past sales.',
        ],
        proof: [['Ledger code', 'app/ledger/posting.py'], ['Ledger decision', 'docs/adr/0040-the-ledger-and-its-posting-service.md']],
      },
      {
        skill: 'Data ingestion',
        tools: ['Python', 'Square API', 'Webhooks'],
        did: [
          'Built an order pipeline that remembers where it stopped, looks back 10 minutes for late orders and ignores repeats.',
          'Added a check of the last 3 closed days against Square’s own count, which picks up any missing order.',
        ],
        proof: [['Ingestion code', 'app/order_ingestion.py'], ['Ingestion decision', 'docs/adr/0079-order-line-ingestion.md']],
      },
      {
        skill: 'Performance',
        tools: ['SQL', 'Indexes', 'Load testing'],
        did: [
          'Cut a 90-day report from 144 seconds on a third of the data to 1.7 seconds on all 660,034 rows, measured on my laptop.',
          'Did it with daily totals, two missing indexes and by reading the same data once instead of five times.',
        ],
        proof: [['Load test results', 'docs/LOAD_TEST.md'], ['Daily totals decision', 'docs/adr/0100-daily-movement-totals.md']],
      },
      {
        skill: 'Architecture and cost',
        tools: ['PostgreSQL', 'APScheduler', 'Docker'],
        did: [
          'Ran background jobs from a PostgreSQL table instead of adding Redis, so there is one less service to run.',
          'Wrote down when to change that: if jobs wait more than 5 minutes, or pass 10,000 a day.',
        ],
        proof: [['Job queue decision', 'docs/adr/0006-postgres-jobs-table.md']],
      },
      {
        skill: 'Testing and CI',
        tools: ['pytest', 'GitHub Actions', 'PostgreSQL 16'],
        did: [
          'Backed it with more than 1,700 automated tests, run by GitHub Actions on SQLite and on PostgreSQL.',
          'Tested two stock changes at the same moment on PostgreSQL, because SQLite locks the whole file instead of one row.',
        ],
        proof: [['CI setup', '.github/workflows/ci.yml'], ['Same-moment tests', 'tests/test_ledger_concurrency.py']],
      },
      {
        skill: 'AI in a pipeline',
        tools: ['Claude API', 'JSON Schema', 'FastAPI'],
        did: [
          'Turned a photo of a supplier invoice into a draft delivery.',
          'Checked the AI’s answer against a schema first, and a person confirms it before any stock changes.',
        ],
        proof: [['Invoice reader', 'app/extract/invoice.py']],
      },
    ],
  },
});
