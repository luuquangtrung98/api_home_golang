const request = require('request');
var prefix = 'Helper TPS === '
var moment = require('moment')
var path = require('path');
const fs = require('fs');
const { log } = require('console');
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
const FLDLIST = {
  MPCONTRACT: 'AUTOID|AUTOID_AGENT|TKCK|CUSTNAME|CUSTTYPE|IDCODE|IDCODEDATE|IDCODEPLACE|STARTDATE|ENDDATE|MPSTATUSCONTRACT|REPRESENTATIVES1|REPRESENTATIVES2|STATUS|CONTRACTID|ISTPS|NAME|TITLE|BRCODE|PHONENUMBER|MP_DATE_RECEIVE_CONTRACT|HUBCODE|',
}

const OBJNAME_MPCONTRACT = 'MPCONTRACT'
function convertoNULL(value) {
  if (typeof value === 'object' && value !== null) {
    if (typeof value.value === 'object' && value.value !== '') return value.value
    else return 'null'
  } else return value ? value : 'null'
}

function convertBase64(file) {
  const bitmap = fs.readFileSync(file);
  return bitmap.toString('base64');
};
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
      let { folderResultPDF_MPCONTRACT, defaultFile } = sails.config.custom.REPORT_FROM_WORD;
      var res = this.res;
      // CHECK MPCONTRACT TRƯỚC
      var checkmpcontract = await sails.helpers.tps.tpsMpcontract.with({
        CLIENTID: CLIENTID,
      });
      //sails.log.error('checkmpcontract::::::', checkmpcontract)
      if (checkmpcontract.ERR_CODE == "-990008") {// chưa có HĐK => vô case tạo
        //sails.log.error('checkmpcontractException::::::', checkmpcontract)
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
          HUBCODE: '',
        }
        if (ACTION == "ADD") {

          //Lấy thông tin tài khoản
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

          //lấy thông tin hub active

          let function_GET_HUB_INFO = functionName.TPS.PRC_GET_HUBINFO
          var result_HUBINFO = await sails.helpers.bps.callBpsServer.with({
            funckey: function_GET_HUB_INFO,
            bindVar: {
              CLIENTID: CLIENTID,
            },
            isRefcursor: true,
          })
          //sails.log.error('============================================result_GET_CLIENTINFO_MPCONTRACT ::::::', result_GET_CLIENTINFO_MPCONTRACT)
          if (result_GET_CLIENTINFO_MPCONTRACT.ERR_CODE == 0 && result_GET_CLIENTINFO_MPCONTRACT.DT.length > 0) {
            data.TKCK = '048' + CLIENTID
            data.CUSTNAME = result_GET_CLIENTINFO_MPCONTRACT.DT[0].FULLNAME ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].FULLNAME.trim() : ''
            data.IDCODE = result_GET_CLIENTINFO_MPCONTRACT.DT[0].IDCODE ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].IDCODE.trim() : ''
            data.IDCODEPLACE = result_GET_CLIENTINFO_MPCONTRACT.DT[0].IDCODEPLACE ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].IDCODEPLACE.trim() : ''
            data.CUSTTYPE = result_GET_CLIENTINFO_MPCONTRACT.DT[0].CLIENTTYPE ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].CLIENTTYPE.trim() : ''
            data.MST = result_GET_CLIENTINFO_MPCONTRACT.DT[0].TAXNO ? result_GET_CLIENTINFO_MPCONTRACT.DT[0].TAXNO.trim() : ''
            data.IDCODEDATE = result_GET_CLIENTINFO_MPCONTRACT.DT[0].IDCODEDATE 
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
            //case theo hub
            let rep1_str = ''
            let rep2_str = ''
            let hub_code = ''
            let agent_mpcontractid = ''
            let brcode_inMPCONTRACTID = ''
            let MPCONTRACT_CODE_VALUE = result_HUBINFO.DT[0].MPCONTRACT_CODE
            hub_code = result_HUBINFO.DT[0].HUBCODE

            if (hub_code == "TPS") {
              rep1_str = "1"
              rep2_str = "2"
              agent_mpcontractid = "32682"
              brcode_inMPCONTRACTID = 'TPS'
            }
            else {
              rep1_str = result_HUBINFO.DT[0].AUTOID
              rep2_str = result_HUBINFO.DT[0].AUTOID
              agent_mpcontractid = result_HUBINFO.DT[0].AGENT_BEFORE
              brcode_inMPCONTRACTID = result_HUBINFO.DT[0].BRCODE_BEFORE
            }
            //

            //lấy stt cho mpcontractid
            var result_MPCONTRACTID = await sails.helpers.bps.callBpsServer.with({
              funckey: functionName.TPS.GETAUTOID,
              bindVar: {
                OBJNAME: "MPCONTRACTID",
              },
              isRefcursor: true,
            })
            let valSEQMPCONTRACTID = result_MPCONTRACTID.DT[0].ID
            //======brcode_inMPCONTRACTID
            //brcode_inMPCONTRACTID LÀ BRANCH CODE CỦA AGENT
            //lấy brocde và agent của hd khung trước đó với TPS.
            //nếu không có thì lấy agent là vãng lai, brcode vẫn là TPS (into dưới DB)
            //======brcode_inMPCONTRACTID
            let valMPCONTRACTID = valSEQMPCONTRACTID + "/" + CLIENTID.toUpperCase() + "/" + MPCONTRACT_CODE_VALUE + "-" + brcode_inMPCONTRACTID + "/QLTG"
            let strADD = valAUTOID + "|" + convertoNULL(agent_mpcontractid) + "|" + convertoNULL(data.TKCK) + "|" + convertoNULL(data.CUSTNAME) + "|" + convertoNULL(data.CUSTTYPE) + "|"
              + convertoNULL(data.IDCODE) + "|" + convertoNULL(data.IDCODEDATE) + "|" + convertoNULL(data.IDCODEPLACE) + "|" + convertoNULL(data.STARTDATE) + "|"
              + convertoNULL("31/12/9999") + "|" + convertoNULL("DD") + "|" + convertoNULL(rep1_str) + "|" + convertoNULL(rep2_str) + "|" + "A" + "|" + valMPCONTRACTID + "|" + convertoNULL(data.ISTPS) + "|"
              + convertoNULL(data.NAME) + "|" + convertoNULL(data.TITLE) + "|" + convertoNULL(data.BRCODE) + "|" + convertoNULL(data.PHONENUMBER) + "|"
              + convertoNULL(data.STARTDATE) + "|" + convertoNULL(hub_code)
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
              //begin 05/07/2023 ban đầu tạo bên TNF, đổi lại bên TPS tạo
              let filename_date = moment().format("YYYY") + moment().format("MM") + moment().format("DD")
              let filename = filename_date + "_" + CLIENTID.toUpperCase() + "_" + valAUTOID
              let paramreport = "{\"P_AUTOID\":\"" + valAUTOID + "\"}"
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
                  pv_user_create: "MPCONTRACT_VIEW"
                },
                isSOAP: false,
                isMultiCursor: false,
                TLID: "MPCONTRACT_VIEW"
              }
              let resultBody = await sails.helpers.tps.callCreateReport(body_report)
              //sails.log.error('Trung log : resultBody: ', resultBody)
              if (resultBody.code == "0") {
                let outputFile = folderResultPDF_MPCONTRACT + filename + ".pdf";
                const result = convertBase64(outputFile)
                resultAll.ERR_CODE = "0"
                resultAll.ERR_DESC = "SUCCESS"
                resultAll.returnCode = "0"
                resultAll.TOTAL = 0
                resultAll.mvResult = resultADD.EM
                resultAll.DT = [
                  {
                    CONTRACTID : valMPCONTRACTID,
                    FILEMPCONTRACT_TMP: result
                  }
                ]
              }
              else {
                resultAll.ERR_CODE = "-1"
                resultAll.ERR_DESC = "SUCCESS"
                resultAll.returnCode = "-1"
                resultAll.TOTAL = 0
                resultAll.mvResult = resultADD.EM
                resultAll.DT = [
                  {
                  }
                ]
              }
              //end 05/07/2023 ban đầu tạo bên TNF, đổi lại bên TPS tạo
              return exits.success(resultAll);
            } else {
              return exits.success(resultADD.EM);
            }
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
          //convertBase64

          if (resultBody.code == "0") {
            let outputFile = folderResultPDF_MPCONTRACT + resultBody.data.FILENAME + ".pdf";
            const result = convertBase64(outputFile)

            resultAll.ERR_CODE = "0"
            resultAll.ERR_DESC = "SUCCESS"
            resultAll.returnCode = "0"
            resultAll.TOTAL = 0
            resultAll.mvResult = resultBody.message
            resultAll.DT = [
              {
                FILEMPCONTRACT_TMP: result
              }
            ]
            return exits.success(resultAll);
          }
          else {
            resultAll.ERR_CODE = "-1"
            resultAll.ERR_DESC = resultBody.message
            resultAll.returnCode = "-1"
            resultAll.TOTAL = 0
            resultAll.mvResult = resultBody.message
            resultAll.DT = [
              {

              }
            ]
            return exits.success(resultAll);
          }
        }
      } else {
        resultAll.ERR_CODE = "TNF0001"
        resultAll.ERR_DESC = "Khách hàng đã có thỏa thuận khung!"
        resultAll.returnCode = "TNF0001"
        resultAll.TOTAL = 0
        resultAll.mvResult = {}
        resultAll.DT = [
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
