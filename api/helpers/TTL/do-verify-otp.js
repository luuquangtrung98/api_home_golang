
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Do verify otp',


  description: '',


  inputs: {
    v_key: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    v_otp: {
      type: 'string',
      required: true,
      //maxLength:2
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Do verify otp inputs::::::', inputs)
      let { v_key, v_otp } = inputs
      //  let url_api = '/otp/verify'
      let url_api = urlApi.TTL.DO_VERIFY_OTP

      let body =
      {
        key: v_key,
        otp: v_otp
      }
      var result = await sails.helpers.ttl.preCallApi(url_api, body);
      sails.log.warn(prefix + 'Do verify otp result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Do verify otp Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
