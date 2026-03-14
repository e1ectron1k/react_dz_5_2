import React, { useState } from 'react';
import type { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onDelete: (id: number) => Promise<void>;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete }) => {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(note.id);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="note-card">
      <p>{note.content}</p>
      <button onClick={handleDelete} disabled={deleting}>
        {deleting ? '...' : '✖'}
      </button>
    </div>
  );
};

export default NoteCard;