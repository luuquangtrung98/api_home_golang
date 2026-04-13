
var prefix = 'Helper TPS === '
var moment = require('moment')
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));

module.exports = {


  friendlyName: 'tps-check-transfer-account',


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
      sails.log.info(prefix + 'tps-check-transfer-account inputs::::::', inputs)
      let { CLIENTID } = inputs
      let fc_name = functionName.TPS.TPS_CHECKMPORDER_HUB
      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: fc_name,
        bindVar: {
          CLIENTID: CLIENTID,
        },
        isRefcursor: false,
        isMultipleOUT:"Y"
      })
      sails.log.error('tps-check-transfer-account::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'tps-check-transfer-account Exception::::::', error)
      return exits.success([]);
    }
    // All done.

  }


};
