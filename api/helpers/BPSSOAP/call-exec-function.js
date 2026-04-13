
var path = require('path')
var SOAPService = require(path.resolve(__dirname, '../../business/SOAPService.js'));
var prefix = 'Helper BPSSOAP === '

async function genResult(errCode, errMsg, data) {
    return { "ERR_CODE": errCode, "ERR_DESC": errMsg, "DT": data }
}
const ListUrlAPI = {
    SEND_SMS: {
        URL_NAME: '/service.asmx?WSDL',
        PARAMS: ["ACCOUNT", "PASSWORD", "CLIENTID", "MOBILE", "SMSTYPE", "SMS", "Err_Code", "Err_Msg"],
        FUNCTION_NAME: 'SendSMS'
    },
    CREATE_REPORT_WITH_DATA: {
        // URL_NAME: '/BDSService/BDSRptService.svc?wsdl',
        PARAMS: ["pv_fileid","pv_rptid","pv_extentionFile","pv_user_create","data","folder_date","Create_reportResult"],
        FUNCTION_NAME: 'Create_report_data'
    },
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
        }

    },


    exits: {

    },
    fn: async function (inputs, exits) {
        // sails.log.info(prefix + 'Call exec query inputs::::::', inputs)
        let { funckey, bindVar } = inputs
        try {
            let  LIST_PARAM  = bindVar
            let v_LIST_PARAM = LIST_PARAM ? LIST_PARAM : {}
            let obj = {}
            let API_NAME = funckey
            let isPass = true
            if (ListUrlAPI[API_NAME]) {
                let FUNCTIONNAME = ListUrlAPI[API_NAME].FUNCTION_NAME
                let PARAMSLIST = ListUrlAPI[API_NAME].PARAMS
                let length_LIST_PARAM = Object.keys(v_LIST_PARAM).length
                let length_PARAMSLIST = PARAMSLIST.length
                if (length_LIST_PARAM == length_PARAMSLIST) {
                    for (let index = 0; index < PARAMSLIST.length; index++) {
                        const element = PARAMSLIST[index];
                        if (LIST_PARAM.hasOwnProperty(element)) {
                            obj[element] = LIST_PARAM[element]
                        } else {
                            isPass = false
                            break
                        }
                    }
                    if (isPass) {
                        let type = API_NAME =="CREATE_REPORT_WITH_DATA"?"REPORT":"SMS"
                        var result = await SOAPService.callFunction(FUNCTIONNAME,
                            bindVar,
                            type
                        );
                        if (typeof (result) == 'Error') {
                            var restResult = genResult(-101333, 'SOAPService Error', result);
                            sails.log.error(prefix + 'Call exec function', 'funckey', funckey, 'Error', result);
                            return exits.success(restResult);
                        } else {
                            var EC = 0;
                            var EM = 'Success';
                            var restResult = await genResult(EC, EM, result);
                            // sails.log.info(prefix + 'Call exec function', 'funckey', funckey, 'result', restResult);
                            sails.log.info(prefix + 'Call exec function', 'funckey', funckey);
                            return exits.success(restResult);
                        }
                    } else {
                        let restResult = await genResult(-101333, 'BPSSOAP - Call exec function Error: ', 'Invalid parameter.::::' + LIST_PARAM);
                        sails.log.error(prefix + 'Call exec function', 'funckey', funckey, 'Error: Invalid parameter.::::' + LIST_PARAM);
                        return exits.success(restResult);
                    }

                } else {
                    let restResult = await genResult(-101333, 'BPSSOAP - Call exec function Error: ', 'Invalid parameter.::::' + LIST_PARAM);
                    sails.log.error(prefix + 'Call exec function', 'funckey', funckey, 'Error: Invalid parameter.::::' + LIST_PARAM);
                    return exits.success(restResult);
                }

            } else {
                let restResult = await genResult(-101333, 'BPSSOAP - Call exec function Error: ', 'Invalid funtion::::' + API_NAME);
                sails.log.error(prefix + 'Call exec function', 'funckey', funckey, 'Error: Invalid funtion::::' + API_NAME);
                return exits.success(restResult);
            }
        } catch (error) {
            sails.log.error(prefix + 'Call exec query', 'funckey', funckey, 'Exception', error);
            return exits.success(genResult(-101333, error.message, null));

        }
    }
};
