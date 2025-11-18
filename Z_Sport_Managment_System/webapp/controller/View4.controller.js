sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",  
    "sap/ui/core/BusyIndicator"
], function (Controller, JSONModel, MessageToast, MessageBox, BusyIndicator) {
    "use strict";

    return Controller.extend("com.Z_Sport_Managment_System.controller.View4", {

        onBack: function () {
            console.log("Clicked Go Home");
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			  var oHomeController = oRouter.getView("com.Z_Sport_Managment_System.view.Home").getController();
			  oHomeController.refreshSportData();
            window.history.back();
        },

       onCreateStudent: function() {
		    var oView = this.getView();
		    var oModel = this.getOwnerComponent().getModel();
		
		    var roll   = oView.byId("rollNum").getValue();
		    var name   = oView.byId("name").getValue();
		    var cls    = oView.byId("class").getValue();
		    var equip  = oView.byId("equipments").getValue();
		    var fine   = oView.byId("fine").getValue();
		    var curr   = oView.byId("currency").getValue();
		    var addr   = oView.byId("address").getValue();
		    var mobile = oView.byId("mobile").getValue();
		    var gender = oView.byId("gender").getSelectedKey();
		
		    //VALIDATION
		    if (!roll)   { MessageToast.show("Enter Roll Number"); return; }
		    if (!name)   { MessageToast.show("Enter Name"); return; }
		    if (!cls)    { MessageToast.show("Enter Class"); return; }
		    if (!equip)  { MessageToast.show("Enter Equipments"); return; }
		    if (!fine)   { MessageToast.show("Enter Fine"); return; }
		    if (!curr)   { MessageToast.show("Enter Currency"); return; }
		    if (!addr)   { MessageToast.show("Enter Address"); return; }
		    if (!mobile) { MessageToast.show("Enter Mobile Number"); return; }
		    if (!gender) { MessageToast.show("Select Gender"); return; }
		
		    // Build Object
		    var oNewStudent = {
		        RollNum: roll,
		        Name: name,
		        Class: cls,
		        Equipments: equip,
		        Fine: fine,
		        Waers: curr,
		        Address: addr,
		        MobileNo: mobile,
		        Gender: gender
		    };
		
		    BusyIndicator.show(0);
		
		    // Create call
		    oModel.create("/SPORTSet", oNewStudent, {
		        success: function() {
		            BusyIndicator.hide();
		            MessageToast.show("Student created successfully!");
		
		            oView.byId("rollNum").setValue("");
		            oView.byId("name").setValue("");
		            oView.byId("class").setValue("");
		            oView.byId("equipments").setValue("");
		            oView.byId("fine").setValue("");
		            oView.byId("currency").setValue("");
		            oView.byId("address").setValue("");
		            oView.byId("mobile").setValue("");
		            oView.byId("gender").setSelectedKey("");
		        },
		        error: function(oError) {
		            BusyIndicator.hide();
		            console.error("Error creating student:", oError);
		            MessageBox.error("Error in create student");
		        }
		    });
		}
    });
});
