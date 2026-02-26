import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles } from '../services/api';
import { useAuth } from '../context/AuthContext';

export function ArticleDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    articles
      .get(id)
      .then((res) => setArticle(res.data))
      .catch(() => setError('Article not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = () => {
    if (!window.confirm('Delete this article?')) return;
    articles
      .delete(id)
      .then(() => (window.location.href = '/dashboard'))
      .catch((err) => setError(err.response?.data?.message || 'Delete failed'));
  };

  if (loading) return <div className="page loading">Loading...</div>;
  if (error || !article) return <div className="page error">{error || 'Not found'}</div>;

  const isAuthor = user && user.id === article.author_id;

  return (
    <div className="page article-detail">
      <article>
        <h1>{article.title}</h1>
        <p className="meta">
          By {article.author_username} · {article.category} ·{' '}
          {new Date(article.created_at).toLocaleString()}
          {article.updated_at !== article.created_at && (
            <> · Updated {new Date(article.updated_at).toLocaleString()}</>
          )}
        </p>
        {article.tags && article.tags.length > 0 && (
          <p className="tags">
            {article.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </p>
        )}
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: article.content || '' }}
        />
      </article>
      {isAuthor && (
        <div className="article-actions">
          <Link to={`/articles/${id}/edit`} className="btn btn-secondary">Edit</Link>
          <button type="button" className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
