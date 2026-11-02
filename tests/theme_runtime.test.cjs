const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function runtime() {
    const storage = new Map();
    const attributes = new Map();
    const listeners = {};
    const context = vm.createContext({
        document: {
            readyState: 'loading', visibilityState: 'visible',
            addEventListener() {}, querySelector() { return null; },
            documentElement: {
                setAttribute(k, v) { attributes.set(k, v); },
                removeAttribute(k) { attributes.delete(k); },
            },
            dispatchEvent() {},
        },
        window: {
            location: { pathname: '/desk/frappe-desk-theme/desk-theme' },
            addEventListener(k, v) { listeners[k] = v; },
        },
        location: { hostname: 'localhost' },
        frappe: { session: { user: 'admin@example.test' }, router: { on() {} } },
        localStorage: {
            getItem: k => storage.get(k) ?? null,
            setItem: (k, v) => storage.set(k, v), removeItem: k => storage.delete(k),
        },
        fetch: async () => ({ ok: true, json: async () => ({ message: { doctype: 'Desk Theme', modified: 'v2', navbar_color: 'blue' } }) }),
        CustomEvent: class {}, Date, console,
    });
    const file = path.join(__dirname, '../frappe_desk_theme/public/js/frappe_desk_theme.js');
    vm.runInContext(readFileSync(file, 'utf8') + '\nthis.Theme = FrappeDeskTheme;', context);
    const theme = Object.create(context.Theme.prototype);
    Object.assign(theme, { cacheKey: 'theme', cacheTimeout: 1e9, themeData: { doctype: 'Desk Theme', modified: 'v1', navbar_color: 'white' } });
    theme.applyTheme = () => { theme.applied = theme.themeData; };
    theme.setupStickyFooterToggle = () => {};
    theme.createFooter = () => {};
    return { theme, context, storage, attributes, listeners };
}

test('有效旧缓存启动仍向服务端检查配置', async () => {
    const { theme } = runtime();
    theme.isCacheValid = () => true;
    let calls = 0;
    theme.loadTheme = async () => { calls++; };
    await theme.loadThemeIfNeeded();
    assert.equal(calls, 1);
});

test('手动刷新失败不能返回成功', async () => {
    const { theme, context } = runtime();
    context.fetch = async () => { throw new Error('offline'); };
    await assert.rejects(theme.refreshTheme(), /offline/);
    assert.equal(theme.themeData.modified, 'v1');
});

test('预览与取消不写缓存且恢复已保存配置', () => {
    const { theme, storage } = runtime();
    theme.previewTheme({ doctype: 'Desk Theme', navbar_color: 'red' });
    assert.equal(theme.applied.navbar_color, 'red');
    assert.equal(storage.size, 0);
    theme.cancelPreview();
    assert.equal(theme.applied.navbar_color, 'white');
});

test('后台同步不会覆盖正在预览的草稿，取消后显示最新服务端配置', async () => {
    const { theme } = runtime();
    theme.previewTheme({ doctype: 'Desk Theme', navbar_color: 'red' });
    await theme.refreshTheme();
    assert.equal(theme.applied.navbar_color, 'red');
    theme.cancelPreview();
    assert.equal(theme.applied.navbar_color, 'blue');
});

test('损坏缓存被忽略', () => {
    const { theme, storage } = runtime();
    storage.set('theme', 'broken');
    assert.equal(theme.getCachedTheme(), null);
    storage.set('theme', JSON.stringify({ data: { error: 'invalid' }, timestamp: Date.now() }));
    assert.equal(theme.getCachedTheme(), null);
});

test('密度按用户隔离且无效档位回退标准', () => {
    const { theme, context, attributes } = runtime();
    theme.setDensity('compact');
    assert.equal(attributes.get('data-desk-density'), 'compact');
    context.frappe.session.user = 'second@example.test';
    theme.loadDensity();
    assert.equal(attributes.get('data-desk-density'), 'standard');
    theme.setDensity('bad');
    assert.equal(attributes.get('data-desk-density'), 'standard');
});

test('不可用存储不阻止密度切换，独立业务页面不启用密度', () => {
    const { theme, context, attributes } = runtime();
    context.localStorage.getItem = () => { throw new Error('blocked'); };
    context.localStorage.setItem = () => { throw new Error('blocked'); };
    theme.loadDensity();
    theme.setDensity('compact');
    assert.equal(attributes.get('data-desk-density'), 'compact');
    context.window.location.pathname = '/planning/';
    theme.loadDensity();
    assert.equal(attributes.has('data-desk-density'), false);
});

test('无效服务端响应不能缓存', async () => {
    const { theme, context, storage } = runtime();
    context.fetch = async () => ({ ok: true, json: async () => ({ message: { exception: 'failed' } }) });
    await assert.rejects(theme.refreshTheme());
    assert.equal(storage.size, 0);
});

test('保存后必须读取提交后的配置，不能复用保存前的请求', async () => {
    const { theme, context } = runtime();
    let resolveOld;
    let calls = 0;
    context.fetch = async () => {
        calls++;
        if (calls === 1) return new Promise(resolve => { resolveOld = resolve; });
        return { ok: true, json: async () => ({ message: { doctype: 'Desk Theme', modified: 'v2' } }) };
    };
    const background = theme.refreshTheme();
    const saved = theme.finishSave();
    resolveOld({ ok: true, json: async () => ({ message: { doctype: 'Desk Theme', modified: 'v1' } }) });
    await Promise.all([background, saved]);
    assert.equal(calls, 2);
    assert.equal(theme.applied.modified, 'v2');
});

test('保存后的同步失败可重试并退出旧预览', async () => {
    const { theme, context } = runtime();
    theme.previewTheme({ doctype: 'Desk Theme', navbar_color: 'red' });
    context.fetch = async () => { throw new Error('offline'); };
    await assert.rejects(theme.finishSave());
    context.fetch = async () => ({ ok: true, json: async () => ({ message: { doctype: 'Desk Theme', modified: 'v2', navbar_color: 'blue' } }) });
    await theme.finishSave();
    assert.equal(theme.previewData, null);
    assert.equal(theme.applied.navbar_color, 'blue');
});

test('跨标签页更新使旧请求失效，不回写旧主题或共享缓存', async () => {
    const { theme, context, storage, listeners } = runtime();
    theme.setupSyncListeners();
    let resolveOld;
    context.fetch = async () => new Promise(resolve => { resolveOld = resolve; });
    const pending = theme.refreshTheme();
    const update = JSON.stringify({ data: { doctype: 'Desk Theme', modified: 'v2' }, timestamp: Date.now() });
    storage.set('theme', update);
    listeners.storage({ key: 'theme', newValue: update });
    assert.equal(theme.applied.modified, 'v2');
    resolveOld({ ok: true, json: async () => ({ message: { doctype: 'Desk Theme', modified: 'v1' } }) });
    await pending;
    assert.equal(theme.applied.modified, 'v2');
    assert.equal(JSON.parse(storage.get('theme')).data.modified, 'v2');
});

test('延迟的旧跨页事件不能回退新版本', () => {
    const { theme, storage, listeners } = runtime();
    theme.themeData.modified = 'v2';
    theme.setupSyncListeners();
    const update = JSON.stringify({ data: { doctype: 'Desk Theme', modified: 'v1' }, timestamp: Date.now() });
    storage.set('theme', update);
    listeners.storage({ key: 'theme', newValue: update });
    assert.equal(theme.themeData.modified, 'v2');
});
