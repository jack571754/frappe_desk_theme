const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function form() {
    let events;
    const handlers = new Map();
    const buttons = [];
    const previews = [];
    let saves = 0;
    const elements = new Map();
    function element(selector) {
        if (!elements.has(selector)) {
            const item = {
                html(value) { this.content = value; return this; },
                find: element,
                on(event, callback) { handlers.set(`${selector}:${event}`, callback); return this; },
                val() { return this; }, prop() { return this; },
                text(value) { this.content = value; return this; }, attr() { return this; },
            };
            elements.set(selector, item);
        }
        return elements.get(selector);
    }
    const context = vm.createContext({
        frappe: {
            ui: { form: { on(doctype, callbacks) { events = callbacks; } } },
            utils: { escape_html: value => value },
            xcall: async () => [], show_alert() {},
        },
        window: { frappeDeskTheme: {
            themeData: { preset_theme: 'Custom' },
            previewTheme(doc) { previews.push(JSON.parse(JSON.stringify(doc))); },
        } },
        document: { documentElement: { getAttribute: () => 'standard' } },
        __: value => value,
        $: value => ({ attr: () => value.id }), console,
    });
    const file = path.join(__dirname, '../frappe_desk_theme/frappe_desk_theme/doctype/desk_theme/desk_theme.js');
    vm.runInContext(readFileSync(file, 'utf8') + '\nthis.presets = CRM_THEME_PRESETS;', context);
    const frm = {
        doc: { doctype: 'Desk Theme', preset_theme: 'Custom' },
        fields_dict: Object.fromEntries(Object.keys(context.presets[0].values).map(key => [key, {}])),
        page: { wrapper: { addClass() {}, removeClass() {} } },
        set_df_property() {},
        add_custom_button(label) { buttons.push(label); return element('button'); },
        async set_value(key, value) { this.doc[key] = value; },
        save() { saves++; },
    };
    frm.fields_dict.preset_theme = {};
    frm.fields_dict.preset_theme_html = { $wrapper: element('root') };
    return { frm, events, previews, buttons, handlers, presets: context.presets, getSaves: () => saves };
}

test('设置页不再提供手动预览及取消预览按钮', () => {
    const { frm, events, buttons } = form();
    events.refresh(frm);
    assert.equal(buttons.includes('预览效果'), false);
    assert.equal(buttons.includes('取消预览'), false);
});

test('下拉切换主题后立即显示完整方案且不自动保存', async () => {
    const { frm, events, previews, presets, getSaves } = form();
    frm.doc.preset_theme = presets[0].select_val;
    await events.preset_theme(frm);
    assert.equal(previews.length, 1);
    for (const [key, value] of Object.entries(presets[0].values)) {
        assert.deepEqual(previews[0][key], JSON.parse(JSON.stringify(value)));
    }
    assert.equal(getSaves(), 0);
});

test('点击主题卡片立即显示方案且不自动保存', async () => {
    const { frm, events, previews, handlers, presets, getSaves } = form();
    events.refresh(frm);
    await handlers.get('.desk-theme-preset:click').call({ id: presets[0].id });
    await new Promise(setImmediate);
    assert.equal(previews.length, 1);
    assert.equal(previews[0].preset_theme, presets[0].select_val);
    assert.equal(previews[0].navbar_color, presets[0].values.navbar_color);
    assert.equal(getSaves(), 0);
});
