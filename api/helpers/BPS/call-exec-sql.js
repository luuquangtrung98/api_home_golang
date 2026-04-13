
var path = require('path')
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));
var prefix = 'Helper BPS === '

async function genResult(errCode, errMsg, data) {
    return { "ERR_CODE": errCode, "ERR_DESC": errMsg, "DT": data }
}
function removePropertyNotExistInSQL(obj, sqlQrr) {
    sqlQrr = sqlQrr.toLowerCase();
    for (var property in obj) {
        if (sqlQrr.indexOf('$' + property.toLowerCase() )) {
            sails.log.error("property: ",property)
            delete obj[property];
        }
    }
    return obj;
}
function validatePropertyNotExistInSQL(obj, sqlQrr) {
    sqlQrr = sqlQrr.toLowerCase();
    sqlQrr = sqlQrr.replace(':=', '');
    for (var property in obj) {
        var re = new RegExp((':' + property.toLowerCase()), 'g');
        sqlQrr = sqlQrr.replace(re, '');
    }
    return sqlQrr.indexOf(':') < 0;
}

async function getPropertyNotExistInSQL(obj, sqlQrr) {
    sqlQrr = sqlQrr.toLowerCase();
    sqlQrr = sqlQrr.replace(':=', '');
    for (var property in obj) {
        var re = new RegExp((':' + property.toLowerCase()), 'g');
        sqlQrr = sqlQrr.replace(re, '');
    }
    var regEx = new RegExp(/:(.*?),/g);
    return sqlQrr.match(regEx);
}

async function replaceParamSQL(obj, sqlQrr) {

    for (var property in obj) {
        //sails.log.info("property: ", property)
        //sails.log.info("VALUE: ", obj[property])
        sqlQrr = sqlQrr.replace(new RegExp("\\$" + property, 'g'), obj[property]);
    }
    // sails.log.error("Trung log ",sqlQrr)
    return sqlQrr;
}
module.exports = {


    friendlyName: 'Call exec sql',


    description: '',


    inputs: {
        sql: {
            type: 'string',
            required: true
        },
        bindVar: {
            type: 'json',
            required: true
        },
        DBNAME: {
            type: 'string',
            required: false
        },
        cache: {
            type: 'string',
            required: false,
            default : 'Y'
        }
    },


    exits: {

    },
    fn: async function (inputs, exits) {
        let { sql, bindVar, DBNAME, cache } = inputs
        sails.log.info('call-exec-sql', 'sql', sql, 'bindVar', bindVar);
        try {
            let sqlQrr = sql;
            if(cache == 'N'){
              sqlQrr = sql;
            } else {
              sqlQrr = DBService.getStatementCache(sql);
            }
            // if (sqlQrr.indexOf("ERR::::") == 0) {
            //     let restResult = genResult(-101333, 'BPSService Error', 'fundkey khong ton tai');
            //     sails.log.error(prefix + 'Call exec procedure', 'sql', sql, 'Error: fundkey khong ton tai', sqlQrr);
            //     return exits.success(restResult);
            // }
            // if (!validatePropertyNotExistInSQL(bindVar, sqlQrr)) {
            //     let PropertyNotExistInSQL = await getPropertyNotExistInSQL(bindVar, sqlQrr)
            //     let restResult = await genResult(-101333, 'BPSService Error', 'not all variable bounds===' + PropertyNotExistInSQL);
            //     sails.log.error(prefix + 'Call exec procedure', 'sql', sql, 'Error: not all variable bounds', sqlQrr);
            //     return exits.success(restResult);
            // }
            // bindVar = removePropertyNotExistInSQL(bindVar, sqlQrr);
            
            sqlQrr = await replaceParamSQL(bindVar, sqlQrr);
            sails.log.error('Trung log sqlQrr: ',sqlQrr,bindVar);
            var result = await DBService.execProcedureSQL(sqlQrr,
                bindVar,
                {},
                DBNAME);
            if (typeof (result) == 'Error') {
                var restResult = genResult(-101333, 'BPSService Error', result);
                sails.log.error(prefix + 'Call exec sql', 'sql', sql, 'Error', result);
                return exits.success(restResult);
            } else {
                var EC = 0;
                //if (result.ERR_CODE) EC = parseInt(result.ERR_CODE);
                var EM = '';
                //if (result.ERR_DESC) EM = result.ERR_DESC;
                
                var restResult = await genResult(EC, EM, result);
                sails.log.info(prefix + 'Call exec sql Sucess', 'sql', sql);
                return exits.success(restResult);
            }
        } catch (error) {
            sails.log.error(prefix + 'Call exec sql', 'sql', sql, 'Exception', error);
            return exits.success(genResult(-101333, error.message, null));

        }

    }


};
