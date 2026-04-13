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
 const helmet = require('helmet');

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
      'compress',
      'poweredBy',
      'helmetProtection',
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
    helmetProtection: function (req, res, next) {
      return helmet({
        crossOriginEmbedderPolicy:true ,
        crossOriginOpenerPolicy:true,
        crossOriginResourcePolicy:true,
        dnsPrefetchControl:{
          allow: false,
        },
        expectCt:{
          maxAge: 86400,
        },
        hidePoweredBy:true,
        hsts:{
          maxAge: 123456,
          includeSubDomains: false,
        },
        ieNoOpen:true,
        noSniff:true,
        originAgentCluster:true,
        permittedCrossDomainPolicies:{
          permittedPolicies: "none",
        },
        contentSecurityPolicy: true,
        xssFilter: true,
        referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
        frameguard: { action: 'deny' },

      })(req, res, next)
    },
  },

};
