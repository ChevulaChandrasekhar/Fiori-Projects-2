// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel"
//   ], function (Controller, JSONModel) {
//     "use strict";
  
//     return Controller.extend("nttdata.zsimpleform.controller.View1", {
//       onInit: function () {
//         // Initialize empty model for table
//         var oModel = new JSONModel({ users: [] });
//         this.getView().setModel(oModel);
//       },
  
//       onSubmit: function () {
//         var oView = this.getView();
//         var oModel = oView.getModel();
//         var aUsers = oModel.getProperty("/users");
  
//         // Get form values
//         var firstName = oView.byId("firstNameInput").getValue();
//         var lastName = oView.byId("lastNameInput").getValue();
//         var city = oView.byId("cityInput").getValue();
//         var age = oView.byId("ageInput").getValue();
  
//         // Add new entry to the model
//         aUsers.push({
//           firstName: firstName,
//           lastName: lastName,
//           city: city,
//           age: age
//         });
  
//         oModel.setProperty("/users", aUsers);
  
//         // Optionally clear form fields
//         oView.byId("firstNameInput").setValue("");
//         oView.byId("lastNameInput").setValue("");
//         oView.byId("cityInput").setValue("");
//         oView.byId("ageInput").setValue("");
//       }
//     });
//   });


sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
  ], function (Controller, JSONModel) {
    "use strict";
  
    return Controller.extend("nttdata.zsimpleform.controller.View1", {
      onInit: function () {
        // Initialize model with 2 rows
        var oInitialData = {
          users: [
            { firstName: "John", lastName: "Doe", city: "New York", age: 30 },
            { firstName: "Jane", lastName: "Smith", city: "London", age: 25 }
          ]
        };
        var oModel = new JSONModel(oInitialData);
        this.getView().setModel(oModel);
      },
  
      onSubmit: function () {
        var oView = this.getView();
        var oModel = oView.getModel();
        var aUsers = oModel.getProperty("/users");
  
        // Get form values
        var firstName = oView.byId("firstNameInput").getValue();
        var lastName = oView.byId("lastNameInput").getValue();
        var city = oView.byId("cityInput").getValue();
        var age = oView.byId("ageInput").getValue();
  
        // Add new entry
        aUsers.push({
          firstName: firstName,
          lastName: lastName,
          city: city,
          age: age
        });
  
        oModel.setProperty("/users", aUsers);
  
        // Clear form
        oView.byId("firstNameInput").setValue("");
        oView.byId("lastNameInput").setValue("");
        oView.byId("cityInput").setValue("");
        oView.byId("ageInput").setValue("");
      }
    });
  });
  
  