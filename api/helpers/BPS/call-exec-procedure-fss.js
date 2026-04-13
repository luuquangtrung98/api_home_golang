
var path = require('path')
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));
var prefix = 'Helper BPS === '

async function genResult(errCode, errMsg, data) {
    return { "ERR_CODE": errCode, "ERR_DESC": errMsg, "DT": data }
}
function removePropertyNotExistInSQL(obj, sqlQrr) {
    sqlQrr = sqlQrr.toLowerCase();
    for (var property in obj) {
        if (sqlQrr.indexOf(':' + property.toLowerCase() + ',') === -1 && sqlQrr.indexOf(':' + property.toLowerCase() + ')') === -1 && sqlQrr.indexOf(':' + property.toLowerCase() + ' ') === -1) {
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
async function replaceProperty_DB_FSS(obj, sqlQrr) {
    for (var property in obj) {
        var re = new RegExp((':' + property.toLowerCase()), 'g');
        sqlQrr = sqlQrr.replace(re, obj[property]);
    }
    
    return sqlQrr;
}
module.exports = {


    friendlyName: 'Call exec procedure',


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
        DBNAME: {
            type: 'string',
            required: false
        }
    },


    exits: {

    },
    fn: async function (inputs, exits) {
        let { funckey, bindVar, DBNAME } = inputs
        sails.log.info(prefix + 'Call exec procedure FSS==============', 'funckey', funckey, 'bindVar', bindVar, 'DBNAME:',DBNAME);
        try {
            let sqlQrr = DBService.getStatementCache(funckey);
            if (sqlQrr.indexOf("ERR::::") == 0) {
                let restResult = genResult(-101333, 'BPSService Error', 'fundkey khong ton tai');
                sails.log.error(prefix + 'Call exec procedure', 'funckey', funckey, 'Error: fundkey khong ton tai', sqlQrr);
                return exits.success(restResult);
            }
            // if (!validatePropertyNotExistInSQL(bindVar, sqlQrr)) {
            //     let PropertyNotExistInSQL = await getPropertyNotExistInSQL(bindVar, sqlQrr)
            //     let restResult = await genResult(-101333, 'BPSService Error', 'not all variable bounds===' + PropertyNotExistInSQL);
            //     sails.log.error(prefix + 'Call exec procedure', 'funckey', funckey, 'Error: not all variable bounds', sqlQrr);
            //     return exits.success(restResult);
            // }
            //sqlQrr=replaceProperty_DB_FSS(bindVar,sqlQrr)
            bindVar = removePropertyNotExistInSQL(bindVar, sqlQrr);
            var result = await DBService.execProcedure(sqlQrr,
                bindVar,
                {},
                DBNAME);
            if (typeof (result) == 'Error') {
                var restResult = genResult(-101333, 'BPSService Error', result);
                sails.log.error(prefix + 'Call exec procedure FSS==============', 'funckey', funckey, 'Error', result);
                return exits.success(restResult);
            } else {
                var EC = 0;
                if (result.ERR_CODE) EC = parseInt(result.ERR_CODE);
                var EM = '';
                if (result.ERR_DESC) EM = result.ERR_DESC;
                var restResult = await genResult(EC, EM, result);
                sails.log.info(prefix + 'Call exec procedure FSS============== Sucess', 'funckey', funckey);
                return exits.success(restResult);
            }
        } catch (error) {
            sails.log.error(prefix + 'Call exec procedure FSS==============', 'funckey', funckey, 'Exception', error);
            return exits.success(genResult(-101333, error.message, null));

        }

    }


};
