sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("nttdata.zloginres.controller.View1", {

    onTogglePassword: function () {
      var input = this.getView().byId("password");
      var btn = this.getView().byId("btnShowPassword");

      if (input.getType() === "Password") {
        input.setType("Text");
        btn.setIcon("sap-icon://show");
      } else {
        input.setType("Password");
        btn.setIcon("sap-icon://hide");
      }
    },

    onLogin: function () {
      var user = this.getView().byId("username").getValue().trim();
      var pass = this.getView().byId("password").getValue();

      if (!user || !pass) {
        MessageToast.show("Please fill all fields!");
        return;
      }

      var users = JSON.parse(localStorage.getItem("users")) || [];
      var found = users.find(u => (u.username === user || u.email === user) && u.password === pass);

      if (found) {
        MessageToast.show("Login successful!");
        window.open("https://www.google.com", "_blank");
      } else {
        MessageToast.show("Invalid username/email or password!");
      }
    },

    onRegister: function () {
      this.getOwnerComponent().getRouter().navTo("Register");
    }
  });
});
