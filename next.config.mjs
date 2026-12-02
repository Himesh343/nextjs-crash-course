import { codeInspectorPlugin } from "code-inspector-plugin";

const antigravityBin = "C:\\Users\\user\\AppData\\Local\\Programs\\Antigravity IDE\\bin\\antigravity-ide.cmd";
process.env.CODE_EDITOR = antigravityBin;

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  turbopack: {
    rules: codeInspectorPlugin({
      bundler: "turbopack",
      editor: antigravityBin,
    }),
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.plugins.push(
        codeInspectorPlugin({
          bundler: "webpack",
          editor: antigravityBin,
        })
      );
    }
    return config;
  },
};

export default nextConfig;
