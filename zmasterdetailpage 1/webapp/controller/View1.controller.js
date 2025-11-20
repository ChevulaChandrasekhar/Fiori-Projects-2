sap.ui.define([
    "sap/ui/core/mvc/Controller"
  ], function(Controller) {
    "use strict";
   
    return Controller.extend("nttdata.zmasterdetailpage.controller.View1", {
      onInit: function () {
        
      },
   
      onCustomerSelect: function (oEvent) {
        var oListItem = oEvent.getParameter("listItem");
        var sPath = oListItem.getBindingContext().getPath(); 
        
        var oTable = this.byId("orderTable");
        oTable.bindItems({
          path: sPath + "/Orders",
          template: oTable.getBindingInfo("items").template
        });
      }
    });
  });