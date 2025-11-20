sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageBox"
], function (Controller, MessageBox) {
  "use strict";

  return Controller.extend("nttdata.zloginfm.controller.View1", {
    onLogin: function () {
      var sInput = this.byId("username").getValue().trim();
      var sPassword = this.byId("password").getValue();

      if (!sInput || !sPassword) {
        MessageBox.error("Please enter username/email and password.");
        return;
      }

      var aUsers = this.getOwnerComponent().getModel("users").getProperty("/users") || [];
      var oMatch = aUsers.find(function (u) {
        return (u.email === sInput || u.username === sInput) && u.password === sPassword;
      });

      if (oMatch) {
        window.location.href = "https://www.google.com";
      } else {
        MessageBox.error("User is not valid.");
      }
    },

    onRegister: function () {
      this.getOwnerComponent().getRouter().navTo("Register");
    }
  });
});