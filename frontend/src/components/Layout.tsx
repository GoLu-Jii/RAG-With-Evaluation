import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="layout">
      <header className="header">
        <h1>RAG Evaluation System</h1>
        <p>Upload documents and query with AI-powered retrieval</p>
      </header>
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>RAG + Evaluation App</p>
      </footer>
    </div>
  );
}
