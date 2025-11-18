sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/BusyIndicator"
], function (Controller, MessageToast, MessageBox, BusyIndicator) {
    "use strict";

    return Controller.extend("com.Z_Sport_Managment_System.controller.View3", {
        onDeleteStudentData: function() {
		    var oView = this.getView();
		    var oModel = this.getOwnerComponent().getModel();
		
		    var sRollNum = this.byId("rollNum").getValue();
		
		    if (!sRollNum) {
		        MessageBox.error("Please enter a Roll Number to delete");
		        return;
		    }
		
		    BusyIndicator.show(0);
		
		    //READ FIRST  
		    oModel.read("/SPORTSet('" + sRollNum + "')", {
		        success: function(oData) {
		
		            // If NO DATA returned
		            if (!oData || Object.keys(oData).length === 0) {
		                BusyIndicator.hide();
		                MessageBox.error("No student found with Roll Number: " + sRollNum);
		                return;
		            }
		
		            //Ask user for confirmation before delete
		            MessageBox.confirm(
		                "Are you sure you want to delete student: " + oData.Name + "?",
		                {
		                    actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
		                    onClose: function(action) {
		
		                        if (action === "OK") {
		
		                              // DELETE the record
		                            oModel.remove("/SPORTSet('" + sRollNum + "')", {
		                                success: function() {
		                                    BusyIndicator.hide();
		 
		                                    MessageToast.show("Student deleted successfully!");
		                                    oView.byId("rollNum").setValue("");
		                                    oView.setModel(new sap.ui.model.json.JSONModel(), "student");
		                                },
		                                error: function(oError) {
		                                    BusyIndicator.hide();
		                                    console.error("Error deleting student:", oError);
		                                    MessageBox.error("Error deleting the student.");
		                                }
		                            });
		
		                        } else {
		                            BusyIndicator.hide();
		                        }
		
		                    }
		                }
		            );
		        },
		        error: function(oError) {
		            BusyIndicator.hide();
		            MessageBox.error("No student found with Roll Number: " + sRollNum);
		        }
		    });
		},
        onBack:function () {
            console.log("Clicked");
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			  var oHomeController = oRouter.getView("com.Z_Sport_Managment_System.view.Home").getController();
			  oHomeController.refreshSportData();
		        window.history.back();
        }
    });
});