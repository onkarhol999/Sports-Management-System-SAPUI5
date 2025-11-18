sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/BusyIndicator",
    "sap/m/MessageToast"
], function (Controller, BusyIndicator, MessageToast) {
    "use strict";

    return Controller.extend("com.Z_Sport_Managment_System.controller.Home", {
    	
    	// Initiallization 
    	/* Here we fetch the data from DB as a EntitySet and display it */
       onInit: function () {
            // for fragment selection 
            this.getView().setModel(new sap.ui.model.json.JSONModel(), "selectedRow");

		    var oModel = this.getOwnerComponent().getModel();
		    var oJSONModel = new sap.ui.model.json.JSONModel();
		    var that = this;
		
		    oModel.read("/SPORTSet", {
		        success: function (oData) {
		            console.log("Fetched data:", oData.results);
		            oJSONModel.setData({ sports: oData.results });
		            that.getView().setModel(oJSONModel, "sportModel");
		        },
		        error: function (oError) {
		            console.error("Error fetching data:", oError);
		        }
		    });
		 },
		 
		 // This logic use for select data of perticular row and open fragment for it 
		onRowSelect: function (oEvent) {

		    var oItem = oEvent.getParameter("listItem");
		    var oContext = oItem.getBindingContext("sportModel");
		
		    if (!oContext) {
		        console.error("Context not found!");
		        return;
		    }
		
		    var oData = oContext.getObject();
		    console.log("Selected Row Data:", oData);
		
		    this.getView().getModel("selectedRow").setData(oData);
		
		    if (!this._oDialog) {
		        this._oDialog = sap.ui.xmlfragment(
		            "idShowDataFrag",       
		            "com.Z_Sport_Managment_System.view.fragment.ShowData",
		            this
		        );
		        this.getView().addDependent(this._oDialog);
		    }
		
		    this._oDialog.open();
		},

		onCloseDialog: function () {
		    this._oDialog.close();
		},
		onUpdateDialog: function () {
    
		    var oView = this.getView();
		    var oModel = this.getOwnerComponent().getModel();
		    var RollNF    = sap.ui.getCore().byId("idShowDataFrag--inpRollNum").getValue();
		    var NameF     = sap.ui.getCore().byId("idShowDataFrag--inpName").getValue();
		    var ClassF    = sap.ui.getCore().byId("idShowDataFrag--inpClass").getValue();
		    var GenderF   = sap.ui.getCore().byId("idShowDataFrag--inpGender").getValue();
		    var MobileF   = sap.ui.getCore().byId("idShowDataFrag--inpMobile").getValue();
		    var AddressF  = sap.ui.getCore().byId("idShowDataFrag--inpAddress").getValue();
		    var EquipF    = sap.ui.getCore().byId("idShowDataFrag--inpEquipments").getValue();
		    var FineF     = sap.ui.getCore().byId("idShowDataFrag--inpFine").getValue();
		    var CurrencyF = sap.ui.getCore().byId("idShowDataFrag--inpCurrency").getValue();
		
		    var oUpdatedStudent = {
		        RollNum: RollNF,
		        Name: NameF,
		        Class: ClassF,
		        Equipments: EquipF,
		        Fine: FineF,
		        Waers: CurrencyF,
		        Address: AddressF,
		        MobileNo: MobileF,
		        Gender: GenderF
		    };
		
		    var that = this;
		
		    BusyIndicator.show(0);
		
		    oModel.update("/SPORTSet('" + RollNF + "')", oUpdatedStudent, {
		        success: function () {
		            BusyIndicator.hide();
		            MessageToast.show("Student updated successfully!");
		            that.refreshSportData();
		            that._oDialog.close();
		        },
		        error: function (oError) {
		
		            BusyIndicator.hide();
		            console.error("Update failed:", oError);
		            MessageToast.show("Failed to update student");
		        }
		    });
		
		},
     //Here we reload the data to show updated data every time
		refreshSportData: function () {

             var oModel = this.getOwnerComponent().getModel();
		    var oJSONModel = new sap.ui.model.json.JSONModel();
		    var that = this;
		
		    oModel.read("/SPORTSet", {
		        success: function (oData) {
		            console.log("Fetched data:", oData.results);
		            oJSONModel.setData({ sports: oData.results });
		            that.getView().setModel(oJSONModel, "sportModel");
		        },
		        error: function (oError) {
		            console.error("Error fetching data:", oError);
		        }
		    });
        },
       // Here we do filer logic
		onFilterByRollNum: function(oEvent) {
		    var sQuery = oEvent.getParameter("newValue");
		    var oTable = this.byId("sportTable");
		    var oBinding = oTable.getBinding("items");
		
		    var aFilters = [];
		
		    if (sQuery && sQuery.length > 0) {
		        aFilters.push(
		            new sap.ui.model.Filter("RollNum", sap.ui.model.FilterOperator.Contains, sQuery)
		        );
		    }
		
		    oBinding.filter(aFilters);
		},
		onSortAsc: function () {
		
		    var oTable = this.byId("sportTable");
		    var oBinding = oTable.getBinding("items");
		
		    var aSorters = [
		        new sap.ui.model.Sorter("RollNum", false) 
		    ];
		
		    oBinding.sort(aSorters);
		},
		onSortDesc: function () {

		    var oTable = this.byId("sportTable");
		    var oBinding = oTable.getBinding("items");
		
		    var aSorters = [
		        new sap.ui.model.Sorter("RollNum", true) 
		    ];
		
		    oBinding.sort(aSorters);
		},



      /* Here we add routing to the system */
       onGetData: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            console.log("Clicked");
            oRouter.navTo("RouteView1");
        },
        onUpdateData: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteView2");
        },
        onDeleteData: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteView3");
        },
        onCreateData: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteView4");
        }
    });
});
