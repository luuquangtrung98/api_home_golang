
var prefix = 'Helper TPS === '
var moment = require('moment')
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));


module.exports = {


  friendlyName: 'tps-check-mpcontract-hub',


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
      sails.log.info(prefix + 'tps-check-mpcontract-hub inputs::::::', inputs)
      let { CLIENTID } = inputs
      let valCount = 0
      let fc_name = functionName.TPS.TPS_CHECKMPCONTRACT_HUB
      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: fc_name,
        bindVar: {
          CLIENTID: CLIENTID,
          COUNT:valCount,
        },
        isRefcursor: false
      })
      // sails.log.error('============================================tps-mpcontract Exception::::::', result)
      return exits.success(result);
      // sails.log.error('============================================register-buy-cw Exception::::::', result.errorCode)
    } catch (error) {
      sails.log.error(prefix + 'tps-check-mpcontract-hub Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
