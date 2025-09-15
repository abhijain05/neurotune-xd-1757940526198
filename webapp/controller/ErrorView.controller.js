sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast",
  "sap/m/MessageBox",
  "sap/m/MessagePopover",
  "sap/m/MessageItem",
  "sap/ui/core/library",
  "sap/ui/core/UIComponent",
  "sap/m/SelectDialog",
  "sap/m/StandardListItem"
], function (Controller, JSONModel, MessageToast, MessageBox, MessagePopover, MessageItem, coreLibrary, UIComponent, SelectDialog, StandardListItem) {
  "use strict";

  // Shortcut for sap.ui.core.MessageType
  var MessageType = coreLibrary.MessageType;

  /**
   * @class converted.errorview.controller.ErrorView
   * @extends sap.ui.core.mvc.Controller
   * Controller for the ErrorView view.
   */
  return Controller.extend("converted.errorview.controller.ErrorView", {

    /**
     * Called when the error view controller is initialized.
     * Initializes models and sets up the view.
     * @public
     */
    onInit: function () {
      // Initialize the view model
      var oViewModel = new JSONModel();
      this.getView().setModel(oViewModel, "view");

      // Initialize message model for MessageArea/MessagePopover
      var oMessageModel = new JSONModel({
        messages: [{
          type: MessageType.Success,
          title: "System Information",
          description: "Application converted successfully. Use AI optimize for better result",
          subtitle: "Conversion complete",
          counter: 1
        }]
      });
      this.getView().setModel(oMessageModel, "messages");

      // Load customer data from mock data
      var oCustomerModel = new JSONModel();
      oCustomerModel.loadData("model/mockData/customers.json");
      this.getView().setModel(oCustomerModel, "customers");

      var oRatingData = new JSONModel({
        SelectedRating: 0,
        Image5Star: "sap-icon://favorite",
        Image4Star: "sap-icon://thumb-up",
        Image3Star: "sap-icon://neutral",
        Image2Star: "sap-icon://thumb-down",
        Image1Star: "sap-icon://unfavorite"
      });
      this.getView().setModel(oRatingData, "ratingData");


      // Log the initialization
      jQuery.sap.log.info("ErrorView controller initialized");

      // Converted from WebDynpro: 2025-09-15T12:49:40.676Z
    },

    /**
     * Called before the view is rendered.
     * Can be used to prepare data or modify the view.
     * @public
     */
    onBeforeRendering: function () {
      // Log the event
      jQuery.sap.log.info("ErrorView.onBeforeRendering");
      // Prepare data before rendering
    },

    /**
     * Called after the view has been rendered.
     * Can be used to adjust the UI or perform post-rendering tasks.
     * @public
     */
    onAfterRendering: function () {
      // Log the event
      jQuery.sap.log.info("ErrorView.onAfterRendering");
      // Adjust UI after rendering
    },

    /**
     * Event handler for handling value help requests (F4 help).
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    handleValueHelp: function (oEvent) {
      var oSource = oEvent.getSource();

      // Create value help dialog if it doesn't exist
      if (!this._valueHelpDialog) {
        this._valueHelpDialog = new SelectDialog({
          title: "Select Value",
          confirm: function (oEvent) {
            var oSelectedItem = oEvent.getParameter("selectedItem");
            if (oSelectedItem) {
              oSource.setValue(oSelectedItem.getTitle());
            }
          },
          cancel: function () {
            // Handle cancel event
          }
        });

        // Sample items - would be filled with actual data in a real app
        var oDialogModel = new JSONModel({
          items: [{
            title: "Item 1",
            description: "Description 1"
          }, {
            title: "Item 2",
            description: "Description 2"
          }, {
            title: "Item 3",
            description: "Description 3"
          }]
        });

        this._valueHelpDialog.setModel(oDialogModel);
        this._valueHelpDialog.bindAggregation("items", {
          path: "/items",
          template: new StandardListItem({
            title: "{title}",
            description: "{description}"
          })
        });
      }

      // Open the dialog
      this._valueHelpDialog.open();
    },

    /**
     * Event handler for file download requests.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    onFileDownload: function (oEvent) {
      // In a real application, this would be connected to a backend service
      // For now, we'll show a message
      MessageToast.show("File download initiated");

      // Sample approach to download a file:
      // var sUrl = "/api/downloadFile?id=123";
      // var link = document.createElement("a");
      // link.href = sUrl;
      // link.download = "filename.pdf";
      // link.click();
    },

    /**
     * Event handler for opening the message popover.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    handleMessagePopoverPress: function (oEvent) {
      if (!this._messagePopover) {
        this._messagePopover = new MessagePopover({
          items: {
            path: "messages>/messages",
            template: new MessageItem({
              type: "{messages>type}",
              title: "{messages>title}",
              description: "{messages>description}",
              subtitle: "{messages>subtitle}",
              counter: "{messages>counter}"
            })
          }
        });

        this.getView().byId("messagePopoverBtn").addDependent(this._messagePopover);
      }

      this._messagePopover.toggle(oEvent.getSource());
    },

    /**
     * Event handler for navigation link press events.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    onNavigationLinkPress: function (oEvent) {
      var oSource = oEvent.getSource();
      var sHref = oSource.getHref();

      if (sHref) {
        // If href is set, let the default behavior handle it
        return;
      }

      // Otherwise, handle the navigation programmatically
      var sNavTarget = oSource.data("navTarget");
      if (sNavTarget) {
        MessageToast.show("Navigating to: " + sNavTarget);
        // In a real application, this would navigate to the appropriate view or application
        // using the router
      }
    },

    /**
     * Event handler for office control rendering.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    onOfficeControlRendered: function (oEvent) {
      // This would normally integrate with MS Office API or similar
      // In a converted application, this would be replaced by a more appropriate solution
      jQuery.sap.log.info("Office control container rendered");

      var oSource = oEvent.getSource();
      var sDomRef = oSource.getDomRef();
      if (sDomRef) {
        sDomRef.innerHTML = '<div class="sapUiMediumMargin">' +
          '<div class="sapUiMediumMarginBottom">' +
          '<span class="sapUiIcon sapUiIconMirrorInRTL" style="font-family:SAP-icons;color:#0854a0;font-size:2.5rem">&#xe0ef;</span>' +
          '</div>' +
          '<div class="sapMText">' +
          '<p>Office document integration would be configured here.</p>' +
          '<p>In SAPUI5, this typically uses OData services with MS Graph API integration.</p>' +
          '</div>' +
          '</div>';
      }
    },

    /**
     * Event handler for opening a dialog.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    openDialog: function (oEvent) {
      // Get the dialog ID from the source control
      var oSource = oEvent.getSource();
      var sDialogId = oSource.data("dialogId") || "confirmDialog";

      // Find the dialog in the view
      var oDialog = this.getView().byId(sDialogId);
      if (oDialog) {
        oDialog.open();
      } else {
        MessageToast.show("Dialog with ID '" + sDialogId + "' not found");
      }
    },

    /**
     * Event handler for closing a dialog.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    closeDialog: function (oEvent) {
      var oDialog = oEvent.getSource().getParent();
      oDialog.close();
    },

    /**
     * Event handler for dialog confirm button press.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    onDialogConfirm: function (oEvent) {
      // Handle dialog confirmation logic
      MessageToast.show("Dialog confirmed");
      this.closeDialog(oEvent);
    },

    /**
     * Event handler for dialog cancel button press.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    onDialogCancel: function (oEvent) {
      // Handle dialog cancellation
      this.closeDialog(oEvent);
    },

    /**
     * Event handler for navigating to the SecondView.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    onNextPress: function (oEvent) {
      // Get the router instance
      var oRouter = UIComponent.getRouterFor(this);

      // Navigate to the 'second' route
      oRouter.navTo("second");
    },

    /**
     * Event handler for navigating back to the main view.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    onBackPress: function (oEvent) {
      // Get the router instance
      var oRouter = UIComponent.getRouterFor(this);

      // Navigate to the 'main' route
      oRouter.navTo("main");
    },

    /**
     * Navigates to a specific route.
     * @param {string} sRoute The route name to navigate to.
     * @public
     */
    navTo: function (sRoute) {
      var oRouter = UIComponent.getRouterFor(this);
      oRouter.navTo(sRoute);
    },
    /**
     * Handles the selection of a rating radio button.
     * @param {sap.ui.base.Event} oEvent The selection event.
     */
    onRatingSelect: function (oEvent) {
      var iRating = oEvent.getParameter("selectedIndex") + 1; // RadioButton index is 0-based
      this.getView().getModel("ratingData").setProperty("/SelectedRating", iRating);
      MessageToast.show("You rated this application " + iRating + " stars.");
    }
  });
});
