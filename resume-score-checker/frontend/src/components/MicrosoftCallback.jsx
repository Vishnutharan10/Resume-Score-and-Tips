import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const MicrosoftCallback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const handleMicrosoftCallback = async () => {
      const code = searchParams.get('code');
      const error = searchParams.get('error');

      if (error) {
        console.error('Microsoft OAuth error:', error);
        localStorage.removeItem('oauthData');
        navigate('/upload?error=authentication_failed');
        return;
      }

      if (code) {
        try {
          // Send code to backend to exchange for token
          const response = await fetch('/api/auth/microsoft/callback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code })
          });

          const data = await response.json();

          if (data.success && data.user) {
            // Store user data and auto-fill form
            localStorage.setItem('oauthUser', JSON.stringify(data.user));
            localStorage.setItem('oauthToken', data.user.accessToken);

            // Redirect back to upload with user data
            navigate('/upload', {
              state: {
                name: data.user.name,
                email: data.user.email,
                provider: 'microsoft'
              }
            });
          } else {
            throw new Error(data.error || 'Authentication failed');
          }
        } catch (error) {
          console.error('OAuth callback error:', error);
          localStorage.removeItem('oauthData');
          navigate('/upload?error=authentication_failed');
        }
      }
    };

    handleMicrosoftCallback();
  }, [searchParams, navigate]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔄</div>
        <h3>Processing Microsoft Sign-in...</h3>
        <p style={{ color: '#666' }}>Please wait while we complete your authentication.</p>
      </div>
    </div>
  );
};

export default MicrosoftCallback;
