export default function DataTable({ rows, columns }) {
  const headings = columns.map((column) => (
    <th key={column.key}>{column.label}</th>
  ));

  const body = rows.map((row) => {
    const cells = columns.map((column) => {
      const value = row[column.key];

      return (
        <td key={column.key}>{column.format ? column.format(value) : value}</td>
      );
    });

    return <tr key={row.run}>{cells}</tr>;
  });

  return (
    <table className="data-table">
      <thead>
        <tr>{headings}</tr>
      </thead>
      <tbody>{body}</tbody>
    </table>
  );
}
