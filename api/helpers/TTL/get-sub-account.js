
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Get sub account',


  description: '',


  inputs: {
    v_subAccountID: {
      type: 'string',
      required: true,
      //maxLength:2
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Get sub account inputs::::::', inputs)
      let { v_subAccountID } = inputs
      let { SESSION_API_TTL } = sails.config.custom
      let url_api = urlApi.TTL.GET_SUB_ACCOUNT
      let body = {
        subAccountID: v_subAccountID
        // clientID: clientID
      }

      var result = await sails.helpers.ttl.callRequestApiWithSession(url_api, body);
      sails.log.warn(prefix + 'Get sub account result::::::', result)
      if (result.errorCode == 'OLS0000') {
        if (result && result.mainResult && result.mainResult["tradingAccSeq"]) {
          SESSION_API_TTL.tradingAccSeq = result.mainResult["tradingAccSeq"]
        }
        if (result && result.mainResult && result.mainResult["investorType"]) {
          SESSION_API_TTL.investorTypeID = result.mainResult["investorType"]
        }
      }
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Get sub account Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
