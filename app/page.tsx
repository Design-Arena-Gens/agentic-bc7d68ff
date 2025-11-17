'use client';

import { useState } from 'react';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(2048);
  const [systemPrompt, setSystemPrompt] = useState('');
  const [history, setHistory] = useState<string[]>([]);

  const saveToHistory = () => {
    if (prompt.trim()) {
      setHistory([prompt, ...history.slice(0, 9)]);
    }
  };

  const loadFromHistory = (historicalPrompt: string) => {
    setPrompt(historicalPrompt);
  };

  const clearAll = () => {
    setPrompt('');
    setSystemPrompt('');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt);
  };

  const exportConfig = () => {
    const config = {
      prompt,
      systemPrompt,
      temperature,
      maxTokens,
      timestamp: new Date().toISOString(),
    };
    const dataStr = JSON.stringify(config, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `lmarena-prompt-${Date.now()}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden',
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '30px',
          color: 'white',
        }}>
          <h1 style={{ margin: '0 0 10px 0', fontSize: '32px', fontWeight: '700' }}>
            LMArena Prompt Editor
          </h1>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '16px' }}>
            Craft and refine your AI prompts with precision
          </p>
        </div>

        <div style={{ padding: '30px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
            <div>
              <label style={{
                display: 'block',
                marginBottom: '10px',
                fontWeight: '600',
                color: '#333',
                fontSize: '14px',
              }}>
                System Prompt (Optional)
              </label>
              <textarea
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                placeholder="Enter system instructions to guide the AI's behavior..."
                style={{
                  width: '100%',
                  height: '120px',
                  padding: '15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontFamily: 'monospace',
                  resize: 'vertical',
                  marginBottom: '20px',
                  boxSizing: 'border-box',
                }}
              />

              <label style={{
                display: 'block',
                marginBottom: '10px',
                fontWeight: '600',
                color: '#333',
                fontSize: '14px',
              }}>
                User Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter your prompt here... Be specific and clear about what you want the AI to do."
                style={{
                  width: '100%',
                  height: '300px',
                  padding: '15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontFamily: 'monospace',
                  resize: 'vertical',
                  boxSizing: 'border-box',
                }}
              />

              <div style={{ marginTop: '15px' }}>
                <span style={{ fontSize: '12px', color: '#666' }}>
                  Character count: {prompt.length} | Word count: {prompt.trim().split(/\s+/).filter(w => w).length}
                </span>
              </div>

              <div style={{
                marginTop: '20px',
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap',
              }}>
                <button
                  onClick={saveToHistory}
                  style={{
                    padding: '12px 24px',
                    background: '#667eea',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '14px',
                  }}
                >
                  Save to History
                </button>
                <button
                  onClick={copyToClipboard}
                  style={{
                    padding: '12px 24px',
                    background: '#48bb78',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '14px',
                  }}
                >
                  Copy to Clipboard
                </button>
                <button
                  onClick={exportConfig}
                  style={{
                    padding: '12px 24px',
                    background: '#ed8936',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '14px',
                  }}
                >
                  Export Config
                </button>
                <button
                  onClick={clearAll}
                  style={{
                    padding: '12px 24px',
                    background: '#e53e3e',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '14px',
                  }}
                >
                  Clear All
                </button>
              </div>
            </div>

            <div>
              <div style={{
                background: '#f7fafc',
                padding: '20px',
                borderRadius: '8px',
                marginBottom: '20px',
              }}>
                <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', fontWeight: '600' }}>
                  Parameters
                </h3>

                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '13px',
                  fontWeight: '500',
                  color: '#555',
                }}>
                  Temperature: {temperature}
                </label>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  style={{ width: '100%', marginBottom: '20px' }}
                />

                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '13px',
                  fontWeight: '500',
                  color: '#555',
                }}>
                  Max Tokens: {maxTokens}
                </label>
                <input
                  type="range"
                  min="256"
                  max="4096"
                  step="256"
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{
                background: '#f7fafc',
                padding: '20px',
                borderRadius: '8px',
              }}>
                <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', fontWeight: '600' }}>
                  History
                </h3>
                {history.length === 0 ? (
                  <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>
                    No saved prompts yet
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {history.map((item, index) => (
                      <div
                        key={index}
                        onClick={() => loadFromHistory(item)}
                        style={{
                          padding: '10px',
                          background: 'white',
                          border: '1px solid #e0e0e0',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.substring(0, 50)}...
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div style={{
            marginTop: '30px',
            padding: '20px',
            background: '#fff5f5',
            borderRadius: '8px',
            border: '1px solid #feb2b2',
          }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: '600', color: '#c53030' }}>
              💡 Prompt Engineering Tips
            </h3>
            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px', color: '#742a2a' }}>
              <li>Be specific and clear about what you want</li>
              <li>Provide context and examples when needed</li>
              <li>Use system prompts to set the AI's role and behavior</li>
              <li>Iterate and refine based on results</li>
              <li>Lower temperature (0.0-0.5) for focused responses</li>
              <li>Higher temperature (0.7-1.0) for creative outputs</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
