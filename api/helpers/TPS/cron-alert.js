
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
var connectOraDb = require(path.resolve(__dirname, '../../business/connectOraDb.js'));
var moment = require('moment')
async function convert_to_Object(ret) {
  var arr = [];
  for (var data of ret.rows) {
    var col = ret.col;
    var obj = {};
    for (var index in col) {
      //sails.log.error("col: ",col)
      //sails.log.error("data[index]: ",data[index])
      if (data[index] != undefined) obj[col[index]] = data[index];
      else obj[col[index]] = ''
    }
    arr.push(obj);
  }
  return arr;
}
module.exports = {


  friendlyName: 'cron-tab-elasticsearch',


  description: '',

  inputs: {
    data: {
      type: 'json',
      required: true,
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      let { data } = inputs
      sails.log.info('cron-alert::::::', data)
      let bindVar = {}
      let { URL_API_MAIL } = sails.config.custom;
      var resultLIST_TPS_CRONALERT = await sails.helpers.bps.callBpsServer.with({
        funckey: "PKS_CRONALERT.PRC_GET_LIST_TPS_CRONALERT",
        bindVar: {
          CRONNAME: data.CRONNAME
        },
        isRefcursor: true
      })
      sails.log.info('cron-alert resultLIST_TPS_CRONALERT::::::', resultLIST_TPS_CRONALERT);
      if (resultLIST_TPS_CRONALERT.ERR_CODE == "0") {
        // sails.log.error("resultLIST_TPS_CRONALERT: ",resultLIST_TPS_CRONALERT.DT[0])
        if (resultLIST_TPS_CRONALERT.DT[0].DBNAME == "ORACLE") {
          var { CURSOR, BIND_OUT, DB_TYPE_VARCHAR } = connectOraDb
          bindVar.REFCURSOR = { dir: BIND_OUT, type: CURSOR }
          bindVar.ERR_CODE = { dir: BIND_OUT, type: DB_TYPE_VARCHAR }
          bindVar.ERR_DESC = { dir: BIND_OUT, type: DB_TYPE_VARCHAR }

          var result = await sails.helpers.bps.callExecSql(resultLIST_TPS_CRONALERT.DT[0].SEARCHCMD, bindVar,"ORA_INTERNAL", 'N');
          sails.log.info('result', result);
          if (result.ERR_CODE == 0) {
            if (result.DT && result.DT.col) {
              result.DT = await convert_to_Object(result.DT);
              if (result.DT.length > 0) {
                sails.log.info('cron-alert result.DT::::::', result.DT[0].ISSYNC);
                if (result.DT[0].ISSYNC == 'A') {
                  sails.log.info('cron-alert xy ly sync promotions::::::');
                      //goi qua core
                      resultCore = await sails.helpers.tps.callRequestApiTpsNew.with({
                        url_api: "/promotion/SYNCPROMOTION",
                        body: {
                          "PROMOTIONID": "ALL"
                        }
                      })
                      sails.log.warn(prefix + 'SYNCPROMOTION resultCore::::::', resultCore)
            
                      if (resultCore.ERR_CODE == '0') {
                        sails.log.info(prefix + 'SYNCPROMOTION success')
                      } else {
                        sails.log.error(prefix + 'SYNCPROMOTION failed')
                      }
                  
                }

              }
            }
          }

        }
        
      }



      return exits.success(result);
    } catch (error) {
      sails.log.error('cron-alert:::::: exception', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.  

  }


};
