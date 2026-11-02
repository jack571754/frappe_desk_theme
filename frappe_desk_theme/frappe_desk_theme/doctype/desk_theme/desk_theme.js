// Copyright (c) 2025, Dhwani RIS and contributors
// For license information, please see license.txt

const CRM_THEME_PRESETS = [
	{
		id: "bulk_trade",
		select_val: "Bulk Trade (大宗商务板岩深蓝胶囊风 - 参考图2)",
		name: "商务深蓝",
		desc: "深板岩灰蓝专业侧栏 + 冰蓝圆角胶囊表单输入框 + 科技蓝小节标题与下划线，沉稳大气",
		badge: "推荐",
		badge_class: "badge-primary",
		preview: { nav: "#FFFFFF", side: "#283443", btn: "#0066CC", bg: "#F8F9FA" },
		values: {
			navbar_color: "#FFFFFF",
			navbar_text_color: "#283443",
			sidebar_background_color: "#283443",
			sidebar_text_color: "#A0AEC0",
			sidebar_hover_background_color: "rgba(255, 255, 255, 0.08)",
			sidebar_hover_text_color: "#FFFFFF",
			sidebar_selected_background_color: "#415165",
			sidebar_selected_text_color: "#FFFFFF",
			sidebar_selected_border_radius: "8px",
			button_background_color: "#0066CC",
			button_hover_background_color: "#0052A3",
			button_text_color: "#FFFFFF",
			button_hover_text_color: "#FFFFFF",
			secondary_button_background_color: "#F0F2F5",
			secondary_button_hover_background_color: "#E4E7ED",
			secondary_button_text_color: "#1D2129",
			secondary_button_hover_text_color: "#0066CC",
			body_background_color: "#F8F9FA",
			main_body_content_box_background_color: "#FFFFFF",
			main_body_content_box_text_color: "#1D2129",
			table_head_background_color: "#F7F8FA",
			table_head_text_color: "#4E5969",
			table_body_background_color: "#FFFFFF",
			table_body_text_color: "#1D2129",
			number_card_background_color: "#FFFFFF",
			number_card_text_color: "#1D2129",
			number_card_border_color: "#E5E6EB",
			input_background_color: "#EAF3FB",
			input_border_color: "#D2E6F8",
			input_text_color: "#1D2129",
			input_label_color: "#4E5969",
			input_border_radius: "14px",
			input_readonly_background_color: "#F2F3F5",
			section_header_text_color: "#1875C4",
			section_divider_color: "#E5E6EB",
			tab_active_color: "#1875C4",
			login_button_background_color: "#0066CC",
			login_page_button_hover_background_color: "#0052A3",
			login_button_text_color: "#FFFFFF",
			login_box_background_color: "#FFFFFF",
			login_page_background_color: "#283443",
			footer_background_color: "#283443",
			footer_text_color: "#8C8C8C"
		}
	},
	{
		id: "tech_blue",
		select_val: "Tech Blue (经典商务蓝 - 纷享销客/销售易风)",
		name: "经典商务蓝",
		desc: "中国主流科技 CRM 标准蓝白高雅配色，专业稳重，提升协同信任度",
		badge: "最受欢迎",
		badge_class: "badge-primary",
		preview: { nav: "#FFFFFF", side: "#001529", btn: "#0052D9", bg: "#F2F3F5" },
		values: {
			navbar_color: "#FFFFFF",
			navbar_text_color: "#1D2129",
			sidebar_background_color: "#001529",
			sidebar_text_color: "#E6F7FF",
			sidebar_hover_background_color: "#002140",
			sidebar_hover_text_color: "#FFFFFF",
			sidebar_selected_background_color: "#0052D9",
			sidebar_selected_text_color: "#FFFFFF",
			sidebar_selected_border_radius: "6px",
			button_background_color: "#0052D9",
			button_hover_background_color: "#0039B3",
			button_text_color: "#FFFFFF",
			button_hover_text_color: "#FFFFFF",
			secondary_button_background_color: "#F0F2F5",
			secondary_button_hover_background_color: "#E4E7ED",
			secondary_button_text_color: "#1D2129",
			secondary_button_hover_text_color: "#0052D9",
			body_background_color: "#F2F3F5",
			main_body_content_box_background_color: "#FFFFFF",
			main_body_content_box_text_color: "#1D2129",
			table_head_background_color: "#F7F8FA",
			table_head_text_color: "#4E5969",
			table_body_background_color: "#FFFFFF",
			table_body_text_color: "#1D2129",
			number_card_background_color: "#FFFFFF",
			number_card_text_color: "#1D2129",
			number_card_border_color: "#E5E6EB",
			input_background_color: "#F7F8FA",
			input_border_color: "#E5E6EB",
			input_text_color: "#1D2129",
			input_label_color: "#4E5969",
			input_border_radius: "6px",
			input_readonly_background_color: "#F0F2F5",
			section_header_text_color: "#0052D9",
			section_divider_color: "#E5E6EB",
			tab_active_color: "#0052D9",
			login_button_background_color: "#0052D9",
			login_page_button_hover_background_color: "#0039B3",
			login_button_text_color: "#FFFFFF",
			login_box_background_color: "#FFFFFF",
			login_page_background_color: "#F0F2F5",
			footer_background_color: "#001529",
			footer_text_color: "#8C8C8C"
		}
	},
	{
		id: "feishu_light",
		select_val: "Feishu Light (极简飞书风 - 飞书/钉钉纯白高雅)",
		name: "简洁办公",
		desc: "纯白极简顶栏与浅灰低饱和度侧边栏，微渐变交互，极致优雅无干扰",
		badge: "现代化办公",
		badge_class: "badge-info",
		preview: { nav: "#FFFFFF", side: "#F5F6F7", btn: "#3370FF", bg: "#F5F6F7" },
		values: {
			navbar_color: "#FFFFFF",
			navbar_text_color: "#1F2329",
			sidebar_background_color: "#F5F6F7",
			sidebar_text_color: "#1F2329",
			sidebar_hover_background_color: "#EAECEE",
			sidebar_hover_text_color: "#1F2329",
			sidebar_selected_background_color: "#E8F3FF",
			sidebar_selected_text_color: "#3370FF",
			sidebar_selected_border_radius: "6px",
			button_background_color: "#3370FF",
			button_hover_background_color: "#2B58F0",
			button_text_color: "#FFFFFF",
			button_hover_text_color: "#FFFFFF",
			secondary_button_background_color: "#EFF0F1",
			secondary_button_hover_background_color: "#E4E5E7",
			secondary_button_text_color: "#1F2329",
			secondary_button_hover_text_color: "#3370FF",
			body_background_color: "#F5F6F7",
			main_body_content_box_background_color: "#FFFFFF",
			main_body_content_box_text_color: "#1F2329",
			table_head_background_color: "#F7F8FA",
			table_head_text_color: "#646A73",
			table_body_background_color: "#FFFFFF",
			table_body_text_color: "#1F2329",
			number_card_background_color: "#FFFFFF",
			number_card_text_color: "#1F2329",
			number_card_border_color: "#DEE0E2",
			input_background_color: "#FFFFFF",
			input_border_color: "#DEE0E2",
			input_text_color: "#1F2329",
			input_label_color: "#646A73",
			input_border_radius: "6px",
			input_readonly_background_color: "#F5F6F7",
			section_header_text_color: "#1F2329",
			section_divider_color: "#EAECEE",
			tab_active_color: "#3370FF",
			login_button_background_color: "#3370FF",
			login_page_button_hover_background_color: "#2B58F0",
			login_button_text_color: "#FFFFFF",
			login_box_background_color: "#FFFFFF",
			login_page_background_color: "#F5F6F7",
			footer_background_color: "#F5F6F7",
			footer_text_color: "#8F959E"
		}
	},
	{
		id: "chinese_red",
		select_val: "Chinese Red (尊贵中国红 - 国企/政企/大型制造)",
		name: "政企红",
		desc: "沉稳大方中国红结合深色灰黑侧栏，彰显企业实力与品牌权威",
		badge: "政企标配",
		badge_class: "badge-danger",
		preview: { nav: "#FFFFFF", side: "#1F1A1B", btn: "#C41420", bg: "#F7F8FA" },
		values: {
			navbar_color: "#FFFFFF",
			navbar_text_color: "#1F2329",
			sidebar_background_color: "#1F1A1B",
			sidebar_text_color: "#F0E6E6",
			sidebar_hover_background_color: "#2D2628",
			sidebar_hover_text_color: "#FFFFFF",
			sidebar_selected_background_color: "#C41420",
			sidebar_selected_text_color: "#FFFFFF",
			sidebar_selected_border_radius: "6px",
			button_background_color: "#C41420",
			button_hover_background_color: "#9E0D17",
			button_text_color: "#FFFFFF",
			button_hover_text_color: "#FFFFFF",
			secondary_button_background_color: "#F5ECEC",
			secondary_button_hover_background_color: "#E8D8D8",
			secondary_button_text_color: "#2C1E1E",
			secondary_button_hover_text_color: "#C41420",
			body_background_color: "#F7F8FA",
			main_body_content_box_background_color: "#FFFFFF",
			main_body_content_box_text_color: "#2C1E1E",
			table_head_background_color: "#FAF2F2",
			table_head_text_color: "#6E4D4D",
			table_body_background_color: "#FFFFFF",
			table_body_text_color: "#2C1E1E",
			number_card_background_color: "#FFFFFF",
			number_card_text_color: "#2C1E1E",
			number_card_border_color: "#E8D8D8",
			input_background_color: "#FAF2F2",
			input_border_color: "#E8D8D8",
			input_text_color: "#2C1E1E",
			input_label_color: "#6E4D4D",
			input_border_radius: "6px",
			input_readonly_background_color: "#F0F2F5",
			section_header_text_color: "#C41420",
			section_divider_color: "#E5E6EB",
			tab_active_color: "#C41420",
			login_button_background_color: "#C41420",
			login_page_button_hover_background_color: "#9E0D17",
			login_button_text_color: "#FFFFFF",
			login_box_background_color: "#FFFFFF",
			login_page_background_color: "#F7F8FA",
			footer_background_color: "#1F1A1B",
			footer_text_color: "#A89999"
		}
	},
	{
		id: "emerald_green",
		select_val: "Emerald Green (翡翠智造绿 - 用友/鼎捷 ERP 风)",
		name: "制造绿",
		desc: "经典 ERP 绿与藏青蓝侧边栏，适合制造、供应链与商品计划管理",
		badge: "ERP经典",
		badge_class: "badge-success",
		preview: { nav: "#FFFFFF", side: "#091E42", btn: "#00875A", bg: "#F4F5F7" },
		values: {
			navbar_color: "#FFFFFF",
			navbar_text_color: "#172B4D",
			sidebar_background_color: "#091E42",
			sidebar_text_color: "#EBECF0",
			sidebar_hover_background_color: "#132D59",
			sidebar_hover_text_color: "#FFFFFF",
			sidebar_selected_background_color: "#00875A",
			sidebar_selected_text_color: "#FFFFFF",
			sidebar_selected_border_radius: "6px",
			button_background_color: "#00875A",
			button_hover_background_color: "#006644",
			button_text_color: "#FFFFFF",
			button_hover_text_color: "#FFFFFF",
			secondary_button_background_color: "#E3FCEF",
			secondary_button_hover_background_color: "#ABF5D1",
			secondary_button_text_color: "#006644",
			secondary_button_hover_text_color: "#004733",
			body_background_color: "#F4F5F7",
			main_body_content_box_background_color: "#FFFFFF",
			main_body_content_box_text_color: "#172B4D",
			table_head_background_color: "#F4F5F7",
			table_head_text_color: "#5E6C84",
			table_body_background_color: "#FFFFFF",
			table_body_text_color: "#172B4D",
			number_card_background_color: "#FFFFFF",
			number_card_text_color: "#172B4D",
			number_card_border_color: "#DFE1E6",
			input_background_color: "#FAFBFC",
			input_border_color: "#DFE1E6",
			input_text_color: "#172B4D",
			input_label_color: "#5E6C84",
			input_border_radius: "6px",
			input_readonly_background_color: "#F4F5F7",
			section_header_text_color: "#00875A",
			section_divider_color: "#DFE1E6",
			tab_active_color: "#00875A",
			login_button_background_color: "#00875A",
			login_page_button_hover_background_color: "#006644",
			login_button_text_color: "#FFFFFF",
			login_box_background_color: "#FFFFFF",
			login_page_background_color: "#F4F5F7",
			footer_background_color: "#091E42",
			footer_text_color: "#A5ADBA"
		}
	},
	{
		id: "obsidian_gold",
		select_val: "Obsidian Gold (曜石黑金 - 字节/高定品牌风)",
		name: "黑金",
		desc: "黑金渐变与雅致灰，高端大方，适合高端品牌管理与管理者仪表盘",
		badge: "尊享黑金",
		badge_class: "badge-warning",
		preview: { nav: "#1E1F23", side: "#141517", btn: "#FFB800", bg: "#0E0F11" },
		values: {
			navbar_color: "#1E1F23",
			navbar_text_color: "#FFD700",
			sidebar_background_color: "#141517",
			sidebar_text_color: "#F0E6D2",
			sidebar_hover_background_color: "#25272D",
			sidebar_hover_text_color: "#FFD700",
			sidebar_selected_background_color: "#FFB800",
			sidebar_selected_text_color: "#141517",
			sidebar_selected_border_radius: "6px",
			button_background_color: "#FFB800",
			button_hover_background_color: "#E6A100",
			button_text_color: "#141517",
			button_hover_text_color: "#141517",
			secondary_button_background_color: "#2C2D32",
			secondary_button_hover_background_color: "#3A3B42",
			secondary_button_text_color: "#FFD700",
			secondary_button_hover_text_color: "#FFB800",
			body_background_color: "#0E0F11",
			main_body_content_box_background_color: "#1E1F23",
			main_body_content_box_text_color: "#F0E6D2",
			table_head_background_color: "#25272D",
			table_head_text_color: "#D4C5A9",
			table_body_background_color: "#1E1F23",
			table_body_text_color: "#F0E6D2",
			number_card_background_color: "#1E1F23",
			number_card_text_color: "#FFD700",
			number_card_border_color: "#3A3B42",
			input_background_color: "#25272D",
			input_border_color: "#3A3B42",
			input_text_color: "#F0E6D2",
			input_label_color: "#D4C5A9",
			input_border_radius: "6px",
			input_readonly_background_color: "#18191C",
			section_header_text_color: "#FFD700",
			section_divider_color: "#3A3B42",
			tab_active_color: "#FFB800",
			login_button_background_color: "#FFB800",
			login_page_button_hover_background_color: "#E6A100",
			login_button_text_color: "#141517",
			login_box_background_color: "#1E1F23",
			login_page_background_color: "#0E0F11",
			footer_background_color: "#141517",
			footer_text_color: "#998E7B"
		}
	},
	{
		id: "purple_tech",
		select_val: "Purple Tech (紫金未来 - AI/大模型科技风)",
		name: "科技紫",
		desc: "深紫渐变与紫金高亮，极具未来科技感，适合 AI/大数据应用系统",
		badge: "未来科技",
		badge_class: "badge-primary",
		preview: { nav: "#FFFFFF", side: "#171026", btn: "#722ED1", bg: "#F9F0FF" },
		values: {
			navbar_color: "#FFFFFF",
			navbar_text_color: "#22075E",
			sidebar_background_color: "#171026",
			sidebar_text_color: "#EFDBFF",
			sidebar_hover_background_color: "#271B3E",
			sidebar_hover_text_color: "#FFFFFF",
			sidebar_selected_background_color: "#722ED1",
			sidebar_selected_text_color: "#FFFFFF",
			sidebar_selected_border_radius: "6px",
			button_background_color: "#722ED1",
			button_hover_background_color: "#531DAB",
			button_text_color: "#FFFFFF",
			button_hover_text_color: "#FFFFFF",
			secondary_button_background_color: "#F9F0FF",
			secondary_button_hover_background_color: "#EFDBFF",
			secondary_button_text_color: "#722ED1",
			secondary_button_hover_text_color: "#531DAB",
			body_background_color: "#F9F0FF",
			main_body_content_box_background_color: "#FFFFFF",
			main_body_content_box_text_color: "#22075E",
			table_head_background_color: "#F9F0FF",
			table_head_text_color: "#531DAB",
			table_body_background_color: "#FFFFFF",
			table_body_text_color: "#22075E",
			number_card_background_color: "#FFFFFF",
			number_card_text_color: "#22075E",
			number_card_border_color: "#D3ADF7",
			input_background_color: "#FAF5FF",
			input_border_color: "#D3ADF7",
			input_text_color: "#22075E",
			input_label_color: "#531DAB",
			input_border_radius: "6px",
			input_readonly_background_color: "#F0E5FF",
			section_header_text_color: "#722ED1",
			section_divider_color: "#D3ADF7",
			tab_active_color: "#722ED1",
			login_button_background_color: "#722ED1",
			login_page_button_hover_background_color: "#531DAB",
			login_button_text_color: "#FFFFFF",
			login_box_background_color: "#FFFFFF",
			login_page_background_color: "#F9F0FF",
			footer_background_color: "#171026",
			footer_text_color: "#9254DE"
		}
	},
	{
		id: "teal_harmony",
		select_val: "Teal Harmony (青翠和弦 - 医药/医疗/新能源)",
		name: "医疗青",
		desc: "清爽青翠蓝绿调，给人健康、环保与可持续发展的美学感受",
		badge: "清爽健康",
		badge_class: "badge-info",
		preview: { nav: "#FFFFFF", side: "#002329", btn: "#13C2C2", bg: "#E6FFFB" },
		values: {
			navbar_color: "#FFFFFF",
			navbar_text_color: "#002329",
			sidebar_background_color: "#002329",
			sidebar_text_color: "#E6FFFB",
			sidebar_hover_background_color: "#003A45",
			sidebar_hover_text_color: "#FFFFFF",
			sidebar_selected_background_color: "#13C2C2",
			sidebar_selected_text_color: "#FFFFFF",
			sidebar_selected_border_radius: "6px",
			button_background_color: "#13C2C2",
			button_hover_background_color: "#08979C",
			button_text_color: "#FFFFFF",
			button_hover_text_color: "#FFFFFF",
			secondary_button_background_color: "#E6FFFB",
			secondary_button_hover_background_color: "#B5F5EC",
			secondary_button_text_color: "#006D75",
			secondary_button_hover_text_color: "#00474F",
			body_background_color: "#E6FFFB",
			main_body_content_box_background_color: "#FFFFFF",
			main_body_content_box_text_color: "#002329",
			table_head_background_color: "#E6FFFB",
			table_head_text_color: "#006D75",
			table_body_background_color: "#FFFFFF",
			table_body_text_color: "#002329",
			number_card_background_color: "#FFFFFF",
			number_card_text_color: "#002329",
			number_card_border_color: "#87E8DE",
			input_background_color: "#E6FFFB",
			input_border_color: "#87E8DE",
			input_text_color: "#002329",
			input_label_color: "#006D75",
			input_border_radius: "6px",
			input_readonly_background_color: "#D3F4F0",
			section_header_text_color: "#08979C",
			section_divider_color: "#87E8DE",
			tab_active_color: "#13C2C2",
			login_button_background_color: "#13C2C2",
			login_page_button_hover_background_color: "#08979C",
			login_button_text_color: "#FFFFFF",
			login_box_background_color: "#FFFFFF",
			login_page_background_color: "#E6FFFB",
			footer_background_color: "#002329",
			footer_text_color: "#5CDBD5"
		}
	},
	{
		id: "dark_mode",
		select_val: "Dark Mode (高级暗黑夜色 - 护眼极客模式)",
		name: "深色护眼",
		desc: "深邃玄黑背景与高对比蓝光，适合夜间高强度数据分析与运维监控",
		badge: "暗黑护眼",
		badge_class: "badge-warning",
		preview: { nav: "#141414", side: "#1F1F1F", btn: "#1677FF", bg: "#000000" },
		values: {
			navbar_color: "#141414",
			navbar_text_color: "#FFFFFF",
			sidebar_background_color: "#1F1F1F",
			sidebar_text_color: "#E5E5E5",
			sidebar_hover_background_color: "#2A2A2A",
			sidebar_hover_text_color: "#FFFFFF",
			sidebar_selected_background_color: "#1677FF",
			sidebar_selected_text_color: "#FFFFFF",
			sidebar_selected_border_radius: "6px",
			button_background_color: "#1677FF",
			button_hover_background_color: "#0958D9",
			button_text_color: "#FFFFFF",
			button_hover_text_color: "#FFFFFF",
			secondary_button_background_color: "#262626",
			secondary_button_hover_background_color: "#303030",
			secondary_button_text_color: "#D9D9D9",
			secondary_button_hover_text_color: "#1677FF",
			body_background_color: "#000000",
			main_body_content_box_background_color: "#141414",
			main_body_content_box_text_color: "#E5E5E5",
			table_head_background_color: "#1F1F1F",
			table_head_text_color: "#A6A6A6",
			table_body_background_color: "#141414",
			table_body_text_color: "#E5E5E5",
			number_card_background_color: "#141414",
			number_card_text_color: "#E5E5E5",
			number_card_border_color: "#303030",
			input_background_color: "#1F1F1F",
			input_border_color: "#434343",
			input_text_color: "#E5E5E5",
			input_label_color: "#A6A6A6",
			input_border_radius: "6px",
			input_readonly_background_color: "#141414",
			section_header_text_color: "#1677FF",
			section_divider_color: "#303030",
			tab_active_color: "#1677FF",
			login_button_background_color: "#1677FF",
			login_page_button_hover_background_color: "#0958D9",
			login_button_text_color: "#FFFFFF",
			login_box_background_color: "#141414",
			login_page_background_color: "#000000",
			footer_background_color: "#141414",
			footer_text_color: "#8C8C8C"
		}
	}
];

// 设置页仅编辑草稿，原生“保存”负责应用全站配置。
frappe.ui.form.on("Desk Theme", {
    refresh(frm) {
        frm.set_df_property("preset_theme", "options", [
            { label: "自定义", value: "Custom" },
            ...CRM_THEME_PRESETS.map(preset => ({ label: preset.name, value: preset.select_val }))
        ]);
        render_theme_settings(frm);
        frappe.xcall("frappe.apps.get_apps").then(apps => {
            frm.set_df_property("default_app", "options", ["", ...(apps || []).map(app => app.name)]);
        }).catch(() => { /* 获取失败时保留原有选项。 */ });
        frm.add_custom_button(__("同步最新主题"), () => theme_action(frm, async () => {
            if (window.frappeDeskTheme.saveSyncPending) await window.frappeDeskTheme.finishSave();
            else await window.frappeDeskTheme.refreshTheme();
            frappe.show_alert({ message: __("主题已同步，表单草稿保持不变"), indicator: "green" });
        }));
        frm.add_custom_button(__("恢复上一版"), () => theme_action(frm, async () => {
            const previous = await frappe.xcall(
                "frappe_desk_theme.frappe_desk_theme.doctype.desk_theme.desk_theme.get_previous_theme"
            );
            if (!previous || !Object.keys(previous).length) {
                frappe.show_alert({ message: __("暂无可恢复的上一版设置"), indicator: "orange" });
                return;
            }
            frappe.confirm(__("将用上一版设置替换当前表单草稿，保存后才应用全站。是否继续？"), async () => {
                await theme_action(frm, async () => {
                    await fill_theme_draft(frm, previous);
                    render_theme_settings(frm);
                    set_theme_status(frm, "已显示上一版效果，保存后应用全站。", true);
                });
            });
        })).prop("disabled", !frm.doc.previous_theme);
        frm.add_custom_button(__("恢复默认方案"), () => {
            frappe.confirm(__("将用默认方案替换当前表单草稿，保存后才应用全站。是否继续？"), () => {
                theme_action(frm, async () => {
                    await fill_theme_draft(frm, { ...CRM_THEME_PRESETS[0].values, preset_theme: CRM_THEME_PRESETS[0].select_val });
                    render_theme_settings(frm);
                    set_theme_status(frm, "已显示默认方案效果，保存后应用全站。", true);
                });
            });
        });
    },
    async preset_theme(frm) {
        if (frm.__filling_theme) return;
        const preset = CRM_THEME_PRESETS.find(item => item.select_val === frm.doc.preset_theme);
        if (!preset) return;
        await theme_action(frm, async () => {
            await fill_theme_draft(frm, preset.values);
            render_theme_settings(frm);
            set_theme_status(frm, "已显示当前方案效果，保存后应用全站。", true);
        });
    },
    validate(frm) {
        if (frm.__theme_busy) frappe.throw(__("正在处理主题设置，请稍后再保存"));
        if (frm.doc.hide_app_switcher && !frm.doc.default_app) {
            frappe.throw(__("隐藏应用切换入口时，请先选择默认应用"));
        }
    },
    async after_save(frm) {
        // Frappe 已负责保存成功反馈；此处只报告外观同步失败。
        await theme_action(frm, async () => {
            await window.frappeDeskTheme.finishSave();
            render_theme_settings(frm);
        }, "设置已保存，但当前页面外观同步失败，请点击“同步最新主题”重试。");
    }
});

async function theme_action(frm, action, failure = "操作未完成，请检查网络后重试。") {
    if (frm.__theme_busy) return;
    frm.__theme_busy = true;
    frm.page.wrapper.addClass("desk-theme-busy");
    const wrapper = frm.fields_dict.preset_theme_html?.$wrapper;
    wrapper?.find("button, select").prop("disabled", true);
    try {
        await action();
    } catch (error) {
        set_theme_status(frm, failure, !!window.frappeDeskTheme?.previewData);
        frappe.show_alert({ message: __(failure), indicator: "red" }, 7);
        console.warn("主题操作失败", error);
    } finally {
        frm.__theme_busy = false;
        frm.page.wrapper.removeClass("desk-theme-busy");
        wrapper?.find("button, select").prop("disabled", false);
    }
}

async function fill_theme_draft(frm, values) {
    frm.__filling_theme = true;
    try {
        for (const [key, value] of Object.entries(values)) {
            if (frm.fields_dict[key] && key !== "previous_theme") await frm.set_value(key, value);
        }
    } finally {
        frm.__filling_theme = false;
    }
    // 等待整套字段填充完毕后立即显示效果，避免逐字段切换时闪烁。
    window.frappeDeskTheme?.previewTheme(frm.doc);
}

function set_theme_status(frm, text, preview) {
    const status = frm.fields_dict.preset_theme_html?.$wrapper.find(".desk-theme-status");
    status?.text(__(text)).attr("data-preview", preview ? "true" : "false");
}

function render_theme_settings(frm) {
    const field = frm.fields_dict.preset_theme_html;
    if (!field) return;
    const escape = frappe.utils.escape_html;
    const current = window.frappeDeskTheme?.themeData?.preset_theme;
    const cards = CRM_THEME_PRESETS.map(preset => {
        const selected = frm.doc.preset_theme === preset.select_val;
        const active = current === preset.select_val;
        return `<button type="button" class="desk-theme-preset ${selected ? 'is-selected' : ''}"
            data-id="${preset.id}" aria-pressed="${selected}">
            <span class="desk-theme-preset-title">${escape(preset.name)}
                <span class="desk-theme-preset-state">${active ? '已保存' : selected ? '已选中' : ''}</span>
            </span>
            <span class="desk-theme-preset-desc">${escape(preset.desc)}</span>
            <span class="desk-theme-swatches" aria-hidden="true">
                ${[preset.preview.nav, preset.preview.side, preset.preview.btn, preset.preview.bg]
                    .map(color => `<i style="background:${color}"></i>`).join('')}
            </span>
        </button>`;
    }).join('');
    field.$wrapper.html(`<div class="desk-theme-settings">
        <div class="desk-theme-guide"><strong>全站主题设置</strong>
            <p>切换方案立即显示效果，保存后应用全站；未保存时离开页面将恢复原主题。</p>
        </div>
        <div class="desk-theme-status" role="status" aria-live="polite"></div>
        <div class="desk-theme-presets">${cards}</div>
        <div class="desk-theme-personal"><label for="desk-theme-density">我的显示密度</label>
            <select id="desk-theme-density" class="form-control">
                <option value="comfortable">舒适</option><option value="standard">标准（推荐）</option>
                <option value="compact">紧凑</option>
            </select>
            <span>仅当前用户、当前浏览器生效，不修改全站主题。</span>
        </div>
    </div>`);
    const density = document.documentElement.getAttribute("data-desk-density") || "standard";
    field.$wrapper.find("#desk-theme-density").val(density).on("change", function () {
        window.frappeDeskTheme?.setDensity(this.value);
    });
    field.$wrapper.find(".desk-theme-preset").on("click", function () {
        const preset = CRM_THEME_PRESETS.find(item => item.id === $(this).attr("data-id"));
        if (!preset) return;
        return theme_action(frm, async () => {
            await fill_theme_draft(frm, { ...preset.values, preset_theme: preset.select_val });
            render_theme_settings(frm);
            set_theme_status(frm, "已显示当前方案效果，保存后应用全站。", true);
        });
    });
    set_theme_status(frm, window.frappeDeskTheme?.previewData
        ? "已显示当前方案效果，保存后应用全站。"
        : "切换主题可直接查看效果，不会自动保存。", !!window.frappeDeskTheme?.previewData);
}
