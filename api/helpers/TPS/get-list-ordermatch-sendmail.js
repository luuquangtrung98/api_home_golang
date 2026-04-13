
var prefix = 'Helper TTL === '
var path = require('path')
var moment = require('moment')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-list-ordermatch-sendmail',


  description: '',


  inputs: {
    CLIENTID: {
      type: 'string',
      required: true,
      //maxLength:2
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'get-list-ordermatch-sendmail inputs::::::', inputs)
      let { CLIENTID} = inputs
      let function_name = functionName.TPS.GET_LIST_ORDERMATCH_SENDMAIL

      // let OFFSET = (PAGENUMBER - 1) * PAGESIZE

      var result = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          CLIENTID: CLIENTID,
        },
        isRefcursor: true
      })


      // sails.log.warn(prefix + 'get-list-ordermatch-sendmail result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'get-list-ordermatch-sendmail Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
