<template>
  <!-- multiple -->
  <view class="agree-box">
    <CustomCheckbox
      multiple
      v-model="agreedValue"
      :localdata="[
        {
          text: '我已经阅读并同意',
          value: 1,
        },
      ]"
      @change="onValueChanged"
    />
    <view class="agree-text" @click="agreedClick">《用户协议》</view>
  </view>
</template>

<script setup>
import CustomCheckbox from "@/components/customCheckbox.vue";
import { ref ,watch} from "vue";
// 定义 props
const props = defineProps({
    popupValue: {
    type: [Number],
    default: 0,
  },
});
const agreedValue = ref([0]);

const emit = defineEmits(["agreedCheckValue"]);

const onValueChanged = (e) => {
    console.log(e,'pppp');
}
const agreedClick = () => {
  uni.navigateTo({
    url: "/subpackages/agree/pages/index",
  });
};

watch(
  () => agreedValue.value,
  (newValue) => {
    emit("agreedCheckValue", newValue[0]);
  }
);
watch(
  () => props.popupValue,
  (newPopupValue) => {
    if (newPopupValue === 0 &&agreedValue.value) {
      agreedValue.value = [0];
    }
  },
//   { immediate: true } // 如果需要在初始化时也执行一次，可以加上 immediate: true
);
</script>
<style lang="scss" scoped>
.agree-box {
  display: flex;
  align-items: center;
}
.agree-text {
  margin-left: -46rpx;
  font-size: 14px;
  color: $primary-color;
}
</style>
