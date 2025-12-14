const getSlowPromise = async () => {
    const promise = new Promise((resolve) => {
        const timer = Math.random() * 1000;
        setTimeout(() => {
            resolve("THE RESOLVED", timer);
        }, timer);
    })
    return promise
}

const heavyJob = async () => {
    const loops = Math.random() * 100000;

    for (let i = 0; i < loops; i++) { console.log() }

}
module.exports = { getSlowPromise, heavyJob }