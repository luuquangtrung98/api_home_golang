
var prefix = 'Helper TPS === '
module.exports = {


  friendlyName: 'Run cronjob Max Profit ',


  description: '',


  inputs: {
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Run cronjob Max Profit inputs::::::', inputs)
      let resultMpsmsPending = await sails.helpers.tps.getMpsmsPending()
      sails.log.warn(prefix + 'Run cronjob Max Profit - Get Max Profit SMS Pending result:::::', resultMpsmsPending)
      if (resultMpsmsPending && resultMpsmsPending.ERR_CODE == 0 && resultMpsmsPending.DT.length > 0) {
        for (let index = 0; index < resultMpsmsPending.DT.length; index++) {
          const element = resultMpsmsPending.DT[index]
          let AUTOID = element["AUTOID"]
          let CLIENTID = element["CLIENTID"]
          let MOBILE = element["MOBILE"]
          let SMSTYPE = element["SMSTYPE"]
          let CONTENT = element["CONTENT"]
          let resultSendSmsMaxprofit = await sails.helpers.tps.sendSmsMaxprofit.with({
            v_clientID: CLIENTID,
            v_mobile: MOBILE,
            v_smsType: SMSTYPE,
            v_sms: CONTENT
          })
          sails.log.warn(prefix + 'Run cronjob Max Profit - Send SMS Max Profit result:::::', resultSendSmsMaxprofit)
          if (resultSendSmsMaxprofit && resultSendSmsMaxprofit.ERR_CODE == 0) {
            const elementSendSmsMaxprofit = resultSendSmsMaxprofit.DT
            let ERRCODE = elementSendSmsMaxprofit.Err_Code
            let ERRMSG = elementSendSmsMaxprofit.Err_Msg
            let STATUS = ERRCODE == 0 ? 'S' : 'E'
            let resultUpdateMpsmsStatus = await sails.helpers.tps.updateMpsmsStatus.with({
              v_autoID: AUTOID,
              v_status: STATUS,
              v_Code: ERRCODE,
              v_codeMsg: ERRMSG
            })
            sails.log.warn(prefix + 'Run cronjob Max Profit - Update Max Profit Status result:::::', resultUpdateMpsmsStatus)
            if (ERRCODE == 0) {
              sails.log.warn(prefix + 'Run cronjob Max Profit Success with AUTOID:::::', AUTOID)
            } else {
              sails.log.error(prefix + 'Run cronjob Max Profit Fail with AUTOID:::::', AUTOID)
              await sails.helpers.sendSingleEmail.with(
                {
                  errorCode: ERRCODE,
                  errorMessage: ERRMSG,
                  isOperator: true
                }
              )
            }
          }
        }
      }
    } catch (error) {
      sails.log.error(prefix + 'Run cronjob Max Profit Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      //return exits.success(resultException);
    }
    // All done.

  }


};
