
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Set login session',


  description: '',


  inputs: {
    operatorID: {
      type: 'string',
      required: true
    },
    password: {
      type: 'string',
      required: true
    },
    channelID: {
      type: 'string',
      required: true
    }
  },


  exits: {

  },
  fn: async function (inputs, exits) {
    try {
     
      let { operatorID, password, channelID } = inputs
      sails.log.info(prefix + 'Set Login session inputs::::::', operatorID)
      let { SESSION_API_TTL, URL_API_TTL } = sails.config.custom

      let url_api = URL_API_TTL + urlApi.TTL.SET_LOGIN_SESSION
      let body = {
        operatorID: operatorID,
        password: password,
        channelID: channelID
      }
      var result = await sails.helpers.callRequestApi(url_api, body);
      sails.log.info(prefix + 'Set Login session result::::::', result)
      if (result.errorCode == 'OLS0000') {
        SESSION_API_TTL.token = result.mainResult["token"]
      }
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Set Login session exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
