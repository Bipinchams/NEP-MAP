import { useRef, useState } from 'react';

// Command input with an "Ask ORBIT" button. Commands are handled locally for now.
export default function CommandBar({ onCommand, labels }) {
  const [value, setValue] = useState('');
  const inputRef = useRef(null);

  const submit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onCommand(value);
    setValue('');
  };

  return (
    <form className="command-bar glass" onSubmit={submit}>
      <button type="button" className="ai-btn" onClick={() => inputRef.current?.focus()} aria-label={labels.ask}>
        {labels.ask}
      </button>
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={labels.placeholder}
        aria-label="ORBIT command"
        autoComplete="off"
      />
      <button type="submit" className="run-btn">
        {labels.run}
      </button>
    </form>
  );
}
