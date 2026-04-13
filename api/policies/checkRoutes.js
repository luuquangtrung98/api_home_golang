/**
 * is-logged-in
 *
 * A simple policy that allows any request from an authenticated user.
 *
 * For more about how to use policies, see:
 *   https://sailsjs.com/config/policies
 *   https://sailsjs.com/docs/concepts/policies
 *   https://sailsjs.com/docs/concepts/policies/access-control-and-permissions
 */
module.exports = async function (req, res, proceed) {
  sails.log.info('Check polices routes inputs::::::', req.url,',scope routes:',sails.config.custom.ISENABLEROUTES)
  let { ISENABLEROUTES } = sails.config.custom
  let url = req.url.toUpperCase();
  let aliasNameUrl = url.split("/")[1];
  if (ISENABLEROUTES[aliasNameUrl]) return proceed();
  else return res.forbidden();
};
