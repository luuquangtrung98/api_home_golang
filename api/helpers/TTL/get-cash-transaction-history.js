
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Get cash transaction history',


  description: '',


  inputs: {
    v_clientID: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    v_subAccountID: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    v_StartDate: {
      type: 'string',
      required: true,
      description: 'YYYYMMDD'
    },
    v_EndDate: {
      type: 'string',
      required: true,
      description: 'YYYYMMDD'
    },
    v_tranType: {
      type: 'string',
      required: false,
      description: '"ALL" || "W": Withdraw || "T": Transfer || "D": Deposit',
      defaultTo: 'ALL'
    },
    v_start: {
      type: 'string',
      required: false,
      defaultTo: 0
    },
    v_limit: {
      type: 'string',
      required: false,
      defaultTo: 20
    },
    v_tradeType: {
      type: 'string',
      required: false,
      description: '"ALL" || "FUND"',
      defaultTo: 'ALL'
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Get cash transaction history inputs::::::', inputs)
      let { v_clientID, v_subAccountID, v_StartDate, v_EndDate, v_start, v_limit, v_tranType, v_tradeType } = inputs
      let url_api = urlApi.TTL.GET_CASH_TRANSACTION_HISTORY
      let body = {
        clientID: v_clientID,
        subAccountID: v_subAccountID,
        mvStartDate: v_StartDate,
        mvEndDate: v_EndDate,
        start: v_start,
        limit: v_limit,
        tranType: v_tranType,
        tradeType: v_tradeType

      }

      var result = await sails.helpers.ttl.preCallApi(url_api, body);
      sails.log.warn(prefix + 'Get cash transaction history result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Get cash transaction history Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
