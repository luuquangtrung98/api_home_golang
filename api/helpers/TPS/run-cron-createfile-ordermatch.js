var prefix = "Helper TPS === ";
const request = require('request');
var fs = require("fs");
var path = require('path')
const moment = require("moment");
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
const FLDLIST = {
  TPS_ORDERMATCH_FILE: 'TRADEDATE|CLIENTID|EMAIL|FILE_PATH|',
}
const OBJNAME_TPS_ORDERMATCH_FILE = 'TPS_ORDERMATCH_FILE'
function convertoNULL(value) {
  if (typeof value === 'object' && value !== null) {
    if (typeof value.value === 'object' && value.value !== '') return value.value
    else return 'null'
  } else return value ? value : 'null'
}
module.exports = {
  friendlyName: "run-cron-createfile-ordermatch.js ",

  description: "",

  inputs: {},

  exits: {},
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + "run-cron-createfile-ordermatch.js inputs::::::", inputs);
      let msg_err = "";
      let status_send_email = "";
      //buoc 1 : Lay client khớp lệnh trong ngày
      let listClientOrderMatch =
        await sails.helpers.tps.getListClientOrdermatch();
      let strADD = ''
      let count = 0
      //buoc 2 : Lay thong tin tai khoan da tao ben DB2 tu last modified buoc 1
      if (listClientOrderMatch && listClientOrderMatch.ERR_CODE == '0' && listClientOrderMatch.DT.length > 0) {
        let list_clientid_nosendmail = await sails.helpers.bps.callBpsServer.with({
          funckey: functionName.TPS.GET_LIST_CLIENT_NOSENDMAIL,
          bindVar: {
          },
          isRefcursor: true
        })
        let array_clientid_ordermatch = listClientOrderMatch.DT.map(a => a.CLIENTID)
        sails.log.error("array_clientid_ordermatch trước filter: ", array_clientid_ordermatch)
        let array_clientid_nosendmail = []
        if (list_clientid_nosendmail && list_clientid_nosendmail.DT.length > 0) {
          array_clientid_nosendmail = list_clientid_nosendmail.DT.map(a => a.CLIENTID)
        }
        array_clientid_ordermatch = array_clientid_ordermatch.filter(function (item) {
          return !array_clientid_nosendmail.includes(item)
        })
        sails.log.error("array_clientid_ordermatch sau filter: ", array_clientid_ordermatch)
        if (array_clientid_ordermatch.length == 0) {
          return exits.success("0");
        }
        // sails.log.error("array_clientid_nosendmail: ", array_clientid_nosendmail)
        for (let i = 0; i < array_clientid_ordermatch.length; i++) {
          let resultClientOrdermatch =
            await sails.helpers.tps.getListOrdermatchSendmail.with({
              CLIENTID: array_clientid_ordermatch[i],
            });
          // let { MAXPROFIT } = sails.config.custom
          // let { ACCOUNT_SEND_SMS, PASSWORD_SEND_SMS } = MAXPROFIT
          let v_clientid = array_clientid_ordermatch[i]
          let v_email = ''
          let formatdate = moment().format("YYYYMMDD")
          let tradedate = moment().format("DD/MM/YYYY")
          //sails.log.error("Trung log formatdate: ",formatdate)
          let fileid = v_clientid + "_" + formatdate + "_KQGD"
          var result = await sails.helpers.bpssoap.callBpsServer.with({
            funckey: "CREATE_REPORT_WITH_DATA",
            bindVar: {
              pv_fileid: fileid,
              pv_rptid: "KL0001",
              pv_extentionFile: "pdf",
              pv_user_create: "TPS_CREATE_FILE_ORDER_MATCH",
              data: JSON.stringify(resultClientOrdermatch.DT),
              folder_date: formatdate,
              Create_reportResult: '',
            }
          })
          if (result && result.ERR_CODE == "0") {
            count = count + 1
            let fullpath = sails.config.custom.FOLDER_FILE_ORDERMATCH + formatdate + "/" + fileid + ".pdf"
            strADD += tradedate + "|" + v_clientid + "|" + convertoNULL(v_email) + "|" + convertoNULL(fullpath) + "|#"

            if (count == 100) {
              let resultADD = await sails.helpers.bps.callBpsServer.with({
                funckey: functionName.TPS.PUTDATA,
                bindVar: {
                  OBJNAME: OBJNAME_TPS_ORDERMATCH_FILE,
                  ACTION: 'ADD',
                  FLDLIST: FLDLIST[OBJNAME_TPS_ORDERMATCH_FILE],
                  DATA: strADD,
                  TLID: 'TPS_CREATEFILE',
                },
                isRefcursor: false
              })
              if (resultADD.ERR_CODE == 0) {
                count = 0
                strADD = ''
              } else {
                return exits.success(resultADD.EM);
              }
            }
            else if (count < 100 && i == array_clientid_ordermatch.length) {
              let resultADD = await sails.helpers.bps.callBpsServer.with({
                funckey: functionName.TPS.PUTDATA,
                bindVar: {
                  OBJNAME: OBJNAME_TPS_ORDERMATCH_FILE,
                  ACTION: 'ADD',
                  FLDLIST: FLDLIST[OBJNAME_TPS_ORDERMATCH_FILE],
                  DATA: strADD,
                  TLID: 'TPS_CREATEFILE',
                },
                isRefcursor: false
              })
              if (resultADD.ERR_CODE == 0) {
                count = 0
                strADD = ''
              } else {
                return exits.success(resultADD.EM);
              }
            }
          }
          else {
            return exits.success(result.ERR_DESC);
          }
        }
        //sails.log.error("Trung log ==================strADD: ",strADD)
        if (strADD.length > 0) {
          let resultADD = await sails.helpers.bps.callBpsServer.with({
            funckey: functionName.TPS.PUTDATA,
            bindVar: {
              OBJNAME: OBJNAME_TPS_ORDERMATCH_FILE,
              ACTION: 'ADD',
              FLDLIST: FLDLIST[OBJNAME_TPS_ORDERMATCH_FILE],
              DATA: strADD,
              TLID: 'TPS_CREATEFILE',
            },
            isRefcursor: false
          })
          if (resultADD.ERR_CODE == 0) {
            return exits.success(resultADD);
          } else {
            return exits.success(resultADD.EM);
          }
        }
      }
    } catch (error) {
      sails.log.error(
        prefix + "run-cron-createfile-ordermatch.js Exception::::::",
        error
      );
      //let resultException = await sails.helpers.formatExceptionError(error)
      //return exits.success(resultException);
    }
    // All done.
  },
};
