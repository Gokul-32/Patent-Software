import React, { useState } from 'react';
import { Plus, Trash2, FileText, Send, CheckCircle } from 'lucide-react';
import api from '../utils/api';

const DocumentForm = () => {
    const [formData, setFormData] = useState({
        TITLE: '',
        APPLICANT_NAME: '',
        APPLICANT_ADDRESS: '',
        email_id: '',
        technical_field: '',
        objective: '',
        summary: '',
        background: '',
        brief_description: '',
        detailed_description: '',
        abstract: '',
        claims: '',
        patent_officer: '',
        date: new Date().toISOString().split('T')[0],
        inventors: [{ inventor_name: '', inventor_address: '' }]
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [downloadUrl, setDownloadUrl] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleInventorChange = (index, field, value) => {
        const newInventors = [...formData.inventors];
        newInventors[index][field] = value;
        setFormData({ ...formData, inventors: newInventors });
    };

    const addInventor = () => {
        setFormData({
            ...formData,
            inventors: [...formData.inventors, { inventor_name: '', inventor_address: '' }]
        });
    };

    const removeInventor = (index) => {
        if (formData.inventors.length > 1) {
            const newInventors = formData.inventors.filter((_, i) => i !== index);
            setFormData({ ...formData, inventors: newInventors });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess(false);
        setDownloadUrl(''); // Reset download URL on new submission

        try {
            const response = await api.post('/', formData);
            console.log('Success:', response.data);
            setSuccess(true);
            if (response.data.downloadUrl) {
                setDownloadUrl(response.data.downloadUrl);
            }
            // Auto-hide success after 10 seconds (increased to allow download)
            setTimeout(() => {
                setSuccess(false);
                setDownloadUrl('');
            }, 10000);
        } catch (err) {
            console.error('Submission error:', err);
            setError(err.response?.data?.message || 'Failed to generate documents. Please check all fields.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card animate-in" style={{ width: '100%', maxWidth: '1000px', margin: '2rem auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <FileText size={40} color="var(--primary)" />
                <div>
                    <h1 style={{ fontSize: '2rem' }}>Patent Generator</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Fill in the details to generate official patent documents.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label>Project Title</label>
                    <input
                        name="TITLE"
                        placeholder="Enter the full title of the invention"
                        value={formData.TITLE}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="grid-cols-2">
                    <div className="input-group">
                        <label>Applicant Name</label>
                        <input
                            name="APPLICANT_NAME"
                            placeholder="Full name of applicant"
                            value={formData.APPLICANT_NAME}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Email ID</label>
                        <input
                            type="email"
                            name="email_id"
                            placeholder="contact@example.com"
                            value={formData.email_id}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                </div>

                <div className="input-group">
                    <label>Applicant Address</label>
                    <textarea
                        name="APPLICANT_ADDRESS"
                        rows="2"
                        placeholder="Enter full address"
                        value={formData.APPLICANT_ADDRESS}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="grid-cols-2">
                    <div className="input-group">
                        <label>Technical Field</label>
                        <input
                            name="technical_field"
                            placeholder="e.g., Computer Science, Engineering"
                            value={formData.technical_field}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Patent Officer</label>
                        <input
                            name="patent_officer"
                            placeholder="Assigned officer name"
                            value={formData.patent_officer}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                </div>

                <div style={{ margin: '2rem 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3>Inventors</h3>
                        <button type="button" onClick={addInventor} className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                            <Plus size={16} /> Add Inventor
                        </button>
                    </div>

                    {formData.inventors.map((inventor, index) => (
                        <div key={index} className="animate-in" style={{
                            background: 'rgba(255,255,255,0.03)',
                            padding: '1.5rem',
                            borderRadius: '16px',
                            marginBottom: '1rem',
                            border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span style={{ fontWeight: 600 }}>Inventor #{index + 1}</span>
                                {formData.inventors.length > 1 && (
                                    <button type="button" onClick={() => removeInventor(index)} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '0.5rem' }}>
                                        <Trash2 size={16} />
                                    </button>
                                )}
                            </div>
                            <div className="grid-cols-2">
                                <div className="input-group">
                                    <label>Inventor Name</label>
                                    <input
                                        placeholder="Name"
                                        value={inventor.inventor_name}
                                        onChange={(e) => handleInventorChange(index, 'inventor_name', e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label>Address</label>
                                    <input
                                        placeholder="Address"
                                        value={inventor.inventor_address}
                                        onChange={(e) => handleInventorChange(index, 'inventor_address', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="input-group">
                    <label>Objective of Invention</label>
                    <textarea
                        name="objective"
                        rows="3"
                        value={formData.objective}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Draft Summary</label>
                    <textarea
                        name="summary"
                        rows="3"
                        value={formData.summary}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Background</label>
                    <textarea
                        name="background"
                        rows="3"
                        value={formData.background}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Brief Description of Invention</label>
                    <textarea
                        name="brief_description"
                        rows="3"
                        placeholder="A short overview for Form 2"
                        value={formData.brief_description}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Detailed Description</label>
                    <textarea
                        name="detailed_description"
                        rows="6"
                        placeholder="Full technical details"
                        value={formData.detailed_description}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Abstract</label>
                    <textarea
                        name="abstract"
                        rows="3"
                        value={formData.abstract}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Claims</label>
                    <textarea
                        name="claims"
                        rows="4"
                        placeholder="Enumerate your legal claims"
                        value={formData.claims}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Submission Date</label>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                {error && (
                    <div style={{ color: 'var(--error)', background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
                        {error}
                    </div>
                )}

                {success && (
                    <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1.5rem', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid var(--accent)' }}>
                        <div style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: downloadUrl ? '1rem' : '0' }}>
                            <CheckCircle size={20} /> Documents generated and zipped successfully!
                        </div>
                        {downloadUrl && (
                            <a
                                href={`http://localhost:5001${downloadUrl}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    background: 'var(--accent)',
                                    color: 'white',
                                    padding: '0.75rem 1.25rem',
                                    borderRadius: '10px',
                                    textDecoration: 'none',
                                    fontWeight: 600,
                                    width: 'fit-content'
                                }}
                            >
                                <Plus size={18} style={{ transform: 'rotate(45deg)' }} /> Download All Documents (ZIP)
                            </a>
                        )}
                    </div>
                )}

                <button type="submit" style={{ width: '100%', height: '3.5rem' }} disabled={loading}>
                    {loading ? 'Generating...' : (
                        <>
                            <Send size={20} /> Generate Patent Documents
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default DocumentForm;
