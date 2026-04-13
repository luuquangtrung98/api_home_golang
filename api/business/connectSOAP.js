var soap = require('soap');
const LOG_CLASS_TAG = 'connectSOAP:'
//hàm này trả về 1 connection pool
module.exports.createClient = function createClient(config) {
	return new Promise(function (resolve, reject) {
		try {
			soap.createClient(config.URL, function (err, client) {
				if (err) {
					err.message = LOG_CLASS_TAG + 'createClient:' + err.message
					sails.log.error("connectSOAP.createClient.:", err)
					reject(err)
				}
				resolve(client)
			});
		} catch (e) {
			sails.log.error("connectSOAP.createClient.:", e)
			reject(e)
		}
	})

}
