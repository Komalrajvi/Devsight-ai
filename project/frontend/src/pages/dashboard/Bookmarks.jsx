import { useState } from 'react';
import { HiOutlineBookmark, HiOutlineTrash } from 'react-icons/hi';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const STORAGE_KEY = 'devinsight_bookmarks';

export default function Bookmarks() {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');

  function persist(next) {
    setItems(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function addBookmark(e) {
    e.preventDefault();
    if (!label.trim() || !url.trim()) return;
    persist([...items, { id: Date.now(), label, url }]);
    setLabel(''); setUrl('');
  }

  function remove(id) {
    persist(items.filter((i) => i.id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Bookmarks</h1>
        <p className="text-muted text-sm mt-1">Save repos, problems, or docs you want to revisit. Stored locally on this device.</p>
      </div>

      <form onSubmit={addBookmark} className="flex flex-col sm:flex-row gap-3">
        <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label" className="flex-1 bg-card2 border border-hair rounded-full px-4 py-2.5 text-sm outline-none focus:border-white/40" />
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." className="flex-1 bg-card2 border border-hair rounded-full px-4 py-2.5 text-sm outline-none focus:border-white/40" />
        <Button type="submit" className="px-6 py-2.5 text-sm whitespace-nowrap">Add bookmark</Button>
      </form>

      {items.length === 0 ? (
        <Card hover={false} className="p-10 text-center text-muted text-sm">No bookmarks yet — add your first one above.</Card>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card key={item.id} hover={false} className="p-4 flex items-center justify-between">
              <a href={item.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-medium hover:underline min-w-0">
                <HiOutlineBookmark className="shrink-0" /> <span className="truncate">{item.label}</span>
              </a>
              <button onClick={() => remove(item.id)} className="text-faint hover:text-white transition-colors shrink-0 ml-4">
                <HiOutlineTrash size={16} />
              </button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
