import fs from 'fs-extra'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import prompts from 'prompts'
import minimist from 'minimist'
import {
  blue,
  cyan,
  green,
  magenta,
  red,
  reset,
  yellow,
  bold
} from 'kolorist'

const argv = minimist(process.argv.slice(2), { string: ['_'] })
const cwd = process.cwd()
const __dirname = path.dirname(fileURLToPath(import.meta.url))

const FRAMEWORKS = [
  {
    name: 'vue',
    display: 'Vue 3',
    color: green,
    description: 'Vue 3 + Vite + TypeScript + Vue Router + Pinia + Axios + TailwindCSS'
  },
  {
    name: 'react',
    display: 'React 18',
    color: cyan,
    description: 'React 18 + Vite + TypeScript + React Router + Zustand + Axios + TailwindCSS'
  },
  {
    name: 'next',
    display: 'Next.js 15',
    color: magenta,
    description: 'Next.js 15 + App Router + TypeScript + Zustand + Axios + TailwindCSS + i18n + @lvetechs/ui-lib'
  }
]

const FEATURES = {
  vue: [
    { name: 'eslint', display: 'ESLint + Prettier', default: true },
    { name: 'husky', display: 'Husky + lint-staged (Git Hooks)', default: false }
  ],
  react: [
    { name: 'eslint', display: 'ESLint + Prettier', default: true },
    { name: 'husky', display: 'Husky + lint-staged (Git Hooks)', default: false }
  ],
  next: [
    { name: 'eslint', display: 'ESLint + Prettier', default: true }
  ]
}

function isValidPackageName(projectName) {
  return /^(?:@[a-z\d\-*~][a-z\d\-*._~]*\/)?[a-z\d\-~][a-z\d\-._~]*$/.test(projectName)
}

function toValidPackageName(projectName) {
  return projectName
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/^[._]/, '')
    .replace(/[^a-z\d\-~]+/g, '-')
}

function isEmpty(dirPath) {
  const files = fs.readdirSync(dirPath)
  return files.length === 0 || (files.length === 1 && files[0] === '.git')
}

function copyDir(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true })
  for (const file of fs.readdirSync(srcDir)) {
    const srcFile = path.resolve(srcDir, file)
    const destFile = path.resolve(destDir, file)
    copy(srcFile, destFile)
  }
}

function copy(src, dest) {
  const stat = fs.statSync(src)
  if (stat.isDirectory()) {
    copyDir(src, dest)
  } else {
    fs.copyFileSync(src, dest)
  }
}

/**
 * 递归替换目录下所有文本文件中的占位符
 */
function replaceInFiles(dir, replacements) {
  const textExts = [
    '.html', '.ts', '.tsx', '.js', '.jsx', '.vue', '.json',
    '.css', '.scss', '.less', '.md', '.yaml', '.yml', '.env'
  ]

  function walk(currentDir) {
    for (const file of fs.readdirSync(currentDir)) {
      const filePath = path.join(currentDir, file)
      const stat = fs.statSync(filePath)

      if (stat.isDirectory()) {
        // 跳过 node_modules
        if (file === 'node_modules') continue
        walk(filePath)
      } else {
        const ext = path.extname(file).toLowerCase()
        // 只处理文本文件
        if (!textExts.includes(ext) && file !== '.gitignore') continue

        let content = fs.readFileSync(filePath, 'utf-8')
        let changed = false

        for (const [placeholder, value] of Object.entries(replacements)) {
          if (content.includes(placeholder)) {
            content = content.replaceAll(placeholder, value)
            changed = true
          }
        }

        if (changed) {
          fs.writeFileSync(filePath, content, 'utf-8')
        }
      }
    }
  }

  walk(dir)
}

function pkgFromUserAgent(userAgent) {
  if (!userAgent) return undefined
  const pkgSpec = userAgent.split(' ')[0]
  const pkgSpecArr = pkgSpec.split('/')
  return {
    name: pkgSpecArr[0],
    version: pkgSpecArr[1]
  }
}

async function init() {
  const argTargetDir = argv._[0]
  const argFramework = argv.framework || argv.f

  let targetDir = argTargetDir || ''

  const defaultProjectName = targetDir || 'my-lvetechs-app'

  console.log()
  console.log(
    bold(magenta('  🚀 create-lvetechs-app')) + ' - 快速创建现代化前端项目'
  )
  console.log()

  let result

  try {
    result = await prompts(
      [
        {
          type: targetDir ? null : 'text',
          name: 'projectName',
          message: reset('项目名称:'),
          initial: defaultProjectName,
          onState: (state) => {
            targetDir = state.value.trim() || defaultProjectName
          }
        },
        {
          type: () =>
            !fs.existsSync(path.join(cwd, targetDir)) || isEmpty(path.join(cwd, targetDir))
              ? null
              : 'confirm',
          name: 'overwrite',
          message: () =>
            (targetDir === '.' ? '当前目录' : `目标目录 "${targetDir}"`) +
            ' 不为空，是否清空目录并继续？'
        },
        {
          type: (_, { overwrite } = {}) => {
            if (overwrite === false) {
              throw new Error(red('✖') + ' 操作已取消')
            }
            return null
          },
          name: 'overwriteChecker'
        },
        {
          type: () => (isValidPackageName(targetDir) ? null : 'text'),
          name: 'packageName',
          message: reset('包名称:'),
          initial: () => toValidPackageName(targetDir),
          validate: (dir) =>
            isValidPackageName(dir) || '无效的 package.json 名称'
        },
        {
          type: argFramework ? null : 'select',
          name: 'framework',
          message: reset('请选择框架:'),
          choices: FRAMEWORKS.map((fw) => ({
            title: fw.color(fw.display),
            description: fw.description,
            value: fw.name
          }))
        }
      ],
      {
        onCancel: () => {
          throw new Error(red('✖') + ' 操作已取消')
        }
      }
    )
  } catch (cancelled) {
    console.log(cancelled.message)
    return
  }

  const {
    framework = argFramework,
    overwrite,
    packageName
  } = result

  const projectName = packageName || targetDir

  const root = path.join(cwd, targetDir)

  if (overwrite) {
    fs.emptyDirSync(root)
  } else if (!fs.existsSync(root)) {
    fs.mkdirSync(root, { recursive: true })
  }

  const templateDir = path.resolve(__dirname, '..', 'templates', framework)

  if (!fs.existsSync(templateDir)) {
    console.log(red(`错误: 模板 "${framework}" 不存在`))
    return
  }

  console.log(`\n正在创建项目 ${green(root)}...\n`)

  // 复制模板文件
  const files = fs.readdirSync(templateDir)
  for (const file of files.filter((f) => f !== 'node_modules')) {
    const src = path.join(templateDir, file)
    const dest = path.join(root, file === '_gitignore' ? '.gitignore' : file)
    copy(src, dest)
  }

  // 更新 package.json 中的项目名
  const pkg = JSON.parse(
    fs.readFileSync(path.join(root, 'package.json'), 'utf-8')
  )
  pkg.name = projectName
  fs.writeFileSync(
    path.join(root, 'package.json'),
    JSON.stringify(pkg, null, 2) + '\n'
  )

  // 将项目名写入模板文件中的占位符
  const displayName = targetDir // 用户输入的项目名作为显示名
  const shortName = displayName.charAt(0).toUpperCase() // Logo 折叠时显示首字母

  // replaceInFiles(root, {
  //   '{{PROJECT_NAME}}': displayName,
  //   '{{PROJECT_SHORT}}': shortName
  // })

  // 同时替换所有 .env* 文件
const envFiles = ['.env', '.env.development', '.env.production']
envFiles.forEach(envFile => {
  const envPath = path.join(root, envFile)
  if (fs.existsSync(envPath)) {
    let content = fs.readFileSync(envPath, 'utf-8')
    content = content.replace(
      /VITE_APP_TITLE=.*/,
      `VITE_APP_TITLE=${displayName}`
    )
    fs.writeFileSync(envPath, content)
  }
})

  // 输出完成信息
  const pkgInfo = pkgFromUserAgent(process.env.npm_config_user_agent)
  const pkgManager = pkgInfo ? pkgInfo.name : 'npm'

  console.log(green('✅ 项目创建成功！\n'))
  console.log('👉 接下来执行以下命令:\n')

  if (root !== cwd) {
    console.log(`  cd ${path.relative(cwd, root)}`)
  }

  switch (pkgManager) {
    case 'yarn':
      console.log('  yarn')
      console.log('  yarn dev')
      break
    case 'pnpm':
      console.log('  pnpm install')
      console.log('  pnpm dev')
      break
    case 'bun':
      console.log('  bun install')
      console.log('  bun dev')
      break
    default:
      console.log('  npm install')
      console.log('  npm run dev')
      break
  }

  console.log()
}

init().catch((e) => {
  console.error(e)
})

