---
title: "Unity ML学习之旅000：环境搭建"
published: 2026-09-19
tags: [Unity, ML-Agents, 强化学习, 科研]
category: 学习笔记
draft: false
---
# 何谓Unity ML Agents?
> ML-Agents enable games and simulations to serve as environments for training intelligent agents in Unity.

[官网上](https://docs.unity3d.com/Packages/com.unity.ml-agents@4.1/manual/index.html)是这么说的，总而言之UMA就是一套将Unity作为虚拟环境，通过机器学习等方法训练Agent的工具链，包含Unity C# SDK(com.unity.ml-agents)和Python环境(两个python包：`mlagnets`和`mlagents_envs`，前者包含各类机器学习算法，后者包含一组用于与Unity场景交互的Python接口，可高度自定义)。

# 工欲善其行，必先利其器
## 安装Unity
笔者已经安装了`2022.3.33f1`的LTS，因此就使用它了。当然要体验最新版UMA，就要下载官方推荐的`Unity 6`了。

## 安装Python虚拟环境
首先安装Conda环境，我用的是Miniconda，然后执行：

```bash
conda create -n mlagents python=3.10.12 && conda activate mlagents
```

我用的是Windows，还要单独安装PyTorch，确保CUDA支持：

```shell
pip3 install torch~=2.2.1 --index-url https://download.pytorch.org/whl/cu121
```

## 安装ML-Agents
对应[官网](https://docs.unity3d.com/Packages/com.unity.ml-agents@4.1/manual/Installation.html)上的高级安装部分，但要注意UMA支持22.3的最高版本是Release 21。

首先，在[Github](https://github.com/Unity-Technologies/ml-agents)上下载对应的release包，解压，用Unity编辑器打开其中的`Projects`并打开包管理器，本地安装源码里的`com.unity.ml-agents`和`com.unity.ml-agents.extensions`（选择`package.json`就行）。

然后，安装Python包：

```bash
conda activate mlagents
python -m pip install ./ml-agents-envs
python -m pip install ./ml-agents
```

执行：`mlagents-learn --help`确认py包安装成功。

# 项目初体验
打开官方项目，进入`Assets\Examples`文件夹，随便逛吧：
![ML-Agents 官方示例文件夹](./unity-ml-examples.png)

放几个好玩的：
- 踢足球
  ![Soccer 示例场景](./unity-ml-soccer.png)

- 金字塔
  ![Pyramids 示例场景](./unity-ml-pyramids.png)
按下按钮后会刷一个金字塔，奖励就在上面，小人会自己把金字塔撞到，然后吃奖励。
![Pyramids 中撞倒方块拿奖励](./unity-ml-pyramids-reward.png)

- 惊天一条区~~我去这是我~~
![Worm 示例中蠕动的蓝色虫](./unity-ml-worm.png)

官方项目的代码注释写的也挺好的，接下来就可以开始愉快的UMA学习了。
