import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [uni()],
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern", // 强制使用现代API
        silenceDeprecations: ["legacy-js-api"], // 静默legacy-js-api警告
      },
    },
  },
});
