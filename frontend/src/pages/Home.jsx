import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../services/api';

const CATEGORIES = ['Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'Other'];

export function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');

  const fetchArticles = () => {
    setLoading(true);
    articles
      .list({ q: q || undefined, category: category || undefined, page, limit: 10 })
      .then((res) => setItems(res.data.items || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchArticles();
  }, [page, category, q]);

  const handleSearch = (e) => {
    e.preventDefault();
    setQ(searchInput.trim());
    setPage(1);
  };

  return (
    <div className="page home-page">
      <h1>Articles</h1>
      <div className="toolbar">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search by title, content, or tags..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        <select
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
          className="filter-category"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      {loading ? (
        <p className="loading">Loading articles...</p>
      ) : items.length === 0 ? (
        <p className="empty">No articles found.</p>
      ) : (
        <ul className="article-list">
          {items.map((a) => (
            <li key={a.id} className="article-card">
              <Link to={`/articles/${a.id}`}>
                <h3>{a.title}</h3>
                <p className="summary">{a.summary || 'No summary.'}</p>
                <p className="meta">
                  {a.author_username} · {a.category} · {new Date(a.created_at).toLocaleDateString()}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <div className="pagination">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Previous
        </button>
        <span>Page {page}</span>
        <button
          type="button"
          disabled={items.length < 10}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
