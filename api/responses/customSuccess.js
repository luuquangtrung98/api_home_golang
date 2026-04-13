/**
 * api/responses/myResponse.js
 *
 * This will be available in controllers as res.myResponse('foo');
 */

module.exports =async function (message) {
    var req = this.req;
    var res = this.res;
    var { SignalType } = req
    var statusCode = 200;
    var strSuccessMessage = 'Success'
    var jsonRespone = {}
    switch (SignalType) {
        case 'TPS':
            jsonRespone.code = message.ERR_CODE ? message.ERR_CODE : 0
            jsonRespone.message = message.ERR_DESC ? message.ERR_DESC : strSuccessMessage
            jsonRespone.data = message
            break;
        case 'TTL':
            jsonRespone.code = message.errorCode ? message.errorCode : 0
            jsonRespone.message = message.errorMessage ? message.errorMessage : strSuccessMessage
            jsonRespone.data = message
            break;
        case 'TPB':
            jsonRespone.code = 200
            jsonRespone.message = strSuccessMessage
            jsonRespone.data = message
            break;
        case 'RSA':
            jsonRespone.code = message.errorCode ? message.errorCode : 0
            jsonRespone.message = message.errorMessage ? message.errorMessage : strSuccessMessage
            jsonRespone.data = message
            break;
        case 'EYEQTECH':
            jsonRespone.code = message.StatusCode ? message.StatusCode : 0
            jsonRespone.message = strSuccessMessage
            jsonRespone.data = message
            break;
        case 'FPT':
            jsonRespone.code = 200
            jsonRespone.message = strSuccessMessage
            jsonRespone.data = message
            break;
        case 'TPS_GETLISTORDERENQUIRY':
            jsonRespone.errorCode = message.ERR_CODE == "0" ? "OLS0000" : message.ERR_CODE
            jsonRespone.errorMessage = message.ERR_DESC
            jsonRespone.returnCode = 0
            jsonRespone.totalCount = message.DT ? message.DT.length > 0 ? message.DT[0].TOTAL : 0 : 0
            // jsonRespone.totalCount= message.DT ? message.DT[0].TOTAL : 0 
            jsonRespone.mvResult = message.ERR_CODE == "0" ? message.ERR_DESC : ""
            jsonRespone.mvOrderBeanList = message.ERR_CODE == "0" || message.ERR_CODE == "OLS0000" || message.ERR_CODE == "-999007" ? message.DT ? message.DT : [] : []
            break;
        case 'MPORDER_CHECKHUB':
            jsonRespone.errorCode = message.ERR_CODE == "0" ? "OLS0000" : "OLS0001"
            jsonRespone.errorMessage = message.ERR_DESC
            jsonRespone.returnCode = 0
            jsonRespone.totalCount = 0
            jsonRespone.mvResult = message.ERR_CODE == "0" ? "OLS0000" : "OLS0001"

            jsonRespone.mvOrderBeanList = [
                {
                    "message": message.DT.ERR_DESC,
                    "message_en": message.DT.ERR_DESC_EN
                }

            ]

            break;
        case "DOWNLOAD-FILE":
        //  const res1 = await fetch(message);

            return res.status(statusCode).download(message);
        case 'TNF':
            jsonRespone.code = 200
            jsonRespone.message = message
            break;
        default:
            break;
    }
    sails.log.warn('Response when success ' + SignalType + '::::::url:::', req.url)
    // sails.log.warn('Response when success ' + SignalType + '::::::url:::', req.url, ',Respone::::', jsonRespone)

    return res.status(statusCode).json(jsonRespone);
}