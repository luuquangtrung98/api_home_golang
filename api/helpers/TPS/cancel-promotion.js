
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {
  friendlyName: 'Cancel promotion',
  description: '',
  inputs: {
    CLIENTID: {
      type: 'string',
      required: true,
      minLength: 10
    },
    PROMOTIONID: {
      type: 'string',
      required: true
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Cancel promotion inputs::::::', inputs)
      let { CLIENTID, PROMOTIONID } = inputs

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: functionName.TPS.GET_TPS_PROMOTIONREGISTERS,
        bindVar: {
          CLIENTID: CLIENTID,
          PROMOTIONID: PROMOTIONID,
          TLID: 'USERONLINE'
        },
        isRefcursor: true
      })
      if (result.ERR_CODE == 0 && result.DT.length > 0) {
        let data = result.DT[0]
        sails.log.info(prefix + 'Cancel promotion data::::::', data)
        var resultCore = {}
        let dataSave = {
          STATUS: 'C',
          ERR_CODE: '',
          ERR_DESC: '',
        }
        if ((data.STATUS == 'A' || data.STATUS == 'E1') && (data.AUTOID_CORE + "").length > 0) {
          //đã đăng ký tại core
          resultCore = await sails.helpers.tps.callRequestApiTpsNew.with({
            url_api: "/promotion/processLNPRMINTCF",
            body: {
              "action": "DELETE",
              "clientID": data.CLIENTID,
              "subAccountID": data.AFACCTNO,
              "isapply": "Y",
              "autoid": data.AUTOID_CORE,
            }
          })
          sails.log.warn(prefix + 'Cancel promotion resultCore::::::', resultCore)

          if (resultCore.errorCode == 'OLS0000' || resultCore.errorCode == '0' || resultCore.errorCode == 0) {
            dataSave.STATUS = 'C'
          } else {
            dataSave.STATUS = 'E1'
            dataSave.ERR_CODE = resultCore.errorCode
            dataSave.ERR_DESC = resultCore.errorMessage
          }
        }

        let function_name = functionName.TPS.CANCEL_PROMOTION
        var result = await sails.helpers.bps.callBpsServer.with({
          funckey: function_name,
          bindVar: {
            AUTOID: data.AUTOID,
            STATUS: dataSave.STATUS,
            ERR_CODE_CORE: dataSave.ERR_CODE,
            ERR_DESC_CORE: dataSave.ERR_DESC,
            TLID: 'USERONLINE'
          }
        })
        sails.log.warn(prefix + 'Cancel promotion result::::::', result)

        return exits.success(result);

      } else {
        return exits.success({
          ERR_CODE: -1,
          ERR_DESC: 'Not found info.'
        });
      }
    } catch (error) {
      sails.log.error(prefix + 'Cancel promotion Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
