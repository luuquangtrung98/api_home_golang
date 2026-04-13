
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Account balance',


  description: '',


  inputs: {
    clientID: {
      type: 'string',
      required: true
    },
    subAccountID: {
      type: 'string',
      required: true
    },
    mvBankId: {
      type: 'string',
      required: true
    },
    mvBankACID: {
      type: 'string',
      required: true
    },
    loadBank: {
      type: 'boolean',
      required: true
    },
    language: {
      type: 'string',
      required: false,
      defaultTo: 'vi_VN'
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Account balance inputs::::::', inputs)
      let { clientID,subAccountID,mvBankId,mvBankACID,loadBank, language} = inputs
      let url_api = urlApi.TTL.ACCOUNTBALANCE
      let body = {
        clientID: clientID,
        subAccountID: subAccountID,
        mvBankId: mvBankId,
        mvBankACID: mvBankACID,
        loadBank: loadBank,
        language: language,
      }
      var result = await sails.helpers.ttl.preCallApi(url_api, body);
      sails.log.warn(prefix + 'Account balance result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Account balance exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
