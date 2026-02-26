import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { articles, ai } from '../services/api';
import { RichEditor } from '../components/RichEditor';

const CATEGORIES = ['Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'Other'];

export function CreateArticle() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Tech');
  const [content, setContent] = useState('');
  const [tagsStr, setTagsStr] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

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
        if (res.data.tags && res.data.tags.length) {
          setTagsStr(res.data.tags.join(', '));
        }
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
      .create({ title, category, content, tags })
      .then((res) => navigate(`/articles/${res.data.id}`))
      .catch((err) => setError(err.response?.data?.message || 'Create failed'))
      .finally(() => setSubmitting(false));
  };

  return (
    <div className="page form-page">
      <h1>New Article</h1>
      <form onSubmit={handleSubmit} className="article-form">
        {error && <p className="error">{error}</p>}
        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Article title"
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
            <RichEditor value={content} onChange={setContent} placeholder="Write your article..." />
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
              placeholder="e.g. React, Node, API"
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
            {submitting ? 'Publishing...' : 'Publish'}
          </button>
          <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
