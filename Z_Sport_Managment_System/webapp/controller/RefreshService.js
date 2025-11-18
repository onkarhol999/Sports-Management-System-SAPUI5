sap.ui.define([
    "sap/ui/model/json/JSONModel"
], function (JSONModel) {
    "use strict";

    return {

        refreshSportData: function (oComponent) {

            var oModel = oComponent.getModel();

            return new Promise(function (resolve, reject) {

                oModel.read("/SPORTSet", {
                    success: function (oData) {
                        console.log("Refresh triggered — data fetched");

                        var oJSON = oComponent.getModel("sportModel");
                        if (!oJSON) {
                            oJSON = new JSONModel();
                            oComponent.setModel(oJSON, "sportModel");
                        }

                        oJSON.setData({ sports: oData.results });

                        resolve(); 
                    },
                    error: function (oError) {
                        console.error("Error refreshing data:", oError);
                        reject(oError);
                    }
                });

            });

        }

    };

});
