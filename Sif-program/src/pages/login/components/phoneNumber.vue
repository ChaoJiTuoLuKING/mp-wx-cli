<template>
  <!-- :disabled="loading" -->
  <view class="login-phone-container">
    <button
      class="login-btn login-phone"
      :open-type="agreedValue === 1 ? 'getPhoneNumber' : undefined"
      @click="handlePhoneNumber"
      @getphonenumber="getPhoneNumber"
    >
      <!-- <view v-if="loading" class="loading-icon"></view> -->
      <!-- <text class="login-phone-text">{{ loading ? "登录中..." : "手机号一键登录" }}</text> -->
      <text class="login-phone-text">{{ "手机号一键登录" }}</text>
    </button>
  </view>
</template>

<script lang="ts" setup>
import { useUserStore } from "@/stores/user";
import { getuserphonenumberApi, getAccessTokenApi } from "@/api";

const userStore = useUserStore();

// 定义 props
const props = defineProps({
  agreedValue: {
    type: [Number],
    default: 0,
  },
  handleClose: {
    type: Function,
    default: () => {},
  },
  getWxLogin: {
    type: Function,
    default: () => {},
  },
});

const getuserphonenumber = async (data = {}) => {
  try {
    let params = {
      access_token: userStore?.access_token,
      ...data,
    };
    let result: any = await getuserphonenumberApi(params);
    if (result.errcode) {
      return;
    }
    userStore.setPhoneInfo(result.phone_info);
    console.log("getuserphonenumber", userStore);
    props.getWxLogin()
    // props.handleClose();
    return result;
  } catch (error) {
    console.error("获取手机号失败", error);
  }
};
const getPhoneNumber = (value: Record<string, any>) => {
  let code = value.detail.code;
  let errMsg = value?.detail?.errMsg;
  if (errMsg === "getPhoneNumber:fail user deny") {
    props.handleClose();
    return;
  }
  getuserphonenumber({ code });
  console.log("getPhoneNumber", value);
};
const handlePhoneNumber = () => {
  if (props.agreedValue !== 1) {
    uni.showToast({
      title: "请先同意协议",
      icon: "none",
    });
    return;
  }
};
</script>
<style lang="scss" scoped>
.login-phone-container {
  display: flex;
  align-items: center;
  flex-direction: column;
  .login-btn {
    width: 80%;
    height: 90rpx;
    margin: 30rpx 0;
    border-radius: 45rpx;
    color: white;
    font-size: 32rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 10rpx 20rpx $primary-color;
    border: none;
    outline: none;
  }
  .login-phone {
    box-shadow: 0 10rpx 20rpx $text-color-secondary;

    .login-phone-text {
      color: $text-color;
    }
  }
}
</style>
