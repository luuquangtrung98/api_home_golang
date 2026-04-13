
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'Get Max Profit SMS pending',


  description: '',


  inputs: {
    
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Get Max Profit SMS pending inputs::::::', inputs)
      let function_name = functionName.TPS.GET_MPORDER_WAIT_PROCESS

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
         

        },
        isRefcursor: true
      })
      sails.log.warn(prefix + 'Get Max Profit SMS pending result::::::', result)

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Get Max Profit SMS pending Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
