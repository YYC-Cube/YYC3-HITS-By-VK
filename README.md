# YYC3-HITS-By-VK — 音乐视频剪辑工作台

![YYC³ Family Banner](public/yyc3-family.png)

![Music Banner](public/yyc3-dong-music.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-HITS-By-VK/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-HITS-By-VK/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vitest](https://img.shields.io/badge/tested_with-Vitest_5.0.3-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-59%25-yellow)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

YYC3-HITS-By-VK——浏览器端音乐视频剪辑工作台：三轨时间线（视频 / 文字 / 音频）、调色滤镜、淡入淡出与播放预览，基于 React 19 + Vite 8（Figma Make 导出工程），由 **YYC³ Team** · YYC³ (YanYuCloudCube™) 开发。

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **三轨时间线**：视频（visual）、文字（text）、音频（audio）三条轨道，剪辑（Clip）含起始时间、时长、偏移等属性
- **素材管理**：媒体库（图片 / 视频 / 音频），内置示例素材（Black Sand、Tidal Sweep 图像与 Northwind 音频）
- **变换与调色**：每个剪辑支持缩放、旋转、位移、不透明度，以及 Original / Cold Film / Warm Glow / Monochrome 调色滤镜（CSS filter 实现）
- **淡入淡出**：剪辑支持 fade 开关（0.6s 边缘渐变）
- **播放器**：播放 / 暂停、逐帧步进、时间码（`stamp`）与音频波形显示（SVG Wave）
- **画幅与导出**：16:9 等多画幅比例（`ratioNum` 计算），导出功能
- **撤销 / 重做**：undo / redo 操作历史
- **AI 工具入口**：工具栏含 Transitions、Effects、AI Tools 等面板

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html<br/>#root"] --> B["src/main.tsx"]
    B --> C["src/App.tsx<br/>编辑器主体（单文件实现）"]
    C --> D["Project / Clip / Asset<br/>数据模型"]
    C --> E["时间线 / 播放器 / 媒体库 / 工具面板"]
    C --> F["public/ 示例素材<br/>webp 图像 + mp3 音频"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` / `src/main.tsx` | 应用入口，挂载至 `#root` |
| `src/App.tsx` | 编辑器全部实现：图标集（Icon）、数据模型（`Track`/`Asset`/`Clip`/`Project`）、时间线计算（`activeAt`/`alpha`/`finish`）、调色滤镜表（`grades`）、播放器与波形组件 |
| `public/*.webp` / `public/*.mp3` | 示例图像与音频素材（Black Sand / Tidal Sweep / Northwind） |
| `public/yyc3-icons/` | YYC³ 全端 logo 图资（favicon / web / android / ios / macos / tvos / watchos / windows 平台目录） |

## 安全 / 隐私

- 无账号、付费、追踪或上传：用户媒体素材全部留在浏览器内
- 导入媒体仅本地处理，不在服务端持久化
- 示例素材仅从应用自身 public 目录加载
- 安全漏洞请勿公开提交 issue，遵循 [SECURITY.md](SECURITY.md) 私下报告

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-hits-by-vk/README.md) · [架构说明](./docs/yyc3-hits-by-vk/yyc3-hits-by-vk-架构说明.md) · [快速开始与构建测试](./docs/yyc3-hits-by-vk/yyc3-hits-by-vk-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-hits-by-vk/yyc3-hits-by-vk-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 详见 [LICENSE](LICENSE)。

---

## English

# YYC3-HITS-By-VK — Music Video Editing Studio

> **_YYC³_**（YanYuCloudCube™ · Registered Trademark）
> _Words Initiate Quadrants, Language Serves as Core for Future_
> _All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_

**English** | [中文](#中文)

YYC3-HITS-By-VK — a browser-based music video editing studio: three-track timeline (video / text / audio), color grades, fades and playback preview, built with React 19 + Vite 8 (exported from Figma Make). Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## Features

- **Three-track timeline**: visual, text and audio tracks; clips carry start, duration and offset
- **Media library**: image / video / audio assets with built-in samples (Black Sand, Tidal Sweep images and Northwind audio)
- **Transform & grading**: per-clip scale, rotation, position, opacity plus Original / Cold Film / Warm Glow / Monochrome grades (CSS filters)
- **Fades**: per-clip fade toggle (0.6s edge transition)
- **Player**: play / pause, frame stepping, timecodes (`stamp`) and SVG audio waveform display
- **Aspect ratio & export**: multiple ratios like 16:9 (`ratioNum`), export function
- **Undo / redo**: operation history
- **Tool panels**: Media, Audio, Text, Transitions, Effects and AI Tools

## Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## Architecture

```mermaid
flowchart LR
    A["index.html<br/>#root"] --> B["src/main.tsx"]
    B --> C["src/App.tsx<br/>editor main body"]
    C --> D["Project / Clip / Asset<br/>data model"]
    C --> E["Timeline / Player / Media library / Tool panels"]
    C --> F["public/ sample assets<br/>webp images + mp3 audio"]
```

See the Chinese section above for the module responsibility table.

## Security / Privacy

- No accounts, payments, tracking, or uploads: user media stays in the browser
- Imported media is processed locally and never persisted server-side
- Sample assets load only from the app's own public directory

## Documentation

| Document | Description |
| --- | --- |
| [中文](#中文) | Chinese README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community code of conduct |
| [SECURITY.md](SECURITY.md) | Security policy |

## License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
