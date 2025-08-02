#!/usr/bin/env bun

// 这个脚本用于在构建后处理文件，添加 Tampermonkey 脚本的顶部注释

import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { cwd, exit } from 'node:process'

// 读取源文件和目标文件
const sourceFile = join(cwd(), 'index.ts')
const targetFile = join(cwd(), 'dist', 'index.js')

// 读取源文件内容
const sourceContent = readFileSync(sourceFile, 'utf-8')

// 提取 Tampermonkey 元数据注释块
const metadataMatch = sourceContent.match(/\/\/ ==UserScript==[\s\S]*?\/\/ ==\/UserScript==/)
const metadata = metadataMatch ? metadataMatch[0] : ''

if (!metadata) {
  console.error('❌ 未找到 Tampermonkey 脚本的顶部注释')
  exit(1)
}

// 读取目标文件内容
const targetContent = readFileSync(targetFile, 'utf-8')

// 将元数据注释添加到文件开头
const newContent = `${metadata}\n\n${targetContent}`

// 写回文件
writeFileSync(targetFile, newContent)

// 使用允许的 console 方法
console.warn('✅ 成功保留了 Tampermonkey 脚本的顶部注释')
