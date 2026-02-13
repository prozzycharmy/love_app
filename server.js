const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const MESSAGES_FILE = path.join(__dirname, 'messages.json');

// MIME types for static files
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

// Read messages from file
function readMessages() {
    try {
        const data = fs.readFileSync(MESSAGES_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading messages file:', error);
        return { messages: [] };
    }
}

// Write messages to file
function writeMessages(data) {
    try {
        fs.writeFileSync(MESSAGES_FILE, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error('Error writing messages file:', error);
        return false;
    }
}

// Handle API requests
function handleApiRequest(req, res) {
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
    };

    // Handle preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(204, headers);
        res.end();
        return;
    }

    // GET /api/messages - Get all messages
    if (req.method === 'GET' && req.url === '/api/messages') {
        res.writeHead(200, { ...headers, 'Content-Type': 'application/json' });
        const data = readMessages();
        res.end(JSON.stringify(data));
        return;
    }

    // GET /api/messages/:id - Get a specific message
    if (req.method === 'GET' && req.url.startsWith('/api/messages/')) {
        const id = req.url.split('/')[3];
        const data = readMessages();
        const message = data.messages.find(msg => msg.id === id);
        
        if (message) {
            res.writeHead(200, { ...headers, 'Content-Type': 'application/json' });
            res.end(JSON.stringify(message));
        } else {
            res.writeHead(404, { ...headers, 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Message not found' }));
        }
        return;
    }

    // POST /api/messages - Save a new message
    if (req.method === 'POST' && req.url === '/api/messages') {
        let body = '';
        
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            try {
                const messageData = JSON.parse(body);
                const data = readMessages();
                
                // Add new message
                data.messages.push(messageData);
                
                if (writeMessages(data)) {
                    res.writeHead(201, { ...headers, 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: true, id: messageData.id }));
                } else {
                    res.writeHead(500, { ...headers, 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Failed to save message' }));
                }
            } catch (error) {
                res.writeHead(400, { ...headers, 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Invalid JSON' }));
            }
        });
        return;
    }

    // 404 for API
    res.writeHead(404, { ...headers, 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
}

// Serve static files
function serveStaticFile(filePath, res) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end('File not found');
            return;
        }
        
        const ext = path.extname(filePath);
        const contentType = mimeTypes[ext] || 'text/plain';
        
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
}

// Create HTTP server
const server = http.createServer((req, res) => {
    // API routes
    if (req.url.startsWith('/api/')) {
        handleApiRequest(req, res);
        return;
    }

// Static file serving
    // Strip query string from URL
    const urlPath = req.url.split('?')[0];
    let filePath = urlPath === '/' ? 'index.html' : urlPath.substring(1);
    const fullPath = path.join(__dirname, filePath);
    
    serveStaticFile(fullPath, res);
});

server.listen(PORT, () => {

    console.log(`LoveNote server running at http://localhost:${PORT}`);
    console.log(`Open http://localhost:${PORT} in your browser`);
});
