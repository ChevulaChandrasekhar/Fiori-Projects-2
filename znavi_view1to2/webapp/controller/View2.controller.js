sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";
    return Controller.extend("nttdata.znaviview1to2.controller.View2", {
        onBackPress() {
            this.getOwnerComponent().getRouter().navTo("RouteView1");
        }
    });
});
