var client
// const soap = require('strong-soap').soap;
var soap = require('soap');
module.exports.setClient = function setClient(clientPara) {
    client = clientPara
}

module.exports.callFunction = async function callFunction(function_name, bindParams, type) {
    return new Promise(function (resolve, reject) {
        try {
            var url = sails.config.custom.connections.SOAP_REPORT.URL;
            var options = {
                wsdl_options: {
                    forever: true,
                    rejectUnauthorized: false,
                    strictSSL: false,
                }
            };
            if (type == "REPORT") {
                try {
                    //sails.config.custom.connections.SOAP_REPORT.URL
                    soap.createClient(url, options, function (err, client_soap) {
                        try {
                            // console.log("function_name: ", client_soap['Create_report_data']);
                            client_soap[function_name](bindParams, function (err, result) {
                                if (err) {
                                    console.log("error=======================================:",err);
                                    // console.log("error=======================================:",err);
                                    reject(err);
                                }
                                resolve(result);
                            });
                        } catch (err) {
                            // sails.log.error('Trung log SOAPService.callFunction execute funtion exception ', function_name, 'bindParams', bindParams)
                            console.log("error=======================================:",err);
                            reject(err);
                        }
                    });
                } catch (error) {
                    sails.log.error('Trung log catch= error==========================', error);
                    reject(error);
                }
            }
            else {
                if (!client) {
                    reject(new Error('No connection client'));
                } else {
                    try {
                        client[function_name](bindParams, function (err, result) {
                            if (err) {
                                sails.log.error('SOAPService.callFunction', function_name, 'bindParams', bindParams, 'err', err)
                                reject(err);
                            }
                            resolve(result);
                        });
                    } catch (err) {
                        sails.log.error('SOAPService.callFunction execute funtion exception ', function_name, 'bindParams', bindParams, 'err', err)
                        reject(err);
                    }
                }
            }

        } catch (e) {
            sails.log.error('SOAPService.callFunction exception ', function_name, 'bindParams', bindParams, 'error', e)
            reject(e)
        }
    });
}









