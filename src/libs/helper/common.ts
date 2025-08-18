// import { deleteCookie } from 'cookies-next';
// import Router from 'next/router';

// /** Log data for debugging purpose
//  * Only work when in DEV env
//  */
// const consoleLogData = (...args) => {
//   const theEnv = process.env.ENV;
//   if (theEnv == 'dev') {
//     console.log(...args);
//   }
// }

/** logout user */
// const logout = () => {
//   deleteCookie('token')
//   deleteCookie('refresh_token')
//   localStorage.removeItem('user')
//   return Router.push('/auth/login')
// }

/* const getResponseOnError = (err:any) => {
  if(!err.response && !err.data)
    return { success: false, message: "Server is temporarily down. Please contact admin." };
  const responseObject = err.response ? err.response.data : err.data;
  if (responseObject.validation) {
    let key = '';
    if(responseObject.validation.body){
      key = responseObject.validation.body.keys[0].split('_');
    }
    else if(responseObject.validation.query){
      key = responseObject.validation.query.keys[0].split('_');
    }
    else if(responseObject.validation.params){
      key = responseObject.validation.params.keys[0].split('_');
    }
    // key = key.join(' ');
    responseObject.message = `Please provide a valid ${key}!`
  }
  let { success, message , data } = responseObject;
  return { success, message , data}
} */

export {};
