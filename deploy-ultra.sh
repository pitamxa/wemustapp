#!/bin/bash

# ==========================
# 配置区
# ==========================
# GitHub 仓库 URL
GITHUB_REPO="https://github.com/pitamxa/my-react-app"

# 本地项目目录（根目录）
PROJECT_DIR="."

# Netlify 站点基础名称，每个分支会自动加后缀
NETLIFY_SITE_BASE="my-app"

# 默认分支（用于主分支生产部署）
MAIN_BRANCH="main"

# ==========================
# 开始执行
# ==========================
cd "$PROJECT_DIR" || exit
echo "📁 进入项目目录: $PROJECT_DIR"

# ==========================
# 检测项目类型
# ==========================
if [ -f "package.json" ]; then
  if grep -q '"react"' package.json; then
    PROJECT_TYPE="react"
    BUILD_DIR="build"
  elif grep -q '"vue"' package.json; then
    PROJECT_TYPE="vue"
    BUILD_DIR="dist"
  else
    PROJECT_TYPE="static"
    BUILD_DIR="."
  fi
else
  echo "❌ 没有找到 package.json，假设为静态 HTML 项目"
  PROJECT_TYPE="static"
  BUILD_DIR="."
fi

echo "⚡ 项目类型检测: $PROJECT_TYPE"

# ==========================
# 安装依赖 & 打包
# ==========================
if [ "$PROJECT_TYPE" != "static" ]; then
  echo "📦 安装依赖..."
  npm install
  echo "🚀 打包项目..."
  npm run build
fi

# ==========================
# Git 提交
# ==========================
if [ ! -d ".git" ]; then
  echo "✨ 初始化 Git 仓库"
  git init
  git branch -M "$MAIN_BRANCH"
  git remote add origin "$GITHUB_REPO"
fi

# 获取当前分支
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "$MAIN_BRANCH")
echo "🔀 当前分支: $CURRENT_BRANCH"

# 提交本地代码
echo "💾 提交代码到 GitHub"
git add .
git commit -m "Deploy $(date +'%Y-%m-%d %H:%M:%S')" 2>/dev/null || echo "没有改动可提交"
git push -u origin "$CURRENT_BRANCH"

# ==========================
# 部署到 Netlify
# ==========================
# Netlify 站点名称 = 基础名 + 分支名
NETLIFY_SITE_NAME="${NETLIFY_SITE_BASE}-${CURRENT_BRANCH}"

echo "🌐 检查 Netlify 站点是否存在: $NETLIFY_SITE_NAME"
SITE_ID=$(netlify sites:list --json | jq -r ".[] | select(.name==\"$NETLIFY_SITE_NAME\") | .id")

if [ -z "$SITE_ID" ]; then
  echo "✨ 站点不存在，正在创建 Netlify 站点: $NETLIFY_SITE_NAME"
  SITE_ID=$(netlify sites:create --name "$NETLIFY_SITE_NAME" --json | jq -r '.id')
else
  echo "✅ 站点已存在: $NETLIFY_SITE_NAME"
fi

# 部署
echo "🚀 部署到 Netlify..."
DEPLOY_OUTPUT=$(netlify deploy --dir="$PROJECT_DIR/$BUILD_DIR" --site="$SITE_ID" --prod --json)

# 获取生产 URL
PROD_URL=$(echo "$DEPLOY_OUTPUT" | jq -r '.url')

echo "✅ 部署完成！"
echo "🌟 生产环境访问 URL: $PROD_URL"
echo "📌 分支 $CURRENT_BRANCH 已部署到 Netlify"