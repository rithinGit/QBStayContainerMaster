const { createLogger, format, transports } = require('winston');
const { combine, timestamp, printf, json, errors } = format;

//https://www.npmjs.com/package/winston
// Custom log format for console
const customFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} ${level}: ${stack || message}`;
});

const logger = createLogger({
  level: 'info', // minimum log level
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    errors({ stack: true }), // log stack traces
    json() // output logs in JSON format
  ),
  defaultMeta: { service: 'your-service-name' },
  transports: [
    new transports.File({ filename: 'src/logs/error.log', level: 'error' }),
    new transports.File({ filename: 'src/logs/combined.log' })
  ]
});

// Add pretty console logs in development
if (process.env.NODE_ENV !== 'production') {
  logger.add(new transports.Console({
    format: combine(
      format.colorize(),
      customFormat
    )
  }));
}

module.exports = logger;
