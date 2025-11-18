/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"com/Z_Sport_Managment_System/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});