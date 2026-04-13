
module.exports = {


  friendlyName: 'Convert string base64 to string',


  description: '',


  inputs: {
    data: {
      type: 'string',
      required: true
    },
  },


  exits: {
 
  },

  
  fn: async function (inputs, exits) {
    try {
      sails.log.info('Convert string base64 to string inputs::::::', inputs)
      let { data } = inputs

      // Reading private key file
      let bufferObj = Buffer.from(data, "base64");

      // Encode the Buffer as a utf8 string
      let decodedString = bufferObj.toString("utf8");

      sails.log.info('Convert string base64 to string result::::::', decodedString)

      return exits.success(decodedString);
      // All done.
    } catch (error) {
      sails.log.error('Convert string base64 to string exception:::::',error)
      return exits.success(null);
    }

  }
};

