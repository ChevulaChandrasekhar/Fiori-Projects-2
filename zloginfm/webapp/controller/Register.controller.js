sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageBox"
], function (Controller, MessageBox) {
  "use strict";

  return Controller.extend("nttdata.zloginfm.controller.Register", {
    onBackPress: function () {
      this.getOwnerComponent().getRouter().navTo("View1");
    },

    onSubmit: function () {
      var oView = this.getView();

      var sUsername = oView.byId("username").getValue().trim();
      var sFirstName = oView.byId("firstName").getValue().trim();
      var sLastName = oView.byId("lastName").getValue().trim();
      var sEmail = oView.byId("email").getValue().trim();
      var sPassword = oView.byId("password1").getValue();
      var sDob = oView.byId("dob").getValue();
      var sAddress = oView.byId("address").getValue().trim();
      var bAccept = oView.byId("accept").getSelected();

      if (!sUsername || !sFirstName || !sLastName || !sEmail || !sPassword || !sDob || !sAddress || !bAccept) {
        MessageBox.error("Please fill all mandatory fields and accept the declaration.");
        return;
      }

      if (!sEmail.includes("@")) {
        MessageBox.error("Please enter a valid email address.");
        return;
      }

      var oModel = this.getOwnerComponent().getModel("users");
      var aUsers = oModel.getProperty("/users") || [];

      var bExists = aUsers.some(function (u) {
        return u.username === sUsername || u.email === sEmail;
      });
      if (bExists) {
        MessageBox.error("Username or email already registered.");
        return;
      }

      aUsers.push({
        username: sUsername,
        firstName: sFirstName,
        lastName: sLastName,
        email: sEmail,
        password: sPassword,
        dob: sDob,
        address: sAddress
      });
      oModel.setProperty("/users", aUsers);

      MessageBox.success("Registration successful!", {
        onClose: function () {
          this.getOwnerComponent().getRouter().navTo("View1");
        }.bind(this)
      });
    }
  });
});