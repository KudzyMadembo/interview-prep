import research from "../../../docs/research.md?raw";
import Markdown from "../components/Markdown";

export default function Why() {
  return (
    <div className="card" style={{ maxWidth: 860, margin: "0 auto" }}>
      <div className="tiny muted" style={{ textTransform: "uppercase", letterSpacing: 1 }}>Why this path</div>
      <Markdown text={research} />
    </div>
  );
}
