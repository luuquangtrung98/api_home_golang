
var prefix = 'Helper TPS === '
var moment = require('moment')
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
const FLDLIST = {
  TPS_CW_REGISTER_BUY: 'AUTOID|TXDATE|TKCK|ISTPS|CUSTNAME|IDCODE|IDCODEDATE|IDCODEPLACE|CUSTTYPE|NATIONNAL|ADDRESS|EMAIL|PHONENUMBER|ACCOUNTPAYMENT|BANKACCTNAME|BANKACCT|BANKNAME|BANKBRANCH|CW_CODE|CW_PRICE_SELL|CW_QTTY_MIN|CW_QTTY_MAX|CW_QTTY_REGISTER|AMOUNT|STATUS|ISWITHDRAW|TRANSID_WITHDRAW|ERRCODE_WITHDRAW|',
}
function convertoNULL(value) {
  if (typeof value === 'object' && value !== null) {
    if (typeof value.value === 'object' && value.value !== '') return value.value
    else return 'null'
  } else return value ? value : 'null'
}
module.exports = {


  friendlyName: 'register-buy-cw',


  description: '',


  inputs: {
    CLIENTID: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    CW_CODE: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    QTTY_BUY: {
      type: 'number',
      required: true,
      //maxLength:2
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'register-buy-cw inputs::::::', inputs)
      const OBJNAME_TPS_CW_REGISTER_BUY = 'TPS_CW_REGISTER_BUY'
      let CUSTNAME = ''
      let IDCODE = ''
      let IDCODEPLACE = ''
      let IDCODEDATE = ''
      let NATIONNAL = ''
      let PHONENUMBER = ''
      let CUSTTYPE = ''
      let EMAIL = ''
      let ADDRESS = ''
      let CW_PRICE_SELL = 0
      let CW_QTTY_MIN = 0
      let CW_QTTY_MAX = 0
      let AMOUNT = 0
      let TXDATE = ''
      let CW_AUTOID = 0
      let { CLIENTID, CW_CODE, QTTY_BUY } = inputs
      let valAUTOID = 0


      let function_name = "getAccountSummary"

      let subX1 = CLIENTID + "X1"
      var result = await sails.helpers.ttl.getAccountSummary.with({
        v_clientID: CLIENTID,
        v_subAccountID: subX1
      });
      let BALANCE = 0
      if (result.errorCode == "OLS0000") {
        BALANCE = parseFloat(result.mainResult.accountSumary.drawableBal) * 1000
      }
      else {
        return exits.success(result.errorMessage);
      }


      let function_name_check_cw = functionName.TPS.CHECK_TPS_CW_CODE_ONLINE
      let TYPE = 'ADD'
      var result_check_cw = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name_check_cw,
        bindVar: {
          TYPE: TYPE,
          CW_CODE: CW_CODE,
          QTTY_BUY: QTTY_BUY,
          BALANCE: BALANCE,
        },
        isRefcursor: false
      })
      if (result_check_cw.ERR_CODE == "0") {

        //lấy thông tin client từ db2
        let function_getclientinfo = functionName.TPS.GET_CLIENT_INFO
        var result = await sails.helpers.bpsdb2.callBpsServer.with({
          funckey: function_getclientinfo,
          bindVar: {
            CLIENTID: CLIENTID,
          },
          isRefcursor: true
        })

        if (result.ERR_CODE == "0" && result.DT.length > 0) {
          CUSTNAME = result.DT[0].HOTEN ? result.DT[0].HOTEN.trim() : ''
          IDCODE = result.DT[0].IDNUMBER ? result.DT[0].IDNUMBER.trim() : ''
          IDCODEPLACE = result.DT[0].IDCODEPLACE ? result.DT[0].IDCODEPLACE.trim() : ''
          IDCODEDATE = result.DT[0].NGAYCAP ? moment(result.DT[0].NGAYCAP.trim(), "YYYY-MM-DD").format('DD/MM/YYYY') : ''
          NATIONNAL = result.DT[0].NATIONNAL
          PHONENUMBER = result.DT[0].PHONE
          CUSTTYPE = result.DT[0].CLIENTTYPE
          EMAIL = result.DT[0].EMAIL
          ADDRESS = result.DT[0].ADDRESS
        }

        // lấy thông tin cw
        let result_cw_info = await sails.helpers.bps.callBpsServer.with({
          funckey: functionName.TPS.PRC_GET_CW_INFO,
          bindVar: {
            CW_CODE: CW_CODE
          },
          isRefcursor: true
        })
        CW_PRICE_SELL = result_cw_info.DT[0].CW_PRICE_SELL
        CW_QTTY_MIN = result_cw_info.DT[0].CW_QTTY_MIN
        CW_QTTY_MAX = result_cw_info.DT[0].CW_QTTY_MAX
        AMOUNT = CW_PRICE_SELL * QTTY_BUY
        TXDATE = result_cw_info.DT[0].TXDATE
        valAUTOID = result_cw_info.DT[0].AUTOID
        CW_AUTOID = result_cw_info.DT[0].CW_AUTOID


        // cắt tiền mua để lấy mã giao dịch
        let v_Remark = 'Thanh toan mua chung quyen'
        let subX1 = CLIENTID + "X1"
        var result_withdraw_transfer = await sails.helpers.ttl.doWithdrawTransfer.with({
          v_subAccountID: subX1,
          v_clientID: CLIENTID,
          v_Amount: AMOUNT,
          v_Remark: v_Remark,
          v_Reference: CW_CODE,
        });
        if (result_withdraw_transfer.errorCode == "OLS0000") {
          let strADD = valAUTOID
            + "|" + convertoNULL(TXDATE)
            + "|" + convertoNULL("048" + CLIENTID)
            + "|" + convertoNULL("Y")
            + "|" + convertoNULL(CUSTNAME)
            + "|" + convertoNULL(IDCODE)
            + "|" + convertoNULL(IDCODEDATE)
            + "|" + convertoNULL(IDCODEPLACE)
            + "|" + convertoNULL(CUSTTYPE)
            + "|" + convertoNULL(NATIONNAL)
            + "|" + convertoNULL(ADDRESS)
            + "|" + convertoNULL(EMAIL)
            + "|" + convertoNULL(PHONENUMBER)
            + "|" + convertoNULL(subX1)
            + "|" + convertoNULL('')
            + "|" + convertoNULL('')
            + "|" + convertoNULL('')
            + "|" + convertoNULL('')
            + "|" + convertoNULL(CW_AUTOID)
            + "|" + convertoNULL(CW_PRICE_SELL)
            + "|" + convertoNULL(CW_QTTY_MIN)
            + "|" + convertoNULL(CW_QTTY_MAX)
            + "|" + convertoNULL(QTTY_BUY)
            + "|" + convertoNULL(AMOUNT)
            + "|A"
            + "|Y"
            + "|" + convertoNULL(result_withdraw_transfer.tranID)
            + "|" + convertoNULL(result_withdraw_transfer.errorMessage)
            + "|#"
          let resultADD = await sails.helpers.bps.callBpsServer.with({
            funckey: functionName.TPS.PUTDATA,
            bindVar: {
              OBJNAME: OBJNAME_TPS_CW_REGISTER_BUY,
              ACTION: 'ADD',
              FLDLIST: FLDLIST[OBJNAME_TPS_CW_REGISTER_BUY],
              DATA: strADD,
              TLID: 'ONLINE',
            },
            isRefcursor: false
          })
          if (resultADD.ERR_CODE == 0) {
            let resutlt_process = await sails.helpers.bps.callBpsServer.with({
              funckey: functionName.TPS.PRC_PROCESS_TPS_CW_REGISTER,
              bindVar: {
                TYPE: 'ADD',
                CW_AUTOID: CW_AUTOID,
                CW_REGISTER_AUTOID: valAUTOID,
                CW_QTTY_REGISTER: parseFloat(QTTY_BUY),
                CW_QTTY_REGISTER_OLD: parseFloat(QTTY_BUY),
                TLID: 'ONLINE',
              },
              isRefcursor: false
            })
            let result_build = {
              errorCode: resultADD.ERR_CODE,
              errorMessage: resultADD.EM,
              mvResult: {
                AUTOID: valAUTOID
              }
            }
            return exits.success(result_build);
          } else {
            return exits.success(resultADD.EM);
          }
        }
        else {
          return exits.success(result_withdraw_transfer);
        }
      }
      else {
        return exits.success(result_check_cw.ERR_DESC);
      }

      // var result = await sails.helpers.bps.callBpsServer.with({
      //   funckey: function_name,
      //   bindVar: {
      //     STARTDATE_BUY: STARTDATE_BUY ? STARTDATE_BUY : '%',
      //     ENDDATE_BUY: ENDDATE_BUY ? ENDDATE_BUY : '%',
      //     CW_CODE: CW_CODE ? CW_CODE : "%",
      //     CW_STATUS:CW_STATUS?CW_STATUS:"%",
      //     LIMIT: PAGESIZE ?PAGESIZE : 100,
      //     OFFSET: OFFSET ?OFFSET:0,
      //   },
      //   isRefcursor: true
      // })

      // sails.log.error('============================================register-buy-cw Exception::::::', result.errorCode)
      // return exits.success(result_check_cw);
    } catch (error) {
      sails.log.error(prefix + 'register-buy-cw Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
