import { get, post } from '../common/request'
// export function getUserInfo(params) {
// 	try {
// 	    const result =  post('/api/monitorSnapshot/queryList',params)
//         return result
// 	  } catch (error) {
// 	    // 错误已在拦截器处理
// 	  }
// }
// https://api.weixin.qq.com/cgi-bin/token 



export function getLoginApi(params:Record<string, any>) {
	try {
	    const result =  get('https://api.weixin.qq.com/sns/jscode2session',
            {
                appid:"wxdc2ffe476228f0e0",
                secret:'911fb05a50cf2ea611a2e371b8558e3a',
                grant_type:'authorization_code',
                ...params
            }
            ,{ignoreBASEURL:true})
        return result
	  } catch (error) {
        console.log(error)
	  }
}
export function getAccessTokenApi(params?:Record<string, any>) {
    // 
	try {
	    const result =  get('https://api.weixin.qq.com/cgi-bin/token',{grant_type:"client_credential",appid:"wxdc2ffe476228f0e0",secret:'911fb05a50cf2ea611a2e371b8558e3a'},{ignoreBASEURL:true})
        return result
	  } catch (error) {
        console.log(error)
	  }
}
export function subscribeSendApi(params:Record<string, any>) {
	try {
        let {access_token,...rest} = params
	    const result =  post(`https://api.weixin.qq.com/cgi-bin/message/subscribe/send?access_token=${access_token}`,rest,{ignoreBASEURL:true})
        return result
	  } catch (error) {
        console.log(error)
	  }
}
export function getuserphonenumberApi(params:Record<string, any>) {
	try {
        let {access_token,...rest} = params
	    const result =  post(`https://api.weixin.qq.com/wxa/business/getuserphonenumber?access_token=${access_token}`,rest,{ignoreBASEURL:true})
        return result
	  } catch (error) {
        console.log(error)
	  }
}