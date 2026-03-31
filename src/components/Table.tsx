interface TableProps {
  headers: string[];
  rows: string[][];
}

export function Table({ headers, rows }: TableProps) {
  return (
    <div className="my-6 overflow-hidden rounded-lg border border-cyber-accent/20 shadow-cyber">
      <table className="w-full">
        <thead className="bg-cyber-panel">
          <tr>
            {headers.map((header, i) => (
              <th 
                key={i} 
                className="px-4 py-3 text-left text-sm font-semibold text-cyber-accent border-b border-cyber-accent/20"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr 
              key={i} 
              className="border-b border-cyber-border/30 last:border-0 hover:bg-cyber-accent/5 transition-colors"
            >
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-sm text-cyber-text">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
