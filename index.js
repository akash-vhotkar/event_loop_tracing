/**
 * Run:
 *   npm install express prom-client
 *   node server.js
 */

const express = require('express');
require('dotenv').config()
const client = require('prom-client');
const { getSlowPromise, heavyJob } = require('./slow')
const responsetime = require('response-time')

const app = express();
const PORT = process.env.PORT;

const register = new client.Registry();
client.collectDefaultMetrics({
    register
});

const reqResTime = new client.Histogram({
    name: "http_express_req_res_time_custom",
    help: "This will let you know the request and response time",
    labelNames: ["method", "route", "status_code"],
    registers: [register]
})



app.use(responsetime((req, res, time) => {
    reqResTime
        .labels(req.method, req.route?.path || req.url, res.statusCode)
        .observe(time);
}))

app.get('/metrics', async (req, res) => {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
});

app.get('/slow', async (req, res) => {
    await getSlowPromise();
    return res.send("THE RESOLVED")
})

app.get('/heavy', (req, res) => {
    heavyJob();
    return res.send("DONE")
})
app.get('/', (req, res) => {
    res.send('OK');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Metrics exposed at http://localhost:${PORT}/metrics`);
});
