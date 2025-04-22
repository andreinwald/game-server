import http from 'http';
import {processKeys} from "./ProcessKeys.js";

http.createServer(requestListener).listen(3000, () => console.log(`Server is running at http://localhost:3000`));

async function requestListener(req, res) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
        res.end();
        return;
    }
    let requestData = await readRequestBody(req);
    let responseData = {};
    switch (req.method + ' ' + req.url) {
        case 'POST /process_keys':
            responseData = await processKeys(req, res, requestData);
            break;
        default:
            res.writeHead(404, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({error: 'Not Found'}));
            return;
    }
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify(responseData));
}

/**
 * @returns Promise<object>
 */
async function readRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const json = JSON.parse(body);
                resolve(json);
            } catch (err) {
                resolve({});
            }
        });
        req.on('error', err => {
            reject(err);
        });
    });
}