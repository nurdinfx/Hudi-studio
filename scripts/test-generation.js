const axios = require('axios');

async function testAiGeneration() {
  console.log('🚀 Starting Hudi-Studio AI Test...');
  
  try {
    const response = await axios.post('http://localhost:3001/videos/generate', {
      prompt: 'A cinematic shot of a futuristic neon city, 8k, highly detailed',
      userId: 'test_user_001',
      type: 'text-to-video'
    });

    console.log('✅ Request successful!');
    console.log('📦 API Response:', JSON.stringify(response.data, null, 2));
    console.log('\nCheck your AI Engine terminal (port 8000) to see the processing logs!');
  } catch (error) {
    console.error('❌ Test failed!');
    if (error.code === 'ECONNREFUSED') {
      console.error('Error: The API server is not running on port 3001. Run "npm run dev" first.');
    } else {
      console.error('Error Message:', error.message);
    }
  }
}

testAiGeneration();
