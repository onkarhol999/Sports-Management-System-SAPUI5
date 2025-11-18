sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/BusyIndicator"
], function (Controller, JSONModel, MessageToast, MessageBox, BusyIndicator) {
    "use strict";

    return Controller.extend("com.Z_Sport_Managment_System.controller.View2", {

        onBack: function () {
		    this.onClearScreen();
		    
		      var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			  var oHomeController = oRouter.getView("com.Z_Sport_Managment_System.view.Home").getController();
			  oHomeController.refreshSportData();
		    window.history.back();
		},
        onClearScreen: function (){
            	var oView = this.getView();
            	oView.byId("rollNum").setValue("");
				oView.byId("name").setValue("");
				oView.byId("class").setValue("");
				oView.byId("equipments").setValue("");
				oView.byId("fine").setValue("");
				oView.byId("currency").setValue("");
				oView.byId("address").setValue("");
				oView.byId("mobile").setValue("");
				oView.byId("gender").setValue("");
        },
        onLoadStudent: function () {
            var oView = this.getView();
            var oModel = this.getOwnerComponent().getModel();
            var sRollNum = oView.byId("rollNum").getValue();

            if (!sRollNum) {
                 MessageBox.error("Enter Student Roll Number First");
                return;
            }
           
            BusyIndicator.show(0);
           
            oModel.read("/SPORTSet('" + sRollNum + "')", {
                success: function (oData) {
                    
                    BusyIndicator.hide();
                    
                    oView.byId("name").setValue(oData.Name);
                    oView.byId("class").setValue(oData.Class);
                    oView.byId("equipments").setValue(oData.Equipments);
                    oView.byId("fine").setValue(oData.Fine);
                    oView.byId("currency").setValue(oData.Waers);
                    oView.byId("address").setValue(oData.Address);
                    oView.byId("mobile").setValue(oData.MobileNo);
                    oView.byId("gender").setValue(oData.Gender);

                    MessageToast.show("Data loaded successfully");
                },
                error: function () {
                	
                	BusyIndicator.hide();
                	
                     MessageBox.error("Failed to load student data "+ sRollNum);
                }
            });
        },

        onUpdateStudent: function () {
		    var oView = this.getView();
		    var oModel = this.getOwnerComponent().getModel();
		    var sRollNum = oView.byId("rollNum").getValue();
		    var that = this;   
		
		    if (!sRollNum) {
		        MessageToast.show("Please enter Roll Number to update");
		        return;
		    }
		
		    var oUpdatedStudent = {
		        RollNum: sRollNum,
		        Name: oView.byId("name").getValue(),
		        Class: oView.byId("class").getValue(),
		        Equipments: oView.byId("equipments").getValue(),
		        Fine: oView.byId("fine").getValue(),
		        Waers: oView.byId("currency").getValue(),
		        Address: oView.byId("address").getValue(),
		        MobileNo: oView.byId("mobile").getValue(),
		        Gender: oView.byId("gender").getValue()
		    };
		
		    BusyIndicator.show(0);
		
		    oModel.update("/SPORTSet('" + sRollNum + "')", oUpdatedStudent, {
		        success: function () {
		
		            BusyIndicator.hide();
		            that.onClearScreen();
		
		            MessageToast.show("Student updated successfully!");
		        },
		        error: function (oError) {
		
		            BusyIndicator.hide();
		            console.error("Update failed:", oError);
		            MessageToast.show("Failed to update student");
		        }
		    });
		}

    });
});
