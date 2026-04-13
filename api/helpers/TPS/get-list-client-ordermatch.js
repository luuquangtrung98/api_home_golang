
var prefix = 'Helper TTL === '
var path = require('path')
var moment = require('moment')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-list-client-ordermatch',


  description: '',


  inputs: {
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'get-list-client-ordermatch inputs::::::', inputs)
      // let { CLIENTID} = inputs
      let function_name = functionName.TPS.GET_LIST_CLIENT_ORDERMATCH

      // let OFFSET = (PAGENUMBER - 1) * PAGESIZE

      var result = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          // CLIENTID: CLIENTID,
        },
        isRefcursor: true
      })


      // sails.log.warn(prefix + 'get-list-client-ordermatch result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'get-list-client-ordermatch Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
