import React from 'react';
import NoteCard from './NoteCard';
import type { Note } from '../types';

interface NoteListProps {
  notes: Note[];
  onDelete: (id: number) => Promise<void>;
}

const NoteList: React.FC<NoteListProps> = ({ notes, onDelete }) => {
  return (
    <div className="note-list">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default NoteList;