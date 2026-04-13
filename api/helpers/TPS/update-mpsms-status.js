
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'Update max profit status',


  description: '',


  inputs: {
    v_autoID: {
      type: 'string',
      required: true
      //maxLength:2
    },
    v_status: {
      type: 'string',
      required: true
      //maxLength:2
    },
    v_Code: {
      type: 'string',
      required: true
      //maxLength:2
    },
    v_codeMsg: {
      type: 'string',
      required: true
      //maxLength:2
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Update max profit status inputs::::::', inputs)
      let { v_autoID, v_status, v_Code, v_codeMsg } = inputs
      let function_name = functionName.TPS.UPDATE_MP_STATUS

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          AUTOID: v_autoID,
          STATUS: v_status,
          CODE: v_Code,
          CODEMSG: v_codeMsg,

        }
      })
      sails.log.warn(prefix + 'Update max profit status result::::::', result)

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Update max profit status Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
