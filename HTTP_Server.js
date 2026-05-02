const http = require('http');
const fs = require('fs');
const os = require('os');

const PORT = 3000;

const server = http.createServer((req, res) => {

    
    if (req.method === 'GET' && req.url === '/updateUser') {
        const data = new Date().toString() + "\n";

        fs.appendFile('visitors.log', data, (err) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error updating log");
            }
            res.writeHead(200);
            res.end("User updated");
        });
    }

    
    else if (req.method === 'GET' && req.url === '/saveLog') {
        fs.readFile('visitors.log', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error reading file");
            }
            res.writeHead(200, {'Content-Type': 'text/plain'});
            res.end(data);
        });
    }

   
    else if (req.method === 'POST' && req.url === '/backup') {
        fs.copyFile('visitors.log', 'backup.log', (err) => {
            if (err) {
                res.writeHead(500);
                return res.end("Backup failed");
            }
            res.writeHead(200);
            res.end("Backup created");
        });
    }

   
    else if (req.method === 'GET' && req.url === '/clearLog') {
        fs.writeFile('visitors.log', '', (err) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error clearing log");
            }
            res.writeHead(200);
            res.end("Log cleared");
        });
    }

    
    else if (req.method === 'GET' && req.url === '/serverInfo') {
        const info = {
            platform: os.platform(),
            cpu: os.cpus().length,
            freeMemory: os.freemem(),
            totalMemory: os.totalmem()
        };

        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify(info));
    }

    else {
        res.writeHead(404);
        res.end("Route not found");
    }
});

server.listen(PORT, () => {
    console.log(`port running ${PORT}`);
});