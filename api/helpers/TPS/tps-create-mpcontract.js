const request = require('request');
var prefix = 'Helper TPS === '
var moment = require('moment')
var path = require('path');
const { log } = require('console');
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
const FLDLIST = {
  MPCONTRACT: 'AUTOID|AUTOID_AGENT|TKCK|CUSTNAME|CUSTTYPE|IDCODE|IDCODEDATE|IDCODEPLACE|STARTDATE|ENDDATE|MPSTATUSCONTRACT|REPRESENTATIVES1|REPRESENTATIVES2|STATUS|CONTRACTID|ISTPS|NAME|TITLE|BRCODE|PHONENUMBER|MP_DATE_RECEIVE_CONTRACT|',
}

const OBJNAME_MPCONTRACT = 'MPCONTRACT'
function convertoNULL(value) {
  if (typeof value === 'object' && value !== null) {
    if (typeof value.value === 'object' && value.value !== '') return value.value
    else return 'null'
  } else return value ? value : 'null'
}
module.exports = {


  friendlyName: 'tps-create-mpcontract',


  description: '',


  inputs: {
    ACTION: {
      type: 'string',
      required: false,
      defaultsTo: "VIEW"
      //maxLength:2
    },
    CLIENTID: {
      type: 'string',
      required: true,
      //maxLength:2
    },

    STARTDATE: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    ENDDATE: {
      type: 'string',
      required: false,
      //maxLength:2
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'tps-create-mpcontract inputs::::::', inputs)
      let { ACTION, CLIENTID, STARTDATE, ENDDATE } = inputs
      let { URL_VIEW_FILE_REPORT } = sails.config.custom
      let resultAll = {}


      //25/09/2023 CHẶN MỘT SỐ CASE TRÊN MP PLUS
      let function_GET_CUSTTYPE = functionName.TPS.GET_CUSTTYPE
      var result_GET_CUSTTYPE = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: function_GET_CUSTTYPE,
        bindVar: {
          CLIENTID: CLIENTID,
          USER: "ONLINE"
        },
        isRefcursor: true,
        DATABASE: 'BO',
      })
      /*
      1 Cá nhân trong nước
      2 Cá nhân nước ngoài
      3 Tổ chức trong nước
      4 Tổ chức nước ngoài
      5 Tổ chức phát hành
      6 Nhà nước
      H Tự doanh
      */
      if (result_GET_CUSTTYPE.DT.length > 0) {
        if (result_GET_CUSTTYPE.DT[0].REGISTRATIONTYPE == "2" || result_GET_CUSTTYPE.DT[0].REGISTRATIONTYPE == "4" || result_GET_CUSTTYPE.DT[0].REGISTRATIONTYPE == "3") {
          resultAll.ERR_CODE = ""
          resultAll.ERR_DESC = ""
          resultAll.returnCode = ""
          resultAll.TOTAL = 0
          resultAll.mvResult = {}
          resultAll.mvOrderBeanList = [
            {

            }
          ]
        }//25/09/2023 CHẶN MỘT SỐ CASE TRÊN MP PLUS
        else {

          var checkmpcontract = await sails.helpers.tps.tpsCheckCreateMpcontract.with({
            CLIENTID: CLIENTID,
          });
          if (checkmpcontract.ERR_CODE == "-990008") {// chưa có HĐK => vô case tạo
            let data = {
              TKCK: '048C',
              AUTOID: '',
              AGENT_INFO: '',
              CUSTNAME: '',
              CUSTTYPE: '',
              IDCODE: '',
              IDCODEDATE: '',
              IDCODEPLACE: '',
              STARTDATE: moment().format("DD/MM/YYYY"),
              ENDDATE: '31/12/9999',
              MPSTATUSCONTRACT: '',
              REPRESENTATIVES1: '',
              REPRESENTATIVES2: '',
              MST: '',
              NAME: '',
              TITLE: '',
              DATE: '',
              AUTHLETTER: '',
              BANKINFO: '',
              BANKACCOUNT: '',
              BANKNAME: '',
              AGENT_BR: '',
              ISTPS: 'N',
              MPCONTRACTID: '',
              MPSTATUSCONTRACTVAL: '',
              BRCODE: 'TPS',
              PHONENUMBER: '',
              MP_DATE_RECEIVE_CONTRACT: '',
            }
            if (ACTION == "ADD") {
              let function_GET_CLIENTINFO_MPCONTRACT = functionName.TPS.GET_CLIENTINFO_MPCONTRACT
              var result_GET_CLIENTINFO_MPCONTRACT = await sails.helpers.bpsdb2.callBpsServer.with({
                funckey: function_GET_CLIENTINFO_MPCONTRACT,
                bindVar: {
                  CLIENTID: CLIENTID,
                  USER: "ONLINE"
                },
                isRefcursor: true,
                DATABASE: 'BO',
              })

              var result_AGENT_BRCODE_MPCONTRACT = await sails.helpers.bps.callBpsServer.with({
                funckey: "PKS_API.PRC_GET_AGENT_BRCODE_MPCONTRACT",
                bindVar: {
                  CLIENTID: CLIENTID,
                },
                isRefcursor: true,
              })

              if (result_GET_CLIENTINFO_MPCONTRACT.ERR_CODE == 0 && result_GET_CLIENTINFO_MPCONTRACT.DT.length > 0) {
                data.TKCK = '048' + CLIENTID
                data.CUSTNAME = result_GET_CLIENTINFO_MPCONTRACT.DT[0].FULLNAME ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].FULLNAME.trim() : ''
                data.IDCODE = result_GET_CLIENTINFO_MPCONTRACT.DT[0].IDCODE ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].IDCODE.trim() : ''
                data.IDCODEPLACE = result_GET_CLIENTINFO_MPCONTRACT.DT[0].IDCODEPLACE ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].IDCODEPLACE.trim() : ''
                data.CUSTTYPE = result_GET_CLIENTINFO_MPCONTRACT.DT[0].CLIENTTYPE ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].CLIENTTYPE.trim() : ''
                data.MST = result_GET_CLIENTINFO_MPCONTRACT.DT[0].TAXNO ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].TAXNO.trim() : ''
                data.IDCODEDATE = result_GET_CLIENTINFO_MPCONTRACT.DT[0].IDCODEDATE ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].IDCODEDATE : ''
                data.PHONENUMBER = result_GET_CLIENTINFO_MPCONTRACT.DT[0].PHONE ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].PHONE.trim() : ''

                data.NAME = result_GET_CLIENTINFO_MPCONTRACT.DT[0].TENNGDAIDIEN ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].TENNGDAIDIEN.trim() : ''
                data.TITLE = result_GET_CLIENTINFO_MPCONTRACT.DT[0].CHUCVU ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].CHUCVU.trim() : ''
                //lấy autoid table mpcontract
                var result_AUTOID = await sails.helpers.bps.callBpsServer.with({
                  funckey: functionName.TPS.GETAUTOID,
                  bindVar: {
                    OBJNAME: OBJNAME_MPCONTRACT,
                  },
                  isRefcursor: true,
                })

                let valAUTOID = result_AUTOID.DT[0].ID

                //lấy agent và brcode trước đó
                let agent_mpcontractid = ''
                let brcode_inMPCONTRACTID = ''
                agent_mpcontractid = result_AGENT_BRCODE_MPCONTRACT.DT[0].AGENT_BEFORE
                brcode_inMPCONTRACTID = result_AGENT_BRCODE_MPCONTRACT.DT[0].BRCODE_BEFORE

                //lấy stt cho mpcontractid
                var result_MPCONTRACTID = await sails.helpers.bps.callBpsServer.with({
                  funckey: functionName.TPS.GETAUTOID,
                  bindVar: {
                    OBJNAME: "MPCONTRACTID",
                  },
                  isRefcursor: true,
                })
                let valSEQMPCONTRACTID = result_MPCONTRACTID.DT[0].ID
                let valMPCONTRACTID = valSEQMPCONTRACTID + "/" + CLIENTID.toUpperCase() + "/TPS-" + brcode_inMPCONTRACTID + "/QLTG"
                let strADD = valAUTOID + "|" + agent_mpcontractid + "|" + convertoNULL(data.TKCK) + "|" + convertoNULL(data.CUSTNAME) + "|" + convertoNULL(data.CUSTTYPE) + "|"
                  + convertoNULL(data.IDCODE) + "|" + convertoNULL(data.IDCODEDATE) + "|" + convertoNULL(data.IDCODEPLACE) + "|" + convertoNULL(data.STARTDATE) + "|"
                  + convertoNULL("31/12/9999") + "|" + convertoNULL("DD") + "|" + "1" + "|" + "2" + "|" + "A" + "|" + valMPCONTRACTID + "|" + convertoNULL(data.ISTPS) + "|"
                  + convertoNULL(data.NAME) + "|" + convertoNULL(data.TITLE) + "|" + convertoNULL(brcode_inMPCONTRACTID) + "|" + convertoNULL(data.PHONENUMBER) + "|"
                  + convertoNULL(data.STARTDATE)
                strADD = strADD + "|#"
                sails.log.error('============================================BEGIN PUTDATA ::::::', moment())
                let resultADD = await sails.helpers.bps.callBpsServer.with({
                  funckey: functionName.TPS.PUTDATA,
                  bindVar: {
                    OBJNAME: OBJNAME_MPCONTRACT,
                    ACTION: 'ADD',
                    FLDLIST: FLDLIST[OBJNAME_MPCONTRACT],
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
                      MPCONTRACTID: valMPCONTRACTID
                    }
                  ]
                  return exits.success(resultAll);
                } else {
                  return exits.success(resultADD.EM);
                }

                sails.log.error('============================================tps-create-mpcontract valAUTOID::::::', valAUTOID)
              } else {
                return exits.success({
                  "code": -1,
                  "message": "CLIENTID Not found!",
                  "data": {
                    "ERR_CODE": -1,
                    "ERR_DESC": "CLIENTID Not found!",
                    "DT": [
                    ]
                  }
                });
              }

            }
            else if (ACTION == "VIEW") {
              let filename = moment().format("YYYYMMDD") + "_" + CLIENTID
              let paramreport = "{\"P_CLIENTID\":\"" + CLIENTID + "\"}"
              let body_report = {
                API_NAME: "CREATE_REPORT",
                LIST_PARAM: {
                  pv_DBName: "ORACLE",
                  pv_REORTTYPE: "DVTC",
                  pv_extentionFile: "PDF",
                  pv_fileid: filename,
                  pv_paramreport: paramreport,
                  pv_rptid: "MP0001_MBM",
                  pv_storename: "MP0001_MBM",
                  pv_user_create: "MPCONTRACT_VIEW"
                },
                isSOAP: false,
                isMultiCursor: false,
                TLID: "MPCONTRACT_VIEW"
              }


              let resultBody = await sails.helpers.tps.callCreateReport(body_report)
              //sails.log.error('Trung log : resultBody: ', resultBody)
              console.log("resultBody: ", resultBody);
              if (resultBody.code == "0") {
                resultAll.ERR_CODE = "OLS0000"
                resultAll.ERR_DESC = "SUCCESS"
                resultAll.returnCode = "OLS0000"
                resultAll.TOTAL = 0
                resultAll.mvResult = resultBody.message
                resultAll.DT = [
                  {
                    FILEMPCONTRACT_TMP: URL_VIEW_FILE_REPORT + resultBody.data.FILENAME + ".pdf"
                  }
                ]
                return exits.success(resultAll);
              }
              else {
                resultAll.ERR_CODE = "TPS0001"
                resultAll.ERR_DESC = resultBody.message
                resultAll.returnCode = "TPS0001"
                resultAll.TOTAL = 0
                resultAll.mvResult = resultBody.message
                resultAll.mvOrderBeanList = [
                  {

                  }
                ]
                return exits.success(resultAll);
              }
            }
          } else {
            resultAll.ERR_CODE = "TPS0001"
            resultAll.ERR_DESC = "Khách hàng đã có thỏa thuận khung!"
            resultAll.returnCode = "TPS0001"
            resultAll.TOTAL = 0
            resultAll.mvResult = {}
            resultAll.mvOrderBeanList = [
              {

              }
            ]
          }
        }
      }
      else {
        resultAll.ERR_CODE = ""
        resultAll.ERR_DESC = ""
        resultAll.returnCode = ""
        resultAll.TOTAL = 0
        resultAll.mvResult = {}
        resultAll.mvOrderBeanList = [
          {

          }
        ]
      }


      return exits.success(resultAll)
    } catch (error) {
      sails.log.error(prefix + 'tps-create-mpcontract Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
