sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("nttdata.zrefreshpg1.controller.View1", {

        onSubmit: function () {
            var oModel = this.getView().getModel("localModel");
            var oData = oModel.getData();

            if (!oData.form.Name || !oData.form.Age) {
                MessageToast.show("Please fill all fields.");
                return;
            }

            oData.tableData.push({
                Name: oData.form.Name,
                Age: oData.form.Age
            });

            oData.form.Name = "";
            oData.form.Age = "";

            oModel.setData(oData);

            localStorage.setItem("myTableData", JSON.stringify(oData.tableData));
            MessageToast.show("Record Added!");
        },

      onDelete: function (oEvent) {
    var oModel = this.getView().getModel("localModel");
    var oData = oModel.getData();

    // Get exact model path of selected row
    var sPath = oEvent.getSource().getBindingContext("localModel").getPath(); 
    // sPath format = "/tableData/1"
    var index = parseInt(sPath.split("/")[2]);  // Extract index

    // Remove that index
    oData.tableData.splice(index, 1);

    // Update model
    oModel.setData(oData);

    // Save to localStorage (for refresh persistence)
    localStorage.setItem("myTableData", JSON.stringify(oData.tableData));

    sap.m.MessageToast.show("Record Deleted Successfully!");
}

    });
});
