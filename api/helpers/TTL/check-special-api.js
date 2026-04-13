
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
function toNormalize(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace("Đ", "D")
}
module.exports = {


  friendlyName: 'Check special api',


  description: '',


  inputs: {
    url_api: {
      type: 'string',
      required: true
    },
    data: {
      type: 'json',
      required: true
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Check special api inputs::::::', inputs)
      let { url_api, data } = inputs
      let url_const_api = urlApi.TTL
      let result = {}
      switch (url_api) {

        default:
          result = {
            errorCode: 'OLS0000',
            errorMessage: ''
          }
          break;
      }

      sails.log.warn(prefix + 'Check special api result::::::', result)

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Check special api Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
