
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'Get List Bond File',


  description: '',


  inputs: {
    v_bondcode: {
      type: 'string',
      required: true,
      //maxLength:2
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Get List Bond File inputs::::::', inputs)
      let { v_bondcode } = inputs
      let function_name = functionName.TPS.GET_LIST_BOND_FILE_BY_BONDCODE

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          BONDCODE: v_bondcode
        },
        isRefcursor: true
      })
      sails.log.warn(prefix + 'Get List Bond File result::::::', result)

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Get List Bond File Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
