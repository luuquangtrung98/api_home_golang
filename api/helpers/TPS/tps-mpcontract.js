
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


  friendlyName: 'tps-mpcontract',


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
      sails.log.info(prefix + 'tps-mpcontract inputs::::::', inputs)
      let { CLIENTID } = inputs
      let resultAll = {}


      //=================================25/09/2023 CHẶN MỘT SỐ CASE TRÊN MP PLUS
      let function_GET_CUSTTYPE = functionName.TPS.GET_CUSTTYPE
      var result_GET_CUSTTYPE = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: function_GET_CUSTTYPE,
        bindVar: {
          CLIENTID: CLIENTID,
          USER: "ONLINE"
        },
        isRefcursor: true,
        DATABASE: 'BO',
      })
      /*
      1 Cá nhân trong nước
      2 Cá nhân nước ngoài
      3 Tổ chức trong nước
      4 Tổ chức nước ngoài
      5 Tổ chức phát hành
      6 Nhà nước
      H Tự doanh
      */
      if (result_GET_CUSTTYPE.DT.length > 0) {
        if (result_GET_CUSTTYPE.DT[0].REGISTRATIONTYPE == "2" || result_GET_CUSTTYPE.DT[0].REGISTRATIONTYPE == "4" || result_GET_CUSTTYPE.DT[0].REGISTRATIONTYPE == "3") {
          resultAll.ERR_CODE = "OLS0000"
          resultAll.ERR_DESC = "SUCCESS"
          resultAll.returnCode = "OLS0000"
          resultAll.TOTAL = 0
          resultAll.mvResult = {}
          resultAll.DT =
          {
            "ERR_CODE": "0",
            "ERR_DESC": "SUCCESS"
          }

          return exits.success(resultAll);
        }
      }//=================================25/09/2023 CHẶN MỘT SỐ CASE TRÊN MP PLUS


      let valCount = 0
      let fc_name = functionName.TPS.TPS_CHECKMPCONTRACT
      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: fc_name,
        bindVar: {
          CLIENTID: CLIENTID,
          COUNT: valCount,
        },
        isRefcursor: false
      })
      sails.log.error('============================================tps-mpcontract Exception::::::', result)
      return exits.success(result);
      // sails.log.error('============================================register-buy-cw Exception::::::', result.errorCode)
    } catch (error) {
      sails.log.error(prefix + 'tps-mpcontract Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
