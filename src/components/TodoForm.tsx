import { FormEvent, useEffect, useState } from "react";

type TodoFormProps = {
  title?: string;
  completed?: boolean;
  submitLabel: string;
  onSubmit: (payload: { title: string; completed: boolean }) => Promise<void>;
  onCancel?: () => void;
  disabled?: boolean;
};

export default function TodoForm({
  title = "",
  completed = false,
  submitLabel,
  onSubmit,
  onCancel,
  disabled = false,
}: TodoFormProps) {
  const [value, setValue] = useState(title);
  const [done, setDone] = useState(completed);
  const [error, setError] = useState("");

  useEffect(() => {
    setValue(title);
    setDone(completed);
  }, [title, completed]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (value.trim().length < 3) {
      setError("Title must be at least 3 characters.");
      return;
    }
    setError("");
    await onSubmit({ title: value.trim(), completed: done });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Add a new todo..."
          className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-zinc-400"
          disabled={disabled}
        />
        <label className="flex items-center gap-2 text-sm text-zinc-600">
          <input
            type="checkbox"
            checked={done}
            onChange={(event) => setDone(event.target.checked)}
            className="h-4 w-4 rounded border-zinc-300"
            disabled={disabled}
          />
          Completed
        </label>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={disabled}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
