
var prefix = 'Helper TPS === '
var moment = require('moment')
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));


module.exports = {


  friendlyName: 'get-client-info',


  description: '',


  inputs: {
    CLIENTID: {
      type: 'string',
      required: true,
      //maxLength:2
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'get-client-info inputs::::::', inputs)
      let { CLIENTID } = inputs
      let valCount = 0
      let function_GET_CLIENTINFO_MPCONTRACT = functionName.TPS.GET_CLIENTINFO_MPCONTRACT
      var result_GET_CLIENTINFO_MPCONTRACT = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: function_GET_CLIENTINFO_MPCONTRACT,
        bindVar: {
          CLIENTID: CLIENTID,
          USER: "ONLINE"
        },
        isRefcursor: true,
        DATABASE: 'BO',
      })
      // sails.log.error('============================================tps-mpcontract Exception::::::', result)
      return exits.success(result_GET_CLIENTINFO_MPCONTRACT);
      // sails.log.error('============================================register-buy-cw Exception::::::', result.errorCode)
    } catch (error) {
      sails.log.error(prefix + 'get-client-info Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
