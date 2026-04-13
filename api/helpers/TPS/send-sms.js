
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
      sails.log.info('Send SMS smart otp inputs::::::', inputs)
      let { v_mobile, v_smsType, v_smsContent, v_errCode, v_errMsg } = inputs
      let function_name = functionSoapName.TPS.SEND_SMS

      // try {
      //   var resultSendMessageTeams = await sails.helpers.sendMessageTeams.with({
      //     summary: 'SMART-OTP',
      //     title: 'SMART-OTP',
      //     data: v_mobile + "----" + v_smsContent,
      //     WEBHOOK_URL_TEAMS: 'https://tpbsvn.webhook.office.com/webhookb2/3af98363-4bef-4ba7-8e89-8b532715def1@48573948-d2fc-47aa-80eb-88aeb8aa2691/IncomingWebhook/3307b4190da44cb8b859dd727712420d/92d45b7f-3c0f-43e0-ab99-bb6f50401ed3'
      //   });
      // } catch (error) {
      //   sails.log.error('sendMessageTeams:::::: exception', error)
      //   var resultSendMessageTeams = await sails.helpers.sendMessageTeams.with({
      //     summary: 'SMART-OTP',
      //     title: 'SMART-OTP',
      //     data: v_smsContent,
      //     WEBHOOK_URL_TEAMS: 'https://tpbsvn.webhook.office.com/webhookb2/3af98363-4bef-4ba7-8e89-8b532715def1@48573948-d2fc-47aa-80eb-88aeb8aa2691/IncomingWebhook/3307b4190da44cb8b859dd727712420d/92d45b7f-3c0f-43e0-ab99-bb6f50401ed3'
      //   });
      // }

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

      sails.log.error('Send SMS smart otp result::::::', result)

      return exits.success({
        "ERR_CODE": "OLS0000",
        "ERR_DESC": "Success",

        "DT": []
      });
    } catch (error) {
      sails.log.error('Send SMS smart otp Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
