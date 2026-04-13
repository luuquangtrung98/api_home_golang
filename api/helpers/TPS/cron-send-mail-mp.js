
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
      let resultMpOrderPending = await sails.helpers.tps.getMporderWait()
      sails.log.warn(prefix + 'Run cronjob MP - Get Mporder Pending result:::::', resultMpOrderPending)
      if (resultMpOrderPending && resultMpOrderPending.ERR_CODE == 0 && resultMpOrderPending.DT.length > 0) {
        for (let index = 0; index < resultMpOrderPending.DT.length; index++) {
          const element = resultMpOrderPending.DT[index]
          let TRADEDATE = element["TRADEDATE"]
          let SL = element["SL"]
          let TIMESEND= element["TIMESEND"]
          sails.log.warn(prefix + 'Run cronjob Max Profit - Send SMS Max Profit result:::::', resultMpOrderPending)
          await sails.helpers.sendSingleEmailMp.with(
            {
              TRADEDATE:TRADEDATE,
              SL:SL,
              TIMESEND:TIMESEND,
              isOperator: false
            }
          )
        }
      }
    } catch (error) {
      sails.log.error(prefix + 'Cronjob send mail MP Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      //return exits.success(resultException);
    }
    // All done.

  }


};
