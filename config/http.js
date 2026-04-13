/**
 * HTTP Server Settings
 * (sails.config.http)
 *
 * Configuration for the underlying HTTP server in Sails.
 * (for additional recommended settings, see `config/env/production.js`)
 *
 * For more information on configuration, check out:
 * https://sailsjs.com/config/http
 */

module.exports.http = {

  /****************************************************************************
  *                                                                           *
  * Sails/Express middleware to run for every HTTP request.                   *
  * (Only applies to HTTP requests -- not virtual WebSocket requests.)        *
  *                                                                           *
  * https://sailsjs.com/documentation/concepts/middleware                     *
  *                                                                           *
  ****************************************************************************/

  middleware: {

    /***************************************************************************
    *                                                                          *
    * The order in which middleware should be run for HTTP requests.           *
    * (This Sails app's routes are handled by the "router" middleware below.)  *
    *                                                                          *
    ***************************************************************************/

    order: [
      'cookieParser',
      'session',
      'bodyParser',
      'myRequestLogger',
      'myTrimParam',
      'compress',
      'poweredBy',
      'router',
      'www',
      'favicon',
    ],


    /***************************************************************************
    *                                                                          *
    * The body parser that will handle incoming multipart HTTP requests.       *
    *                                                                          *
    * https://sailsjs.com/config/http#?customizing-the-body-parser             *
    *                                                                          *
    ***************************************************************************/
    myRequestLogger: function (req, res, next) {
      let requestIpAddress = req.ip.replace('::ffff:', '')
      let requestMethod = req.method
      let requestUrl = req.url
      let requestHeader = req.headers
      let requestBody = req.body
      sails.log.warn('myRequestLogger::::', 'requestIpAddress:::', requestIpAddress, 'requestMethod:::', requestMethod, 'requestUrl:::', requestUrl, 'requestHeader:::', requestHeader, 'requestBody:::', requestBody)
      // Now before going to return next(), you can call service and give above parameters to store in to Database or log in console.
      return next()
    },
    myTrimParam: function (req, res, next) {
        console.log('vo day roi myTrimParam')
        req.body = _.each(req.body, function (o) {
        _.each(o, function (value, key) {
          //  o[k] = v.trim();
          if (value && typeof (value) !== 'number')  o[key] = value.trim();
          else o[key] = value;
        });
      });
      next();
    },
    bodyParser: (function _configureBodyParser() {
      var skipper = require('skipper');
      var middlewareFn = skipper(
        {
          strict: false,
          limit: '10mb',
          onBodyParserError: function (err, req, res, next) {
            sails.log.error('bodyParsererr', err)
          }
        }
      );
      return middlewareFn;
    })(),
    poweredBy: function (req, res, next) {
      // or uncomment if you want to replace with your own
      res.set('X-Powered-By', "TPS");
      return next();
    },
  },

};
