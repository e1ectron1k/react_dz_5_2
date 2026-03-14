import React, { useState } from 'react';

interface NoteFormProps {
  onAdd: (content: string) => Promise<void>;
}

const NoteForm: React.FC<NoteFormProps> = ({ onAdd }) => {
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setSubmitting(true);
    try {
      await onAdd(content);
      setContent('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Введите заметку"
        disabled={submitting}
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Добавление...' : 'Добавить'}
      </button>
    </form>
  );
};

export default NoteForm;