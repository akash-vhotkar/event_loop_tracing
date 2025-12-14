const client = require('prom-client');
const countermetric = new client.Counter({
    help: "example",
    name: "counter_metric"
})

module.exports = { countermetric }