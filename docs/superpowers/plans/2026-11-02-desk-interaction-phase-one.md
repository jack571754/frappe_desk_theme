# Desk Theme 第一期交互增强实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在不修改 Frappe 框架源码的前提下，为主题应用增加可撤销预览、可靠同步、准确反馈、个人密度和清晰表单状态。

**Architecture:** 保留 Desk Theme 单例作为站点主题配置。主题运行器区分服务端已保存配置、仅当前标签页预览和个人密度；使用现有 CSS 变量与应用 hooks 接入 Desk。权限、保存流程和业务表单行为仍由 Frappe 负责。

**Tech Stack:** Frappe、原生 JavaScript、CSS 变量、Node 内置测试、Frappe 集成测试。

**Spec:** 本次对话已确认的第一期五项范围；具体交互与验收条件以下文为准。

## 全局约束

- 只修改 frappe_desk_theme；不改 apps/frappe，不改 product_sales_planning 的业务前端。
- 保留已有未提交文件；不自动提交、发布或修改业务数据。
- 中文界面与新增注释；不安装新的前端框架或组件库。
- 预览不保存单例、不更新 Website Settings、不改变默认应用、不写全局主题缓存。
- 全站主题由具备 Desk Theme 写权限的用户应用；个人密度不能修改全站配置。
- 第一轮不做全量 CSS 重构、导航改版、列表逻辑改写或完整暗色模式改造。

## 文件职责

- 修改 `frappe_desk_theme/public/js/frappe_desk_theme.js`：配置加载、版本检查、预览生命周期、个人密度与异步刷新结果。
- 修改 `frappe_desk_theme/frappe_desk_theme/doctype/desk_theme/desk_theme.js`：预设选择、预览/取消/应用、处理中状态与单次反馈。
- 修改 `frappe_desk_theme/public/css/frappe_desk_theme.css`：限定作用域的密度变量、焦点与表单状态。
- 修改 `frappe_desk_theme/api.py`：必要时增加只读配置版本接口；访客仅返回公开主题信息。
- 修改 `frappe_desk_theme/frappe_desk_theme/doctype/desk_theme/desk_theme.py`：主题版本与恢复接口，严格检查写权限。
- 修改 `frappe_desk_theme/frappe_desk_theme/doctype/desk_theme/desk_theme.json`：保存上一版主题的隐藏只读字段，必要时同步元数据。
- 新建 `tests/theme_runtime.test.cjs`：使用 Node 内置测试和最小浏览器替身覆盖运行器行为。
- 扩展 `frappe_desk_theme/frappe_desk_theme/doctype/desk_theme/test_desk_theme.py`：版本、恢复及权限测试，事务内回滚。

## 重点风险与验收

1. 有未保存的表单编辑时，预览/取消不能误保存或丢弃编辑内容。
2. 离线、服务端失败、缓存损坏和禁用 localStorage 时仍能使用页面，不显示虚假成功。
3. 其他标签页更新或焦点返回时能发现版本变化；预览中的标签页不能被远端配置覆盖。
4. 更换用户后个人密度不串号；个人密度不影响登录页、打印及 /planning。
5. 只读、禁用、校验错误和子表控件的原生行为保持正确，键盘焦点清楚可见。

## 任务 1：配置同步与准确反馈

- [ ] 写失败测试：旧缓存启动仍检查服务端；刷新失败返回失败；网络成功才报告成功；坏缓存可恢复。
- [ ] 运行 `node --test tests/theme_runtime.test.cjs`，确认上述断言能暴露旧实现问题。
- [ ] 将 `loadTheme`、`refreshTheme` 的成功与失败结果显式传递；后台启动失败保留缓存，手动刷新失败给予提示。
- [ ] 使用服务端 `modified` 作为版本来源；启动和页面重新激活时检查，避免每次 DOM 变化发请求。
- [ ] 用 storage 事件同步同源标签页；监听器只注册一次，读取变更后校验数据。
- [ ] 重跑测试，确认失败路径不会写入无效缓存或产生成功提示。

## 任务 2：预览、应用和恢复

- [ ] 写失败测试：预览不调用保存、不写共享缓存；取消恢复已保存外观；应用失败保留草稿；恢复需要写权限。
- [ ] 增加运行器接口 `previewTheme(data)`、`cancelPreview()`；进入预览时保留已保存配置，离开主题页时取消预览。
- [ ] 预设卡片改为只填充草稿；增加“预览”“取消预览”，沿用原生“保存”作为唯一全站应用入口。
- [ ] 保存成功后结束预览并刷新服务端主题；失败不清除待保存内容。
- [ ] 保存上一版主题配置（仅主题字段，不含元数据）；“恢复上一版”先回填草稿，预览后仍需保存才全站生效。
- [ ] 恢复接口检查写权限，排除快照字段自身，防止递归快照；首次无快照时禁用恢复入口。
- [ ] 运行 Node 测试及 Desk Theme 定向集成测试，确认普通用户不能写入或恢复全站配置。

## 任务 3：个人三档密度

- [ ] 写失败测试：未知档位回退标准；按站点与用户隔离；存储不可用时保持标准；不修改单例。
- [ ] 增加舒适、标准、紧凑选择，明确标注“仅当前用户、当前浏览器”；通过根节点属性控制。
- [ ] 采用三组 CSS 变量：输入框最小高度 40/34/30px、列表行最小高度 44/38/32px、表单垂直间距 16/12/8px（舒适/标准/紧凑）。
- [ ] 优先覆盖常规列表与表单；子表、复选框、富文本、代码编辑器不强制设置固定高度。
- [ ] 验证个人切换不会改变其他用户、登录页、打印布局或 /planning。

## 任务 4：表单状态与键盘操作

- [ ] 在真实控件类名基础上增加 `:focus-visible`，明确可编辑、只读、禁用、必填和错误状态；不覆盖原生验证。
- [ ] 状态同时通过边框、文字/标记表达，避免仅依靠颜色；禁用态文字仍需可读。
- [ ] 减少动画偏好下禁用新增过渡，避免通用 `transition: all`。
- [ ] 验证 Tab 操作、下拉选项、日期弹层、子表、只读表单和保存校验。

## 任务 5：回归、审查和交付

- [ ] Node 测试、修改 JS 的 `node --check`、Python 定向语法/ruff 检查、`git diff --check`。
- [ ] Frappe 定向测试：`bench --site development.localhost run-tests --app frappe_desk_theme --module frappe_desk_theme.frappe_desk_theme.doctype.desk_theme.test_desk_theme`。
- [ ] 如增加快照字段，仅执行必要元数据同步；执行前记录已有主题，验证后不改变已保存主题效果。
- [ ] 登录态浏览器验收：主题设置、一个列表、一个表单及含子表的表单；覆盖标准屏与窄屏。
- [ ] 浏览器无登录态时明确记录视觉验收未完成，不以构建或单测代替。
- [ ] 请求独立代码审查，检查权限、异步竞争、预览泄漏及 CSS 影响范围。
- [ ] 交付变更文件、验证结果与回退步骤；不自动提交。

## 回退

移除本期新增 hooks/脚本与样式即可回退行为；清理仅本期新增的个人偏好键。保留原有主题数据，隐藏快照字段无需删除历史记录。回退前先检查工作区差异，不覆盖用户原有改动。
