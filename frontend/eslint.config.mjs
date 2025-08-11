import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

//const eslintConfig = [...compat.extends("next/core-web-vitals")];
// Extend the base config
const eslintConfig = [
  ...compat.extends("next/core-web-vitals"),

  // 👇 Add override for the rule here
  {
    rules: {
      "@next/next/no-img-element": "off", // ✅ disables the rule
      'react-hooks/exhaustive-deps': 'off',      // ⚠️ disable missing dependency warnings in useEffect
      'react/no-unescaped-entities': 'off',
    },
  },
];


export default eslintConfig;
