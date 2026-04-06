const express = require('express');
const axios = require('axios');
const router = express.Router();

// OAuth Providers Configuration
const OAUTH_PROVIDERS = {
  google: {
    tokenEndpoint: 'https://oauth2.googleapis.com/token',
    userInfoEndpoint: 'https://www.googleapis.com/oauth2/v2/userinfo'
  },
  microsoft: {
    tokenEndpoint: 'https://login.microsoftonline.com/common/oauth2/v2.0/token',
    userInfoEndpoint: 'https://graph.microsoft.com/v1.0/me'
  },
  linkedin: {
    tokenEndpoint: 'https://www.linkedin.com/oauth/v2/accessToken',
    userInfoEndpoint: 'https://api.linkedin.com/v2/me'
  }
};

// Google OAuth Callback Handler
router.post('/google/callback', async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: 'Authorization code missing' });
    }

    // Mock OAuth response for development
    const userData = {
      provider: 'google',
      id: 'mock-google-id-123',
      email: 'user@example.com',
      name: 'John Doe',
      picture: 'https://via.placeholder.com/150',
      accessToken: 'mock-access-token-google'
    };

    // Return mock user data
    res.json({ success: true, user: userData });
  } catch (error) {
    console.error('Google OAuth error:', error.message);
    res.status(500).json({ error: 'OAuth authentication failed' });
  }
});

// Microsoft OAuth Callback Handler
router.post('/microsoft/callback', async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: 'Authorization code missing' });
    }

    // Mock OAuth response for development
    const userData = {
      provider: 'microsoft',
      id: 'mock-microsoft-id-456',
      email: 'user@microsoft.com',
      name: 'Jane Smith',
      accessToken: 'mock-access-token-microsoft'
    };

    res.json({ success: true, user: userData });
  } catch (error) {
    console.error('Microsoft OAuth error:', error.message);
    res.status(500).json({ error: 'OAuth authentication failed' });
  }
});

// LinkedIn OAuth Callback Handler
router.post('/linkedin/callback', async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: 'Authorization code missing' });
    }

    // Mock OAuth response for development
    const userData = {
      provider: 'linkedin',
      id: 'mock-linkedin-id-789',
      email: 'user@linkedin.com',
      name: 'Alex Johnson',
      accessToken: 'mock-access-token-linkedin'
    };

    res.json({ success: true, user: userData });
  } catch (error) {
    console.error('LinkedIn OAuth error:', error.message);
    res.status(500).json({ error: 'OAuth authentication failed' });
  }
});

// Verify Token Route
router.get('/verify/:provider', async (req, res) => {
  try {
    const { provider } = req.params;
    const { token } = req.query;

    if (!token || !OAUTH_PROVIDERS[provider]) {
      return res.status(400).json({ error: 'Invalid provider or token' });
    }

    // Verify token validity
    if (provider === 'google') {
      const response = await axios.get(
        `https://www.googleapis.com/oauth2/v1/tokeninfo?access_token=${token}`
      );
      res.json({ valid: true, data: response.data });
    }
    // Add similar verification for Microsoft and LinkedIn
    else {
      res.json({ valid: true, message: 'Token validation pending' });
    }
  } catch (error) {
    res.status(401).json({ valid: false, error: 'Invalid token' });
  }
});

module.exports = router;
