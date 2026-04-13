const request = require('request');
var prefix = 'Helper TTL === '
module.exports = {


  friendlyName: 'Call request api',


  description: '',


  inputs: {
    url_api: {
      type: 'string',
      required: true
    },
    body: {
      type: 'json',
      required: true
    },
    retryCount: {
      type: 'number',
      defaultsTo: 0
    }
  },


  exits: {

  },


  fn: async function (inputs, exits) {

    try {
      let { url_api, body, retryCount } = inputs
      let { URL_API_TTL, SESSION_API_TTL, RETRY_TIMES_TTL, REQUESTTIMEOUT,REQUEST_KEEP_ALIVE } = sails.config.custom

      let { token, operatorID, tradingAccSeq, investorTypeID } = SESSION_API_TTL
      let resultRetryCallAPI
      let retryTimes = RETRY_TIMES_TTL - retryCount //số lần thực hiện loop còn lại
      let indexLoop = retryCount + 1 //vị trí index của loop hiện tại
      //add session info to body
      body.token = token 
      body.operatorID = operatorID
      body.tradingAccSeq = tradingAccSeq
      body.investorTypeID = investorTypeID

      sails.log.info(prefix + 'Call request api with session begin::::::url:', url_api, ',body:', body, ',retryCount:', retryCount)
      await request({
        url: URL_API_TTL + url_api,
        method: 'POST',
        gzip: true,
        timeout: REQUESTTIMEOUT,
        json: body,
        forever:REQUEST_KEEP_ALIVE

      }, async function (err, res) {
        if (err) {
          sails.log.error(prefix + 'Call request api with session err:::::::', URL_API_TTL + url_api, err);
          let resultException = await sails.helpers.formatExceptionError(err)
          return exits.success(resultException);
        }
        let resultBody = res.body
        sails.log.info(prefix + 'Call request api with session result::::::', resultBody)
        if (res.body.errorCode == "OLS0012" ||res.body.errorCode == "OLS0015") {
          sails.log.warn(prefix + 'Call request api with session retry with errorCode::::::', resultBody.errorCode)
          resultRetryCallAPI = resultBody
          for (let index = 1; index <= retryTimes; index++) {
            sails.log.info(prefix + 'Call request api with session retry count::::::', indexLoop)

            let resultSetLoginSession = await sails.helpers.ttl.setLoginSession.with(
              {
                operatorID: SESSION_API_TTL.operatorID,
                password: SESSION_API_TTL.password,
                channelID: SESSION_API_TTL.channelID,
              }
            );
            sails.log.info(prefix + 'Call request api with session retry result ::::', resultSetLoginSession);
            if (resultSetLoginSession.errorCode == 'OLS0000') {
              sails.log.warn(prefix + 'Call request api with session - Begin retry Call API:::',url_api)
              resultRetryCallAPI = await sails.helpers.ttl.callRequestApiWithSession(url_api, body, indexLoop);
              sails.log.warn(prefix + 'Call request api with session retry Call API result::::::', resultRetryCallAPI)
              break
            }
            else {

            }
          }
          if (retryTimes == 0) {
            sails.log.warn(prefix + 'Call request api with session retry fail with RETRY_TIMES_TTL-config and send email::::::')
            await sails.helpers.sendSingleEmail.with(
              {
                errorCode: resultRetryCallAPI.errorCode,
                errorMessage: resultRetryCallAPI.errorMessage,
                isOperator: true
              }
            )
          }
          return exits.success(resultRetryCallAPI);

        } else {
          return exits.success(resultBody);
        }

      });
    } catch (error) {
      sails.log.error(prefix + 'Call request api with session exception ::::', error);
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
  }


};

