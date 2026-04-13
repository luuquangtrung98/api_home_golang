
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Do gen otp',


  description: '',


  inputs: {
    v_phoneNumber: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    v_email: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    v_mediaType: {
      type: 'string',
      required: false,
      defaultsTo: 'SMS'
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Do gen otp inputs::::::', inputs)
      let { v_phoneNumber, v_email, v_mediaType } = inputs
      let url_api = urlApi.TTL.DO_GEN_OTP
      let body = {
        email: v_email,
        mediaType: v_mediaType,
        phoneNumber: v_phoneNumber,
        language: 'vi_VN'

      }

      var result = await sails.helpers.ttl.callRequestApiWithSession(url_api, body);
      sails.log.warn(prefix + 'Do gen otp result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Do gen otp Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
