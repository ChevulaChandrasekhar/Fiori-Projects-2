sap.ui.define([
    "sap/ui/core/UIComponent",
    "nttdata/zrefreshpg1/model/models"
], function (UIComponent, models) {
    "use strict";

    return UIComponent.extend("nttdata.zrefreshpg1.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            this.setModel(models.createDeviceModel(), "device");

            // Local model load (Persistent)
            this.setModel(models.createLocalModel(), "localModel");

            this.getRouter().initialize();
        }
    });
});
