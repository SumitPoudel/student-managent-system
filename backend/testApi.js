// testApi.js - Quick test script
// Run with: node testApi.js

const API_URL = 'http://localhost:5000/api';

// Test registration and login
async function testAuth() {
    try {
        // 1. Register a test user
        const registerResponse = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test Student',
                email: 'student@test.com',
                password: 'password123',
                role: 'student'
            })
        });
        
        const registerData = await registerResponse.json();
        console.log('Registration Response:', registerData);
        
        // 2. Login
        const loginResponse = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'student@test.com',
                password: 'password123'
            })
        });
        
        const loginData = await loginResponse.json();
        console.log('Login Response:', loginData);
        
        // 3. Get profile (with token)
        if (loginData.token) {
            const profileResponse = await fetch(`${API_URL}/auth/me`, {
                headers: {
                    'Authorization': `Bearer ${loginData.token}`
                }
            });
            
            const profileData = await profileResponse.json();
            console.log('Profile Response:', profileData);
        }
        
    } catch (error) {
        console.error('Test Error:', error.message);
    }
}

// Run test
testAuth();

// Note: This uses fetch which is available in Node.js 18+
// If you're using older Node, install node-fetch