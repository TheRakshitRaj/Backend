// middlware

function logger(req, res, next) {
    const TimeStamp = new Date();
    console.log(`${TimeStamp} ${req.method}`)
    // next
    next()
}

module.exports = logger;