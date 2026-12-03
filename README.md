# 双鱼成行

和鲸鱼女仆同伴一起探索《暖光玩具房》。在书本和线轴间收集五颗星，解开阁楼机关，挑战电饭煲 Boss。拿到钥匙后，回到一楼放攻略书的蓝色平台，按 **E** 启动音乐盒，前往《玩具城堡攻城记》。

## [下载 V57 Windows 试玩版](https://github.com/qq1550974618-max/warm-toyroom/releases/download/v52-chapter1-test/WarmToyroom-V52-Chapter1-Windows.exe)

Windows 64 位 · 单文件版 · 约 1,006 MiB。下载后双击即可开始。为保留原下载链接，文件名仍带有 V52，实际版本为 **V57**。

本版包含第一章、第二章开场演出与城外草甸探索。第二章后续关卡仍在制作中。

[游戏下载主页](https://v25.dafeiyugame.site/) · [版本说明与 SHA-256 校验值](https://github.com/qq1550974618-max/warm-toyroom/releases/tag/v52-chapter1-test)

## 角色模型下载

| GLB 文件 | 大小 | 模型内容 |
| --- | ---: | --- |
| [大肥鱼模型 游戏原版.glb](https://github.com/qq1550974618-max/warm-toyroom/raw/refs/heads/main/models/%E5%A4%A7%E8%82%A5%E9%B1%BC%E6%A8%A1%E5%9E%8B%20%E6%B8%B8%E6%88%8F%E5%8E%9F%E7%89%88.glb) | 20.0 MiB | 《双鱼成行》V57 的玩家角色，含 93 个骨骼关节和 14 段动画 |
| [GPT动漫渲染模型.glb](https://github.com/qq1550974618-max/warm-toyroom/raw/refs/heads/main/models/GPT%E5%8A%A8%E6%BC%AB%E6%B8%B2%E6%9F%93%E6%A8%A1%E5%9E%8B.glb) | 66.6 MiB | 静态模型，含 3 张贴图，无骨骼和动画 |

两份模型均已内嵌贴图。游戏原版在 Godot 中还会应用实时材质和灯光，单独打开 GLB 时外观可能略有不同。

## V57 更新

- 纸飞机拿走 60 秒后，起点会补一架新飞机。起点已有飞机时不会重复刷新。手里拿着、正在滑翔或停在对岸的飞机都会保留。
- 启动八音盒后的过场音乐音量降低 20%，靠近八音盒时的提示旋律保持原音量。
- 第二章开场结束后，屏幕中央会短暂显示“关卡未开启”，提示期间仍能走动。

## 操作

| 按键 | 操作 |
| --- | --- |
| WASD / 鼠标 | 移动 / 转动镜头 |
| Shift / 空格 | 奔跑 / 跳跃 |
| Ctrl 或 Q | 切换滚球 |
| F / 按住鼠标左键 | 拿起或放下 / 蓄力投掷 |
| E | 互动、推球、机关 |
| Alt | 切换角色 |
| N / L | 同伴设置 / 光线与画质 |
| G / F2 | 投掷轨迹 / 全景 |
| V | 第二章切换视角 |
| Esc / F11 | 暂停 / 全屏 |

## 工程

V57 的 Windows 试玩版通过上方链接分发。仓库中的 `game/` 为早期公开工程，`site/` 为下载主页。
