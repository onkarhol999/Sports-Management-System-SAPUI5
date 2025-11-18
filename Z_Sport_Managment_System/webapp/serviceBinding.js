function initModel() {
	var sUrl = "/sap/opu/odata/sap/Z_SPORT_ODATA1_SRV/";
	var oModel = new sap.ui.model.odata.ODataModel(sUrl, true);
	sap.ui.getCore().setModel(oModel);
}