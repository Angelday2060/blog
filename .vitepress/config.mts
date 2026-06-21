import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Angelday",
  description: "Angelday",
  markdown: {
    math: true
  },
  themeConfig: {
    logo: 'https://www.helloimg.com/i/2024/12/16/675fcc339739b.png',
    // https://vitepress.dev/reference/default-theme-config
    // 搜索框配置
    search: {
      provider: 'local',
      options: {
        locales: {
          'zh-CN': {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换'
                }
              }
            }
          },
          'ja': {
            translations: {
              button: {
                buttonText: 'ドキュメント検索',
                buttonAriaLabel: 'ドキュメント検索'
              },
              modal: {
                noResultsText: '関連する結果が見つかりません',
                resetButtonTitle: 'クリア',
                footer: {
                  selectText: '選択',
                  navigateText: '切り替え'
                }
              }
            }
          }
        }
      }
    },

    // 大纲配置
    outline: {
      level: [2, 3],
      label: '目录'
    },

    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ],

    // 底部配置
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026-present Angelday'
    },
  },
  // 多语言配置
  locales: {
    // 根目录使用默认语言（中文）
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/docs/cn/',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'Backend', items:[
            { text: 'Java', link: '/docs/cn/backend/Java' },
            { text: 'MySQL', link: '/docs/cn/backend/mysql' },
            { text: 'Spring', link: '/docs/cn/backend/Spring' },
            { text: 'SpringMVC', link: '/docs/cn/backend/SpringMVC' },
            { text: 'SpringBoot', link: '/docs/cn/backend/SpringBoot' },
            { text: 'SpringCloud', link: '/docs/cn/backend/SpringCloud' },
            { text: 'Mybatis-Plus', link: '/docs/cn/backend/Mybatis-Plus' },
            { text: 'Maven', link: '/docs/cn/backend/Maven' },
            { text: 'Redis', link: '/docs/cn/backend/Redis' },
          ] },
          { text: 'Frontend', items:[
            { text: 'HTML', link: '/docs/cn/frontend/HTML' },
            { text: 'CSS', link: '/docs/cn/frontend/CSS' },
            { text: 'JavaScript', link: '/docs/cn/frontend/JavaScript' },
            { text: 'Vue', link: '/docs/cn/frontend/Vue' },
            { text: '微信小程序', link: '/docs/cn/frontend/miniApp' },
            { text: 'React', link: '/docs/cn/frontend/React' }
          ] },
          { text: 'Tech', items:[
            { text: 'VBA', link: '/docs/cn/tech/VBA' },
            { text: 'CentOS', link: '/docs/cn/tech/CentOS' },
            { text: 'ApachePOI', link: '/docs/cn/tech/ApachePOI' },
            { text: 'Playwright', link: '/docs/cn/tech/Playwright' },
            { text: 'PyPDF', link: '/docs/cn/tech/PyPDF' }
          ] },
          { text: 'Agent', items:[
            { text: 'Python', link: '/docs/cn/agent/Python' },
            { text: 'AIGC', link: '/docs/cn/agent/AIGC' },
            { text: 'Langchain', link: '/docs/cn/agent/Langchain' },
            { text: 'Weaviate', link: '/docs/cn/agent/Weaviate' },
            { text: 'RAG', link: '/docs/cn/agent/RAG' },
            { text: 'MCP', link: '/docs/cn/agent/MCP' },
            { text: 'Agent', link: '/docs/cn/agent/Agent' },
            { text: 'LangGraph', link: '/docs/cn/agent/LangGraph' },
            { text: 'Azure AI', link: '/docs/cn/agent/AzureAI' }
          ] },
          { text: 'Hobbies', items:[
            { text: 'Photography', link: '/docs/cn/hobbies/Photography' },
            { text: 'Photoshop', link: '/docs/cn/hobbies/Photoshop' },
            { text: 'Lightroom', link: '/docs/cn/hobbies/Lightroom' },
            { text: 'Premiere', link: '/docs/cn/hobbies/Premiere' },
            { text: 'Game', link: '/docs/cn/hobbies/Game' },
            { text: 'Anime', link: '/docs/cn/hobbies/Anime' }
          ] }
        ],
        sidebar: {
          '/docs/cn/agent/': [
            {
              text: '路线',
              items: [
                { text: 'Python', link: '/docs/cn/agent/Python' },
                { text: 'AIGC', link: '/docs/cn/agent/AIGC' },
                { text: 'Langchain', link: '/docs/cn/agent/Langchain' },
                { text: 'RAG', link: '/docs/cn/agent/RAG' },
                { text: 'Agent', link: '/docs/cn/agent/Agent' },
                { text: 'LangGraph', link: '/docs/cn/agent/LangGraph' },
                { text: 'Azure AI', link: '/docs/cn/agent/AzureAI' }
              ]
            }
          ]
        },
        editLink: {
          pattern: 'https://github.com/your-repo/edit/main/docs/:path',
          text: '在 GitHub 上编辑此页面'
        }
      }
    },

    // 日文配置
    'docs/jp': {
      label: '日本語',
      lang: 'ja',
      link: '/docs/jp/',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/docs/jp/' },
          { text: 'Backend', items:[
            { text: 'Java', link: '/docs/jp/backend/Java' },
            { text: 'MySQL', link: '/docs/jp/backend/mysql' },
            { text: 'Spring', link: '/docs/jp/backend/Spring' },
            { text: 'SpringMVC', link: '/docs/jp/backend/SpringMVC' },
            { text: 'SpringBoot', link: '/docs/jp/backend/SpringBoot' },
            { text: 'SpringCloud', link: '/docs/jp/backend/SpringCloud' },
            { text: 'Mybatis-Plus', link: '/docs/jp/backend/Mybatis-Plus' },
            { text: 'Maven', link: '/docs/jp/backend/Maven' },
            { text: 'Redis', link: '/docs/jp/backend/Redis' },
          ] },
          { text: 'Frontend', items:[
            { text: 'HTML', link: '/docs/jp/frontend/HTML' },
            { text: 'CSS', link: '/docs/jp/frontend/CSS' },
            { text: 'JavaScript', link: '/docs/jp/frontend/JavaScript' },
            { text: 'Vue', link: '/docs/jp/frontend/Vue' },
            { text: '微信ミニプログラム', link: '/docs/jp/frontend/miniApp' },
            { text: 'React', link: '/docs/jp/frontend/React' }
          ] },
          { text: 'Tech', items:[
            { text: 'VBA', link: '/docs/jp/tech/VBA' },
            { text: 'CentOS', link: '/docs/jp/tech/CentOS' },
            { text: 'ApachePOI', link: '/docs/jp/tech/ApachePOI' },
            { text: 'Playwright', link: '/docs/jp/tech/Playwright' },
            { text: 'PyPDF', link: '/docs/jp/tech/PyPDF' }
          ] },
          { text: 'Agent', items:[
            { text: 'Python', link: '/docs/jp/agent/Python' },
            { text: 'AIGC', link: '/docs/jp/agent/AIGC' },
            { text: 'Langchain', link: '/docs/jp/agent/Langchain' },
            { text: 'Weaviate', link: '/docs/jp/agent/Weaviate' },
            { text: 'RAG', link: '/docs/jp/agent/RAG' },
            { text: 'MCP', link: '/docs/jp/agent/MCP' }
          ] },
          { text: 'Hobbies', items:[
            { text: 'Photography', link: '/docs/jp/hobbies/Photography' },
            { text: 'Photoshop', link: '/docs/jp/hobbies/Photoshop' },
            { text: 'Lightroom', link: '/docs/jp/hobbies/Lightroom' },
            { text: 'Premiere', link: '/docs/jp/hobbies/Premiere' },
            { text: 'Game', link: '/docs/jp/hobbies/Game' },
            { text: 'Anime', link: '/docs/jp/hobbies/Anime' }
          ] }
        ],
        sidebar: {
          '/docs/jp/agent/': [
            {
              text: 'ルート',
              items: [
                { text: 'Python', link: '/docs/jp/agent/Python' },
                { text: 'AIGC', link: '/docs/jp/agent/AIGC' },
                { text: 'Langchain', link: '/docs/jp/agent/Langchain' },
                { text: 'Weaviate', link: '/docs/jp/agent/Weaviate' },
                { text: 'RAG', link: '/docs/jp/agent/RAG' },
                { text: 'MCP', link: '/docs/jp/agent/MCP' }
              ]
            }
          ]
        },
        editLink: {
          pattern: 'https://github.com/your-repo/edit/main/docs/:path',
          text: 'GitHubでこのページを編集'
        }
      }
    },
  }
})
