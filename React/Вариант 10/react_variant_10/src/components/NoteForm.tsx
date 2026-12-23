import { FormEvent, useState } from "react";

type NoteFormProps = {
  initialText?: string;
  buttonText: string;
  onSave: (text: string) => void;
  onCancel?: () => void;
};

export default function NoteForm({
  initialText = "",
  buttonText,
  onSave,
  onCancel,
}: NoteFormProps) {
  const [text, setText] = useState(initialText);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    onSave(text.trim());
    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        rows={3}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Текст заметки"
      />
      <button type="submit" disabled={!text.trim()}>
        {buttonText}
      </button>{" "}
      {onCancel && (
        <button type="button" onClick={onCancel}>
          Отмена
        </button>
      )}
    </form>
  );
}
