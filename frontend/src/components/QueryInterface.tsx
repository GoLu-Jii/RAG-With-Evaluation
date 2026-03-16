import { useState } from 'react';
import { queryDocument } from '../services/api';
import type { QueryResponse } from '../services/api';
import SourceList from './SourceList';
import MetricsDisplay from './MetricsDisplay';
import { FiSend, FiLoader } from 'react-icons/fi';

export default function QueryInterface() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<QueryResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!query.trim()) {
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await queryDocument(query.trim());
      setResult(response);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Query failed');
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setQuery('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="query-interface">
      <h2>Query Documents</h2>
      
      <form onSubmit={handleSubmit} className="query-form">
        <div className="query-input-wrapper">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask a question about your uploaded documents..."
            rows={3}
            disabled={isLoading}
            className="query-input"
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="submit-button"
          >
            {isLoading ? <FiLoader className="spinning" /> : <FiSend />}
          </button>
        </div>
      </form>

      {error && (
        <div className="error-message">
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="query-results">
          <div className="answer-section">
            <h3>Answer</h3>
            <div className="answer-text">{result.answer}</div>
          </div>

          <MetricsDisplay
            latency={result.latency}
            retrievedChunks={result.retrieved_chunks}
          />

          <SourceList sources={result.sources} />

          {result.retrieved_chunks.length > 0 && (
            <details className="chunks-details">
              <summary>Retrieved Chunks (for evaluation)</summary>
              <div className="chunks-list">
                {result.retrieved_chunks.map((chunk, index) => (
                  <div key={chunk.chunk_id || index} className="chunk-item">
                    <div className="chunk-header">
                      <span className="chunk-id">Chunk {chunk.chunk_id || index + 1}</span>
                      <span className="chunk-score">Score: {(chunk.score * 100).toFixed(2)}%</span>
                    </div>
                    <div className="chunk-text">{chunk.text}</div>
                    <div className="chunk-meta">
                      Doc: <code>{chunk.doc_id}</code>
                      {chunk.page && <> • Page: {chunk.page}</>}
                    </div>
                  </div>
                ))}
              </div>
            </details>
          )}

          <button onClick={handleReset} className="reset-button">
            New Query
          </button>
        </div>
      )}
    </div>
  );
}
