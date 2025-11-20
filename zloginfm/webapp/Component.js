sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
  "use strict";

  return UIComponent.extend("nttdata.zloginfm.Component", {
    metadata: {
      manifest: "json"
    },

    init: function () {
      // call the base component's init function
      UIComponent.prototype.init.apply(this, arguments);

      // create and set local model
      var oModel = new JSONModel({
        users: [],
        isLoggedIn: false
      });
      this.setModel(oModel, "local");
    }
  });
});
