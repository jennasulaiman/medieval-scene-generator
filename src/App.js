import React, { useState, useEffect } from 'react';
import { Amplify } from 'aws-amplify';
import { Authenticator } from '@aws-amplify/ui-react';
import { generateClient } from 'aws-amplify/api';
import { createScene, createProject } from './graphql/mutations';
import { listScenes } from './graphql/queries';
import awsconfig from './aws-exports';
import '@aws-amplify/ui-react/styles.css';
import './App.css';
import './AuthStyles.css';

Amplify.configure(awsconfig);
const client = generateClient({
  authMode: 'apiKey'
});

function App() {
  const [sceneData, setSceneData] = useState({
    title: '',
    prompt: '',
    environmentType: 'forest',
    lighting: 'daylight',
    characterCount: 1,
    mood: 'peaceful',
    weatherCondition: 'clear',
    timeOfDay: 'midday',
    artStyle: 'realistic',
    mediaType: 'image'
  });
  const [message, setMessage] = useState('');
  const [scenes, setScenes] = useState([]);
  
  const fetchScenes = async () => {
    try {
      const result = await client.graphql({
        query: listScenes
      });
      setScenes(result.data.listScenes.items);
    } catch (error) {
      console.error('Error fetching scenes:', error);
    }
  };

  useEffect(() => {
    fetchScenes();
  }, []);
  const [loading, setLoading] = useState(false);

  const checkVideoStatus = async (jobArn, sceneId) => {
    try {
      const result = await client.graphql({
        query: `
          mutation CheckVideoStatus($jobArn: String!) {
            checkVideoStatus(jobArn: $jobArn) {
              status
              videoUrl
              error
              jobArn
            }
          }
        `,
        variables: { jobArn }
      });
      
      const statusResult = result.data.checkVideoStatus;
      
      if (statusResult.status === 'completed' && statusResult.videoUrl) {
        // Update the scene with the video URL
        setScenes(prevScenes => 
          prevScenes.map(scene => 
            scene.id === sceneId 
              ? { ...scene, videoUrl: statusResult.videoUrl, status: 'completed' }
              : scene
          )
        );
        setMessage('✅ Video is ready!');
      } else if (statusResult.status === 'failed') {
        setMessage('❌ Video generation failed: ' + statusResult.error);
      } else {
        setMessage('⏳ Video still processing...');
      }
    } catch (error) {
      setMessage('❌ Error checking video status: ' + error.message);
    }
  };

  const generateScene = async () => {
    if (!sceneData.title.trim() || !sceneData.prompt.trim()) return;
    
    setLoading(true);
    setMessage('🤖 Generating scene with AI...');
    
    try {
      const result = await client.graphql({
        query: `mutation GenerateScene($input: GenerateSceneInput!) {
          generateScene(input: $input) {
            id
            title
            prompt
            environmentType
            lighting
            characterCount
            mood
            bedrockResponse
            imageUrl
            status
            createdAt
            updatedAt
          }
        }`,
        variables: {
          input: {
            title: sceneData.title,
            prompt: sceneData.prompt,
            environmentType: sceneData.environmentType,
            lighting: sceneData.lighting,
            characterCount: sceneData.characterCount,
            mood: sceneData.mood
          }
        }
      });
      setMessage('✅ Scene created successfully!');
      setSceneData({ title: '', prompt: '', environmentType: 'forest', lighting: 'daylight', characterCount: 1, mood: 'peaceful', weatherCondition: 'clear', timeOfDay: 'midday', artStyle: 'realistic', mediaType: 'image' });
      
      // Add the AI-generated scene directly to the UI
      const newScene = result.data.generateScene;
      console.log('AI generated scene:', newScene);
      setScenes(prevScenes => [newScene, ...prevScenes]);
      
      // Refresh from database to get user's saved scenes
      setTimeout(() => {
        fetchScenes();
      }, 2000);
      
      console.log('Scene created:', result);
    } catch (error) {
      setMessage('❌ Error: ' + (error.message || JSON.stringify(error)));
      console.error('Full error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Create floating particles
  const createParticles = () => {
    const particles = [];
    for (let i = 0; i < 20; i++) {
      particles.push(
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${6 + Math.random() * 4}s`
          }}
        />
      );
    }
    return particles;
  };

  return (
    <Authenticator
      components={{
        Header() {
          return (
            <div className="auth-welcome">
              Welcome to the Mystical Scene Forge
            </div>
          );
        }
      }}
    >
      {({ signOut, user }) => (
        <div className="app-container">
          <div className="magical-bg">
            {createParticles()}
          </div>
          
          <header className="magical-header">
            <h1 className="main-title">⚔️ Mystical Scene Forge ⚔️</h1>
            <p className="subtitle">Conjure breathtaking medieval realms with ancient AI magic</p>
            
            <div className="user-info">
              <p className="user-welcome">Greetings, {user.username}!</p>
              <button onClick={signOut} className="sign-out-btn">
                🚪 Depart Realm
              </button>
            </div>
          </header>
          
          <div className="main-content">

            {/* Scene Generation Form */}
            <div className="generation-card">
              <h2 className="card-title">🔮 Weave New Vision 🔮</h2>

              <div className="form-grid">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">📜 Chronicle Title</label>
                    <input
                      type="text"
                      className="form-input"
                      value={sceneData.title}
                      onChange={(e) => setSceneData({...sceneData, title: e.target.value})}
                      placeholder="The Dragon's Last Stand"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">🖋️ Vision Description</label>
                    <input
                      type="text"
                      className="form-input"
                      value={sceneData.prompt}
                      onChange={(e) => setSceneData({...sceneData, prompt: e.target.value})}
                      placeholder="Ancient dragons soaring above a mystical fortress shrouded in mist"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">🏞️ Realm Type</label>
                    <select className="form-select" value={sceneData.environmentType} onChange={(e) => setSceneData({...sceneData, environmentType: e.target.value})}>
                      <option value="forest">🌲 Enchanted Forest</option>
                      <option value="mountain">⛰️ Mystic Mountains</option>
                      <option value="desert">🏜️ Ancient Desert</option>
                      <option value="ocean">🌊 Stormy Seas</option>
                      <option value="city">🏛️ Lost City</option>
                      <option value="castle">🏰 Royal Fortress</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">✨ Mystical Lighting</label>
                    <select className="form-select" value={sceneData.lighting} onChange={(e) => setSceneData({...sceneData, lighting: e.target.value})}>
                      <option value="daylight">☀️ Golden Daylight</option>
                      <option value="sunset">🌅 Crimson Sunset</option>
                      <option value="night">🌙 Moonlit Night</option>
                      <option value="dawn">🌄 Ethereal Dawn</option>
                      <option value="stormy">⛈️ Tempest Storm</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">🌪️ Atmospheric Conditions</label>
                    <select className="form-select" value={sceneData.weatherCondition} onChange={(e) => setSceneData({...sceneData, weatherCondition: e.target.value})}>
                      <option value="clear">☀️ Crystal Clear</option>
                      <option value="cloudy">☁️ Mystical Clouds</option>
                      <option value="rainy">🌧️ Enchanted Rain</option>
                      <option value="snowy">❄️ Frozen Realm</option>
                      <option value="foggy">🌫️ Ancient Mist</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">🎭 Creation Type</label>
                    <select className="form-select" value={sceneData.mediaType} onChange={(e) => setSceneData({...sceneData, mediaType: e.target.value})}>
                      <option value="image">🖼️ Mystical Portrait</option>
                      <option value="video">🎬 Living Chronicle</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">👥 Legendary Beings</label>
                    <input
                      type="number"
                      className="form-input"
                      value={sceneData.characterCount}
                      onChange={(e) => setSceneData({...sceneData, characterCount: parseInt(e.target.value)})}
                      min="0"
                      max="10"
                      placeholder="Number of characters"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">🌟 Emotional Essence</label>
                    <select className="form-select" value={sceneData.mood} onChange={(e) => setSceneData({...sceneData, mood: e.target.value})}>
                      <option value="peaceful">😌 Serene Tranquility</option>
                      <option value="dramatic">🎭 Intense Drama</option>
                      <option value="mysterious">🔮 Arcane Mystery</option>
                      <option value="epic">⚔️ Legendary Epic</option>
                      <option value="dark">🌑 Shadow Realm</option>
                      <option value="heroic">🦸 Noble Heroism</option>
                      <option value="ominous">👹 Foreboding Doom</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">🎨 Artistic Vision</label>
                    <select className="form-select" value={sceneData.artStyle} onChange={(e) => setSceneData({...sceneData, artStyle: e.target.value})}>
                      <option value="realistic">📸 Photorealistic</option>
                      <option value="fantasy">🧙 High Fantasy</option>
                      <option value="cartoon">🎨 Stylized Art</option>
                      <option value="concept-art">🖼️ Concept Design</option>
                      <option value="medieval">🏰 Medieval Tapestry</option>
                      <option value="cinematic">🎬 Epic Cinema</option>
                    </select>
                  </div>
                </div>
              </div>

              <button 
                onClick={generateScene}
                disabled={loading}
                className="generate-btn"
              >
                {loading ? (
                  <>
                    <span className="loading-spinner"></span>
                    Weaving Magic...
                  </>
                ) : (
                  '🔮 Conjure Vision 🔮'
                )}
              </button>
            </div>

            {/* Message Display */}
            {message && (
              <div className={`message-display ${
                message.includes('✅') ? 'message-success' : 'message-error'
              }`}>
                {message}
              </div>
            )}

            {/* Generated Scenes Gallery */}
            <div className="gallery-section">
              <div className="gallery-header">
                <h2 className="gallery-title">📚 Chronicle Gallery 📚</h2>
                <button onClick={() => setScenes([])} className="clear-btn">
                  🔥 Purge Archives
                </button>
              </div>

              {scenes.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">🏰</div>
                  <p className="empty-title">The archives await your first creation...</p>
                  <p className="empty-subtitle">Conjure your inaugural mystical vision above!</p>
                </div>
              ) : (
                <div className="scenes-grid">
                  {scenes.map(scene => (
                    <div key={scene.id} className="scene-card">
                      <h3 className="scene-title">{scene.title}</h3>
                      <div className="scene-meta">
                        <div className="meta-item"><span className="meta-label">Realm:</span> {scene.environmentType}</div>
                        <div className="meta-item"><span className="meta-label">Light:</span> {scene.lighting}</div>
                        <div className="meta-item"><span className="meta-label">Beings:</span> {scene.characterCount}</div>
                        <div className="meta-item"><span className="meta-label">Essence:</span> {scene.mood}</div>
                        <div className="meta-item"><span className="meta-label">Weather:</span> {scene.weatherCondition || 'clear'}</div>
                        <div className="meta-item"><span className="meta-label">Style:</span> {scene.artStyle || 'realistic'}</div>
                      </div>
                      <div className="scene-prompt">"{scene.prompt}"</div>
                      {scene.status && (
                        <span className={`status-badge status-${scene.status}`}>
                          {scene.status === 'processing' ? '⏳ Weaving' : 
                           scene.status === 'completed' ? '✅ Complete' : 
                           scene.status === 'failed' ? '❌ Failed' : scene.status}
                        </span>
                      )}

                      {/* Scene Image */}
                      {scene.imageUrl && (
                        <div className="media-container">
                          <img 
                            src={scene.imageUrl} 
                            alt={scene.title}
                            className="scene-image"
                            onError={(e) => {
                              console.log('Image failed to load:', scene.imageUrl);
                              e.target.style.display = 'none';
                            }}
                            onLoad={() => console.log('Image loaded successfully:', scene.imageUrl)}
                          />
                        </div>
                      )}
                      
                      {/* Scene Video */}
                      {scene.videoUrl && (
                        <div className="media-container">
                          <video 
                            src={scene.videoUrl} 
                            controls
                            className="scene-video"
                            onError={(e) => {
                              console.log('Video failed to load:', scene.videoUrl);
                              e.target.style.display = 'none';
                            }}
                            onLoad={() => console.log('Video loaded successfully:', scene.videoUrl)}
                          />
                          {scene.duration && (
                            <p style={{ marginTop: '10px', textAlign: 'center', color: '#c9ada7' }}>
                              ⏱️ Duration: {scene.duration} seconds
                            </p>
                          )}
                        </div>
                      )}
                      
                      {/* Processing Video */}
                      {scene.jobArn && scene.status === 'processing' && (
                        <div className="video-processing">
                          <div className="processing-title">🎬 Chronicle Manifestation in Progress</div>
                          <p className="processing-info">⏳ Ancient magic weaves your vision into reality...</p>
                          <p className="processing-info" style={{ fontSize: '0.9rem', opacity: '0.8' }}>Mystical ARN: {scene.jobArn}</p>
                          <p className="processing-info" style={{ fontSize: '0.9rem', opacity: '0.8' }}>Estimated completion: ~10 minutes</p>
                          <button 
                            onClick={() => checkVideoStatus(scene.jobArn, scene.id)}
                            className="check-status-btn"
                          >
                            🔮 Divine Status
                          </button>
                        </div>
                      )}
                      
                      {scene.bedrockResponse && (
                        <div className="ai-description">
                          <div className="description-title">🧙‍♂️ Sage's Interpretation:</div>
                          <p className="description-text">{scene.bedrockResponse}</p>
                        </div>
                      )}
                      <div className="scene-timestamp">
                        📅 Conjured: {new Date(scene.createdAt).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Authenticator>
  );
}

export default App;