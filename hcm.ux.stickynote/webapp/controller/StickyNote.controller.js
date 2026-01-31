sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("hcm.ux.stickynote.hcm.ux.stickynote.controller.StickyNote", {
        onInit() {
            // Model used to manipulate control states
            var oViewModel = new JSONModel({
                title: "",
                content: ""
            });
            this.getView().setModel(oViewModel, "stickyNoteModel");
        }
    });
});