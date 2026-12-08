// Logs: [METHOD] [PATH] [STATUS] [RESPONSE-TIME ms]
const requestLogger = (req, res, next) => {
  const start = process.hrtime.bigint();
  const path = req.originalUrl.split("?")[0];

  // "finish" fires after the response is sent, so the status code is final
  res.on("finish", () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(`[${req.method}] [${path}] [${res.statusCode}] [${ms.toFixed(2)} ms]`);
  });

  next();
};

module.exports = requestLogger;
