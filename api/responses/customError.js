/**
 * api/responses/myResponse.js
 *
 * This will be available in controllers as res.myResponse('foo');
 */

module.exports = function (error) {
    var req = this.req;
    var res = this.res;
    var { SignalType } = req
    var statusCode = error.statusCode ? error.statusCode : 500;
    var errorCode = error.errorCode ? error.errorCode : 500;
    var errorMessage
    if (error.problems || error.message) errorMessage = error.problems ? error.problems : error.message
    else errorMessage = null
    let jsonRespone = {
        code: errorCode,
        message: errorMessage,
        data: error.data ? error.data : undefined
    }
    sails.log.warn('Response when error ' + SignalType + '::::::url:::', req.url, ',Respone::::', jsonRespone)

    return res.status(statusCode).json(jsonRespone);
}