---
layout: default
title: "Horizon Summary: 2026-12-29 (ZH)"
date: 2026-12-29
lang: "zh"
---

{% raw %}
> 从 57 条内容中筛选出 6 条重要资讯。

---

**科技新闻**
1. [Linux man-pages 项目因缺乏资金停止维护](#item-tech-news-1) ⭐️ 8.0/10
2. [Ansible 官方 Galaxy 仓库遭入侵，需核查近期下载的集合](#item-tech-news-2) ⭐️ 8.0/10
3. [莫里斯蠕虫原始源码在 38 年后被找回](#item-tech-news-3) ⭐️ 7.0/10
4. [Cacti 严重漏洞：特定 nginx 配置下可免登录创建管理员](#item-tech-news-4) ⭐️ 7.0/10

**科技博客**
1. [vLLM-Omni 首日支持 MAGI-2：MoE 扩散模型推理优化](#item-tech-blog-1) ⭐️ 8.0/10
2. [vime v0.4.0：跨硬件平台的高性能可靠 RL 训练](#item-tech-blog-2) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Linux man-pages 项目因缺乏资金停止维护](https://lwn.net/ml/all/ay2sbs7hA4yy04_x@devuan/) ⭐️ 8.0/10

据 LWN 邮件列表转发的公告，Linux man-pages 项目已因缺乏资金而失去维护者，项目不再处于维护状态。该公告本身内容简短，未说明具体停止维护的日期、受影响的手册页范围或后续接替安排。

hackernews · LawnGnome · 12月28日 20:16 · [社区讨论](https://news.ycombinator.com/item?id=51093501)

**「背景」** Linux man-pages 项目长期提供 Linux 系统调用、库函数和配置文件等的手册页，是系统编程与运维中常用的参考文档。社区讨论提到，该项目曾由 Michael Kerrisk 从 2004 年维护至 2021 年，此后由继任者接手；外部资料显示，继任维护者 Alejandro Colomar 的工作曾获得 Google、Hudson River Trading、Meta 等机构的赞助。

**「影响」** 依赖这些手册页的开发者今后可能面对文档更新滞后或无人审核补丁的情况，需要留意上游是否出现新的维护安排。

**「社区讨论」** 有评论者认为，文档工程岗位受 AI 冲击最严重，并担心企业裁撤文档人员后由谁承担这类工作；也有人表示自己虽大量使用模型写代码，但不会让模型撰写供人阅读或作为设计依据的文档。另有评论者回顾了 Michael Kerrisk 时期的手册页质量，认为继任者退出是重大损失。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://news.ycombinator.com/item?id=51093501">Linux man - pages are no longer maintained due to lack of funding</a></li>
<li><a href="https://man7.org/linux/man-pages/">Linux man pages online</a></li>
<li><a href="https://www.linkedin.com/posts/the-linux-foundation_linuxfoundation-lfcommunity-linuxmanpages-activity-7419380461648490496-TTAU">Linux Man - Pages Project Celebrates 2 Years of Support | LinkedIn</a></li>

</ul>
</details>

**标签**: `#linux`, `#documentation`, `#open-source`, `#maintainership`, `#funding`

---

<a id="item-tech-news-2"></a>
### [Ansible 官方 Galaxy 仓库遭入侵，需核查近期下载的集合](https://lava.security/blog/ansible-galaxy-compromise) ⭐️ 8.0/10

Ansible 官方 Galaxy 仓库发生安全入侵，相关指引要求组织核查自 12 月 7 日以来下载的集合（collections）的完整性，包括通过镜像或缓存获取的副本。Ansible 社区团队已公开确认 Galaxy 受到影响，并称调查期间站点将保持离线。目前公开信息尚未说明攻击的具体技术机制。

hackernews · geerlingguy · 12月28日 17:00 · [社区讨论](https://news.ycombinator.com/item?id=51090466)

**「背景」** Ansible Galaxy 是团队下载共享 Ansible 自动化代码的公共仓库。据 Lava 披露，攻击者利用一个零日漏洞入侵了 Galaxy 的生产基础设施，使恶意更新可能通过受信任的集合分发；StepSecurity 的分析则称，攻击者上传了可在 Galaxy 服务器上运行并窃取凭据的集合。

**「影响」** 由于 Galaxy 是 Ansible 集合的主要分发渠道，自 12 月 7 日起拉取过集合的组织需要按指引核验完整性，并考虑凭据可能已被窃取的风险。

**「社区讨论」** 有评论者指出，Ansible 核心包本身可能仍会从 Galaxy 拉取集合，因此需要可信哈希或第三方签名来验证包完整性；另有评论者认为包管理器仓库目前风险最高。一位评论者还提到，其此前关于如何查看已安装集合与角色及其来源的说明已失效，并在 Ansible 论坛重新发布了相关内容。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://lava.security/blog/ansible-galaxy-compromise">Lava Uncovers Breach of Ansible ’s Official Registry | LAVA</a></li>
<li><a href="https://thehackernews.com/2026/12/hackers-breached-ansible-galaxy-and.html">Hackers Breached Ansible Galaxy and Planted Code Targeting Users...</a></li>

</ul>
</details>

**标签**: `#supply-chain-security`, `#ansible`, `#package-registry`, `#open-source`, `#security-incident`

---

<a id="item-tech-news-3"></a>
### [莫里斯蠕虫原始源码在 38 年后被找回](https://www.stratosphereips.org/blog/2026/12/26/hunting-for-the-worm) ⭐️ 7.0/10

Stratosphere IPS 的一篇文章记录了在 1988 年莫里斯蠕虫事件 38 年后，追查并找回其原始源码的过程，并附上恢复文件的归档。文章称，该包约有 300 个文件，包含蠕虫的原始二进制文件、伯克利方面的反编译结果、加密文件、程序、文章和信件，以及六个版本的蠕虫，因为 Robert Morris 曾用 tar 备份自己的工作。文章还提到原始二进制文件和反编译内容，但未说明这些文件是否足以独立重建可编译的源码。

hackernews · WaluigiBSOD · 12月28日 22:13 · [社区讨论](https://news.ycombinator.com/item?id=51095312)

**「背景」** 莫里斯蠕虫于 1988 年 11 月 2 日开始传播，是一种自我复制的程序，影响了运行 4.2 和 4.3 Berkeley UNIX 代码的 VAX 计算机和 SUN-3 工作站。其作者 Robert T. Morris 后来因违反《计算机欺诈与滥用法》被定罪，并被判处三年缓刑、400 小时社区服务、10,050 美元罚款及监管费用。

**「社区讨论」** 有评论者指出，文章提到的约 300 个文件并不都意味着需要编译，并认为未公开的“缺失”文件可能只是未发布，而蠕虫本身似乎已在其中；该评论者还怀疑这可能是另一份反编译结果。另有评论者批评文章“AI 味过重”，并指出作者联系了 30 多名与蠕虫分析有关的人，却 conspicuously 没有联系 Robert Morris。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Morris_worm">Morris worm - Wikipedia</a></li>
<li><a href="https://groups.csail.mit.edu/mac/classes/6.805/articles/morris-worm.html">groups.csail.mit.edu/mac/classes/6.805/articles/ morris - worm .html</a></li>

</ul>
</details>

**标签**: `#security`, `#malware`, `#source-code-recovery`, `#computer-history`, `#archives`

---

<a id="item-tech-news-4"></a>
### [Cacti 严重漏洞：特定 nginx 配置下可免登录创建管理员](https://thehackernews.com/2026/12/critical-cacti-flaw-lets-attackers.html) ⭐️ 7.0/10

Cacti 网络监控工具被曝存在严重漏洞，在 nginx 未先检查文件是否存在就将请求交给 PHP-FPM 的配置下，攻击者无需登录即可创建永久管理员账户。公告将 1.2.0 至 1.2.31 版本列为受影响，评分 9.8，目前尚无修复版本，概念验证代码已公开。研究人员在实验室复现了该问题，三种配置可阻止攻击；目前没有确认的攻击事件，也没有 CVE 编号，以 GHSA-qpc4-4j9q-wc9g 跟踪。

telegram · zaihuapd · 12月28日 13:57

**「背景」** 该漏洞的触发条件与 nginx 向 PHP-FPM 转发请求的方式有关：当 nginx 未先确认请求的文件存在就交给 PHP-FPM 处理时，攻击者可绕过登录流程。该问题以 GHSA-qpc4-4j9q-wc9g 跟踪，CVSS 评分为 9.8，公开的概念验证代码已可用，但尚无确认的在野利用。

**「影响与缓解」** 使用受影响版本且采用上述 nginx/PHP-FPM 配置的运维方应立即限制访问，为 PHP 位置添加文件存在检查，或设置 cgi.fix\_pathinfo=0，并审查现有账户与 SNMP 字符串，以排查是否已被创建管理员账户。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://thehackernews.com/2026/12/critical-cacti-flaw-lets-attackers.html">Critical Cacti Flaw Lets Attackers Create Admin Accounts ...</a></li>
<li><a href="https://ethiack.com/info-hub/cve-explained/ghsa-qpc4-4j9q-wc9g">GHSA-qpc4-4j9q-wc9g (Cacti authentication bypass) explained</a></li>
<li><a href="https://threatseye.io/blog/cacti-auth-bypass-on-misconfigured-nginx-lets-anyone-create-an-admin-account-wit">Critical Cacti Flaw Enables Unauthenticated Admin Creation</a></li>

</ul>
</details>

**标签**: `#security`, `#vulnerability`, `#cacti`, `#nginx`, `#php-fpm`

---

## 科技博客

<a id="item-tech-blog-1"></a>
### [vLLM-Omni 首日支持 MAGI-2：MoE 扩散模型推理优化](https://vllm.ai/blog/2026-12-29-magi2-day0) ⭐️ 8.0/10

rss · vLLM Blog · 12月29日 00:00

**「背景」** MAGI-2 是 Sand.ai 的 482B 参数扩散 Transformer，可同时生成视频与立体声，其 36 个 MoE 层共含 463.86B 路由专家参数，单次前向仍激活约 26.72B 参数。vLLM-Omni 团队在八张 B300 上以同一段十秒咖啡馆提示词，比较了路由专家的不同精度与部署方式，试图回答：在如此大的 MoE 扩散模型上，量化、稀疏注意力和权重卸载各自能换来多少显存与延迟收益。

**「方案」** 作者按路由头切分专家：八路 Ulysses 下每个 worker 独占两个头及其 512 个专家，先在本地完成 top-8 选择与加权求和，再通过两次 all-to-all 交换激活，使通信量保持为每 token 每头一个 512 维向量。把 FlashInfer 路由专家从 BF16 换成 NVFP4 后，峰值显存从 173.42 GiB 降到 89.41 GiB（降 48.4%），生成时间仅从 113.36 秒变为 111.58 秒，但 RGB 平均绝对误差升至 7.23，且作者明确说明每种配置只计时一次，1.78 秒的加速不可靠，音频质量与口型同步也未评估。注意力侧，Sol-Attn 以 64 token 分块估计关键块，对音频、文本和参考 token 所在块保持稠密；在 93,795 token 的合成输入上，RTX PRO 6000 与 RTX 5090 分别获得约 3.55× 和 3.31× 加速，但相对 L2 误差约 0.76。卸载方面，H100 上 Sol-Attn 使四秒片段的服务器时间从 62.16 秒降至 39.81 秒，代价是 6.25% 的预取未按时完成；B200 上把常驻层从 8 增至 22 虽减少 43.6% 权重流量，单步仅快 0.9%，初始拷贝却多出 608.7 ms。B300 端到端测试中，八卡优化版中位延迟从 131.12 秒降至 120.57 秒，四卡从 306.87 秒降至 246.03 秒，但作者指出卡数与布局同时变化，无法单独归因于 GPU 数量。

**「启示」** 作者的核心结论是：对 MAGI-2 这类超大 MoE 扩散模型，专家量化主要换来显存而非速度，稀疏注意力与卸载的收益则高度依赖序列长度、硬件和预取余量，必须连同输出误差与测量条件一起看待。

**标签**: `#mixture-of-experts`, `#diffusion-models`, `#inference-optimization`, `#quantization`, `#distributed-inference`

---

<a id="item-tech-blog-2"></a>
### [vime v0.4.0：跨硬件平台的高性能可靠 RL 训练](https://vllm.ai/blog/2026-12-29-vime-v0-4-0) ⭐️ 7.0/10

rss · vLLM Blog · 12月29日 00:00

**「背景」** 在异步强化学习训练中，训练与 rollout 并行推进，但推理集群扩大后，单 worker 调度请求、处理结果会成为瓶颈；同时，每次策略更新后的权重同步和长序列生成中的 KV 缓存失效，也会拖慢端到端训练。vime v0.4.0 针对这些瓶颈，在 vLLM 集成、权重同步、在线投机解码和一致性诊断上做了系统改进。

**「方案」** 分布式全异步 rollout 把请求调度、打分和样本过滤分散到多个 Ray 节点，由全局调度器从各节点收集的样本组动态组装训练批次；配合 PipelineRL 在权重同步时暂停解码并保留请求状态与 KV 缓存，避免长响应重算前缀。作者报告在 2×16 NPU、Qwen3.5-35B-A3B、全局 batch 256 和 16K 响应上限下，单步 rollout 时间从 451.65 秒降至 383.24 秒（−15.15%），端到端吞吐从 5,576 提升到 6,648 tokens/s（+19.22%）。权重更新接入 vLLM 原生 Weight Transfer 框架，将协调与张量传输解耦；稀疏 delta 同步在首次同步后保存权重分片快照，后续逐位比较并只发送变化值及索引。在 Qwen3-30B-A3B 上，平均每次更新载荷从 56.87 GiB 降至 0.38 GiB（−99.33%，含索引），同步时间从 31.63 秒降至 12.58 秒（−60.2%），且与同一步完整 checkpoint 产生相同 token 序列、逐 token 对数概率和结束原因；目前传输未打包，打包被列为后续优化。在线投机解码支持 DSpark 和 EAGLE3 草稿模型随策略在线训练，在 Qwen3-30B-A3B、8×GPU、30 轮 GRPO 中，DSpark 将平均 rollout 时间从 93.1 秒降至 46.0 秒（2.02×），端到端步时从 178.3 秒降至 147.0 秒（1.21×）；EAGLE3 分别为 51.0 秒（1.83×）和 157.8 秒（1.13×）。可靠性方面，Weight Checker 通过清零目标权重并比对校验和验证首次同步，Trace Replay 固定输入输出序列以定位首个概率分歧，另有请求级中止恢复、rollout 引擎重启和检查点回滚；硬件上新增 Ascend NPU 原生支持并改进 AMD ROCm。

**「启示」** vime v0.4.0 表明，把异步调度、稀疏权重同步、在线投机解码和一致性诊断结合起来，可以在不牺牲正确性的前提下显著缩短 RL 训练步时，并把同一套训练流程扩展到更多加速器平台。

**标签**: `#reinforcement-learning`, `#distributed-training`, `#speculative-decoding`, `#weight-synchronization`, `#vllm`

---
{% endraw %}
