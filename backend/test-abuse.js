const axios = require('axios');

async function testAbuse() {
  try {
    // 1. Register
    let token = "";
    try {
      await axios.post('http://localhost:5000/auth/register', {
        name: "Abuser", email: "abuser" + Date.now() + "@test.com", password: "password123"
      });
    } catch(e) {}
    
    // 2. Login
    const loginRes = await axios.post('http://localhost:5000/auth/login', {
        email: "abuser@test.com", password: "password123"
    }).catch(e => {
        return axios.post('http://localhost:5000/auth/register', {
            name: "Abuser", email: "abuser@test.com", password: "password123"
        }).then(() => axios.post('http://localhost:5000/auth/login', {
            email: "abuser@test.com", password: "password123"
        }))
    });
    token = loginRes.data.token;

    console.log("Logged in. Starting burst...");
    
    // 3. Burst 150 requests
    let promises = [];
    for (let i = 0; i < 150; i++) {
      promises.push(
        axios.get('http://localhost:5000/url/my', {
          headers: { Authorization: `Bearer ${token}` }
        }).then(res => res.status).catch(err => err.response?.status)
      );
    }

    const results = await Promise.all(promises);
    const successCount = results.filter(status => status === 200).length;
    const rateLimitCount = results.filter(status => status === 429).length;

    console.log(`Burst results: ${successCount} successful, ${rateLimitCount} rate-limited.`);

    if (rateLimitCount > 0) {
        console.log("SUCCESS: Rate limit kicked in correctly to block abuse!");
    } else {
        console.log("ERROR: Rate limit did NOT kick in!");
    }
  } catch (err) {
    console.error("Test failed", err.message);
  }
}

testAbuse();
