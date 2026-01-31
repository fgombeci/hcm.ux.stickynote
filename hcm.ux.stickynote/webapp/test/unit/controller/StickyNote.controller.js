/*global QUnit*/

sap.ui.define([
	"hcm/ux/stickynote/hcm/ux/stickynote/controller/StickyNote.controller"
], function (Controller) {
	"use strict";

	QUnit.module("StickyNote Controller");

	QUnit.test("I should test the StickyNote controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
