import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { articles, ai } from '../services/api';
import { RichEditor } from '../components/RichEditor';

const CATEGORIES = ['Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'Other'];

export function EditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Tech');
  const [content, setContent] = useState('');
  const [tagsStr, setTagsStr] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    articles
      .get(id)
      .then((res) => {
        const a = res.data;
        setTitle(a.title);
        setCategory(a.category);
        setContent(a.content || '');
        setTagsStr(Array.isArray(a.tags) ? a.tags.join(', ') : '');
      })
      .catch(() => setError('Article not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleImproveWithAI = () => {
    if (!content.trim()) return;
    setAiLoading(true);
    setError('');
    ai.improve({ title, content })
      .then((res) => {
        if (res.data.improvedTitle) setTitle(res.data.improvedTitle);
        if (res.data.improvedContent) setContent(res.data.improvedContent);
      })
      .catch((err) => setError(err.response?.data?.message || 'AI improve failed'))
      .finally(() => setAiLoading(false));
  };

  const handleSuggestTags = () => {
    if (!content.trim()) return;
    setAiLoading(true);
    setError('');
    ai.suggestTags({ content })
      .then((res) => {
        if (res.data.tags && res.data.tags.length) setTagsStr(res.data.tags.join(', '));
      })
      .catch((err) => setError(err.response?.data?.message || 'AI suggest tags failed'))
      .finally(() => setAiLoading(false));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const tags = tagsStr.split(',').map((t) => t.trim()).filter(Boolean);
    articles
      .update(id, { title, category, content, tags })
      .then(() => navigate(`/articles/${id}`))
      .catch((err) => setError(err.response?.data?.message || 'Update failed'))
      .finally(() => setSubmitting(false));
  };

  if (loading) return <div className="page loading">Loading...</div>;
  if (error && !title) return <div className="page error">{error}</div>;

  return (
    <div className="page form-page">
      <h1>Edit Article</h1>
      <form onSubmit={handleSubmit} className="article-form">
        {error && <p className="error">{error}</p>}
        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Content
          <div className="editor-wrap">
            <RichEditor value={content} onChange={setContent} />
            <button
              type="button"
              className="btn btn-ai"
              onClick={handleImproveWithAI}
              disabled={aiLoading || !content.trim()}
            >
              {aiLoading ? 'Improving...' : 'Improve with AI'}
            </button>
          </div>
        </label>
        <label>
          Tags (comma-separated)
          <div className="tags-input-wrap">
            <input
              type="text"
              value={tagsStr}
              onChange={(e) => setTagsStr(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-small"
              onClick={handleSuggestTags}
              disabled={aiLoading || !content.trim()}
            >
              Suggest tags (AI)
            </button>
          </div>
        </label>
        <div className="form-actions">
          <button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save'}
          </button>
          <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
