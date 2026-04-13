const request = require('request');
var prefix = 'Helper TPS === '
var moment = require('moment')
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
const fs = require('fs');

function convertBase64(file) {
  const bitmap = fs.readFileSync(file);
  return bitmap.toString('base64');
};
module.exports = {


  friendlyName: 'call-request-econtract',


  description: '',


  inputs: {
    OBJNAME: {
      type: 'string',
      required: true
    },
    ACTION: {
      type: 'string',
      required: true
    },
    retryCount: {
      type: 'number',
      defaultsTo: 0
    }
  },


  exits: {

  },


  fn: async function (inputs, exits) {

    try {
      let { url_api, body, retryCount, OBJNAME, ACTION } = inputs
      let { URL_API_ECONTRACT, SESSION_API_ECONTRACT, RETRY_TIMES_TTL, REQUESTTIMEOUT_API_ECONTRACT, REQUEST_API_ECONTRACT } = sails.config.custom
      let { URL_VIEW_FILE_REPORT, URL_API_MAIL_MP } = sails.config.custom
      let { folderResultPDF_MPORDER } = sails.config.custom.REPORT_FROM_WORD;
      let resultAll = {}
      let { token } = SESSION_API_ECONTRACT
      let resultRetryCallAPI
      let retryTimes = RETRY_TIMES_TTL - retryCount //số lần thực hiện loop còn lại
      let indexLoop = retryCount + 1 //vị trí index của loop hiện tại
      //add session info to body
      //sails.log.info(prefix + 'Call request econtract::::::url:', url_api, ',body:', body, ',retryCount:', retryCount)
      //body.token = token
      if (OBJNAME == "MP") {
        if (ACTION == "ADD") {
          let resultMPORDERREQUESTECONTRACT = await sails.helpers.tps.getRequestEcontract()
          sails.log.warn(prefix + 'Run cronjob request econtract - getRequestEcontract result:::::', resultMPORDERREQUESTECONTRACT)
          if (resultMPORDERREQUESTECONTRACT && resultMPORDERREQUESTECONTRACT.ERR_CODE == 0 && resultMPORDERREQUESTECONTRACT.DT.length > 0) {
            let strFLDUPDATE = ''
            let strUPDATE = ''
            let fldkey = 'AUTOID'
            let fldkeyvalue = ''

            let strFLDUPDATE_MPCONTRACT = ''
            let strUPDATE_MPCONTRACT = ''
            let fldkey_MPCONTRACT = 'AUTOID'
            let fldkeyvalue_MPCONTRACT = ''
            for (let index = 0; index < resultMPORDERREQUESTECONTRACT.DT.length; index++) {
              const element = resultMPORDERREQUESTECONTRACT.DT[index]
              let body = {}
              if (element["OBJNAME"] !== "MPORDER") {
                body = {
                  bizCode: "MP",
                  bizType: "B",
                  clientId: element["CLIENTID"],
                  mpId: element["REFAUTOID"],
                  token: token
                }
              }
              else {
                body = {
                  bizCode: element["OBJNAME"],
                  bizType: "B",
                  clientId: element["CLIENTID"],
                  mpId: element["REFAUTOID"],
                  token: token
                }
              }
              sails.log.info(prefix + 'Call request econtract::::::url:', URL_API_ECONTRACT, ',body:', body, ',retryCount:', retryCount)
              // let resultBody = await request({
              //   url: URL_API_ECONTRACT,
              //   method: 'POST',
              //   gzip: true,
              //   timeout: REQUESTTIMEOUT_API_ECONTRACT,
              //   json: body,
              //   forever: REQUEST_API_ECONTRACT

              // });

              if (element["OBJNAME"] === "MPORDER") { // XỬ LÝ CHO TẠO GIAO DỊCH MPORDER
                //TRUNG.LUU 24/04/2023  Giao dịch không dùng ectract nữa, tốn tiền.
                let filename = element["TRADEDATE"] + "_" + element["CLIENTID"] + "_" + element["REFAUTOID"]
                let paramreport = "{\"P_AUTOID\":\"" + element["REFAUTOID"] + "\"}"
                //"{\"P_AUTOID\":\"C110036\"}"
                let body_report = {
                  API_NAME: "CREATE_REPORT",
                  LIST_PARAM: {
                    pv_DBName: "ORACLE",
                    pv_REORTTYPE: "DVTC",
                    pv_extentionFile: "PDF",
                    pv_fileid: filename,
                    pv_paramreport: paramreport,
                    pv_rptid: "MP0005_MBM",
                    pv_storename: "MP0005_MBM",
                    pv_user_create: "MPORDER_VIEW"
                  },
                  isSOAP: false,
                  isMultiCursor: false,
                  TLID: "MPORDER_VIEW",
                  PATH_DATE: element["TRADEDATE"]
                }


                let resultBody = await sails.helpers.tps.callCreateReportMporder(body_report)
                //sails.log.error('Trung log : resultBody: ', resultBody)
                if (resultBody.code == "0") {
                  strFLDUPDATE = 'STATUS|#'
                  strUPDATE = 'A|#'
                  fldkeyvalue = element["AUTOID"] + '|'
                }
                else {
                  strFLDUPDATE = 'STATUS|#'
                  strUPDATE = 'ERR|#'
                  fldkeyvalue = element["AUTOID"] + '|'
                }

                let resultADD = await sails.helpers.bps.callBpsServer.with({
                  funckey: functionName.TPS.EDITDATA,
                  bindVar: {
                    OBJNAME: "TPS_MPORDER_ECONTRACT",
                    ACTION: 'UPDATE',
                    FLDLIST: strFLDUPDATE,
                    DATA: strUPDATE,
                    FLDKEY: fldkey,
                    KEYVALUE: fldkeyvalue,
                    TLID: 'ONLINE',
                  },
                  isRefcursor: false
                })

                //send mail
                let emailto = element["EMAIL"]
                let templatemail = element["TEMPLATE_ID"]
                let amt = element["AMOUNT"]
                if (emailto.length > 0) {
                  sails.log.info('Email to ::::', emailto);
                  let file_path = folderResultPDF_MPORDER + element["FILENAME"]
                  try {
                    const file_mporder = convertBase64(file_path)
                    let body = {
                      EMAIL_TO: emailto,
                      TEMPLATE_ID: templatemail,
                      REPLACEMENTS: {
                        AMOUNT: amt
                      },
                      ATTACHMENTS: {
                        filename: "Đề nghị giao dịch MP.pdf",
                        content: file_mporder,
                        encoding: "base64"
                      }
                    }
                    const resultBodySENDMAIL = await sails.helpers.tps.callPostRequestApiNoAuth.with({
                      url: URL_API_MAIL_MP,
                      token: '',
                      data: body,
                    })
                  } catch (error) {
                    sails.log.error('convertBase64 error ::::', error);
                    let resultException = await sails.helpers.formatExceptionError(error)
                    //return exits.success(resultException);
                  }

                }

                //return exits.success(resultADD);
              }
              else if (element["OBJNAME"] == "MPCONTRACT") {// XỬ LÝ CHO TẠO GIAO HỢP ĐỒNG KHUNG
                //10/05/2023
                //Đổi luồng, HĐ Khung sẽ ném file pdf lên ký luôn
                let filename = element["TRADEDATE"] + "_" + element["CLIENTID"] + "_" + element["REFAUTOID"]
                let paramreport = "{\"P_AUTOID\":\"" + element["REFAUTOID"] + "\"}"
                //"{\"P_AUTOID\":\"C110036\"}"
                let body_report = {
                  API_NAME: "CREATE_REPORT",
                  LIST_PARAM: {
                    pv_DBName: "ORACLE",
                    pv_REORTTYPE: "DVTC",
                    pv_extentionFile: "PDF",
                    pv_fileid: filename,
                    pv_paramreport: paramreport,
                    pv_rptid: "MP0001_MB_ADD",
                    pv_storename: "MP0001_MB_ADD",
                    pv_user_create: "MPCONTRACT_ADD"
                  },
                  isSOAP: false,
                  isMultiCursor: false,
                  TLID: "MPCONTRACT_ADD"
                }


                let resultBody = await sails.helpers.tps.callCreateReport(body_report)
                //sails.log.error('Trung log : resultBody: ', resultBody)
                if (resultBody.code == "0") {
                  strFLDUPDATE = 'STATUS|FILENAME|#'
                  strFLDUPDATE_MPCONTRACT = 'MPSTATUSCONTRACT|#'
                  strUPDATE = "P1|MPCONTRACT_ADD/" + filename + ".pdf" + '|#'
                  strUPDATE_MPCONTRACT = "DD" + "|#"
                  fldkeyvalue = element["AUTOID"] + '|'
                  fldkeyvalue_MPCONTRACT = element["REFAUTOID"] + '|'
                }
                else {
                  strFLDUPDATE = 'STATUS|#'
                  strUPDATE = 'ERR|#'
                  fldkeyvalue = element["AUTOID"] + '|'
                  strFLDUPDATE_MPCONTRACT = "ERR"
                }

                let resultUPDATE = await sails.helpers.bps.callBpsServer.with({
                  funckey: functionName.TPS.EDITDATA,
                  bindVar: {
                    OBJNAME: "TPS_MPORDER_ECONTRACT",
                    ACTION: 'UPDATE',
                    FLDLIST: strFLDUPDATE,
                    DATA: strUPDATE,
                    FLDKEY: fldkey,
                    KEYVALUE: fldkeyvalue,
                    TLID: 'ONLINE',
                  },
                  isRefcursor: false
                })
                if (strFLDUPDATE_MPCONTRACT !== "ERR") {
                  let resultUPDATE_MP = await sails.helpers.bps.callBpsServer.with({
                    funckey: functionName.TPS.EDITDATA,
                    bindVar: {
                      OBJNAME: "MPCONTRACT",
                      ACTION: 'UPDATE',
                      FLDLIST: strFLDUPDATE_MPCONTRACT,
                      DATA: strUPDATE_MPCONTRACT,
                      FLDKEY: fldkey_MPCONTRACT,
                      KEYVALUE: fldkeyvalue_MPCONTRACT,
                      TLID: 'ONLINE',
                    },
                    isRefcursor: false
                  })
                }
                return exits.success(resultUPDATE);


                //create econtract
                // let resultBody = await sails.helpers.tps.callCreateEcontract(body)
                // //
                // sails.log.error('========================call-create-econtract resultBody==================== ::::::', resultBody)
                // if (resultBody.code == "0") {
                //   strFLDUPDATE = 'STATUS|#'
                //   strUPDATE = 'A|#'
                //   fldkeyvalue = element["AUTOID"] + '|'
                // }
                // else {
                //   strFLDUPDATE = 'STATUS|#'
                //   strUPDATE = 'ERR|#'
                //   fldkeyvalue = element["AUTOID"] + '|'
                // }
                // let resultUPDATE = await sails.helpers.bps.callBpsServer.with({
                //   funckey: functionName.TPS.EDITDATA,
                //   bindVar: {
                //     OBJNAME: "TPS_MPORDER_ECONTRACT",
                //     ACTION: 'UPDATE',
                //     FLDLIST: strFLDUPDATE,
                //     DATA: strUPDATE,
                //     FLDKEY: fldkey,
                //     KEYVALUE: fldkeyvalue,
                //     TLID: 'ONLINE',
                //   },
                //   isRefcursor: false
                // })
                // return exits.success(resultUPDATE);
              }
            }

          }
          return exits.success({

          });
        }
      }



    } catch (error) {
      sails.log.error(prefix + 'Call request api econtract ::::', error);
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
  }


};

