
var prefix = 'Helper TPS === '
var path = require('path')
var functionSoapName = require(path.resolve(__dirname, '../../const/functionSoapName.js'));
module.exports = {


  friendlyName: 'Send SMS Max Profit',


  description: '',


  inputs: {
    v_clientID: {
      type: 'string',
      required: true

    },
    v_mobile: {
      type: 'string',
      required: true

    },
    v_smsType: {
      type: 'string',
      required: true
    },
    v_sms: {
      type: 'string',
      required: true
    },
    v_errCode: {
      type: 'number',
      required: false,
      defaultsTo: -1
    },
    v_errMsg: {
      type: 'string',
      required: false,
      defaultsTo: ''
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Send SMS Max Profit inputs::::::', inputs)
      let { v_clientID, v_mobile, v_smsType, v_sms,v_errCode,v_errMsg } = inputs
      let function_name = functionSoapName.TPS.SEND_SMS
      let { MAXPROFIT } = sails.config.custom
      let { ACCOUNT_SEND_SMS, PASSWORD_SEND_SMS } = MAXPROFIT
      var result = await sails.helpers.bpssoap.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          ACCOUNT: ACCOUNT_SEND_SMS,
          PASSWORD: PASSWORD_SEND_SMS,
          CLIENTID: v_clientID,
          MOBILE: v_mobile,
          SMSTYPE: 'MPEXTEND',
          SMS: v_sms,
          Err_Code: v_errCode,
          Err_Msg: v_errMsg
        }
      })
      sails.log.warn(prefix + 'Send SMS Max Profit result::::::', result)

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Send SMS Max Profit Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
