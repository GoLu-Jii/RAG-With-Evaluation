import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export interface UploadResponse {
  doc_id: string;
  chunks_indexed: number;
}

export interface Source {
  doc_id: string;
  chunk_id: string;
  page: number;
}

export interface RetrievedChunk {
  score: number;
  chunk_id: string;
  text: string;
  doc_id: string;
  page: number;
  source?: string;
}

export interface QueryResponse {
  answer: string;
  sources: Source[];
  latency: number;
  retrieved_chunks: RetrievedChunk[];
}

export interface ApiError {
  message: string;
  detail?: string;
}

/**
 * Upload a PDF document to the backend
 */
export async function uploadDocument(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await axios.post<UploadResponse>(
      `${API_URL}/documents`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 120000, // 2 minutes timeout for large files
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.detail || error.message || 'Upload failed';
      throw new Error(message);
    }
    throw new Error('An unexpected error occurred during upload');
  }
}

/**
 * Query the RAG system with a question
 */
export async function queryDocument(query: string): Promise<QueryResponse> {
  try {
    const response = await axios.post<QueryResponse>(
      `${API_URL}/query`,
      { query },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 60000, // 1 minute timeout
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.detail || error.message || 'Query failed';
      throw new Error(message);
    }
    throw new Error('An unexpected error occurred during query');
  }
}
