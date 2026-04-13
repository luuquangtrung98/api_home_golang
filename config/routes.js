/**
 * Route Mappings
 * (sails.config.routes)
 *
 * Your routes tell Sails what to do each time it receives a request.
 *
 * For more information on configuring custom routes, check out:
 * https://sailsjs.com/anatomy/config/routes-js
 */

module.exports.routes = {

  /***************************************************************************
  *                                                                          *
  * Make the view located at `views/homepage.ejs` your home page.            *
  *                                                                          *
  * (Alternatively, remove this and add an `index.html` file in your         *
  * `assets` directory)                                                      *
  *                                                                          *
  ***************************************************************************/

  // for RSA
  'POST /rsa/*': { action: 'RSA/call-rsa-helper' },
  //for TTL
  'POST /ttl/*': { action: 'TTL/call-ttl-helper' },
  //for TPS
  'POST /tps/*': { action: 'TPS/call-tps-helper' },
  'GET /tps/*': { action: 'TPS/call-tps-helper' },

  'GET /tps/download-file': { action: 'TPS/download-file', skipAssets: false },

  //for REPORT
  'GET /report/download-file-bond-econtract': { action: 'REPORT/download-file-bond-econtract', skipAssets: false },
  'GET /report/download-file-bond-appendix': { action: 'REPORT/download-file-bond-appendix', skipAssets: false },
  'GET /report/download-report-filename': { action: 'REPORT/download-report-filename', skipAssets: false },
  'GET /report/download-mp-order-contract': { action: 'REPORT/download-mp-order-contract', skipAssets: false },
  'GET /report/download-file-promotion': { action: 'REPORT/download-file-promotion', skipAssets: false },

  /***************************************************************************
  *                                                                          *
  * More custom routes here...                                               *
  * (See https://sailsjs.com/config/routes for examples.)                    *
  *                                                                          *
  * If a request to a URL doesn't match any of the routes in this file, it   *
  * is matched against "shadow routes" (e.g. blueprint routes).  If it does  *
  * not match any of those, it is matched against static assets.             *
  *                                                                          *
  ***************************************************************************/


};
