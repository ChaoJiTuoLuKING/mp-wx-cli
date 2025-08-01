<script setup lang="ts">
import permission from "@/common/permission";
import { onLaunch, onShow, onHide } from "@dcloudio/uni-app";
onLaunch(() => {
  console.log("App Launch");

  // 监听页面跳转
    // uni.addInterceptor("navigateTo", {
    //   invoke: (args) => {
    //     console.log(permission.isNeedLogin(args.url) && !permission.checkLogin(),"navigateTo", args);
    //     // 检查目标页面是否需要登录
    //     if (permission.isNeedLogin(args.url) && !permission.checkLogin()) {
    //       // 未登录且需要登录权限，跳转到登录页
    //       permission.redirectToLogin();
    //       return false; // 阻止原跳转
    //     }
    //     return args; // 继续原跳转
    //   },
    // });
    // uni.addInterceptor("switchTab", {
    //   invoke: (args) => {
    //     console.log("switchTab", args);

    //     // 检查目标页面是否需要登录
    //     if (permission.isNeedLogin(args.url) && !permission.checkLogin()) {
    //       // 未登录且需要登录权限，跳转到登录页
    //       permission.redirectToLogin();
    //       return false; // 阻止原跳转
    //     }
    //     return args; // 继续原跳转
    //   },
    // });
});
onShow(() => {
  console.log("App Show");
});
onHide(() => {
  console.log("App Hide");
});
</script>
<style>
/* @import "@/styles/global.scss"; */
/* @import "@/styles/global.scss"; */

</style>



