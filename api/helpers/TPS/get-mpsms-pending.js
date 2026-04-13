
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'Get Max Profit SMS pending',


  description: '',


  inputs: {
    v_autoID: {
      type: 'string',
      required: false,
      defaultsTo: ''
      //maxLength:2
    },
    v_clientID: {
      type: 'string',
      required: false,
      defaultsTo: ''
      //maxLength:2
    },
    v_mobile: {
      type: 'string',
      required: false,
      defaultsTo: ''
      //maxLength:2
    },
    v_status: {
      type: 'string',
      required: false,
      defaultsTo: 'P'
      //maxLength:2
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Get Max Profit SMS pending inputs::::::', inputs)
      let { v_autoID, v_clientID, v_mobile, v_status } = inputs
      let function_name = functionName.TPS.GET_MP_SMS

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          AUTOID: v_autoID,
          CLIENTID: v_clientID,
          MOBILE: v_mobile,
          STATUS: v_status,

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
