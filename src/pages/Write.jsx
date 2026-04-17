import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const Write = () => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Coding');
  const [desc, setDesc] = useState('');
  const [content, setContent] = useState('## 제목을 입력하세요\n내용을 여기에 작성하세요...');
  const [showCode, setShowCode] = useState(false);

  const generatedCode = `{
    id: Date.now(),
    title: "${title}",
    category: "${category}",
    date: "${new Date().toISOString().split('T')[0]}",
    desc: "${desc}",
    content: \`${content.replace(/`/g, '\\`').replace(/\${/g, '\\${')}\`
  },`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    alert('코드가 클립보드에 복사되었습니다! src/data/posts.js 파일에 붙여넣으세요.');
  };

  return (
    <div className="page-container container fade-in">
      <h1 className="glow-text">NEW <span>POST</span> EDITOR</h1>
      
      <div className="editor-grid">
        <div className="input-section glass">
          <h3>Editor</h3>
          <input 
            type="text" 
            placeholder="Title" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Coding">Coding</option>
            <option value="Tech">Tech</option>
            <option value="School">School</option>
          </select>
          <textarea 
            placeholder="Short Description" 
            rows="2" 
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
          <textarea 
            className="main-editor"
            placeholder="Content (Markdown supported)" 
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button className="read-more" onClick={() => setShowCode(!showCode)}>
            {showCode ? 'HIDE CODE' : 'GENERATE CODE'}
          </button>
        </div>

        <div className="preview-section glass">
          <h3>Preview</h3>
          <div className="preview-content">
            <h1>{title || 'Title Placeholder'}</h1>
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={atomDark}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        </div>
      </div>

      {showCode && (
        <div className="code-result-modal glass fade-in">
          <h3>Generated Data Object</h3>
          <pre>{generatedCode}</pre>
          <button className="read-more" onClick={copyToClipboard}>COPY TO CLIPBOARD</button>
        </div>
      )}

      <style jsx>{`
        .page-container { padding-top: 5rem; padding-bottom: 5rem; }
        .editor-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 3rem; }
        .input-section, .preview-section { padding: 2rem; display: flex; flex-direction: column; gap: 1rem; }
        .input-section h3, .preview-section h3 { color: var(--accent-primary); margin-bottom: 1rem; }
        input, select, textarea {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 1rem;
          color: white;
          font-family: 'Inter', sans-serif;
        }
        .main-editor { height: 400px; resize: none; font-family: 'JetBrains Mono', monospace; }
        .preview-content { height: 500px; overflow-y: auto; text-align: left; }
        .code-result-modal { margin-top: 2rem; padding: 2rem; background: #000; border: 1px solid var(--accent-primary); }
        pre { background: #111; padding: 1.5rem; border-radius: 8px; color: var(--accent-primary); overflow-x: auto; margin-bottom: 1rem; }
        @media (max-width: 1024px) { .editor-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
};

export default Write;
