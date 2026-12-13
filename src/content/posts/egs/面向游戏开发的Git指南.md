---
title: 【EGS100-01】面向游戏开发的Git指南
published: 2026-01-16
tags: [指南, 开发, git]
category: EchoGameStudio
draft: false
---
> 再版·序
> 
> 本教程为Echo Game Studio早先的内部教程，内容虽然偏基础，但考虑后还是决定公开发布，一方面是方便社团里的同学们入门开发，另一方面也希望帮到有需求的陌生的网友。我在编写教程时比较仓促，如有纰漏，敬请指正（评论区会实装的QAQ）

:::note
本教程以 Git 命令行在开发中的实际流程为例，旨在帮助读者快速上手 GitHub/Gitee 的基本使用，适用于Godot及其他各类项目的协作开发。

至于Github Desktop/VS Code Git插件这类图形化界面，读者可自行了解，那些界面确实方便、直观，但我更希望大家学会命令行后再去用。

读者在学有余力的情况下，还可以去[菜鸟教程](https://www.runoob.com/git/git-tutorial.html)里进一步学习，要更深入了解的话可以看看 [Git Book](https://git-scm.com/book/zh/v2)。
:::

# 一、前言
## 1. 什么是 Git？
众所周知，在给木的开发过程中往往会遇到以下这些问题：
- 代码上一秒还能跑，下一秒坏了，结果你没备份
- 两个人同时改一个文件，引发冲突
- 出现`游戏名_ver1.0（1）_最终版`等抽象命名

这个时候我们就需要用到Git，一个**分布式版本控制系统**了。它把项目文件的每一次变化记录在你指定的**远程仓库**里，让你可以随时回退、对比、分支项目，让你拥有一个愉快的组队经历。

## 2. 为什么需要版本控制？
- 不怕改错：随时回滚到历史版本。
- 多人协作：不同人可以在不同分支上开发，最后合并。
- 可追溯：每次提交都有作者、时间和说明。

# 二、开始前的准备
- 安装Git命令行工具，并注册GitHub/Gitee（提供Git仓库）账号。
- 配置全局用户名和邮箱：
```bash
git config --global user.name "essenpphire"
git config --global user.email "xxx@gmail.com"
```

# 三、实际开发流程
## 1. 创建仓库
做给木之前，你需要先在 GitHub/Gitee 上建一个**空仓库**，以Godot项目为例：
![git create repository](./git-create-repository.png)

![git repository settings](./git-repository-settings.png)

恭喜，你创建了你的第一个（存疑）Git仓库！这里记得记住仓库网址。

然后回到本地 Godot 项目根目录：
```bash
cd /d path/to/my/game
git init  # 初始化项目
git add .
git commit -m "初始化项目"
```

接着关联远程仓库，把本地推上去：
```bash
git remote add origin <你的仓库网址>
git branch -M main # Git 默认给分支起的名字可能是master，但Github用的是main
git push -u origin main
```

这样远程仓库就有了你本地的第一版代码。之后队友要一起做，他们直接：
```bash
git clone <仓库地址>
```
就行。

## 2. 暂存修改
假设你刚写完玩家移动的逻辑，改了 `player.gd` 和 `player.tscn`，现在想提交。
```bash
git add .                  # 所有改动都暂存（常用）
git add player.gd          # 只暂存某一个文件
```

有时候你 `git add .` 之后发现——丸辣！我把 `.godot/` 文件夹也加进去了，几百个缓存文件混进来。这时候就要取消暂存：

```bash
git reset                  # 全部取消暂存
git reset HEAD player.gd   # 只取消某个文件
```

当然，如果你在Github初始化界面勾选了`Add .gitignore: Godot`就没这问题，顾名思义，这个文件会忽略一些对项目不重要的目录，你可自行去了解。

## 3. 提交
你的更改(add)需要留痕，得把它转换为提交(commit)，然后打个备注：

```bash
git commit -m "feat: 玩家移动和跳跃"     # 直接写提交信息（常用）
git commit                             # 不加 -m，会打开编辑器让你慢慢写
```

提交信息错了怎么办？比如文件add错了/打错字：

```bash
git reset --soft HEAD~1
```

然后重新add commit即可。

Po点实际的commit历程：

![git commit example](./git-commit-example.png)

![git commit history](./git-commit-history.png)

## 4. 拉取和推送
代码总得放repo（远程仓库）里，此时需要**推送**(push)；推送/看队友更新前，代码需要同步新版，此时需要从repo**拉取**(pull)。~~说到这里欢迎试玩我们工作室的大作《Push & Pull》\~~~

首次推送分支时需要：
```bash
git push -u origin main    # -u 设置上游分支，以后直接 git push/pull 就行
```

之后这样就行：
```bash
git pull # 把远程的拉下来，和本地合并
git push # 再把你的推上去
# 你没有commit，只想看队友代码，直接pull也行
```
这是团队协作里最容易出事的地方↓

## 5. 冲突
比如说，你写完了玩家攻击逻辑，准备推上去。但队友上午已经推了一个新版本，你本地还是旧的。

如果你先推，Git 会拒绝你，然后你就得面对 <strong style="color:red;">merge conflict</strong>。所以养成习惯：

> **pull before push.**

## 6. 分支的创建、合并与删除
### (1) 分支
![git branches](./git-branches.png)
分支是 Git 最核心的功能。你可以理解为：**当前项目的异格**。

你可以在网页里管理（自己找教程），也能用命令行玩花的：
```bash
git branch                       # 看看本地现在有哪些分支
git branch -a                    # 连远程的分支一起看
git checkout -b feature/attack   # 开一个新分支写攻击功能
git switch -c feature/attack     # 新语法，效果一样
git checkout main                # 写完了，切回主分支
```

> 比如你要加一个Boss战，不确定能不能做好，那就开个 `feature/boss` 分支慢慢折腾。做砸了直接删分支~~跑路~~，`main`分支完全不受影响。

### (2) 合并
Boss 战做完了，测试没问题，现在把它合回主线：

```bash
git checkout main           # 先切回主分支
git merge feature/boss      # 把 Boss 分支合并进来
```

> （这边建议在网页里merge）

如果两个分支改了同一个文件的同一行，就会冲突。Git 会在文件里标出冲突位置：

```
<<<<<<< HEAD
你的代码
=======
队友的代码
>>>>>>> feature/boss
```

手动保留需要的部分，删掉 `<<<<<<<`、`=======`、`>>>>>>>` 这些标记，然后：

```bash
git add .
git commit -m "merge: 合并 Boss 分支"
```

### (3) 删除

合并完了，功能分支就没用了：

```bash
git branch -d feature/boss             # 本地删除（已合并）
git branch -D feature/boss             # 强制删除（没合并也删）
git push origin --delete feature/boss  # 删远程的
```

> 注意：你**不能删除当前所在的分支**。要删 `main`，得先切到别的分支去。

## 7. 题外话1：Pull Request / Merge Request
可以让队友审核你将提交的代码，还能查看diff，刚起步没必要太复杂，自行了解即可。

## 8. 题外话2：Merge / Squash / Rebase
合并代码有三种方式，在 GitHub/Gitee 上点按钮的时候会遇到，具体自己搜吧，我平时都是普通merge，这里仅做拓展。

| 方式                 | 作用                                             | 什么时候用                                  |
| -------------------- | ------------------------------------------------ | ------------------------------------------- |
| **普通 Merge**       | 保留分支上所有提交，额外生成一个合并提交         | 想完整保留开发过程，能看清每一步中间状态    |
| **Squash and Merge** | 把分支上所有提交压成一个提交                     | 功能分支合入 `main`，主分支历史干净 |
| **Rebase and Merge** | 把你的提交逐个挪到 `main` 后面，历史变成一条直线 | 个人分支整理提交，**不要对公共分支用**      |

> e.g. 你在 `feature/boss` 上提交了 20 次，全是“修一下”“再修一下”“真的修好了”。Squash 之后就变成一条：`feat: 完成 Boss 战`。

# 四、进阶操作
## 1. 查看历史
```bash
git log                       # 查看完整历史，注意 commit id
git log --oneline             # 一行显示
git log --oneline --graph     # 带分支图
git log --stat                # 查看修改了哪些文件
git show <commit_id>          # 查看某次提交详情
git diff <commit_id>          # 查看工作区与某次提交的差异
```

## 2. 回滚与撤销
```bash
git reset --soft <commit_id>   # 回滚到某提交，保留暂存区
git reset --mixed <commit_id>  # 回滚到某提交，取消暂存（默认）
git reset --hard <commit_id>   # 回滚到某提交，丢弃工作区修改（危险）
git checkout <commit_id>       # 进入 detached HEAD 状态查看历史版本
```

如果误删文件或提交，可以用：
```bash
git reflog
```

找到之前的记录，再恢复。

## 3. 修改提交与强制推送
```bash
git commit --amend -m "新的提交信息"
git push --force-with-lease
```

# 四、遇到问题怎么办？
问：遇到`non-fast-forward` `unrelated histories` `fatal: not a valid object name` `rc refspec master does not match any`巴拉巴拉等问题咋办啊？

答：这些问题我都遇到过。我的解决方案是 **多上网搜。也可以多问AI。自己动手，丰衣足食。**

# 五、Commit message规范
commit消息的规范，看着有点八股，但很美，相信我你会喜欢的，你的队友也会。

示例：
```text
feat(auth): 添加微信扫码登录功能
                                # ←这个空行是必须的
- 集成微信 OAuth2.0 认证流程
- 添加登录状态持久化
- 更新用户认证中间件
                                # ←这个空行也是必须的
Closes #123
BREAKING CHANGE: 登录 API 返回格式调整
```

可以去看看 [Commit message 和 Change log 编写指南 - 阮一峰](https://ruanyifeng.com/blog/2016/01/commit_message_change_log.html)。

# 六、小贴士
- **提交信息规范**：使用 `feat:`、`fix:`、`docs:` 等前缀，清晰描述。
- **一步一提交**：每次提交只专注一个功能（比如：敌人AI，角色新武器，对话系统啥啥啥啥的），便于回滚。
- **频繁拉取**：开始工作前先 `git pull`，减少冲突。
- **团队协作**：使用 PR/MR 进行代码审查，主分支保持稳定。 
- **冲突解决**：及时沟通，不要强行覆盖他人代码。 
- **Godot 项目提示**：`.godot/` 文件夹不要提交；删除后 Godot 会自动重建。

# 七、结束语
读到这里，你就已经大致解锁Git的使用流程了，也感谢你抽空阅读我写的小小文档，完结撒花~(ノﾟ∀ﾟ)ノ❀

Git的使用看着挺复杂，但实际上它只是个工具，你不用过多死记命令，不行就问AI、上网查呗。命令是熟能生巧出来的，不是死记硬背出来的。真正重要的是你在Git的学习过程中，能从0到1明确任务、做好项目，培养好你的工程能力，和队友愉快耍起。

**Just do geimu.**
<p align="right">——Echo Game Studio, 绯云</p>