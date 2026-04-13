
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-request-econtract',


  description: '',


  inputs: {
    

  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'get-request-econtract inputs::::::', inputs)
      let {  } = inputs


      let function_name = functionName.TPS.PRC_GET_REQUEST_ECONTRACT

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
        },
        isRefcursor: true
      })

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'get-request-econtract Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
