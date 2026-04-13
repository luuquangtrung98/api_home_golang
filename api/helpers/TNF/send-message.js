const request = require('request');
var prefix = 'Helper TNF === '
var moment = require('moment')
var path = require('path');
const { log } = require('console');
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
const FLDLIST = {
  TPS_SUPPORT_TNF: 'FULLNAME|TITLE|EMAIL|PHONE|NOTE|',
}

const OBJNAME_TPS_SUPPORT_TNF = 'TPS_SUPPORT_TNF'
function convertoNULL(value) {
  if (typeof value === 'object' && value !== null) {
    if (typeof value.value === 'object' && value.value !== '') return value.value
    else return 'null'
  } else return value ? value : 'null'
}
module.exports = {
  friendlyName: 'TNF-create-TNF_SUPPORT_TNF',

  description: '',

  inputs: {
    v_fullname: {
      type: 'string',
      required: true,
      maxLength: 200,
    },
    v_title: {
      type: 'string',
      required: false,
      maxLength: 500,
    },
    v_phone: {
      type: 'string',
      required: true,
      regex: /^((84|0[3|5|7|8|9])+([0-9]{8})\b)$/
    },
    v_email: {
      type: 'string',
      required: true,
      isEmail: true,
    },
    v_note: {
      type: 'string',
      required: true,
      maxLength: 2000,
    }
  },

  exits: {
  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'TNF-create-mpcontract inputs::::::', inputs)
      let { v_fullname, v_title, v_phone, v_email, v_note } = inputs

      v_fullname = v_fullname.replace(/[~`!#$%\^&*+=\-\[\]\\';,/{}|\\":<>\?.]/g, "");
      v_title = v_title.replace(/[~`!#$%\^&*+=\-\[\]\\';,/{}|\\":<>\?]/g, "");
      v_note = v_note.replace(/[|]/g, "");


      // CHECK DATA
      let resultCHECK = await sails.helpers.bps.callBpsServer.with({
        funckey: functionName.TPS.CHECKDATA_TNF,
        bindVar: {
          FULLNAME: v_fullname,
          TITLE: v_title,
          PHONE: v_phone,
          EMAIL: v_email,
          TLID: 'ONLINE',
        },
        isRefcursor: false
      })
      //sails.log.error('checkmpcontract::::::', checkmpcontract)
      if (resultCHECK.ERR_CODE == 0) {

        'FULLNAME|TITLE|EMAIL|PHONE|NOTE|'
        let strADD = convertoNULL(v_fullname) + "|"
          + convertoNULL(v_title) + "|"
          + convertoNULL(v_email) + "|"
          + convertoNULL(v_phone) + "|"
          + convertoNULL(v_note) + "|#"

        let resultADD = await sails.helpers.bps.callBpsServer.with({
          funckey: functionName.TPS.PUTDATA,
          bindVar: {
            OBJNAME: OBJNAME_TPS_SUPPORT_TNF,
            ACTION: 'ADD',
            FLDLIST: FLDLIST[OBJNAME_TPS_SUPPORT_TNF],
            DATA: strADD,
            TLID: 'ONLINE',
          },
          isRefcursor: false
        })
        sails.log.error('============================================ADD PUTDATA ::::::', resultADD)
        if (resultADD.ERR_CODE == 0) {
          return exits.success("Đã ghi nhận thông tin!");
        } else {
          return exits.success("Lỗi ghi nhận thông tin!");
        }
      } else {
        return exits.success("Đã ghi nhận thông tin!");
      }

    } catch (error) {
      sails.log.error(prefix + 'TNF send message Exception::::::', error)
      return exits.success([]);
    }
  }


};
