const client = require('prom-client');
const { countermetric } = require('./metrics');

const getRegistry = async () => {
    const register = new client.Registry();
    await client.collectDefaultMetrics({ register });

    return { register, reqResTime }
}
module.exports = getRegistry();
