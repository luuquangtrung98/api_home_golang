var path = require('path')
var connectOra = require(path.resolve(__dirname, './connectOraDb.js'));
var pool={};
var foCmdCache = [];
var { CURSOR, BUFFER } = connectOra
var emirToken = "";
var bondApiToken = "";


module.exports.setEmirToken = function setEmirToken(token) {
    emirToken = token;
}
module.exports.getEmirToken = function getEmirToken() {
    return emirToken;
}

module.exports.setBondApiToken = function setBondApiToken(token) {
    bondApiToken = token;
}
module.exports.getBondApiToken = function getBondApiToken() {
    return bondApiToken;
}

module.exports.setPool = function setPool(poolPara,DBNAME) {
    pool[DBNAME] = poolPara
}

module.exports.setFoCmdCache = function setFoCmdCache(cmds) {
    sails.log.info("setFoCmdCache.:Size=", cmds.length);
    foCmdCache = cmds;
}
module.exports.getStatementCache = function getStatementCache(fundkey) {
    if (foCmdCache) {
        var record = foCmdCache.find(function (element) {
            return element.CMDCODE.toUpperCase() == fundkey.toUpperCase();
        });
					 
								 
        if (record) return record.CMDTEXT;
			 
				 
								   
			 
		 
        return "ERR::::Not Statement";
    }
    return "ERR::::Not Statement Cache Init";
}
function getColname(metaData) {
    var col = [];
    for (var colname of metaData) {
        col.push(colname.name);
    }
    return col;
}
async function fetchRowsFromRS(resultSet, rowsArr) {
    try {
        var rows = await resultSet.getRows(1000);
        if (rows.length > 0) {
            rows.forEach(function (row) {
                rowsArr.push(row);
            });
            if (rows.length === 1000)
                return await fetchRowsFromRS(resultSet, rowsArr);
            else {
                await resultSet.close();
                return rowsArr;
            }
        } else {
            await resultSet.close();
            return rowsArr;
        }
    } catch (e) {
        await resultSet.close();
        sails.log.error('DBService.fetchRowsFromRS', 'error', e)
        return e;
    }
}
function execute(sql, bindParams, options, connection) {
    let { queueTimeout } = sails.config.custom.connections.Oracle
    return new Promise(function (resolve, reject) {
        try {
            connection.execute(sql, bindParams, options, function (err, results) {
                sails.log.info('DBService.execute', sql, (err) ? ('\nError:' + err) : '');
                if (err) {
                    reject(err);
                } else {
                    resolve(results);
                }
                clearTimeout(t);

            });
            const t = setTimeout(() => {
                connection.break(); // is supposed to call the execute callback with an error
                let error = {
                    message: 'Timeout when call database'
                }
                reject(error)
            }, queueTimeout);
        } catch (e) {
            sails.log.error('DBService.execute', sql, 'bindParams', bindParams, 'error', e)
            reject(e)
        }
    });
}
module.exports.execProcedure = function execProcedureSync(sql, bindParams, options,DBNAME) {
    // sails.log.debug(LogHelper.Start('DBService.execProcedure', 'sql', sql, 'bindParams', bindParams, 'options', options));
    return new Promise(async function (resolve, reject) {
        try {
            if (!pool[DBNAME]) {
                reject(new Error('No connection pool'));
            } else {
                var conn = await connectOra.getConnection(pool[DBNAME]);


                try {
                    var results = await execute(sql, bindParams, options, conn);
                    // sails.log.debug(LogHelper.Add('DBService.execProcedure', typeof (results)));
                    for (var attributename in bindParams) {
                        if (bindParams[attributename] && bindParams[attributename].type && bindParams[attributename].type === CURSOR) {
                            var temp = {};
                            temp.col = getColname(results.outBinds[attributename].metaData);
                            var rows = [];
                            var rowsArr = await fetchRowsFromRS(results.outBinds[attributename], rows);
                            if (rowsArr instanceof Error) {
                                await connectOra.releaseConnection(conn);
                                reject(rowsArr);
                            } else {
                                temp.rows = rowsArr;
                                results.outBinds[attributename] = temp;
                            }
                        } else if (bindParams[attributename] && bindParams[attributename].type && bindParams[attributename].type === BUFFER) {

                            results.outBinds[attributename] = results.outBinds[attributename].toString('base64');
                        }

                    }
                    // sails.log.debug(LogHelper.Add('DBService.execProcedure', 'sql', sql, 'bindParams', bindParams, 'options', options, 'results', results));
                    var commit = await conn.commit();
                    await connectOra.releaseConnection(conn);
                    resolve(results.outBinds);
                } catch (err) {
                    sails.log.error('DBService.execProcedure.execute.trycatch', sql, 'bindParams', bindParams, 'error', err)
                    await connectOra.releaseConnection(conn);
                    reject(err);
                }
            }
        } catch (e) {
            sails.log.error('DBService.execProcedure.trycatch', sql, 'bindParams', bindParams, 'error', e)
            reject(e)
        }
    });
}




async function fetchRowsFromRS_SQL(resultSet, rowsArr) {
    try {
        var rows = resultSet;
        if (rows.length > 0) {
            rows.forEach(function (row) {
                rowsArr.push(row);
            });
            // if (rows.length === 1000)
            //     return await fetchRowsFromRS(resultSet, rowsArr);
            // else {
            //     await resultSet.close();
            //     return rowsArr;
            // }
            return rowsArr;
        } else {
            await resultSet.close();
            return rowsArr;
        }
    } catch (e) {
        await resultSet.close();
        sails.log.error('DBService.fetchRowsFromRS', 'error', e)
        return e;
    }
}
module.exports.execProcedureSQL = function execProcedureSync(sql, bindParams, options,DBNAME) {
    // sails.log.debug(LogHelper.Start('DBService.execProcedure', 'sql', sql, 'bindParams', bindParams, 'options', options));
    return new Promise(async function (resolve, reject) {
        try {
            if (!pool[DBNAME]) {
                reject(new Error('No connection pool'));
            } else {
                var conn = await connectOra.getConnection(pool[DBNAME]);


                try {
                    var results = await execute(sql, {}, options, conn);
                    // sails.log.debug(LogHelper.Add('DBService.execProcedure', typeof (results)));

                    if (results.rows.length > 0) {
                        for (var attributename in bindParams) {
                            if (bindParams[attributename] && bindParams[attributename].type && bindParams[attributename].type === CURSOR) {
                                var temp = {};
                                temp.col = getColname(results.metaData);
                                var rows = [];
                                var rowsArr = await fetchRowsFromRS_SQL(results.rows, rows);
                                if (rowsArr instanceof Error) {
                                    await connectOra.releaseConnection(conn);
                                    reject(rowsArr);
                                } else {
                                    temp.rows = rowsArr;
                                    results.metaData = temp;
                                    // sails.log.error("results.metaData: ",results.metaData)
                                }
                            } else if (bindParams[attributename] && bindParams[attributename].type && bindParams[attributename].type === BUFFER) {

                                results.outBinds[attributename] = results.outBinds[attributename].toString('base64');
                            }

                        }
                        // sails.log.debug(LogHelper.Add('DBService.execProcedure', 'sql', sql, 'bindParams', bindParams, 'options', options, 'results', results));
                    }
                    else {
                        results.metaData = [];
                    }
                    var commit = await conn.commit();
                    await connectOra.releaseConnection(conn);
                    if (results && results.outBinds) {
                        resolve(results.outBinds);
                    }
                    else {
                        resolve(results.metaData);
                    }
                } catch (err) {
                    sails.log.error('DBService.execProcedure.execute.trycatch', sql, 'bindParams', bindParams, 'error', err)
                    await connectOra.releaseConnection(conn);
                    reject(err);
                }
            }
        } catch (e) {
            sails.log.error('DBService.execProcedure.trycatch', sql, 'bindParams', bindParams, 'error', e)
            reject(e)
        }
    });
}






