
var prefix = 'Helper TPS === '
var moment = require('moment')
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
const FLDLIST = {
  MPORDER: 'AUTOID|ORDERID|MPCONTRACTID|TKCK|AGENT_INFO|BRCODE|POLICY_INFO|AMOUNT|TRADEDATE|ENDDATE|NUMBERDATE|INTERESTNET|INTERESTBONUS|INTERESTTOTAL|INTERESTMONEY|TAX|REPRESENTATIVES1|REPRESENTATIVES2|TRADEMETHOD|TRADESTATUS|NOTE|STATUS|',
}
const OBJNAME_MPORDER = 'MPORDER'
function convertoNULL(value) {
  if (typeof value === 'object' && value !== null) {
    if (typeof value.value === 'object' && value.value !== '') return value.value
    else return 'null'
  } else return value ? value : 'null'
}
module.exports = {


  friendlyName: 'tps-check-create-mpcontract',


  description: '',


  inputs: {
    CLIENTID: {
      type: 'string',
      required: true,
      //maxLength:2
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'tps-check-create-mpcontract inputs::::::', inputs)
      let { CLIENTID } = inputs
      let valCount = 0
      let fc_name = functionName.TPS.TPS_CHECK_CREATE_MPCONTRACT
      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: fc_name,
        bindVar: {
          CLIENTID: CLIENTID,
          COUNT:valCount,
        },
        isRefcursor: false
      })
      // sails.log.error('============================================tps-mpcontract Exception::::::', result)
      return exits.success(result);
      // sails.log.error('============================================register-buy-cw Exception::::::', result.errorCode)
    } catch (error) {
      sails.log.error(prefix + 'tps-check-create-mpcontract Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
