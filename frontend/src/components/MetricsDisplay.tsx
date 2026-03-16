import type { RetrievedChunk } from '../services/api';
import { FiClock, FiDatabase } from 'react-icons/fi';

interface MetricsDisplayProps {
  latency: number;
  retrievedChunks: RetrievedChunk[];
}

export default function MetricsDisplay({ latency, retrievedChunks }: MetricsDisplayProps) {
  return (
    <div className="metrics-display">
      <div className="metric">
        <FiClock />
        <div className="metric-info">
          <span className="metric-label">Latency</span>
          <span className="metric-value">{latency}ms</span>
        </div>
      </div>
      <div className="metric">
        <FiDatabase />
        <div className="metric-info">
          <span className="metric-label">Retrieved Chunks</span>
          <span className="metric-value">{retrievedChunks.length}</span>
        </div>
      </div>
      {retrievedChunks.length > 0 && (
        <div className="chunk-scores">
          <details>
            <summary>Similarity Scores</summary>
            <ul>
              {retrievedChunks.map((chunk, index) => (
                <li key={chunk.chunk_id || index}>
                  <span>Chunk {chunk.chunk_id || index + 1}:</span>
                  <code>{(chunk.score * 100).toFixed(2)}%</code>
                </li>
              ))}
            </ul>
          </details>
        </div>
      )}
    </div>
  );
}
