import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../services/api';

export function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    articles
      .myList()
      .then((res) => setItems(res.data.items || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = (e, id) => {
    e.preventDefault();
    if (!window.confirm('Delete this article?')) return;
    articles.delete(id).then(() => setItems((prev) => prev.filter((a) => a.id !== id)));
  };

  if (loading) return <div className="page loading">Loading...</div>;

  return (
    <div className="page dashboard-page">
      <h1>My Articles</h1>
      {items.length === 0 ? (
        <p className="empty">You have no articles yet. <Link to="/articles/new">Create one</Link>.</p>
      ) : (
        <ul className="article-list">
          {items.map((a) => (
            <li key={a.id} className="article-card dashboard-card">
              <Link to={`/articles/${a.id}`} className="card-link">
                <h3>{a.title}</h3>
                <p className="summary">{a.summary || 'No summary.'}</p>
                <p className="meta">{a.category} · {new Date(a.created_at).toLocaleDateString()}</p>
              </Link>
              <div className="card-actions">
                <Link to={`/articles/${a.id}/edit`} className="btn btn-small">Edit</Link>
                <button
                  type="button"
                  className="btn btn-small btn-danger"
                  onClick={(e) => handleDelete(e, a.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
