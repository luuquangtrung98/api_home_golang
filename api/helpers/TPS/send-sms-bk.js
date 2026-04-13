
var prefix = 'Helper TPS === '
var path = require('path')
var functionSoapName = require(path.resolve(__dirname, '../../const/functionSoapName.js'));
module.exports = {


  friendlyName: 'Send SMS ',


  description: '',


  inputs: {
    v_mobile: {
      type: 'string',
      required: true

    },
    v_smsType: {
      type: 'string',
      required: false,
      defaultsTo: 'OTPSMS'
    },
    v_smsContent: {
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
      sails.log.info('Send SMS inputs::::::', inputs)
      let { v_mobile, v_smsType, v_smsContent,v_errCode,v_errMsg } = inputs
      let function_name = functionSoapName.TPS.SEND_SMS
      var result = await sails.helpers.bpssoap.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          ACCOUNT: '',
          PASSWORD: '',
          CLIENTID: v_mobile,
          MOBILE: v_mobile,
          SMSTYPE: v_smsType,
          SMS: v_smsContent,
          Err_Code: v_errCode,
          Err_Msg: v_errMsg
        }
      })
      sails.log.error('Send SMS Max Profit result::::::', result)

      return exits.success(result);
    } catch (error) {
      sails.log.error('Send SMS Max Profit Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
