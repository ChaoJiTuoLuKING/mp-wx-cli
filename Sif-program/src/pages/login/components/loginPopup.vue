<template>
  <uni-popup ref="popup" type="bottom" :safe-area="false" :is-mask-click="false">
    <view class="login-content">
      <view class="login-header-box">
        <text class="login-header-title">登录账号</text>
        <uni-icons
          type="closeempty"
          size="30"
          class="login-header-close"
          @click="handleClose"
        ></uni-icons>
      </view>

      <view class="login-content-wrap">
        <WxLogin class="login-wrap" :agreedValue="agreedValue" :handleClose="handleClose" :getWxLogin="getWxLogin"></WxLogin>
        <PhoneNumber class="login-wrap" :agreedValue="agreedValue" :handleClose="handleClose" :getWxLogin="getWxLogin"></PhoneNumber>
        <AgreeCheckBox
          :popupValue="popupValue"
          @agreedCheckValue="handleAgreedValue"
        ></AgreeCheckBox>
      </view>
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { ref ,onMounted } from "vue";
import AgreeCheckBox from "./agreeCheckBox.vue";
import PhoneNumber from "./phoneNumber.vue";
import WxLogin from "./wxLogin.vue";
import { getLoginApi,getAccessTokenApi } from "@/api/index";
import { useUserStore } from "@/stores/user";


const userStore = useUserStore();
const popup = ref(null);
const agreedValue = ref(0);
const popupValue = ref(0);
const handleClose = () => {
  popupValue.value = 0;
  uni.showTabBar({
    animation: true,
  });
  popup?.value?.close?.();
};
const handleAgreedValue = (value: number) => {
  agreedValue.value = value;
};
const goHomeRouter = () => {
  uni.switchTab({
    url: "/pages/home/index",
    success: () => {
      handleClose();
      console.log("成功跳转到订阅页面");
    },
    fail: (err) => {
      console.error("跳转失败", err);
      uni.showToast({
        title: "跳转失败",
        icon: "none",
      });
    },
  });
};
const loginMessageError = (error: Record<string, any> = {}) => {
  uni.showToast({
    title: error.message || "登录失败",
    icon: "none",
  });
};
const getSession = async (res: Record<string, any>) => {
  let result = await getLoginApi({ js_code: res.code });
  if (result.errcode) {
    return;
  }
  userStore.setOpenid(result.openid);
  userStore.setSessionKey(result.session_key);
  return result;
};
const getAccessToken = async () => {
  try {
    const res: any = await getAccessTokenApi();
    userStore.setAccessToken(res.access_token);
  } catch (error) {
    console.error("获取token失败", error);
  }
};
const getWxLogin = async () => {
  uni.login({
    provider: "weixin",
    success: async (res) => {
      try {
        let result = await getSession(res);
        if (result && result.openid) {
          uni.showToast({
            title: "登录成功",
            icon: "none",
          });
          handleClose();
          //   goHomeRouter();//跳转订阅页面
        } else {
          loginMessageError();
        }
      } catch (error) {
        loginMessageError(error);
      }
    },
    fail: (err) => {
      loginMessageError(err);
    },
  });
};
// 都需要放在服务器请求
onMounted(() => {
    if(!userStore.access_token){
             getAccessToken();
        }

});
// 暴露方法对外调用
defineExpose({
  open: (type) => {
    if (popup.value) {
      popupValue.value = 1;
      popup.value.open(type);
    }
  },
  close: () => {
    if (popup.value) {
      handleClose();
    }
  },
  popup: popup, // 直接暴露 popup 引用
});
</script>
<style lang="scss" scoped>
.login-content {
  // text-align: center;
  min-height: 200rpx;
  display: flex;
  flex-direction: column;
  background-color: $tip-border-color;
  border-radius: 20rpx 20rpx 0 0;
  .login-header-box {
    border-radius: 20rpx 20rpx 0 0;

    width: 100%;
    background-color: $white-text-color;
    color: $text-color;
    font-size: 36rpx;
    height: 100rpx;
    line-height: 100rpx;
    margin: auto;
    text-align: center;
    display: flex;
    flex-direction: row;
    position: relative;
    .login-header-title {
      margin: auto;
    }
    .login-header-close {
      position: absolute;
      right: 20rpx;
    }
  }
  .login-content-wrap {
    width: 100%;
    min-height: 300rpx;
    display: flex;
    align-items: center;
    flex-direction: column;
    margin-bottom: 60rpx;
    .login-wrap{
        width:100%
    }
  }
}

.login-btn:active {
  opacity: 0.9;
  transform: translateY(4rpx);
}

.login-btn[disabled] {
  opacity: 0.7;
}
</style>
