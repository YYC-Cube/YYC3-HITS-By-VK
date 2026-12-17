# Security Policy / 安全政策

## Supported Versions / 支持版本

| Version | Supported / 是否支持 |
| --- | --- |
| 1.0.x | ✅ |

## Reporting a Vulnerability / 报告漏洞

**Do not open a public GitHub issue for security vulnerabilities.** / **请勿针对安全漏洞公开提交 GitHub issue。**

Instead, report privately:

- Email: [admin@0379.email](mailto:admin@0379.email)
- Subject prefix: `[SECURITY] YYC3-HITS-By-VK`
- 请在邮件主题中包含 `[SECURITY] YYC3-HITS-By-VK` 前缀。

Please include / 请包含：

1. A description of the vulnerability and its impact / 漏洞描述与影响
2. Reproduction steps or a proof of concept / 复现步骤或概念验证
3. Affected version(s) and environment(s) / 受影响版本与环境
4. Suggested fix, if any / 建议修复方案（如有）

## Response Timeline / 响应时限

- Acknowledgement within 3 business days / 3 个工作日内确认收到
- Initial assessment within 7 days / 7 天内给出初步评估
- Fix and coordinated disclosure as soon as reasonably possible / 尽快修复并协调披露

## Security Design of This Project / 本项目的安全设计

YYC3-HITS-By-VK is local-first by design; these invariants should be preserved in every change / YYC3-HITS-By-VK 以本地优先为核心设计，任何变更都必须保持以下不变量：

- No accounts, payments, tracking, or network uploads — user media (video/audio/text clips) stay in the browser / 无账号、付费、追踪或上传，用户媒体素材留在浏览器
- Imported media is processed locally and never persisted server-side / 导入媒体仅本地处理，不在服务端持久化
- User-provided text clips are length-capped and rendered as plain content / 文字剪辑长度受限且按纯内容渲染
- Sample assets load only from the app's own public directory / 示例素材仅从应用自身 public 目录加载

## Scope / 范围

In scope: this repository's application code and build output. Out of scope: browser/OS platform bugs, user-supplied content, and social engineering. / 范围内：本仓库应用代码与构建产物；范围外：浏览器/OS 平台缺陷、用户自供内容与社会工程。

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来 · <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
