
var path = require('path')
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));
var DB2Service = require(path.resolve(__dirname, '../../business/DB2Service.js'));
var connectDB2 = require(path.resolve(__dirname, '../../business/connectDB2.js'));
var prefix = 'Helper BPSDB02 === '
const delay = ms => new Promise(res => setTimeout(res, ms));
// const delay = require('delay');


async function genResult(errCode, errMsg, data) {
    return { "ERR_CODE": errCode, "ERR_DESC": errMsg, "DT": data }
}
function removePropertyNotExistInSQL(obj, sqlQrr) {
    sqlQrr = sqlQrr.toLowerCase();
    for (var property in obj) {
        if (sqlQrr.indexOf('$' + property.toLowerCase()) < 0) {
            delete obj[property];
        }
    }
    return obj;
}
function validatePropertyNotExistInSQL(obj, sqlQrr) {
    sqlQrr = sqlQrr.toLowerCase();
    for (var property in obj) {
        sqlQrr = sqlQrr.split('$' + property.toLowerCase()).join('');
        // sails.log.error('trung log property =============================', property)
    }
    // sails.log.error('trung log =============================', sqlQrr);
    return sqlQrr.indexOf('$') < 0;
}

async function getPropertyNotExistInSQL(obj, sqlQrr) {
    sqlQrr = sqlQrr.toLowerCase();
    let errMsg = ''
    for (var property in obj) {
        if (sqlQrr.indexOf(('$' + property.toLowerCase())) < 0) errMsg += property + ','

    }

    return errMsg
}
module.exports = {


    friendlyName: 'Call exec query',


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
        DATABASE: {
            type: 'string',
            required: true
        },
        retryCount: {
            type: 'number',
            defaultsTo: 0
        }

    },


    exits: {

    },
    fn: async function (inputs, exits) {
        let { funckey, bindVar, DATABASE, retryCount } = inputs
        // sails.log.info(prefix + 'Call exec query', 'funckey', funckey, 'bindVar', bindVar);

        //Reconnect DB2
        let { RETRY_TIMES_TTL, URL_API_MAIL, EMAIL_TO, TEMPLATE_MAIL_ID } = sails.config.custom

        let retryTimes = RETRY_TIMES_TTL - retryCount //số lần thực hiện loop còn lại
        let indexLoop = retryCount + 1 //vị trí index của loop hiện tại
        let resultRetryCallQuery
        sails.log.info('Call exec query funckey', funckey, ',bindVar:', bindVar, ',retryCount:', retryCount, ',retryTimes:', retryTimes)
        //Reconnect DB2

        try {
            let sqlQrr = DBService.getStatementCache(funckey);
            if (sqlQrr.indexOf("ERR::::") == 0) {
                let restResult = genResult(-101333, 'BPSService_DB2 Error', 'fundkey khong ton tai');
                sails.log.error(prefix + 'Call exec query', 'funckey', funckey, 'Error: fundkey khong ton tai', sqlQrr);
                return exits.success(restResult);
            }
            bindVar = removePropertyNotExistInSQL(bindVar, sqlQrr);
            if (!validatePropertyNotExistInSQL(bindVar, sqlQrr)) {
                let PropertyNotExistInSQL = await getPropertyNotExistInSQL(bindVar, sqlQrr)
                let restResult = await genResult(-101333, 'BPSService_DB2 Error', 'not all variable bounds===' + PropertyNotExistInSQL);
                sails.log.error(prefix + 'Call exec query', 'funckey', funckey, 'Error: not all variable bounds', sqlQrr);
                return exits.success(restResult);
            }
            var result = await DB2Service.query(sqlQrr,
                bindVar,
                DATABASE,
            );
            if (typeof (result) == 'Error') {
                var restResult = genResult(-101333, 'BPSService_DB2 Error', result);
                sails.log.error(prefix + 'Call exec query', 'funckey', funckey, 'Error', result);
                return exits.success(restResult);
            } else {
                var EC = 0;
                var EM = 'Success';
                var restResult = await genResult(EC, EM, result);
                // sails.log.info(prefix + 'Call exec query', 'funckey', funckey, 'result', restResult);
                sails.log.info(prefix + 'Call exec query', 'funckey', funckey);
                return exits.success(restResult);
            }
        } catch (error) {
            // sails.log.error(prefix + 'Call exec query', 'funckey', funckey, 'Exception', error);
            // return exits.success(genResult(-101333, error.message, null));

            //Reconnect DB2
            sails.log.error('Call exec query', 'funckey', funckey, 'Exception', error);
            // sails.log.error('=============================cắm dây mạng vào lại');
            // await delay(10000)
            for (let index = 1; index <= retryTimes; index++) {
                sails.log.info('Call exec query retry count::::::', indexLoop)
                sails.log.info('initialise connection DB2 pool');
                //
                let list_arr = sails.config.custom.connections.DB2
                list_arr.forEach(async e => {
                    if (e.enable == true) {
                        let poolDB2 = await connectDB2.createPool(e);
                        await DB2Service.setPool(poolDB2,e.db);
                        sails.log.info('connection pool DB2 created!!!!!!!!!!!!!!!!!!!!!: ', e);
                    }
                })
                //
                // sails.log.error('=============================rút dây mạng lần 2');
                // await delay(10000)
                resultRetryCallQuery = await sails.helpers.bpsdb2.callExecQuery(funckey, bindVar, DATABASE, indexLoop);
                sails.log.warn(prefix + 'Call exec query retry Call result::::::', resultRetryCallQuery)
                if (resultRetryCallQuery.ERR_CODE == 0) break



            }
            // sails.log.error('=============================cắm dây mạng lần 2');
            // await delay(10000)
            if (retryTimes == 0) {
                sails.log.warn(prefix + 'Call exec query retry fail with RETRY_TIMES_TTL-config and send email::::::')
                //send mail new
                let body = {
                    EMAIL_TO: EMAIL_TO,
                    TEMPLATE_ID: TEMPLATE_MAIL_ID,
                    REPLACEMENTS: {
                        MESSAGE: "<h1 style=color:red;> 172.17.20.29 (APIHOME) query DB2 error</h1>"
                            + "<p> " + error + "</p>"
                    }
                }
                const resultBodySENDMAIL = await sails.helpers.tps.callPostRequestApiNoAuth.with({
                    url: URL_API_MAIL,
                    token: '',
                    data: body,
                    isauth: "N"
                })
            }
            return exits.success(resultRetryCallQuery);
            //Reconnect DB2
        }
    }
};
