import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, FileImage, Send, CheckCircle, AlertCircle, Plus, Sparkles } from 'lucide-react';
import api from '../utils/api';

const FigureUpload = () => {
    const [files, setFiles] = useState([]);
    const [applicantName, setApplicantName] = useState('');
    const [agentName, setAgentName] = useState('Albert Francis');
    const [agentRole, setAgentRole] = useState('Applicant Agent');
    const [signature, setSignature] = useState(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [downloadUrl, setDownloadUrl] = useState('');

    const onDrop = useCallback((acceptedFiles) => {
        setFiles(prev => [...prev, ...acceptedFiles]);
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': [] }
    });

    const removeFile = (index) => {
        setFiles(files.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (files.length === 0) {
            setError('Please upload at least one figure.');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess(false);
        setDownloadUrl('');

        const formData = new FormData();
        formData.append('applicantName', applicantName);
        formData.append('agentName', agentName);
        formData.append('agentRole', agentRole);
        if (signature) {
            formData.append('signature', signature);
        }
        files.forEach(file => {
            formData.append('figures', file);
        });

        try {
            const response = await api.post('/generate-figures', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            console.log('Success:', response.data);
            setSuccess(true);
            if (response.data.downloadUrl) {
                setDownloadUrl(response.data.downloadUrl);
            }
        } catch (err) {
            console.error('Upload error:', err);
            setError(err.response?.data?.error || 'Failed to generate figure document.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card animate-in" style={{ width: '100%', maxWidth: '800px', margin: '2rem auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <FileImage size={40} color="var(--accent)" />
                <div>
                    <h1 style={{ fontSize: '2rem' }}>FIGURE</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Generate drawings with dynamic agent signatures.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label>Applicant Name</label>
                    <input
                        placeholder="Full name"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        required
                    />
                </div>

                <div className="grid-cols-2">
                    <div className="input-group">
                        <label>Agent Name</label>
                        <input
                            placeholder="e.g., Albert Francis"
                            value={agentName}
                            onChange={(e) => setAgentName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Agent Designation/Role</label>
                        <input
                            placeholder="e.g., Applicant Agent"
                            value={agentRole}
                            onChange={(e) => setAgentRole(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div
                    {...getRootProps()}
                    style={{
                        border: `2px dashed ${isDragActive ? 'var(--primary)' : 'var(--glass-border)'}`,
                        borderRadius: '24px',
                        padding: '2rem',
                        textAlign: 'center',
                        background: isDragActive ? 'rgba(99, 102, 241, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        marginBottom: '1.5rem'
                    }}
                >
                    <input {...getInputProps()} />
                    <Upload size={32} color={isDragActive ? 'var(--primary)' : 'var(--text-muted)'} style={{ marginBottom: '0.5rem' }} />
                    <p style={{ fontSize: '0.875rem' }}>Drag & drop drawings or click to select</p>
                </div>

                <div className="input-group">
                    <label>Signature (Optional)</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setSignature(e.target.files[0])}
                            style={{ flex: 1 }}
                        />
                        {signature && (
                            <img
                                src={URL.createObjectURL(signature)}
                                alt="sig"
                                style={{ height: '30px', border: '1px solid var(--glass-border)', borderRadius: '4px' }}
                            />
                        )}
                    </div>
                </div>

                {/* --- LIVE PREVIEW --- */}
                <div style={{ marginTop: '2rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
                    <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Sparkles size={16} color="var(--primary)" /> Page 1 Preview
                    </h4>
                    <div style={{
                        background: 'white',
                        aspectRatio: '1/1.4',
                        maxWidth: '300px',
                        margin: '0 auto',
                        borderRadius: '4px',
                        padding: '1rem',
                        color: '#333',
                        fontSize: '0.4rem',
                        display: 'flex',
                        flexDirection: 'column',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                            <div>Applicant: {applicantName || '...'}</div>
                            <div>Sheets: {files.length}</div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                            <div>Sheet: 1 of {files.length}</div>
                        </div>

                        <div style={{ flex: 1, border: '1px dashed #eee', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            {files[0] ? <img src={URL.createObjectURL(files[0])} style={{ maxHeight: '80%' }} /> : 'Figure 1 Area'}
                        </div>

                        <div style={{ textAlign: 'center', fontWeight: 'bold', margin: '0.5rem 0' }}>Fig 1</div>

                        <div style={{ textAlign: 'right', fontSize: '0.35rem' }}>
                            <div style={{ fontWeight: 'bold' }}>{agentName || 'Agent Name'}</div>
                            <div style={{ fontWeight: 'bold', marginBottom: '0.2rem' }}>{agentRole || 'Role'}</div>
                            {signature && <img src={URL.createObjectURL(signature)} style={{ height: '15px' }} />}
                        </div>
                    </div>
                </div>

                {files.length > 0 && (
                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))', gap: '0.5rem' }}>
                            {files.map((file, index) => (
                                <div key={index} style={{ position: 'relative', aspectRatio: '1', borderRadius: '8px', overflow: 'hidden' }}>
                                    <img src={URL.createObjectURL(file)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <button
                                        type="button"
                                        onClick={() => removeFile(index)}
                                        style={{ position: 'absolute', top: 0, right: 0, background: 'red', color: 'white', border: 'none', width: '15px', height: '15px', fontSize: '10px' }}
                                    >X</button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {error && <div style={{ color: 'var(--error)', marginBottom: '1rem' }}><AlertCircle size={16} /> {error}</div>}

                {success && (
                    <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '12px', marginBottom: '1rem' }}>
                        <p style={{ color: 'var(--accent)', marginBottom: downloadUrl ? '0.5rem' : 0 }}>
                            <CheckCircle size={16} /> Document Generated!
                        </p>
                        {downloadUrl && (
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <a href={`http://localhost:5001${downloadUrl}`} target="_blank" className="btn-primary" style={{ flex: 1, textAlign: 'center', textDecoration: 'none', padding: '0.5rem', borderRadius: '8px', fontSize: '0.875rem' }}>Download</a>
                                <button type="button" onClick={() => window.open(`http://localhost:5001${downloadUrl}`)} className="btn-secondary" style={{ flex: 1, fontSize: '0.875rem' }}>View</button>
                            </div>
                        )}
                    </div>
                )}

                <button type="submit" className="btn-primary" style={{ width: '100%', height: '3rem' }} disabled={loading}>
                    {loading ? 'Processing...' : <><Send size={18} /> Generate FIGURE Document</>}
                </button>
            </form>
        </div>
    );
};

export default FigureUpload;
