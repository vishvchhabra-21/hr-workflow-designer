import Button from "../../common/Button";
import Input from "../../common/Input";

type Props = {
  value: Record<string, string | number | boolean>;
  onChange: (next: Record<string, string | number | boolean>) => void;
};

export default function KeyValueFieldArray({ value, onChange }: Props) {
  const entries = Object.entries(value);

  const updateEntry = (oldKey: string, key: string, val: string) => {
    const next: Record<string, string> = {};
    for (const [k, v] of entries) {
      if (k === oldKey) {
        next[key] = val;
      } else {
        next[k] = String(v);
      }
    }
    onChange(next);
  };

  const removeEntry = (key: string) => {
    const next = { ...value };
    delete next[key];
    onChange(next);
  };

  return (
    <div className="space-y-2">
      {entries.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2">
          <Input value={k} onChange={(e) => updateEntry(k, e.target.value, String(v))} placeholder="Key" />
          <Input value={String(v)} onChange={(e) => updateEntry(k, k, e.target.value)} placeholder="Value" />
          <Button type="button" variant="secondary" onClick={() => removeEntry(k)}>
            Remove
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="secondary"
        onClick={() => {
          const key = `key_${Date.now()}`;
          onChange({ ...value, [key]: "" });
        }}
      >
        Add Field
      </Button>
    </div>
  );
}