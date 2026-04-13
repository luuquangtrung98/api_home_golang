
var fs = require('fs');

module.exports = {


  friendlyName: 'Convert string base64 to file',


  description: '',


  inputs: {
    data: {
      type: 'string',
      required: true
    },
    filename: {
      type: 'string',
      required: false,
      defaultsTo: 'result'
    },
    extension: {
      type: 'string',
      required: false,
      defaultsTo: '.pdf'
    },
    filepath:{
      type: 'string',
      required: true
    }
  },


  exits: {

  },


  fn: async function (inputs, exits) {
    try {
      // sails.log.info('Convert string base64 to file inputs::::::', inputs)
      let { data, filename, extension, filepath} = inputs
      // Reading private key file
      let buffer = Buffer.from(data, "base64");
      if (!fs.existsSync(filepath)) {
        fs.mkdirSync(filepath);
      }
      fs.writeFile(filepath + filename  + extension, buffer, error => {
        if (error) {
          sails.log.error('Convert string base64 to file exception:::::', error)
          return exits.success(null);
        } else {
          sails.log.info('Convert string base64 to file complete')
          return exits.success(filename + extension);
        }
      });



      // All done.
    } catch (error) {
      sails.log.error('Convert string base64 to file exception:::::', error)
      return exits.success(null);
    }

  }
};

