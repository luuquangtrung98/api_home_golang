
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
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
      let { v_clientID } = inputs
      let url_api = urlApi.TTL.GET_CLIENT_DETAIL
      let body = {
        clientID: v_clientID
        // clientID: clientID
      }

      var result = await sails.helpers.ttl.callRequestApiWithSession(url_api, body);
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
