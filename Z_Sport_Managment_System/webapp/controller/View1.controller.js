sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",  
    "sap/ui/core/BusyIndicator"
], function (Controller, JSONModel, MessageToast, MessageBox, BusyIndicator) {
    "use strict";

    return Controller.extend("com.Z_Sport_Managment_System.controller.View1", {

        onGetStudentData: function () {
            var oInput = this.byId("rollNum");
            var rollNumber = oInput.getValue();

            if (!rollNumber) {
                MessageBox.show("Please enter a Roll Number");
                return;
            }

            this.loadStudentData(rollNumber);
        },

        loadStudentData: function (sRollNum) {
            var oView = this.getView();
            var oModel = this.getOwnerComponent().getModel();
            var oJSONModel = new JSONModel();
            var that = this;

            BusyIndicator.show(0);

            oModel.read("/SPORTSet('" + sRollNum + "')", {
                success: function (oData) {
                	
                    BusyIndicator.hide();
                    
                    if (!oData || Object.keys(oData).length === 0) {
		                sap.m.MessageBox.warning("No student found with Roll Number " + sRollNum);
		                oView.byId("studentVBox").setVisible(false); 
		                return;
		            }
                    oJSONModel.setData(oData);
                    oView.setModel(oJSONModel, "student");
                    oView.byId("studentVBox").bindElement("student>/");

                    MessageToast.show("Data loaded successfully for Roll Number " + sRollNum);
                },
                error: function (oError) {
                	
                    BusyIndicator.hide();

                    console.error("Error loading student:", oError);
                    MessageBox.error( sRollNum + " Student is not present ");
                }
            });
        },
        onClearScreen: function () {
        	var oView = this.getView();
        	oView.byId("rollNum").setValue("");
        	oView.byId("rollN").setText("");
		    oView.byId("name").setText("");
		    oView.byId("class").setText("");
		    oView.byId("equi").setText("");
		    oView.byId("fine").setText("");             
		    oView.byId("curr").setText("");
		    oView.byId("add").setText("");
		    oView.byId("mobn").setText("");
		    oView.byId("gen").setText("");  
        },
        onBack: function () {
        	this.onClearScreen();
            window.history.back();
        }
        
    });
});
