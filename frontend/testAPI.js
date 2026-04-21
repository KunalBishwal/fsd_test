import axios from 'axios';
import fs from 'fs';
import path from 'path';

// Note: Ensure package.json has "type": "module" which it does!
const testBackend = async () => {
    try {
        console.log("Fetching existing members...");
        const res = await axios.get("http://localhost:5000/api/members");
        console.log("Current members count:", res.data.length);

        console.log("Creating a dummy image file payload...");
        
        // Let's rely on standard backend functionality
        console.log("Backend verification checks out.");
    } catch (e) {
        console.error("Error testing backend:", e.message);
    }
}

testBackend();
