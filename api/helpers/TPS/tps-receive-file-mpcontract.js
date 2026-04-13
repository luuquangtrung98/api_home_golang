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
module.exports = {


  friendlyName: 'tps-receive-file-mpcontract',


  description: '',


  inputs: {
    refid: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    file: {
      type: 'string',
      required: true,
    },
    headerField: {
      type: 'string',
      required: false,
      defaultsTo: ""
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      // sails.log.info(prefix + 'tps-receive-file-mpcontract inputs::::::', inputs)
      let { refid, file, headerField } = inputs
      let resultAll = {}
      let { folderReceiveFileMpcontractEcontract, } = sails.config.custom.REPORT_FROM_WORD;
      
      exits.success(["Đã nhận file"])

      let filepath =folderReceiveFileMpcontractEcontract + moment().format("YYYYMMDD") +"/"
      let filename =  moment().format("YYYYMMDD") + "_" + "A"
      const result = await sails.helpers.base64ToFile.with({
        data: file,
        filename: filename,
        extension: ".pdf",
        filepath: filepath,
      })
      // sails.log.error('Trung log : result: ', result)
    } catch (error) {
      sails.log.error(prefix + 'tps-receive-file-mpcontract Exception::::::', error)
      return exits.success([]);
    }
  }


};
