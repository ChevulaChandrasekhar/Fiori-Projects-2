sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/Device"
], (UIComponent, Device) => {
    "use strict";
    return UIComponent.extend("nttdata.znaviview1to2.Component", {
        metadata: {
            manifest: "json"
        },

        init() {
            // call base init
            UIComponent.prototype.init.apply(this, arguments);

            // enable routing
            this.getRouter().initialize();
        }
    });
});
