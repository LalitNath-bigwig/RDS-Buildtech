/* The section that is different on every service page. */
export default function CompareTable({ data }) {
  return (
    <section className="bg-sand py-[clamp(60px,7vw,104px)]">
      <div className="wrap">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end" data-reveal>
          <h2 className="h2">{data.title}</h2>
          <p className="max-w-[460px] text-muted">{data.text}</p>
        </div>
        <div className="rounded-[var(--radius-card)] bg-white px-[clamp(20px,3vw,44px)] py-3" data-reveal>
          <table className="cmp">
            <caption className="sr-only">{data.label}</caption>
            <thead><tr>{data.head.map((h, i) => (h ? <th key={i} scope="col">{h}</th> : <td key={i} />))}</tr></thead>
            <tbody>
              {data.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  {r.slice(1).map((c, i) => <td key={i} data-label={data.head.length > 2 ? data.head[i + 1] : undefined}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {data.note && <p className="mt-6 max-w-[760px] text-[15px] text-muted" data-reveal>{data.note}</p>}
      </div>
    </section>
  );
}
