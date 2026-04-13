
var path = require('path')
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));
var connectOraDb = require(path.resolve(__dirname, '../../business/connectOraDb.js'));
var prefix = 'Helper BPS === '

module.exports = {


  friendlyName: 'Load all focmdcode',


  description: '',


  inputs: {

  },


  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      //sails.log.info(prefix + 'Load all focmdcode inputs::::::', inputs)
      var { BIND_OUT, CURSOR, DB_TYPE_VARCHAR } = connectOraDb
      var sqlQrr = 'BEGIN PRC_API_CMDCODE_CLOB(:REFCURSOR,:ERR_CODE,:ERR_DESC); END;';
      var bindVar = {
        REFCURSOR: { dir: BIND_OUT, type: CURSOR },
        ERR_CODE: { dir: BIND_OUT, type: DB_TYPE_VARCHAR },
        ERR_DESC: { dir: BIND_OUT, type: DB_TYPE_VARCHAR }
      }
      var result = await DBService.execProcedure(sqlQrr,
        bindVar,
        {},"ORA_INTERNAL");
      if (result.ERR_CODE === '0') {
        var cmds = [];
        for (var data of result.REFCURSOR.rows) {
          var col = result.REFCURSOR.col;
          var obj = {};
          for (var index in col) {
            // sails.log.warn('trung log ==================================================data[index]: ', data[index])
            obj[col[index]] = data[index];
          }

          cmds.push(obj);
        }
        // sails.log.warn(prefix + 'Load all focmdcode result::::::', result)
        //sails.log.warn('trung log ==================================================cmds: ', cmds)
        sails.log.info('Load all focmdcode success::::::')
        await DBService.setFoCmdCache(cmds);
        return exits.success(cmds);
      } else {
        return exits.success(cmds);
      }

    } catch (error) {
      sails.log.error(prefix + 'Load all focmdcode exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }

  }


};
