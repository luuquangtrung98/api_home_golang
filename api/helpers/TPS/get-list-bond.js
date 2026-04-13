
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'Get List Bond',


  description: '',


  inputs: {
    v_clientID: {
      type: 'string',
      required: true,
      //maxLength:2
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Get List Bond inputs::::::', inputs)
      let { v_clientID } = inputs
      let function_name = functionName.TPS.GET_LIST_BOND_BY_CLIENT_ID

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          CLIENTID: v_clientID
        },
        isRefcursor: true
      })
      sails.log.warn(prefix + 'Get List Bond result::::::', result)

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Get List Bond Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
