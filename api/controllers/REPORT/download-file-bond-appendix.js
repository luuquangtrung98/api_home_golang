var path = require("path");
var fs = require("fs"); // Or `import fs from "fs";` with ESM
var exitsSignal = require(path.resolve(
  __dirname,
  "../../const/exitsSignal.js"
));
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));
var prefix = "Action TPS === ";

module.exports = {
  friendlyName: "Download report",

  description: "",

  inputs: {},

  exits: exitsSignal,

  fn: async function (inputs, exits) {

    let { defaultFile } = sails.config.custom.REPORT_FROM_PDF;
    let { BOND_API_ENDPOINT, BOND_PARAM_USER, BOND_PARAM_CHANNEL, IS_EXIST, WEBVIEWER_PATH_TEST } = sails.config.custom;
    try {
      let { method, path, query, body } = this.req;
      // let contractId = query.contractId;
      let pathName = this.req.url.match("^[^?]*")[0];
      const orderid = query.orderid;
      const type = query.type;
      const idlotp = query.idlotp;
      this.req.SignalType = "DOWNLOAD-FILE";
      // let function_name = functionName.TPS.GET_LINK_FILE;
      sails.log.info(prefix + "Request get file::::::", orderid, ';', idlotp, ';', type);

      // var contractType = "ONLINE_PHU_LUC_MUA";

      var accessToken = await DBService.getBondApiToken();

      if (!accessToken) {
        var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
        if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
          accessToken = resultAccessToken.DT;
        }
      }

      // let dataRequest = {
      //   user: BOND_PARAM_USER,
      //   channel: BOND_PARAM_CHANNEL,
      //   data: {
      //     cmd: "GET_ORDER_DETAIL",
      //     param: {
      //       ORDER_ID: orderid
      //     }
      //   }
      // }

      // let reqData = { url: BOND_API_ENDPOINT, token: "accessToken", data: dataRequest };
      // var result = await sails.helpers.tps.callPostRequestApi.with(reqData);
      // if (result.ERR_CODE == 401) {
      //   var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
      //   if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
      //     accessToken = resultAccessToken.DT;
      //   }
      //   reqData = { url: BOND_API_ENDPOINT, token: accessToken, data: dataRequest };
      //   result = await sails.helpers.tps.callPostRequestApi.with(reqData);
      // }
      // sails.log.warn('result', result);
      // let result = await sails.helpers.tps.bondGetContractDetail.with({
      //   contractid: contractid
      // })
      // if (result.ERR_CODE === 0 && result.DT.length > 0) {
      // var idlotp = result.DT[0].IDLOTP;

      let dataGetPathReq = {
        user: BOND_PARAM_USER,
        channel: BOND_PARAM_CHANNEL,
        data: {
          cmd: "PRINT",
          param: {
            IDLOTP: idlotp,
            ORDERID: orderid,
            LOAIHD: type,
            NGUOIKY: ''
          }
        }
      }

      getPathReq = { url: BOND_API_ENDPOINT, token: accessToken, data: dataGetPathReq };
      sails.log.warn('getPathReq:::::::::', getPathReq);
      resultGetPath = await sails.helpers.callGetFileRequestApi.with(getPathReq);

      sails.log.warn('resultGetPath:::::::::', resultGetPath);
      var pathFile = '';
      if (resultGetPath.ERR_CODE === 0 && resultGetPath.DT) {
        pathFile = resultGetPath.DT.path;
        if (pathFile.indexOf("/") == 0) pathFile = pathFile.replace("/", "");
      }
      console.log("pathFile: ", pathFile);

      // if (IS_EXIST) {
      //   pathFile = WEBVIEWER_PATH_TEST;
      // }
      // console.log("pathFile 1: ", pathFile);
      if (fs.existsSync(pathFile)) {
        return exits.success(pathFile);
      }
      // }

      console.log("defaultFile: ", defaultFile);
      return exits.success(defaultFile);
    } catch (error) {
      sails.log.error(
        prefix + "Download file exception::::::",
        error,
        ", fileId",
        this.req.fileId
      );
      return exits.success(defaultFile);
    }
    // All done.
  },
};
