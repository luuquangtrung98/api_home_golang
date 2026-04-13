var path = require("path");
var fs = require("fs"); // Or `import fs from "fs";` with ESM
var exitsSignal = require(path.resolve(
  __dirname,
  "../../const/exitsSignal.js"
));
var prefix = "Action WEBAPI === ";
module.exports = {
  friendlyName: "Download report",

  description: "",

  inputs: {
    // FILE_PATH: {
    //   type: 'string',
    //   required: true,
    //   //maxLength:2
    // },
  },

  exits: exitsSignal,

  fn: async function (inputs, exits) {
    try {
      let { FILE_PATH } = inputs
      let { method, path, query, body } = this.req;
      sails.log.info("Download report inputs:::::: query filepath: ",query.filepath);
      const filepath = query.filepath;
      // let function_name = functionName.TPS.GET_LINK_FILE;
      //const lastSegment = filepath.split("/").pop();
      this.req.SignalType = "DOWNLOAD-FILE";

      let { folderResultPDF, defaultFile } = sails.config.custom.REPORT_FROM_WORD;
      let outputFile = folderResultPDF + filepath;
      sails.log.info("Trung log query outputFile::::::", outputFile);
      if (fs.existsSync(outputFile)) {
        return exits.success(outputFile);
      } else return exits.success(defaultFile);
    } catch (error) {
      sails.log.error("Download report exception::::::", error);
      return exits.success(defaultFile);
    }
    // All done.
  },
};
