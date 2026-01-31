sap.ui.define([
    "sap/ui/core/Control",
    "sap/m/Panel",
    "sap/m/Input",
    "sap/m/TextArea",
    "sap/m/Text",
    "sap/m/VBox",
    "sap/m/Button",
    "sap/m/ColorPalettePopover"
], function (
    Control,
    Panel,
    Input,
    TextArea,
    Text,
    VBox,
    Button,
    ColorPalettePopover
) {
    "use strict";

    return Control.extend("hcm.ux.stickynote.controls.StickyNote", {
        metadata: {
            properties: {
                title: { type: "string", defaultValue: "" },
                text: { type: "string", defaultValue: "" },
                backgroundColor: { type: "string", defaultValue: "#fed7fd" },
                width: { type: "sap.ui.core.CSSSize", defaultValue: "420px" },
                height: { type: "sap.ui.core.CSSSize", defaultValue: "320px" }
            }
        },

        init: function () {
            this._editMode = false;
            this._paletteOpen = false;

            this._titleInput = new Input({
                value: this.getTitle(),
                placeholder: "Başlık...",  
                width: "100%",
                liveChange: (e) => {
                    this.setProperty("title", e.getParameter("value"), true);
                }
            }).addStyleClass("stickyTextAreaInner");

            this._textArea = new TextArea({
                rows: 9,
                placeholder: "Notunuz...",  
                value: this.getText(),
                width: "100%",
                height: "100%",
                growing: true,
                liveChange: (e) => {
                    this.setProperty("text", e.getParameter("value"), true);
                }
            }).addStyleClass("stickyTextAreaInner");

            this._colorButton = new Button({
                text: "Arka Plan Rengini Değiştir",
                icon: "sap-icon://palette",
                type: "Transparent",
                press: this._openPalette.bind(this)
            });

            this._palette = new ColorPalettePopover({
                colorSelect: (e) => {
                    this.setBackgroundColor(e.getParameter("value"));
                    this.invalidate();
                },
                afterOpen: () => this._paletteOpen = true,
                afterClose: () => this._paletteOpen = false
            });

            this._contentBox = new VBox({
                width: "100%",
                height: "100%"
            });

            this._outsideClick = this._onOutsideClick.bind(this);

            this.attachBrowserEvent("click", function (oEvent) {
                if (oEvent.target.closest(".sapMBtn")) {
                    return;
                }
                if (!this._editMode) {
                    this._editMode = true;
                    this.invalidate();
                }
            }.bind(this));
        },

        onAfterRendering: function () {
            document.addEventListener("click", this._outsideClick);

            const sBgColor = this.getBackgroundColor();

            if (this._textArea && this._textArea.getDomRef()) {
                const $textAreaInner = this._textArea.$().find("textarea");
                const $wrapper = this._textArea.$().find(".sapMInputBaseContentWrapper");

                $wrapper.css("background-color", "transparent");
                $wrapper.css("border", "none");
                $textAreaInner.css("background-color", "transparent");
            }

            if (this._titleInput && this._titleInput.getDomRef()) {
                const $inputInner = this._titleInput.$().find("input");
                const $wrapper = this._titleInput.$().find(".sapMInputBaseContentWrapper");

                $wrapper.css("background-color", "transparent");
                $wrapper.css("border", "none");
                $inputInner.css("background-color", "transparent");
            }
        },
        exit: function () {
            document.removeEventListener("click", this._outsideClick);
        },

        _openPalette: function (oEvent) {
            this._palette.openBy(oEvent.getSource());
        },

        _onOutsideClick: function (oEvent) {
            if (this._paletteOpen) {
                return;
            }
            const dom = this.getDomRef();
            if (dom && !dom.contains(oEvent.target) && this._editMode) {
                this._editMode = false;
                this.invalidate();
            }
        },

        renderer: function (oRm, control) {
            control._contentBox.removeAllItems();
            const sColor = control.getBackgroundColor() || "#f6befd";

            if (control._editMode) {
                control._titleInput.setValue(control.getTitle());
                control._textArea.setValue(control.getText());

                control._contentBox.addItem(control._colorButton);
                control._contentBox.addItem(control._titleInput);
                control._contentBox.addItem(control._textArea);
            } else {
                control._contentBox.addItem(
                    new Text({ text: control.getTitle() })
                        .addStyleClass("stickyTitle")
                );
                control._contentBox.addItem(
                    new Text({ text: control.getText(), wrapping: true })
                        .addStyleClass("stickyBody")
                );
            }

            oRm.openStart("div", control);
            oRm.class("stickyPanel");
            oRm.style("background-color", sColor);
            oRm.style("width", control.getWidth());
            oRm.style("height", control.getHeight());
            oRm.openEnd();

            oRm.renderControl(new Panel({
                width: "100%",
                height: "100%",
                content: control._contentBox
            }));

            oRm.close("div");
        },
    });
});
