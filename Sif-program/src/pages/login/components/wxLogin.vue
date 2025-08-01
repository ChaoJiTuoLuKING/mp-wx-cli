<template>
  <view class="login-container">
    <button
      class="login-btn"
      @click="handleLogin"
      :disabled="loading"
      :style="{ backgroundColor: loading ? '#b0e4c8' : '#07C160' }"
    >
      <view v-if="loading" class="loading-icon"></view>
      <text>{{ loading ? "登录中..." : "微信一键登录" }}</text>
    </button>
  </view>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { useUserStore } from "@/stores/user";

const loading = ref(false);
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
  getWxLogin:{
    type: Function,
    default: () => {}
  }
});

const loginMessageError = (error: Record<string, any> = {}) => {
  uni.showToast({
    title: error.message || "登录失败",
    icon: "none",
  });
};
const getWxUserInfo = async () => {
  let result = await uni.getUserInfo({
    provider: "weixin",
  });
  userStore.setUserInfo(result?.rawData ? JSON.parse(result.rawData) : {});
};
const handleLogin = async () => {
  if (props.agreedValue !== 1) {
    uni.showToast({
      title: "请先同意协议",
      icon: "none",
    });
    return;
  }
  loading.value = true;
  try {
    await getWxUserInfo();
    await props.getWxLogin();
  } catch (error) {
    loginMessageError(error);
  } finally {
    loading.value = false;
  }
};
</script>
<style lang="scss" scoped>
.login-container {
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
}
</style>
