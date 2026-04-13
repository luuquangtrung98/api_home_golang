
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {
  friendlyName: 'Register promotion',
  description: '',
  inputs: {
    CLIENTID: {
      type: 'string',
      required: true,
      minLength: 10
    },
    PROMOTIONID: {
      type: 'string',
      required: true
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Register promotion inputs::::::', inputs)
      let { CLIENTID, PROMOTIONID } = inputs
      let function_name = functionName.TPS.REGISTER_PROMOTION

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          CLIENTID: CLIENTID,
          PROMOTIONID: PROMOTIONID,
          TLID: 'USERONLINE'
        }
      })
      sails.log.warn(prefix + 'Register promotion result::::::', result)

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Register promotion Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
