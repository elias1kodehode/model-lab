import benchmark from "./data/benchmark001.json";

const runs = benchmark.runs;
const columns = [
  { key: "model", label: "Model" },
  { key: "effort", label: "Reasoning" },
  {
    key: "quality",
    label: "Quality",
    format: (value) => value.toFixed(2),
  },
  {
    key: "standard_model_usd",
    label: "Estimated cost",
    format: (value) => `$${value.toFixed(3)}`,
  },
  {
    key: "all_tokens",
    label: "Total tokens",
    format: (value) => value.toLocaleString("en-US"),
  },
];
function App() {
  console.log(benchmark);
  console.log(runs[0]);
  console.table(runs[0]);
  console.table(runs, ["model", "effort", "quality", "total_tokens"]);
  console.log(Object.keys(runs[0]));
  return (
    <>
      <header>
        <h1>Model Lab</h1>
      </header>
      <main>
        <h2>Benchmark 001 — Generative Graphics Studio</h2>
        <DataTable rows={runs} columns={columns} />
      </main>
      <footer>
        <p>Model Lab 2026</p>
      </footer>
    </>
  );
}

export default App;
