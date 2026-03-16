import type { Source } from '../services/api';
import { FiFileText } from 'react-icons/fi';

interface SourceListProps {
  sources: Source[];
}

export default function SourceList({ sources }: SourceListProps) {
  if (sources.length === 0) {
    return null;
  }

  return (
    <div className="source-list">
      <h3>Sources</h3>
      <ul>
        {sources.map((source, index) => (
          <li key={`${source.doc_id}-${source.chunk_id}-${index}`}>
            <FiFileText />
            <div className="source-info">
              <span className="source-label">Document:</span>
              <code>{source.doc_id}</code>
              <span className="source-separator">•</span>
              <span className="source-label">Chunk:</span>
              <code>{source.chunk_id}</code>
              {source.page && (
                <>
                  <span className="source-separator">•</span>
                  <span className="source-label">Page:</span>
                  <span>{source.page}</span>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
