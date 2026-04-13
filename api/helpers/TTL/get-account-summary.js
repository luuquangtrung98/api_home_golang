
var prefix = 'Helper TTL === '

module.exports = {


  friendlyName: 'Get account summary',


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
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Get account summary inputs::::::', inputs)
      let { v_clientID, v_subAccountID } = inputs
      let url_api = '/services/eqt/queryAccountSummary'
      let body = {
        clientID: v_clientID,
        subAccountID: v_subAccountID,
        investorTypeID: "X"
      }

      var result = await sails.helpers.ttl.preCallApi(url_api, body);
      sails.log.warn(prefix + 'Get account summary result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Get account summary Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
