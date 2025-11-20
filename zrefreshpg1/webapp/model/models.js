sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], function (JSONModel, Device) {
    "use strict";

    return {

        createLocalModel: function () {
            var savedData = localStorage.getItem("myTableData");

            var data = {
                form: { Name: "", Age: "" },
                tableData: savedData ? JSON.parse(savedData) : [
                    { Name: "Ravi", Age: "25" },
                    { Name: "Kiran", Age: "30" }
                ]
            };

            return new JSONModel(data);
        },

        createDeviceModel: function () {
            var oModel = new JSONModel(Device);
            oModel.setDefaultBindingMode("OneWay");
            return oModel;
        }
    };
});
