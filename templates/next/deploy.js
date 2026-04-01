#!/bin/bash

# Next.js Standalone 部署脚本
# 使用方法: node deploy.js

import { execSync } from "child_process";
import { existsSync, cpSync, rmSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const STANDALONE_DIR = join(__dirname, ".next", "standalone", "templates", "next");
const STATIC_SRC = join(__dirname, ".next", "static");
const PUBLIC_SRC = join(__dirname, "public");
const STATIC_DEST = join(STANDALONE_DIR, ".next", "static");
const PUBLIC_DEST = join(STANDALONE_DIR, "public");

console.log("🚀 开始部署 Next.js 应用...\n");

// 1. 清理旧的构建
console.log("📦 清理旧构建...");
if (existsSync(join(__dirname, ".next"))) {
  rmSync(join(__dirname, ".next"), { recursive: true, force: true });
}

// 2. 构建项目
console.log("🔨 构建项目...");
execSync("pnpm build", { stdio: "inherit" });

// 3. 复制静态文件
console.log("\n📁 复制静态资源...");

if (existsSync(STATIC_SRC)) {
  cpSync(STATIC_SRC, STATIC_DEST, { recursive: true });
  console.log("   ✅ static 文件已复制");
} else {
  console.log("   ⚠️  没有 static 文件");
}

if (existsSync(PUBLIC_SRC)) {
  cpSync(PUBLIC_SRC, PUBLIC_DEST, { recursive: true });
  console.log("   ✅ public 文件已复制");
} else {
  console.log("   ⚠️  没有 public 文件");
}

// 4. 输出部署信息
console.log("\n" + "=".repeat(50));
console.log("🎉 构建完成！");
console.log("=".repeat(50));
console.log("\n部署步骤:");
console.log(`1. cd ${STANDALONE_DIR}`);
console.log("2. pnpm install --prod");
console.log("3. pnpm start");
console.log("\n或使用 Docker:");
console.log(`1. cd ${STANDALONE_DIR}`);
console.log("2. docker build -t my-app .");
console.log("3. docker run -p 3000:3000 my-app");
console.log("\n环境变量 (可选):");
console.log("  PORT=3000");
console.log("  HOSTNAME=0.0.0.0");
