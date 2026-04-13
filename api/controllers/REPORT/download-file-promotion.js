var path = require("path");
var fs = require("fs"); // Or `import fs from "fs";` with ESM
var exitsSignal = require(path.resolve(
  __dirname,
  "../../const/exitsSignal.js"
));
var prefix = "Action WEBAPI === ";
module.exports = {
  friendlyName: "Download file promotion",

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
      let { FILE_PATH } = inputs;
      let { method, path, query, body } = this.req;
      let { folderResultPDF_PROMOTION, defaultFile } = sails.config.custom.PROMOTION;

      sails.log.info("Download file promotion - inputs:::::: query filepath: ", query.filepath);

      const filepath = query.filepath;
      if (!filepath || !filepath.includes('_')) {
        sails.log.warn("Invalid filepath format");
        return exits.success(defaultFile);
      }

      const parts = filepath.split('_');
      const subFolder = parts[0]; // TPS1
      const filename = parts.slice(1).join('_'); // 1750988160893_QR_2025.PDF

      this.req.SignalType = "DOWNLOAD-FILE";

      let outputFile = folderResultPDF_PROMOTION + subFolder + "/" + filename;

      sails.log.info("Download file promotion - outputFile::::::", outputFile);

      const fs = require('fs');
      if (fs.existsSync(outputFile)) {
        return exits.success(outputFile);
      } else {
        sails.log.warn("File not found, returning default file");
        return exits.success(defaultFile);
      }
    } catch (error) {
      sails.log.error("Download file promotion - exception::::::", error);
      return exits.success(sails.config.custom.PROMOTION.defaultFile);
    }
  }

};
