// ==UserScript==
// @name         Save Huawei Doc
// @namespace    https://developer.huawei.com/
// @version      2025-06-16
// @description  try to take over the world!
// @author       Otto
// @match        https://developer.huawei.com/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// ==/UserScript==

/* eslint-disable no-console */
// import debug from 'debug'
import TurndownService from 'turndown'

// const log = debug('yh_script')
const log = console.log

const cssSelector = '.markdown-body' // 例如: '#post-content', '.main-article'
const titleSelector = 'h1.doc-title'

log(TurndownService)

function mainFunction() {
  const turndownService = new TurndownService({ headingStyle: 'atx' })

  const targetElement = document.querySelector(cssSelector)

  if (targetElement) {
    const htmlContent = targetElement.innerHTML
    let markdown = turndownService.turndown(htmlContent)
    const title = document.querySelector(titleSelector)!.textContent
    const category = (Array.from(document.querySelectorAll('.doc-header-bread nz-breadcrumb-item')) ?? []).map(i => i.textContent).join('-').replaceAll(' ', '').replaceAll('\n', '')

    markdown = `# ${title}\n\n${category}\n\n${markdown}`
 
    // 生成 md 文本文件提供下载
    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${category}.md`
    a.click()
  }
  else {
    console.error(
      `错误：找不到目标元素。请检查您的 CSS 选择器 '${cssSelector}' 是否正确。`,
    )
  }
}

// 创建并添加触发按钮20234

const btn = document.createElement('button')
btn.textContent = 'D'

btn.style.position = 'fixed'
btn.style.bottom = '140px'
btn.style.right = '25px'
btn.style.zIndex = '9999'
btn.style.width = '30px'
btn.style.height = '30px'
btn.style.borderRadius = '50%'
btn.style.border = '1px solid #999'
btn.style.backgroundColor = '#ffffff'
btn.addEventListener('click', mainFunction)

document.body.appendChild(btn)
