function ResultsTable({ runs }) {
  return (
    <table>
      <thead>
        <tr>
          <th>{Object.keys.runs["model"]}</th>
          <th>{Object.keys.runs["reasoning"]}</th>
        </tr>
      </thead>
    </table>
  );
}

export default ResultsTable;
