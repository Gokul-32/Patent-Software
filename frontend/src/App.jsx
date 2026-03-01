import React, { useState } from 'react';
import DocumentForm from './components/DocumentForm';
import FigureUpload from './components/FigureUpload';
import { FileText, FileImage, Sparkles } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('documents');

  return (
    <div style={{ padding: '2rem 1rem' }}>
      <header style={{
        textAlign: 'center',
        marginBottom: '3rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          padding: '0.75rem',
          borderRadius: '16px',
          display: 'inline-flex',
          marginBottom: '1rem',
          boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)'
        }}>
          <Sparkles color="white" size={32} />
        </div>
        <h1 style={{ fontSize: '3rem', letterSpacing: '-0.02em', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Patent Form
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
          The ultimate engine for rapid patent documentation and figure generation.
        </p>
      </header>

      <nav style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
        marginBottom: '3rem',
        position: 'sticky',
        top: '1rem',
        zIndex: 10
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          padding: '0.5rem',
          borderRadius: '20px',
          border: '1px solid var(--glass-border)',
          display: 'flex',
          gap: '0.5rem'
        }}>
          <button
            onClick={() => setActiveTab('documents')}
            style={{
              background: activeTab === 'documents' ? 'var(--primary)' : 'transparent',
              borderRadius: '14px',
              padding: '0.75rem 1.5rem',
              boxShadow: activeTab === 'documents' ? '0 4px 12px rgba(99, 102, 241, 0.3)' : 'none'
            }}
          >
            <FileText size={18} /> Patent Details
          </button>
          <button
            onClick={() => setActiveTab('figures')}
            style={{
              background: activeTab === 'figures' ? 'var(--accent)' : 'transparent',
              borderRadius: '14px',
              padding: '0.75rem 1.5rem',
              boxShadow: activeTab === 'figures' ? '0 4px 12px rgba(16, 185, 129, 0.3)' : 'none'
            }}
          >
            <FileImage size={18} /> Figure Upload
          </button>
        </div>
      </nav>

      <main style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {activeTab === 'documents' ? <DocumentForm /> : <FigureUpload />}
      </main>

      <footer style={{
        textAlign: 'center',
        marginTop: '6rem',
        padding: '2rem',
        color: 'var(--text-muted)',
        borderTop: '1px solid var(--glass-border)'
      }}>
        <p>&copy; 2024 PatentForge AI. Secure. Reliable. Professional.</p>
      </footer>
    </div>
  );
}

export default App;
