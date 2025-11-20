sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("nttdata.zloginres.controller.Register", {

    onTogglePasswordRegister: function () {
      var input = this.getView().byId("regPassword");
      var btn = this.getView().byId("btnShowPasswordReg");

      if (input.getType() === "Password") {
        input.setType("Text");
        btn.setIcon("sap-icon://show");
      } else {
        input.setType("Password");
        btn.setIcon("sap-icon://hide");
      }
    },

    onRegisterSubmit: function () {
      var username = this.getView().byId("regUsername").getValue().trim();
      var email = this.getView().byId("regEmail").getValue().trim();
      var password = this.getView().byId("regPassword").getValue();

      if (!username || !email || !password) {
        MessageToast.show("All fields are required!");
        return;
      }

      if (!/^[A-Z][a-zA-Z]*$/.test(username)) {
        MessageToast.show("Username must start with a capital letter and contain only letters.");
        return;
      }

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        MessageToast.show("Email is invalid. Please enter a valid email.");
        return;
      }

      if (password.length < 6) {
        MessageToast.show("Password must be at least 6 characters.");
        return;
      }

      var users = JSON.parse(localStorage.getItem("users")) || [];
      if (users.some(u => u.username === username || u.email === email)) {
        MessageToast.show("Username or Email already exists!");
        return;
      }

      users.push({ username: username, email: email, password: password });
      localStorage.setItem("users", JSON.stringify(users));

      MessageToast.show("Account created!");
      this.getOwnerComponent().getRouter().navTo("Login");
    },

    onBack: function () {
      this.getOwnerComponent().getRouter().navTo("Login");
    }
  });
});
