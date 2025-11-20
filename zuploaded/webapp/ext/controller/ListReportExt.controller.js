sap.ui.define([
    "sap/m/MessageToast",
    "sap/ui/core/Fragment"
], function (MessageToast, Fragment) {
    "use strict";
 
    return {
        _pDialog: null,
        _file: null,
 
        UPLoadexel: function () {
            var that = this;
 
            if (!this._pDialog) {
                this._pDialog = Fragment.load({
                   
                    name: "nttdata.zuploaded.ext.fragment.UploadDialog", // Match your fragment path
                    controller: {
                        onCloseDialog: function () {
                            that._pDialog.then(function (oDialog) {
                                oDialog.close();
                            });
                        },
                        onAfterItemAdded: function (oEvent) {
                            that._file = oEvent.getParameter("item").getFileObject();
                            if (that._file) {
                                MessageToast.show("File '" + that._file.name + "' is ready for upload.");
                            }
                            that._pDialog.then(function (oDialog) {
                                var oUploadButton = oDialog.getBeginButton();
                                if (oUploadButton) {
                                    oUploadButton.setEnabled(!!that._file);
                                }
                            });
                        },
                        onAfterItemRemoved: function () {
                            that._file = null;
                            that._pDialog.then(function (oDialog) {
                                var oUploadButton = oDialog.getBeginButton();
                                if (oUploadButton) {
                                    oUploadButton.setEnabled(false);
                                }
                            });
                            MessageToast.show("File removed.");
                        },
                        onUploadPress: function () {
                            MessageToast.show("Upload triggered!");
                        }
                    }
                }).then(function (oDialog) {
                    oDialog.open();
                    return oDialog;
                }).catch(function (err) {
                    console.error("Fragment load error:", err);
                });
            } else {
                this._pDialog.then(function (oDialog) {
                    oDialog.open();
                    that._file = null;
                    var oUploadButton = oDialog.getBeginButton();
                    if (oUploadButton) {
                        oUploadButton.setEnabled(false);
                    }
                });
            }
        }
    };
});