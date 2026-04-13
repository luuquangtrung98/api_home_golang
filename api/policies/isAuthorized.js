module.exports = function (req, res, next) {
  
  var token;
  if (req.headers && req.headers.authorization) {
    var parts = req.headers.authorization.split(' ');
    if (parts.length == 2) {
      var scheme = parts[0],
        credentials = parts[1];

      if (/^Bearer$/i.test(scheme)) {
        token = credentials;
      }
    } else {
      return res.json(401, { err: 'Format is Authorization: Bearer [token]' });
    }
  } else if (req.param('token')) {
    token = req.param('token');
    // We delete the token from param to not mess with blueprints
    delete req.query.token;
  } else {
    return res.json(401, { err: 'No Authorization header was found' });
  }
  //token uat
  let tps_token ='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJzdWJjYWlkYXVtYXkiLCJuYW1lIjoia2hvbmdjb3RlbmRhdW1haG9pIiwiaWF0IjoxLjUxNjIzOTAyMjY0NTY0ODhlKzQyfQ.cljTDWpPzyg5MBhozdzYYGmwSDTyo7beIJfYmmH2ofg'


  if(token==tps_token){
    return next();
  }else  return res.json(401, { err: 'Invalid Token!' });
  // jwToken.verify(token, function (err, token) {
  //   if (err) return res.json(401, { err: 'Invalid Token!' });
  //   req.token = token; // This is the decrypted token or the payload you provided
  //   next();
  // });
};
