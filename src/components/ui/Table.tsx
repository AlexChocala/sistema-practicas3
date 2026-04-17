type Props = {
  headers: string[];
  rows: Array<Array<string | number>>;
};

export default function Table({ headers, rows }: Props) {
  return (
    <div className="overflow-x-auto rounded border">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} className="border-b px-3 py-2 text-left text-sm font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx}>
              {row.map((cell, cIdx) => (
                <td key={`${idx}-${cIdx}`} className="border-b px-3 py-2 text-sm">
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
