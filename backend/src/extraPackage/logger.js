const { createLogger, format, transports } = require('winston');
const { combine, timestamp, printf, json, errors } = format;

// Custom console format
const customFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} ${level}: ${stack || message}`;
});

const logger = createLogger({
  level: 'info',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    errors({ stack: true }),
    json()
  ),
  defaultMeta: { service: 'your-service-name' },
  transports: []
});

// Development → Files + pretty console
if (process.env.NODE_ENV !== 'production') {
  logger.add(new transports.File({ filename: 'src/logs/error.log', level: 'error' }));
  logger.add(new transports.File({ filename: 'src/logs/combined.log' }));

  logger.add(
    new transports.Console({
      format: combine(format.colorize(), customFormat)
    })
  );
}

// Production → ONLY console
if (process.env.NODE_ENV === 'production') {
  logger.add(
    new transports.Console({
      format: combine(customFormat)
    })
  );
}

module.exports = logger;
