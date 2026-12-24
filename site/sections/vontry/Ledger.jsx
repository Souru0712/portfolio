// Try the ledger: Vontry's posting rules (app/ledger/posting.py), small enough to play with.
// Rows are only added. What is on hand is always their sum, worked out fresh each time.
function Ledger() {
  const { title, intro, note, start, latte, delivery, missing } = CONTENT.vontry.ledger;
  const first = {
    rows: [
      { id: 0, kind: 'opening', what: 'Opening count', milk: start.milk, beans: start.beans },
      { id: 1, kind: 'sale', what: 'Latte, order 1001', milk: -latte.milk, beans: -latte.beans },
      { id: 2, kind: 'sale', what: 'Latte, order 1002', milk: -latte.milk, beans: -latte.beans },
    ],
    says: 'Two lattes sold since the opening count. Now it is your turn.',
  };
  const [{ rows, says }, setLedger] = React.useState(first);
  const body = React.useRef(null);
  const play = React.useRef(null);
  React.useLayoutEffect(() => { if (play.current) { play.current(); play.current = null; } }, [rows]);

  const sum = (key) => rows.reduce((total, row) => total + (row[key] || 0), 0);
  const milk = sum('milk'), beans = sum('beans');
  const undone = new Set(rows.map((row) => row.undoes));
  const lastSale = [...rows].reverse().find((row) => row.kind === 'sale' && !undone.has(row.id));
  const lastChange = [...rows].reverse().find((row) => row.kind !== 'opening' && row.kind !== 'undo' && !undone.has(row.id));

  const post = (row, message) => {
    play.current = Motion.snapshot(body.current);
    setLedger({ rows: [...rows, { ...row, id: rows.length }], says: message });
  };
  const order = 1001 + rows.filter((row) => row.kind === 'sale').length;

  const sell = () => post(
    { kind: 'sale', what: `Latte, order ${order}`, milk: -latte.milk, beans: -latte.beans },
    milk < latte.milk
      ? 'Stock is now below zero. The latte was really sold, so the sale stays. Below zero means a delivery or a count is missing.'
      : 'One sale moved two ingredients. Both are written together, or neither is.');
  const receive = () => post(
    { kind: 'delivery', what: 'Delivery, 1 gallon', milk: delivery },
    'The delivery adds a row. The old number is not touched.');
  const count = () => post(
    { kind: 'count', what: 'Count, milk short', milk: -missing },
    `You counted ${missing} fl oz less than the rows say. Only the difference is added, so you can still see that milk went missing.`);
  const undo = () => post(
    { kind: 'undo', what: `Undo: ${lastChange.what}`, milk: -(lastChange.milk || 0), beans: -(lastChange.beans || 0), undoes: lastChange.id },
    'Nothing was deleted. An opposite row cancels it, and both stay in the history.');
  const repeat = () => setLedger({ rows, says: `Square sent ${lastSale.what.split(', ')[1]} again. Vontry already has it, so no row was added.` });
  const restart = () => { play.current = Motion.snapshot(body.current); setLedger(first); };

  const amount = (n) => (n ? (n > 0 ? '+' : '−') + Math.abs(n) : '');
  const total = (n) => (n < 0 ? '−' : '') + Math.abs(n);

  return (
    <div className="grid ledger">
      <div className="stack">
        <h3 className="h3">{title}</h3>
        <p className="text">{intro}</p>
      </div>
      <div className="card ledger-card">
        <dl className="ledger-sums">
          <div><dt className="label">Milk on hand</dt><dd>{total(milk)} <span className="small">fl oz</span></dd></div>
          <div><dt className="label">Beans on hand</dt><dd>{total(beans)} <span className="small">g</span></dd></div>
        </dl>
        <div className="ledger-rows" tabIndex="0" role="region" aria-label="Every change, newest first">
          <table>
            <thead><tr><th scope="col">What happened</th><th scope="col">Milk</th><th scope="col">Beans</th></tr></thead>
            <tbody ref={body}>
              {[...rows].reverse().map((row) => (
                <tr key={row.id} data-key={row.id} className={undone.has(row.id) ? 'is-undone' : undefined}>
                  <th scope="row">{row.what}</th><td>{amount(row.milk)}</td><td>{amount(row.beans)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="ledger-foot">
          <p className="small">Sum of {rows.length} rows</p>
          <button type="button" className="btn" onClick={restart} disabled={rows.length === first.rows.length}>Start over</button>
        </div>
      </div>
      <div className="stack">
        <div className="ledger-buttons">
          <button type="button" className="btn" onClick={sell}>Sell a latte</button>
          <button type="button" className="btn" onClick={receive}>Receive milk</button>
          <button type="button" className="btn" onClick={count}>Count the milk</button>
          <button type="button" className="btn" onClick={repeat} disabled={!lastSale}>Send the last sale again</button>
          <button type="button" className="btn" onClick={undo} disabled={!lastChange}>Undo the last change</button>
        </div>
        <p className="ledger-says" role="status">{says}</p>
        <p className="small">{note}</p>
      </div>
    </div>
  );
}

window.Ledger = Ledger;
