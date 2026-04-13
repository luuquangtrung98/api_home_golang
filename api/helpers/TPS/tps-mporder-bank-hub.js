const request = require('request');
var prefix = 'Helper TPS === '
var moment = require('moment')
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
const FLDLIST = {
  MPORDER: 'AUTOID|ORDERID|MPCONTRACTID|TKCK|AGENT_INFO|BRCODE|POLICY_INFO|AMOUNT|TRADEDATE|ENDDATE|NUMBERDATE|INTERESTNET|INTERESTBONUS|INTERESTTOTAL|INTERESTMONEY|TAX|REPRESENTATIVES1|REPRESENTATIVES2|TRADEMETHOD|TRADESTATUS|NOTE|STATUS|ISWITHDRAW|TRANID_WITHDRAW_TRANSFER|HUBCODE|',
}
const FLDLIST_BANK = {
  MPORDER: 'AUTOID|ORDERID|MPCONTRACTID|TKCK|AGENT_INFO|BRCODE|POLICY_INFO|AMOUNT|TRADEDATE|ENDDATE|NUMBERDATE|INTERESTNET|INTERESTBONUS|INTERESTTOTAL|INTERESTMONEY|TAX|REPRESENTATIVES1|REPRESENTATIVES2|TRADEMETHOD|TRADESTATUS|NOTE|STATUS|ISWITHDRAW|TRANID_WITHDRAW_TRANSFER|IS_WITHDRAW_BANK|BANKACCOUNT|BANKID|TRANID_WITHDRAW_BANK|ERRMSG_WITHDRAW_BANK|STATUS_WITHDRAW_BANK|BANKACCNAME|BANKNAME|HUBCODE|',
}

const delay = ms => new Promise(res => setTimeout(res, ms));
const OBJNAME_MPORDER = 'MPORDER'
function convertoNULL(value) {
  if (typeof value === 'object' && value !== null) {
    if (typeof value.value === 'object' && value.value !== '') return value.value
    else return 'null'
  } else return value ? value : 'null'
}
module.exports = {


  friendlyName: 'tps-mporder-bank',


  description: '',


  inputs: {
    IS_WITHDRAW_BANK: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    ACTION: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    CLIENTID: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    SUBACCOUNTID: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    BANKACCOUNT: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    BANKACCNAME: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    BANKNAME: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    BANKID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    STARTDATE: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    ENDDATE: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    AMT: {
      type: 'number',
      required: true,
      //maxLength:2
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'tps-mporder-bank inputs::::::', inputs)
      let { IS_WITHDRAW_BANK, ACTION, CLIENTID, SUBACCOUNTID, BANKACCOUNT, BANKACCNAME, BANKNAME, BANKID, STARTDATE, ENDDATE, AMT } = inputs
      let { URL_API_DOWITHDRAW_BANK, REQUESTTIMEOUT_API_DOWITHDRAW_BANK, REQUEST_API_DOWITHDRAW_BANK } = sails.config.custom
      let resultAll = {}
      if (ACTION == "ADD") {
        let function_name = functionName.TPS.TPS_MPORDERBANK
        var result = await sails.helpers.bps.callBpsServer.with({
          funckey: function_name,
          bindVar: {
            ACTION: ACTION,
            CLIENTID: CLIENTID,
            SUBACCOUNTID: SUBACCOUNTID,
            BANKACCOUNT: BANKACCOUNT,
            BANKACCNAME: BANKACCNAME,
            BANKNAME: BANKNAME,
            BANKID: BANKID,
            STARTDATE: STARTDATE,
            ENDDATE: ENDDATE,
            AMT: AMT,
            USER: "ONLINE"
          },
          isRefcursor: true
        })
        //sails.log.error('============================================tps-mporder RESULT::::::', result)
        return exits.success(result);
      }
      else if (ACTION == "APPROVE") {
        let valORDERID = ''
        sails.log.error('============================================BEGIN lay thong tin chinh sach MP::::::', moment())
        let function_name = functionName.TPS.TPS_MPORDERBANK
        var result = await sails.helpers.bps.callBpsServer.with({
          funckey: function_name,
          bindVar: {
            ACTION: ACTION,
            CLIENTID: CLIENTID,
            SUBACCOUNTID: SUBACCOUNTID,
            BANKACCOUNT: BANKACCOUNT,
            BANKACCNAME: BANKACCNAME,
            BANKNAME: BANKNAME,
            BANKID: BANKID,
            STARTDATE: STARTDATE,
            ENDDATE: ENDDATE,
            AMT: AMT,
            USER: "ONLINE"
          },
          isRefcursor: true
        })
        sails.log.error('============================================END lay thong tin chinh sach MP::::::', moment())
        if (result && result.ERR_CODE == "0" && result.DT.length > 0) {
          let valAUTOID = result.DT[0].AUTOID_MPORDER
          let valMpcontractid = result.DT[0].MPCONTRACTID
          let valNumberday = result.DT[0].NUMBERDAY
          let valINTERESTTOTAL = result.DT[0].INTERESTTOTAL
          let valINTERESTBONUS = 0
          let valINTERESTMONEY = result.DT[0].AMT
          let valTAX = result.DT[0].TAX
          let valREPRESENTATIVES1 = ""
          let valREPRESENTATIVES2 = ""
          sails.log.error('============================================result.DT[0]', result.DT[0])
          if (result.DT[0].HUBCODE == "TPS") {
            valREPRESENTATIVES1 = "1"
            valREPRESENTATIVES2 = "2"
          }
          else {
            valREPRESENTATIVES1 = result.DT[0].AUTOID
            valREPRESENTATIVES2 = result.DT[0].AUTOID
          }
          let valTRADEMETHOD = "OL"
          let valTRADESTATUS = "DH"
          let valAUTOID_POLICY = result.DT[0].AUTOID_POLICY
          let valAUTOID_AGENT = result.DT[0].AUTOID_AGENT
          let valBRCODE = result.DT[0].BRCODE
          let valNOTES = ""
          let valAUTOIDLOG = result.DT[0].LOG_ORDER_WITH_TTL
          let hubcode = result.DT[0].HUBCODE
          //ISWITHDRAW|TRANID_WITHDRAW_TRANSFER|
          valORDERID = result.DT[0].COUNT_MPORDER + "/" + valMpcontractid.substr(0, valMpcontractid.length - 5)
          // cắt tiền mua
          let v_Remark = 'Thuc hien de nghi quan ly so ' + valORDERID + ' ngay ' + STARTDATE
          // sails.log.error('=============================Delay 15s');
          // await delay(15000)
          if (IS_WITHDRAW_BANK == "N") {
            var result_withdraw_transfer = await sails.helpers.ttl.doWithdrawTransfer.with({
              v_subAccountID: SUBACCOUNTID,
              v_clientID: CLIENTID,
              v_Amount: AMT,
              v_Remark: v_Remark,
              v_Reference: valAUTOID,
            });
            sails.log.error('============================================END doWithdrawTransfer::::::', moment())
            if (result_withdraw_transfer.errorCode == "OLS0000") {
              let valISWITHDRAW = "Y"
              let valTRANID_WITHDRAW_TRANSFER = result_withdraw_transfer.tranID
              let strADD = valAUTOID + "|" + valORDERID + "|" + convertoNULL(valMpcontractid) + "|" + convertoNULL('048' + CLIENTID)
                + "|" + convertoNULL(valAUTOID_AGENT) + "|" + convertoNULL(valBRCODE) + "|" + convertoNULL(valAUTOID_POLICY) + "|" + AMT
                + "|" + convertoNULL(STARTDATE) + "|" + convertoNULL(ENDDATE) + "|" + valNumberday + "|" + valINTERESTTOTAL + "|" + valINTERESTBONUS
                + "|" + valINTERESTTOTAL + "|" + valINTERESTMONEY + "|" + valTAX + "|" + convertoNULL(valREPRESENTATIVES1)
                + "|" + convertoNULL(valREPRESENTATIVES2) + "|" + convertoNULL(valTRADEMETHOD)
                + "|" + convertoNULL(valTRADESTATUS) + "|" + convertoNULL(valNOTES) + "|" + "A" + "|" + convertoNULL(valISWITHDRAW)
                + "|" + convertoNULL(valTRANID_WITHDRAW_TRANSFER) + "|" + hubcode
              strADD = strADD + "|#"
              sails.log.error('============================================BEGIN PUTDATA ::::::', moment())
              let resultADD = await sails.helpers.bps.callBpsServer.with({
                funckey: functionName.TPS.PUTDATA,
                bindVar: {
                  OBJNAME: OBJNAME_MPORDER,
                  ACTION: 'ADD',
                  FLDLIST: FLDLIST[OBJNAME_MPORDER],
                  DATA: strADD,
                  TLID: 'ONLINE',
                },
                isRefcursor: false
              })
              sails.log.error('============================================END PUTDATA ::::::', moment())
              if (resultADD.ERR_CODE == 0) {
                resultAll.ERR_CODE = "OLS0000"
                resultAll.ERR_DESC = "SUCCESS"
                resultAll.returnCode = "OLS0000"
                resultAll.TOTAL = 0
                resultAll.mvResult = resultADD.EM
                resultAll.DT = [
                  {
                    ORDERID: valORDERID
                  }
                ]
                return exits.success(resultAll);
              } else {
                return exits.success(resultADD.EM);
              }
            }
            else {
              resultAll.ERR_CODE = result_withdraw_transfer.errorCode
              resultAll.ERR_DESC = result_withdraw_transfer.errorMessage
              resultAll.returnCode = result_withdraw_transfer.errorCode
              resultAll.TOTAL = 0
              resultAll.mvResult = result_withdraw_transfer.errorMessage
              // resultAll.DT["ORDERID"] = ""
              sails.log.error('============================================tps-mporder Exception::::::', resultAll)
              const result_autonomous = await sails.helpers.bps.callBpsServer.with({
                funckey: "AUTONOMOUS_TRANLIMIT_MAXPROFIT",
                bindVar: {
                  TXTYPE: "D",
                  AMT: AMT,
                },
                isRefcursor: false
              })
              return exits.success(resultAll);
            }
          }
          else {
            // await request({
            //   url: URL_API_DOWITHDRAW_BANK,
            //   method: 'POST',
            //   gzip: true,
            //   timeout: REQUESTTIMEOUT_API_DOWITHDRAW_BANK,
            //   json: body,
            //   forever: REQUEST_API_DOWITHDRAW_BANK,
            // }, async function (err, res) {
            //   if (err) {
            //     sails.log.error(prefix + 'call-API-DOWITHDRAW-BANK err:::::::', URL_API_DOWITHDRAW_BANK, err);
            //     let resultException = await sails.helpers.formatExceptionError(err)
            //     return exits.success(resultException);
            //   }
            //   // sails.log.error('========================call-create-econtract res.body.code==================== ::::::', res.body.code)
            //   //sails.log.error('========================call-API-DOWITHDRAW-BANK==================== ::::::', res.body)
            //   let result_withdraw_transfer = res.body;
            //   sails.log.error('============================================end doWithdrawBank ::::::', moment())
            //   //sails.log.error('============================================result_withdraw_transfer::::::', result_withdraw_transfer)

            // });
            let body = {
              v_subAccountID: SUBACCOUNTID,
              v_clientID: CLIENTID,
              v_clientName: BANKACCNAME,
              v_Amount: AMT,
              v_Remark: v_Remark,
              v_Reference: valAUTOID,
              v_mvDestBankAccountID: BANKACCOUNT,
              v_inputBankName: BANKNAME,
              v_mvDestClientID: CLIENTID,
              v_mvDestAccountName: BANKACCNAME,
              v_mvDestSubAccountID: SUBACCOUNTID,
              v_mvDestBankID: BANKID,
              v_mvDestTradingAccSeq: '1',
            }
            sails.log.error('============================================BEGIN doWithdrawBank ::::::', moment())
            var result_withdraw_transfer = await sails.helpers.ttl.doWithdrawFromBank.with({
              v_subAccountID: SUBACCOUNTID,
              v_clientID: CLIENTID,
              v_clientName: BANKACCNAME,
              v_Amount: AMT,
              v_Remark: v_Remark,
              v_Reference: valAUTOID,
              v_mvDestBankAccountID: BANKACCOUNT,
              v_inputBankName: BANKNAME,
              v_mvDestClientID: CLIENTID,
              v_mvDestAccountName: BANKACCNAME,
              v_mvDestSubAccountID: SUBACCOUNTID,
              v_mvDestBankID: BANKID,
              v_mvDestTradingAccSeq: '1',
            });
            sails.log.error('============================================END result_withdraw_transfer::::::', result_withdraw_transfer)
            if (result_withdraw_transfer.code == "0") {
              let valISWITHDRAW = "Y"
              let valTRANID_WITHDRAW_TRANSFER = result_withdraw_transfer.dataDebit.tranID
              let valTRANID_WITHDRAW_BANK = result_withdraw_transfer.dataCredit.tranID
              let strADD = valAUTOID + "|" + valORDERID + "|" + convertoNULL(valMpcontractid) + "|" + convertoNULL('048' + CLIENTID)
                + "|" + convertoNULL(valAUTOID_AGENT) + "|" + convertoNULL(valBRCODE) + "|" + convertoNULL(valAUTOID_POLICY) + "|" + AMT
                + "|" + convertoNULL(STARTDATE) + "|" + convertoNULL(ENDDATE) + "|" + valNumberday + "|" + valINTERESTTOTAL + "|" + valINTERESTBONUS
                + "|" + valINTERESTTOTAL + "|" + valINTERESTMONEY + "|" + valTAX + "|" + convertoNULL(valREPRESENTATIVES1)
                + "|" + convertoNULL(valREPRESENTATIVES2) + "|" + convertoNULL(valTRADEMETHOD)
                + "|" + convertoNULL(valTRADESTATUS) + "|" + convertoNULL(valNOTES) + "|" + "A" + "|" + convertoNULL(valISWITHDRAW)
                + "|" + convertoNULL(valTRANID_WITHDRAW_TRANSFER)
                + "|" + "Y" + "|" + BANKACCOUNT + "|" + BANKID + "|" + valTRANID_WITHDRAW_BANK + "|" + "SUCCESS" + "|" + "0" + "|" + BANKACCNAME + "|" + BANKNAME + "|" + hubcode

              strADD = strADD + "|#"
              sails.log.error('============================================BEGIN PUTDATA ::::::', moment())
              let resultADD = await sails.helpers.bps.callBpsServer.with({
                funckey: functionName.TPS.PUTDATA,
                bindVar: {
                  OBJNAME: OBJNAME_MPORDER,
                  ACTION: 'ADD',
                  FLDLIST: FLDLIST_BANK[OBJNAME_MPORDER],
                  DATA: strADD,
                  TLID: 'ONLINE',
                },
                isRefcursor: false
              })
              sails.log.error('============================================END PUTDATA ::::::', moment())
              if (resultADD.ERR_CODE == 0) {
                resultAll.ERR_CODE = "OLS0000"
                resultAll.ERR_DESC = "SUCCESS"
                resultAll.returnCode = "OLS0000"
                resultAll.TOTAL = 0
                resultAll.mvResult = resultADD.EM
                resultAll.DT = [
                  {
                    ORDERID: valORDERID
                  }
                ]
                return exits.success(resultAll);
              } else {
                return exits.success(resultADD.EM);
              }
            }
            else if (result_withdraw_transfer.code == "2") {
              sails.log.error('============================================ result_withdraw_transfer ::::::', result_withdraw_transfer)
              resultAll.ERR_CODE = result_withdraw_transfer.dataDebit ? result_withdraw_transfer.dataDebit.errorCode : result_withdraw_transfer.dataCredit.errorCode
              resultAll.ERR_DESC = result_withdraw_transfer.dataDebit ? result_withdraw_transfer.dataDebit.errorMessage : result_withdraw_transfer.dataCredit.errorMessage
              resultAll.returnCode = result_withdraw_transfer.dataDebit ? result_withdraw_transfer.dataDebit.errorCode : result_withdraw_transfer.dataCredit.errorCode
              resultAll.TOTAL = 0
              resultAll.mvResult = result_withdraw_transfer.dataDebit ? result_withdraw_transfer.dataDebit.errorMessage : result_withdraw_transfer.dataCredit.errorMessage
              // resultAll.DT["ORDERID"] = ""
              sails.log.error('============================================tps-mporder-bank Exception::::::', resultAll)
              const result_autonomous = await sails.helpers.bps.callBpsServer.with({
                funckey: "AUTONOMOUS_TRANLIMIT_MAXPROFIT",
                bindVar: {
                  TXTYPE: "D",
                  AMT: AMT,
                },
                isRefcursor: false
              })
              return exits.success(resultAll);
            }
            else {
              //sails.log.error('============================================ result_withdraw_transfer.dataDebit.errorCode ::::::', result_withdraw_transfer.dataDebit.errorCode)
              if (result_withdraw_transfer.dataCredit && result_withdraw_transfer.dataCredit.errorCode == 'CORE10369') {
                resultAll.ERR_CODE = result_withdraw_transfer.dataCredit ? result_withdraw_transfer.dataCredit.errorCode : result_withdraw_transfer.dataDebit.errorCode
                resultAll.ERR_DESC = "Vượt hạn mức ngân hàng"
                resultAll.returnCode = result_withdraw_transfer.dataCredit ? result_withdraw_transfer.dataCredit.errorCode : result_withdraw_transfer.dataDebit.errorCode
                resultAll.TOTAL = 0
                resultAll.mvResult = "Vượt hạn mức ngân hàng"
              } else {
                resultAll.ERR_CODE = result_withdraw_transfer.dataCredit ? result_withdraw_transfer.dataCredit.errorCode : result_withdraw_transfer.dataDebit.errorCode
                resultAll.ERR_DESC = result_withdraw_transfer.dataCredit ? result_withdraw_transfer.dataCredit.errorMessage : result_withdraw_transfer.dataDebit.errorMessage
                resultAll.returnCode = result_withdraw_transfer.dataCredit ? result_withdraw_transfer.dataCredit.errorCode : result_withdraw_transfer.dataDebit.errorCode
                resultAll.TOTAL = 0
                resultAll.mvResult = result_withdraw_transfer.dataCredit ? result_withdraw_transfer.dataCredit.errorMessage : result_withdraw_transfer.dataDebit.errorMessage
              }

              // resultAll.DT["ORDERID"] = ""
              sails.log.error('============================================tps-mporder-bank Exception::::::', resultAll)
              const result_autonomous = await sails.helpers.bps.callBpsServer.with({
                funckey: "AUTONOMOUS_TRANLIMIT_MAXPROFIT",
                bindVar: {
                  TXTYPE: "D",
                  AMT: AMT,
                },
                isRefcursor: false
              })
              return exits.success(resultAll);
            }
          }

        }
        else {
          resultAll.ERR_CODE = result.ERR_CODE
          resultAll.ERR_DESC = result.ERR_DESC
          resultAll.returnCode = result.ERR_CODE
          resultAll.TOTAL = 0
          resultAll.mvResult = result.ERR_DESC
          resultAll.DT = []
          sails.log.error('============================================tps-mporder-bank Error::::::', result)
          // await delay(15000)
          if (result.ERR_CODE != '-990056' && result.ERR_CODE != '-990010' 
              && result.ERR_CODE != '-990011' && result.ERR_CODE != '-990012' && result.ERR_CODE != '-990009'
              ) {
            const result_autonomous = await sails.helpers.bps.callBpsServer.with({
              funckey: "AUTONOMOUS_TRANLIMIT_MAXPROFIT",
              bindVar: {
                TXTYPE: "D",
                AMT: AMT,
              },
              isRefcursor: false
            })
          }
          return exits.success(resultAll);
        }
      }

    } catch (error) {
      sails.log.error(prefix + 'tps-mporder-bank Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
