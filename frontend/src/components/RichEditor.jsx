import { useMemo } from 'react';

let ReactQuill;
try {
  ReactQuill = require('react-quill').default;
} catch (e) {
  ReactQuill = null;
}

export function RichEditor({ value, onChange, placeholder, className }) {
  const modules = useMemo(
    () => ({
      toolbar: [
        [{ header: [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['code', 'blockquote'],
        ['link'],
        ['clean'],
      ],
    }),
    []
  );

  if (ReactQuill) {
    return (
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={className}
        modules={modules}
      />
    );
  }

  return (
    <textarea
      className={`textarea-fallback ${className || ''}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={12}
    />
  );
}
