const http = require('http');

const targetUrl = process.argv[2] || 'http://localhost:8082/api/comptes';
const totalRequests = parseInt(process.argv[3] || '50', 10);

function singleRequest(url) {
  return new Promise((resolve, reject) => {
    const start = process.hrtime.bigint();
    http.get(url, (res) => {
      res.on('data', () => {});
      res.on('end', () => {
        const ms = Number(process.hrtime.bigint() - start) / 1e6;
        resolve({ status: res.statusCode, ms });
      });
    }).on('error', reject);
  });
}

(async () => {
  const latencies = [];
  const startAll = Date.now();
  for (let i = 0; i < totalRequests; i++) {
    const r = await singleRequest(targetUrl);
    latencies.push(r.ms);
  }
  const totalMs = Date.now() - startAll;
  const avg = latencies.reduce((a, b) => a + b, 0) / latencies.length;
  const max = Math.max(...latencies);
  const min = Math.min(...latencies);
  const rps = (totalRequests / (totalMs / 1000)).toFixed(2);
  console.log(JSON.stringify({ targetUrl, totalRequests, minMs: min.toFixed(2), avgMs: avg.toFixed(2), maxMs: max.toFixed(2), rps }, null, 2));
})();
