import React, { useState, useEffect, useCallback } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import type { Note } from './types';
import './App.css';

const API_URL = 'http://localhost:7070/notes';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`Ошибка ${response.status}`);
      const data = await response.json();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleAddNote = async (content: string) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 0, content }),
    });
    if (!response.ok) throw new Error('Ошибка добавления');
    await fetchNotes();
  };

  const handleDeleteNote = async (id: number) => {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Ошибка удаления');
    await fetchNotes();
  };

  return (
    <div className="app">
      <h1>Заметки</h1>
      <NoteForm onAdd={handleAddNote} />
      <button onClick={fetchNotes} disabled={loading}>
        {loading ? 'Загрузка...' : 'Обновить'}
      </button>
      {error && <div className="error">{error}</div>}
      {loading ? <div>Загрузка...</div> : <NoteList notes={notes} onDelete={handleDeleteNote} />}
    </div>
  );
};

export default App;