
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'verify-otp-login',


  description: '',


  inputs: {
    OTPKEY: {
      type: 'string',
      required: true,
      //maxLength:2
    },
     OTPVALUE: {
       type: 'string',
       required: true,
       //maxLength:2
     },
    VIA: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    OPERATOR: {
      type: 'string',
      required: false,
      //maxLength:2
    }

  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'verify-otp-login inputs::::::', inputs)
      let { OTPKEY, OTPVALUE, VIA, OPERATOR } = inputs


      let function_name = functionName.TPS.VERIFY_OTP_LOGIN


      var result_fss = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          OTPKEY: OTPKEY,
           OTPVALUE: OTPVALUE,
           VIA:VIA,
           OPERATOR:OPERATOR ?OPERATOR:"%",
           ERR_CODE: { dir: 3003, type: 2001 },
           ERR_PARAM: { dir: 3003, type: 2001 }
        },
        isRefcursor: false,
        DBNAME:"ORA_FSS",
        EXCUTE_TYPE:"PROC"
      })
      sails.log.info(prefix + 'verify-otp-login result_fss:', result_fss)
      return exits.success(result_fss);
    } catch (error) {
      sails.log.error(prefix + 'verify-otp-login Exception::::::', error)
      return exits.success([]);
    }
    // All done.

  }

  
};
