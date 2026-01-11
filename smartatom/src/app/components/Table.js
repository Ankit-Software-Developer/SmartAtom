export default function Table({ columns = [], rows = [] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10">
      <table className="w-full text-sm">
        <thead className="bg-white/5 text-zinc-300">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-3 text-left font-medium">
                {c.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {rows.map((row, idx) => (
            <tr key={idx} className="hover:bg-white/5 transition">
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3 text-zinc-200">
                  {typeof c.render === "function" ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
