
var prefix = 'Helper TTL === '

module.exports = {


  friendlyName: 'Pre call api',


  description: 'Goi truoc khi qua ham call-request-api-with-session',


  inputs: {
    url_api: {
      type: 'string',
      required: true
    },
    body: {
      type: 'json',
      required: true
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Pre call api inputs::::::', inputs)
      let { url_api, body } = inputs
      let { SESSION_API_TTL } = sails.config.custom
      let p_subAccount = body.v_subAccountID ? body.v_subAccountID : body.subAccountID ? body.subAccountID : null
      SESSION_API_TTL.tradingAccSeq = '1'
      SESSION_API_TTL.investorTypeID = 'X' 
      //
      if (p_subAccount && (p_subAccount != null || p_subAccount.length > 0)) {
        sails.log.info(prefix + 'Pre call api - getSubAccount input::::::', p_subAccount)
        let resultgetSubAccount = await sails.helpers.ttl.getSubAccount.with(
          {
            v_subAccountID: p_subAccount
          }
        );
        sails.log.info(prefix + 'Pre call api - getSubAccount result::::::', resultgetSubAccount)
        if (resultgetSubAccount.errorCode != 'OLS0000') {
          return exits.success(resultgetSubAccount);
        }
        //check special tung url api
        let resultcheckSpecialApi = await sails.helpers.ttl.checkSpecialApi.with(
          {
            url_api: url_api,
            data: body
          }
        );
        sails.log.info(prefix + 'Pre call api - checkSpecialApi result::::::', resultcheckSpecialApi)
        if (resultcheckSpecialApi.errorCode != 'OLS0000') {
          return exits.success(resultcheckSpecialApi);
        }
      }
      var result = await sails.helpers.ttl.callRequestApiWithSession(url_api, body);
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Pre call api Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
