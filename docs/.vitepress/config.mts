import { defineConfig } from 'vitepress'

// 站点页脚 / 主题色定义
const nav = [
  { text: '首页', link: '/' },
  { text: '学习路径', link: '/learning/', activeMatch: '/learning/' },
  { text: 'Ascend Assistant', link: '/skill/', activeMatch: '/skill/' },
  { text: '快速开始', link: '/guide/' },
  { text: '环境搭建', link: '/setup/' },
  { text: '模型训练', link: '/training/' },
  { text: '模型推理', link: '/inference/' },
  { text: '问题定位', link: '/faq/' },
  {
    text: '更多',
    items: [
      { text: '运维监控', link: '/monitoring/' },
      { text: '场景价值', link: '/scenes/' },
      { text: '运营管理', link: '/operations/' },
      { text: '昇腾硬件', link: '/hardware/' },
      { text: '算子开发', link: '/ops/' },
      { text: '工具链', link: '/tools/' },
      { text: '资源导航', link: '/resources/' },
      { text: '贡献', link: '/contributing/' },
    ],
  },
]

const sidebarGuide = [
  {
    text: '快速开始',
    items: [
      { text: '快速开始总览', link: '/guide/' },
      { text: '认识 AscendMate', link: '/guide/what-is-ascendmate' },
      { text: '典型部署场景', link: '/guide/use-cases' },
      { text: '如何选择使用路径', link: '/guide/choose-your-path' },
      { text: '从零到上手：7 步走', link: '/guide/seven-steps' },
      { text: '硬件与软件全景', link: '/guide/ascend-landscape' },
    ],
  },
]

// 部署基础路径：子路径部署（如 /AscendMate/）时通过环境变量 VITE_BASE 注入
// 本地开发 / 根路径 / 自定义域名时留空即可
const base = process.env.VITE_BASE || '/'

// 仓库地址。默认指向 GitCode 主仓；镜像/自托管部署时可用 ASCENDMATE_REPO 覆盖。
// 注意：这里只接受「能直接打开」的仓库主页地址，不要再指回已注销的 GitHub 账号。
const repo = process.env.ASCENDMATE_REPO || 'https://gitcode.com/LLLAAAAA/AscendMate'
// GitCode 的网页编辑路由不在文档里公开约定，实测 SPA 对任意路径都返回 200、
// 无法离线校验，因此这里不猜 edit 路由，改为「查看本页源码」——blob 路由是确定存在的。
const sourcePrefix = `${repo.replace(/\/+$/, '')}/blob/master/docs/`

export default defineConfig({
  title: '昇腾之家',
  base,
  description: '面向昇腾智算服务器的一站式服务平台 —— 从零入行AI到算力运营管理，覆盖学习路径、环境搭建、模型训练推理、运维监控、场景价值、算力运营全链路',
  lang: 'zh-CN',
  cleanUrls: true,
  lastUpdated: true,
  markdown: {
    lineNumbers: true,
  },
  head: [
    ['meta', { name: 'theme-color', content: '#f4f6f8' }],
    ['link', { rel: 'icon', type: 'image/png', href: `${base.replace(/\/+$/, '')}/ascend/ascend-favicon.png` }],
    ['meta', { name: 'keywords', content: '昇腾, Ascend, NPU, Atlas, CANN, torch_npu, MindSpeed, vLLM-Ascend, MindIE, LLaMA-Factory, AscendC, MindStudio, 智算服务器, 大模型, 训推, 学习路径, 运维监控, Prometheus, Grafana, 算力运营, 场景价值' }],
  ],
  themeConfig: {
    logo: '/ascend/ascend-logo.svg',
    nav,
    outline: { label: '本页目录', level: [2, 3] },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清空搜索条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    editLink: {
      pattern: `${sourcePrefix}:path`,
      text: '查看本页源码',
    },
    lastUpdated: {
      text: '最后更新',
    },
    socialLinks: [
      {
        // VitePress 没有 GitCode 内置图标；用中性的代码符号，避免 github 图标配 GitCode 地址的错位
        icon: {
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M9.4 3.6 4 12l5.4 8.4 1.3-.8L5.8 12l4.9-7.6-1.3-.8Zm5.2 0-1.3.8L18.2 12l-4.9 7.6 1.3.8L20 12l-5.4-8.4Z"/></svg>',
        },
        link: repo,
        ariaLabel: 'GitCode 仓库',
      },
    ],
    sidebar: {
      '/skill/': [
        {
          text: 'Ascend Assistant',
          collapsed: false,
          items: [
            { text: 'Skill 总览', link: '/skill/' },
          ],
        },
      ],
      '/guide/': sidebarGuide,
      '/setup/': [
        {
          text: '环境搭建',
          collapsed: false,
          items: [
            { text: '环境搭建总览', link: '/setup/' },
            { text: '01 服务器上电与规划', link: '/setup/server-onboarding' },
            { text: '02 操作系统选择与安装', link: '/setup/os-install' },
            { text: '03 固件与驱动安装', link: '/setup/firmware-driver' },
            { text: '04 CANN 安装', link: '/setup/cann-install' },
            { text: '05 PyTorch + torch_npu 安装', link: '/setup/torch-npu-install' },
            { text: '06 MindSpore 安装', link: '/setup/mindspore-install' },
            { text: '07 Docker 镜像与离线部署', link: '/setup/docker-offline' },
            { text: '08 环境自检清单', link: '/setup/checklist' },
            { text: '09 交付验收 Checklist', link: '/setup/delivery-acceptance' },
            { text: '10 批量部署（Ansible）', link: '/setup/batch-deployment' },
          ],
        },
      ],
      '/hardware/': [
        {
          text: '昇腾硬件',
          collapsed: false,
          items: [
            { text: '硬件产品全景', link: '/hardware/' },
            { text: '集群形态', link: '/hardware/cluster' },
            { text: 'A2 服务器', link: '/hardware/a2-server' },
            { text: 'A3 服务器', link: '/hardware/a3-server' },
            { text: 'AI 推理卡', link: '/hardware/inference-card' },
            { text: '开发套件与模组', link: '/hardware/devkit-module' },
          ],
        },
      ],
      '/training/': [
        {
          text: '大模型训练',
          collapsed: false,
          items: [
            { text: '训练全景', link: '/training/' },
            { text: 'LLaMA-Factory 微调实操', link: '/training/llama-factory' },
            { text: 'MindSpeed 预训练', link: '/training/mindspeed' },
            { text: 'PyTorch 模型迁移', link: '/training/pytorch-migration' },
            { text: 'MindSpore 模型迁移', link: '/training/mindspore-migration' },
          ],
        },
      ],
      '/inference/': [
        {
          text: '模型推理',
          collapsed: false,
          items: [
            { text: '推理全景', link: '/inference/' },
            { text: 'MindIE 服务化拉起', link: '/inference/mindie' },
            { text: 'vLLM-Ascend 部署', link: '/inference/vllm-ascend' },
            { text: 'SGLang-Kernel-NPU', link: '/inference/sglang' },
            { text: 'Dify 平台部署', link: '/inference/dify' },
          ],
        },
      ],
      '/ops/': [
        {
          text: '算子开发',
          collapsed: false,
          items: [
            { text: '算子开发全景', link: '/ops/' },
            { text: 'Ascend C 算子开发', link: '/ops/ascend-c' },
            { text: 'Triton-Ascend', link: '/ops/triton-ascend' },
            { text: 'CATLASS 快速开始', link: '/ops/catlass' },
          ],
        },
      ],
      '/tools/': [
        {
          text: '工具链',
          collapsed: false,
          items: [
            { text: '工具链全景', link: '/tools/' },
            { text: 'MindStudio', link: '/tools/mindstudio' },
            { text: '精度调试', link: '/tools/precision-debug' },
            { text: '性能调优（Profiling）', link: '/tools/profiling' },
          ],
        },
      ],
      '/resources/': [
        {
          text: '资源导航',
          collapsed: false,
          items: [
            { text: '资源总览', link: '/resources/' },
            { text: '完整链接导航表', link: '/resources/links' },
            { text: '样例代码与模型', link: '/resources/samples-models' },
            { text: '镜像与软件下载', link: '/resources/download' },
            { text: '生态与社区', link: '/resources/community' },
          ],
        },
      ],
      '/faq/': [
        {
          text: '问题定位',
          collapsed: false,
          items: [
            { text: 'FAQ 总览', link: '/faq/' },
            { text: '环境搭建类问题', link: '/faq/setup-issues' },
            { text: '训练类问题', link: '/faq/training-issues' },
            { text: '推理类问题', link: '/faq/inference-issues' },
            { text: '性能与精度问题', link: '/faq/perf-precision-issues' },
          ],
        },
      ],
      '/learning/': [
        {
          text: '学习路径',
          collapsed: false,
          items: [
            { text: '学习路径总览', link: '/learning/' },
            { text: '阶段一 · AI 基础认知', link: '/learning/ai-fundamentals' },
            { text: '阶段二 · 数学与编程基础', link: '/learning/math-programming' },
            { text: '阶段三 · 深度学习入门', link: '/learning/deep-learning' },
            { text: '阶段四 · 大模型技术栈', link: '/learning/llm-basics' },
            { text: '阶段五 · 昇腾生态实战', link: '/learning/ascend-hands-on' },
            { text: '阶段六 · 行业应用与进阶', link: '/learning/industry-applications' },
          ],
        },
      ],
      '/monitoring/': [
        {
          text: '运维监控',
          collapsed: false,
          items: [
            { text: '运维监控总览', link: '/monitoring/' },
            { text: 'NPU 指标采集', link: '/monitoring/npu-exporter' },
            { text: 'Prometheus + Grafana 搭建', link: '/monitoring/prometheus-grafana' },
            { text: '告警规则与通知', link: '/monitoring/alerting' },
            { text: '巡检与应急 SOP', link: '/monitoring/inspection' },
            { text: '日志管理', link: '/monitoring/log-management' },
          ],
        },
      ],
      '/scenes/': [
        {
          text: '场景价值发现',
          collapsed: false,
          items: [
            { text: '场景价值总览', link: '/scenes/' },
            { text: '金融行业', link: '/scenes/finance' },
            { text: '医疗行业', link: '/scenes/healthcare' },
            { text: '政务行业', link: '/scenes/government' },
            { text: '制造行业', link: '/scenes/manufacturing' },
            { text: '快速 POC 指南', link: '/scenes/poc-guide' },
          ],
        },
      ],
      '/operations/': [
        {
          text: '算力运营管理',
          collapsed: false,
          items: [
            { text: '运营管理总览', link: '/operations/' },
            { text: '算力利用率监控与优化', link: '/operations/utilization' },
            { text: '多团队调度与资源分配', link: '/operations/scheduling' },
            { text: '成本核算与计费', link: '/operations/cost-accounting' },
          ],
        },
      ],
      '/contributing/': [
        {
          text: '参与贡献',
          collapsed: false,
          items: [
            { text: '如何贡献', link: '/contributing/' },
          ],
        },
      ],
    },
    footer: {
      message: 'AscendMate · AscendLA · GitHub 统计（近14天）：仓库访问 <span class="site-pv">__VIEWS__</span> 次 · 独立访客 <span class="site-uv">__UV__</span> 人 · 克隆 <span class="site-clones">__CLONES__</span>',
      copyright: '昇腾万里，让智能无所不及',
    },
  },
})
