# Copyright (c) 2025, Dhwani RIS and Contributors
# See license.txt

import frappe
from frappe.tests import IntegrationTestCase

# On IntegrationTestCase, the doctype test records and all
# link-field test record dependencies are recursively loaded
# Use these module variables to add/remove to/from that list
EXTRA_TEST_RECORD_DEPENDENCIES = []  # eg. ["User"]
IGNORE_TEST_RECORD_DEPENDENCIES = []  # eg. ["User"]


class IntegrationTestDeskTheme(IntegrationTestCase):
	"""
	Integration tests for DeskTheme.
	Use this class for testing interactions between multiple components.
	"""

	def test_previous_theme_is_draft_and_private(self):
		from frappe_desk_theme.api import get_custom_theme
		from frappe_desk_theme.frappe_desk_theme.doctype.desk_theme.desk_theme import (
			get_previous_theme,
		)

		frappe.set_user("Administrator")
		theme = frappe.get_doc("Desk Theme")
		original = theme.navbar_color
		theme.navbar_color = "#123456" if original != "#123456" else "#654321"
		theme.save()
		previous = get_previous_theme()
		self.assertEqual(previous.get("navbar_color"), original)
		self.assertEqual(frappe.get_doc("Desk Theme").navbar_color, theme.navbar_color)
		self.assertNotIn("previous_theme", get_custom_theme())
		self.assertNotIn("previous_theme", previous)

	def test_previous_theme_requires_write_permission(self):
		from frappe_desk_theme.frappe_desk_theme.doctype.desk_theme.desk_theme import (
			get_previous_theme,
		)

		user = frappe.session.user
		try:
			frappe.set_user("Guest")
			with self.assertRaises(frappe.PermissionError):
				get_previous_theme()
		finally:
			frappe.set_user(user)

	def test_snapshot_has_no_child_identity_and_noop_preserves_previous(self):
		from frappe_desk_theme.frappe_desk_theme.doctype.desk_theme.desk_theme import theme_values

		frappe.set_user("Administrator")
		theme = frappe.get_doc("Desk Theme")
		theme.append("carousel_images", {"image": "/files/theme-test.png"})
		values = theme_values(theme)
		self.assertEqual(values["carousel_images"][-1], {"image": "/files/theme-test.png"})
		theme.navbar_color = "#112233"
		theme.save()
		previous = theme.previous_theme
		theme.previous_theme = '{"forged": true}'
		theme.save()
		self.assertEqual(theme.previous_theme, previous)
