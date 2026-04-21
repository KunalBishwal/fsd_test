const fs = require('fs');
const FormData = require('form-data');
const fetch = require('node-fetch'); // wait, node-fetch might not be installed, using pure http/https might be harder holding multipart. I will use curl via command line instead or axios. The frontend uses axios, I can invoke a small script inside frontend.

