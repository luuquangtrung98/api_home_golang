
var crypto = require('crypto');
var fs = require('fs');
var prefix = 'Helper RSA === '
module.exports = {


  friendlyName: 'Generate key files',


  description: '',


  inputs: {

  },


  exits: {

  },
  fn: async function (inputs,exits) {
    try {
      let { custom } = sails.config
      const keyPair = crypto.generateKeyPairSync('rsa', {
        modulusLength: 4096,
        publicKeyEncoding: {
          type: 'spki',
          format: 'pem'
        },
        privateKeyEncoding: {
          type: 'pkcs8',
          format: 'pem'
        }
      });

      // Creating public and private key file 
      fs.writeFileSync(custom.RSA.KEY_FOLDER + "public_key", keyPair.publicKey);
      fs.writeFileSync(custom.RSA.KEY_FOLDER + "private_key", keyPair.privateKey);
      return exits.success('Success');
    } catch (error) {
      sails.log.error(prefix + 'Generate key files Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
