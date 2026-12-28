import next from "eslint-config-next/core-web-vitals";

const config = [
  { ignores: [".next/**", "out/**"] },
  ...next,
  { rules: { "react/no-unescaped-entities": "off" } },
];

export default config;
