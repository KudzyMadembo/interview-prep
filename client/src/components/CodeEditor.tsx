import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { sql } from "@codemirror/lang-sql";

export default function CodeEditor({
  value,
  onChange,
  lang = "python",
  height = "260px",
  readOnly = false,
}: {
  value: string;
  onChange?: (v: string) => void;
  lang?: "python" | "sql";
  height?: string;
  readOnly?: boolean;
}) {
  return (
    <div className="editor">
      <CodeMirror
        value={value}
        height={height}
        theme="light"
        readOnly={readOnly}
        extensions={[lang === "sql" ? sql() : python()]}
        basicSetup={{ lineNumbers: true, foldGutter: false, highlightActiveLine: true, autocompletion: false }}
        onChange={(v) => onChange?.(v)}
      />
    </div>
  );
}
