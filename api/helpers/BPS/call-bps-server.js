
var path = require('path')
var connectOraDb = require(path.resolve(__dirname, '../../business/connectOraDb.js'));
var prefix = 'Helper BPS === '
async function convert_to_Object(ret) {
    var arr = [];
    for (var data of ret.rows) {
        var col = ret.col; var obj = {};
        for (var index in col) {
            if (data[index] != undefined) obj[col[index]] = data[index];
            else obj[col[index]] = ''
        }
        arr.push(obj);
    }
    return arr;
}
module.exports = {


    friendlyName: 'Call BPS Server',


    description: '',


    inputs: {
        funckey: {
            type: 'string',
            required: true
        },
        bindVar: {
            type: 'json',
            required: true
        },
        isRefcursor: {
            type: 'boolean',
            defaultsTo: false
        },
        isMultipleOUT: {
            type: 'string',
            defaultsTo: "N"
        },
        DBNAME: {
            type: 'string',
            required: false
        },
        EXCUTE_TYPE: {
            type: 'string',
            required: false
        }
    },


    exits: {

    },
    fn: async function (inputs, exits) {
        try {
            sails.log.info(prefix + 'Call BPS Server inputs::::::', inputs)
            let { funckey, bindVar, isRefcursor, isMultipleOUT ,DBNAME, EXCUTE_TYPE  } = inputs
            var { CURSOR, BIND_OUT, DB_TYPE_VARCHAR} = connectOraDb
            if (isMultipleOUT == "N") {
                bindVar.ERR_CODE = { dir: BIND_OUT, type: DB_TYPE_VARCHAR }
                bindVar.ERR_DESC = { dir: BIND_OUT, type: DB_TYPE_VARCHAR }
            }
            else {
                bindVar.ERR_CODE = { dir: BIND_OUT, type: DB_TYPE_VARCHAR }
                bindVar.ERR_DESC = { dir: BIND_OUT, type: DB_TYPE_VARCHAR }
                bindVar.ERR_DESC_EN = { dir: BIND_OUT, type: DB_TYPE_VARCHAR }
            }


            if (isRefcursor) bindVar.REFCURSOR = { dir: BIND_OUT, type: CURSOR }
            let dbname_str = DBNAME?DBNAME:"ORA_INTERNAL"
            let excute_type_str =EXCUTE_TYPE?EXCUTE_TYPE:"none"
            sails.log.info('dbname_str ', dbname_str)
            var result 
            if (dbname_str=="ORA_INTERNAL"){
                result = await sails.helpers.bps.callExecProcedure(funckey, bindVar, dbname_str);
            }
            else{
                if(excute_type_str =="SQL"){
                    result = await sails.helpers.bps.callExecSql(funckey, bindVar, dbname_str);
                }
                else{
                    result = await sails.helpers.bps.callExecProcedureFss(funckey, bindVar, dbname_str);
                }
                
            }

            if (isRefcursor) {
                if (result.ERR_CODE == 0) {
                    if(excute_type_str !=="SQL"){
                        result.DT = await convert_to_Object(result.DT.REFCURSOR);
                    }else{
                        //sails.log.error("TRung log: result.DT: ",result.DT)
                        if(result.DT.col){
                            result.DT = await convert_to_Object(result.DT);
                        }else{
                            result.DT = {}
                        }
                        
                    }
                    
                }
                //sails.log.info(prefix + 'Call BPS Server result::::::', result)
                return exits.success(result);
            } else {
                //sails.log.info(prefix + 'Call BPS Server result::::::', result)
                return exits.success(result);
            }

        } catch (error) {
            sails.log.error(prefix + 'Call BPS Server exception::::::', error)
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.

    }


};
