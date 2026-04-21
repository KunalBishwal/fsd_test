import axios from 'axios';
import fs from 'fs';
import FormData from 'form-data';
import path from 'path';

// Note: Ensure package.json has "type": "module" which it does!
const testBackendPost = async () => {
    try {
        console.log("Creating a test image file...");
        fs.writeFileSync('test_image.png', 'fake image content');

        const form = new FormData();
        form.append('name', 'Test Writer');
        form.append('role', 'Author');
        form.append('email', 'author@story.com');
        form.append('image', fs.createReadStream('test_image.png'), {
            filename: 'test_image.png',
            contentType: 'image/png'
        });

        console.log("Sending POST request...");
        const res = await axios.post("http://localhost:5000/api/members", form, {
            headers: form.getHeaders()
        });

        console.log("Response:", res.data.name, res.data.role);
        console.log("Backend verification checks out.");

        // Clean up
        fs.unlinkSync('test_image.png');
    } catch (e) {
        console.error("Error testing backend POST:", e.message);
        if (e.response && e.response.data) {
           console.error("Server says:", e.response.data);
        }
    }
}

testBackendPost();
