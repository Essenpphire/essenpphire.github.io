---
title: 【EGS100-02】EGS Godot开发指南
published: 2026-09-24
tags: [指南, 开发, Godot]
category: EchoGameStudio
draft: true
---
# 一、什么是「Godot」？
![godot logo](./godot-logo.svg)

Godot 是一款开源、轻量化的游戏引擎，具有：
- 采用 MIT 协议，完全免费、无版税
- 安装包小、开箱即用量化，适合快速开发
- 社区活跃，插件与教程丰富
等特点，是学习游戏开发和独立游戏制作的不二之选。

# 二、如何下载Godot？
3，2，1，上链接——[Godot官网](https://godotengine.org/zh-cn/)，进入下载界面。

![godot download](./godot-download.png)

然后下载普通版本（使用GDScript作为编程语言）即可，如果你曾有Unity C#开发经验，可以尝试一下Mono版，它内置了C#运行时。**本次开发过程中，请大家统一使用Godot 4.7.2版本进行开发。**

# 三、学习路线
我们推荐以自学为主，先熟悉编辑器和脚本，再去看看诸如：`Node2D`、`Sprite2D`、`Body2D`、`Area2D`、`Control`一类的常用控件，最后根据自己的方向深入学习某部分（UI？3C？ TA？系统？）。

这里推荐一些教程和社区：
- [官方入门文档](https://docs.godotengine.org/zh-cn/4.x/getting_started/introduction/index.html)，挺长的，但也挺全面，自然是最权威的学习资料。
- [哔哩哔哩｜戈多翰的视频教程](https://b23.tv/SBIGBok)，内容可能有点过时，但仍然是好教程，从理论到实践都讲的很透彻。
- [GodotHub - 国内最大的Godot社群](https://godothub.com/zh)
- [官方工程实例](https://github.com/godotengine/godot-demo-projects)，里面包含各种2/3D游戏原型、图形学/算法展示、UI示例、联机等项目，品类十分丰富。
- [深入学习GDScript](https://godothub.com/oss/gdscript-tutorial/)，里面还会教你面向对象开发和设计模式的理念，这些知识对其他编程语言也很重要，感觉比学校讲的课有用多了（笑）。

# 四、推荐插件
请大家在有需要的情况下，自行在Github上搜索并学习文档。

## 1. 对话插件：Dialogic2
适合游戏有剧情/干脆就想做视觉小说的同学，提供一个可视化的对话编辑界面和事件、分支、存档等系统。
![godot dialogic2](./godot-dialogic2.png)

## 2. 超级丝滑的相机：Phantom Camera
让你做出丝滑运镜效果的好帮手，适用于平台跳跃、ACT一类的游戏，2D、3D都支持。
![godot phantom camera](./godot-phantom-camera.png)

## 3. 与神对话：Godot AI
为常用的AI Agent提供了一套直接操作Godot编辑器的MCP，让你的AI助手不用再简单地读场景文件/静态检查代码，而是直接「看到」场景同时直接在引擎里运行代码，让你的开发如虎添翼。
![godot ai mcp](./godot-ai-mcp.png)

# 五、开发规范（程序一定要看啊）
为了提升组队协作的效率，让程序之间能相互看懂代码，同时也让自己的代码更规范、优雅，大家需要先阅读官方的[GDScript 编写风格指南](https://docs.godotengine.org/zh-cn/4.x/tutorials/scripting/gdscript/gdscript_styleguide.html)，再进行组队开发。

当然，实际开发流程中往往会出现**时间来不及/大量使用AI辅助开发**的情况，这时候码风就没这么重要了，毕竟项目完成度最重要，得让AI大人接管项目，但我们仍可以通过**组织好项目架构**来提升工程的可读性，避免最后源代码糊成一坨，不仅开发者读不懂，甚至连AI都要多看上半天⬇️

# 五、项目组织架构
可能的项目组织架构如下，仅供参考：

- 小型项目（godot官方例程）
  适用条件：人少，时间少
```text
platformer/
├── enemy/
├── gui/
├── level/
│   ├── background/
│   ├── platforms/
│   └── props/
├── player/         # 里面场景、图片和脚本放一起的，方便管理
└── screenshots/
```

- 中型项目
  适用条件：人多，时间充足
```text
godot-fes-delay/
├── assets/       # 资产
│   ├── audio/  
│   │   ├── music/
│   │   └── sfx/
│   ├── fonts/    
│   ├── images/   
│   │   ├── backgrounds/
│   │   ├── props/
│   │   ├── sprites/
│   │   ├── standings/
│   │   ├── tilesets/
│   │   ├── ui/
│   │   │   ├── cover/
│   │   │   └── knowledge/
│   │   └── unused/
│   ├── materials/
│   ├── shaders/
│   ├── sprite_frames/
│   ├── themes/
│   └── tilesets/
├── doc/       # 文档
├── src/       # 源码
│   ├── core/
│   │   ├── autoload/
│   │   ├── base_class/
│   │   └── main_game/
│   ├── data/
│   ├── debug/
│   ├── dialogs/
│   ├── gameplay/
│   │   ├── camera/
│   │   ├── characters/
│   │   ├── enemies/
│   │   ├── platforms/
│   │   ├── player/
│   │   ├── props/
│   │   ├── ui/dialogic/
│   │   └── vfx/
│   └── levels/
│       ├── Chapter1/
│       ├── Chapter2/
│       ├── Chapter3/
│       ├── prologue/
│       └── props/
└── tools/   # 工具代码
```

- ~~大型项目~~（当然不考虑）

# 六、结语
感谢大家阅读我在EGS发布的第二篇指南，这篇文档比较特殊，是我在之前笔记（8个月之前呢）的基础上修改而来的，当时我还是个入门没多久的Godot萌新 + 大一小登，只能跟着教程做些《pong1972》一类的小游戏……转眼间我也是中登了，也是打了几次GameJam，学了些东西，也积累出了自己的作品。望着这篇修改后的笔记，就如同回望自己的来时路一般，看着路上的步步足迹如点点星光、闪烁在时间的苍穹之上，真是感慨万分呐。

咳咳，就此打住吧，忆往昔时间结束，让我们回到这篇指南的结尾。

不知道，屏幕前的各位，是出于怎样的心态而参加这次GameJam的呢？不论是兴趣使然，纯粹好奇，想要有所收获，求职，亦或是只想认识点同好，我们都一同来到了Echo Game Studio的组队群里，有着共同的目标和梦想。接下来的开发历程里，你们会一起头脑风暴、设计游戏文档，会激情开发、推进项目进度，还会深夜畅聊、分享各自意见；也许也会熬到天亮、担心无法完赛，会陷入迷茫、怀疑先前决策，还会遇到瓶颈、不知路在何方……前方的一切尽是未知数，但不论遇到什么，我都希望大家能坚持下来，表现出最好的自己。诸君，一路同行吧，共勉之。希望一年后再见，我们都能成为理想中的自己。
<p align="right">——Echo Game Studio, 绯云</p>