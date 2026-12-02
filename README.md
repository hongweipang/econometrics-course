# 计量经济学基础理论与应用 · 自学网站

西藏自治区一流课程《计量经济学》配套教材《计量经济学基础理论与应用》（巩艳红、庞洪伟主编，西南交通大学出版社出版）辅助教学网站。

## 网站内容

- 按教材 11 章组织的知识点精讲（含公式、表格、Stata 命令）
- 102 道配套练习及参考答案
- 57 条自检清单，勾选进度保存在本机浏览器
- 教材封面与出版信息

## 本地运行

在本目录执行：

```
python -m http.server 8000
```

浏览器打开 http://localhost:8000 即可。

## 维护说明

- 章节内容：`js/data.js`（COURSE.chapters 数组，每章含 goals / sections / exercises / checklist）
- 页面结构：`index.html`
- 交互逻辑：`js/app.js`
- 样式：`css/style.css`
- 教材封面：`assets/`

修改后推送到仓库，GitHub Pages 会自动更新（通常几十秒到几分钟）。

## 部署

站点已通过 GitHub Pages 发布。仓库设置中 Pages 的来源为 main 分支根目录。
