# 一起玩坏《大饼成真》

这是 Vibe Coding Club 大家的游戏，想怎么改就怎么改。不会写代码也没关系，把想法告诉你的 Agent 就行。[先玩一局](https://vibecoding-app-store.pages.dev/demos/dabing-chengzhen/)

换个离谱的技能，把天台搬到火星，加 Boss，加一只捣乱的猫，甚至改成另一种游戏，都可以。半成品也欢迎，改坏了能找回来。想法太大？复制整个文件夹到 `demos/<你的版本名>/`，做个平行宇宙版。

## 开始

1. Fork 并 clone 这个仓库，用你的 Agent 打开。
2. 说出你的想法，比如：

   ```text
   看看 demos/dabing-chengzhen 这个游戏，加一个技能：召唤一群羊，把 Bug 都挤下天台。做好后在本地跑起来给我玩。
   ```

3. 玩一玩，接着改。满意了让 Agent 开 PR，合并后所有人都能玩到。

仓库是公开的，别放密码和别人的隐私；想大改别人的角色，先跟本人打个招呼。

## 给 Agent 的备注

- 运行：在仓库根目录 `python3 -m http.server 4173`，打开 <http://localhost:4173/demos/dabing-chengzhen/>。
- 代码：`game.js` 是主流程，其余在 `src/`，每个文件开头有说明。加角色要改 `characters.js`、`skills.js` 的 `SKILLS` 和 `ui.js` 的 `LINES`。
- 测试参数：`?char=wpz&nocount=1&t=20&bot=1&speed=4`（指定角色、跳过倒计时、每局秒数、自动玩、加速）。
- PR 只改 `demos/` 里的文件，自动检查才会通过。
