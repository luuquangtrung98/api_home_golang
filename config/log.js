// config/log.js

const { version } = require('../package');

const { createLogger, format, transports } = require('winston');
const { combine, timestamp, colorize, label, printf, align } = format;
const { SPLAT } = require('triple-beam');
const { isObject } = require('lodash');
const logDir = 'log'; // directory path you want to set
const fs = require('fs');
const moment = require('moment');
const TIMESTAMP_FORMAT = 'YYYY-MM-DD HH:mm:ss.SSS';
const DailyRotateFile = require('winston-daily-rotate-file');

if (!fs.existsSync(logDir)) {
  // Create the directory if it does not exist
  fs.mkdirSync(logDir);
}
function formatObject(param) {
  if (isObject(param)) {
    return JSON.stringify(param);
  }
  return param;
}

// Ignore log messages if they have { private: true }
const all = format((info) => {
  const splat = info[SPLAT] || [];
  const message = formatObject(info.message);
  const rest = splat.map(formatObject).join(' ');
  info.message = `${message} ${rest}`;
  return info;
});

const customLogger = createLogger({
  transports: [
    new transports.Console({
      format: combine(
        all(),
        label({ label: version }),
        timestamp(),
        colorize(),
        align(),
        printf(info => `${moment().utcOffset(420).format(TIMESTAMP_FORMAT)}  ${info.level}: ${formatObject(info.message)}`)
      )
    }),
    new transports.DailyRotateFile({
      filename: './info-%DATE%.log',
      dirname: logDir,
      datePattern: 'YYYY-MM-DD',
      level: 'info',
      maxSize: '20m',
      format: combine(
        all(),
        label({ label: version }),
        timestamp(),
        align(),
        printf(info => `${moment().utcOffset(420).format(TIMESTAMP_FORMAT)}  ${info.level}: ${formatObject(info.message)}`)
      ),

    }),
    new transports.DailyRotateFile({
      filename: './errors-%DATE%.log',
      dirname: logDir,
      datePattern: 'YYYY-MM-DD',
      level: 'error',
      maxSize: '20m',
      format: combine(
        all(),
        label({ label: version }),
        timestamp(),
        align(),
        printf(info => `${moment().utcOffset(420).format(TIMESTAMP_FORMAT)}  ${info.level}: ${formatObject(info.message)}`)
      ),
    })
  ]
});

module.exports.log = {
  custom: customLogger,
  inspect: false,
  noShip: true

  // level: 'info'
};