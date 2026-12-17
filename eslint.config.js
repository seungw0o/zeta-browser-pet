import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  // 빌드 결과물과 WXT가 자동 생성하는 파일은 검사하지 않음
  { ignores: [".output/", ".wxt/"] },
  tseslint.configs.recommended,
);
