
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'Get client detail',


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
      sails.log.info(prefix + 'Get client detail inputs::::::', inputs)
      let { v_clientID} = inputs
      let function_name = functionName.TPS.GET_CLIENT_DETAIL
      /*
      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          CLIENTID: v_clientID
        },
        isRefcursor:true
      })*/
      var result = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          CLIENTID: v_clientID
        }
      })
      sails.log.warn(prefix + 'Get client detail result::::::', result)
    
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Get client detail Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
