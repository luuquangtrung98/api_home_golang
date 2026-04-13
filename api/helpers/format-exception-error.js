

module.exports = {


  friendlyName: 'Set login session',


  description: '',


  inputs: {
    error: {
      type: 'ref',
      required: true
    },

  },


  exits: {

  },
  fn: async function (inputs, exits) {
    let { error } = inputs
    var errorCode = '-1'
    let result = {
      errorCode: errorCode,
      errorMessage: error.message ? error.message : error,
    }
    return exits.success(result);


  }


};
