var path = require("path");
var fs = require("fs"); // Or `import fs from "fs";` with ESM
var exitsSignal = require(path.resolve(
  __dirname,
  "../../const/exitsSignal.js"
));
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
var prefix = "Action TPS === ";

module.exports = {
  friendlyName: "Download report",

  description: "",

  inputs: {},

  exits: exitsSignal,

  fn: async function (inputs, exits) {

    let { defaultFile } = sails.config.custom.REPORT_FROM_PDF;
    try {
      let { method, path, query, body } = this.req;
      let fileId = query.fileId;
      this.req.SignalType = "DOWNLOAD-FILE";
      let function_name = functionName.TPS.GET_LINK_FILE;
      sails.log.info(prefix + "Request get file::::::", fileId);

      let result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          UUID: fileId
        },
        isRefcursor: true
      })
      sails.log.info(prefix + "Request get file result::::::", result);
      if (result.ERR_CODE === 0 && result.DT) {
        var pathFile = result.DT[0].FILELINK;
        // var pathFile = 'D:/TPS/hometrade_api_service/templates/file_templates/404.pdf';
        console.log("pathFile: ", pathFile);
        if (fs.existsSync(pathFile)) {
          return exits.success(pathFile);
        }else sails.log.info(prefix + "##################################notexistsSync::::::", pathFile);
      }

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
