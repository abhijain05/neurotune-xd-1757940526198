sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/UIComponent"
], function (Controller, UIComponent) {
  "use strict";

  /**
   * @class converted.errorview.controller.App
   * @extends sap.ui.core.mvc.Controller
   * Main application controller.
   */
  return Controller.extend("converted.errorview.controller.App", {

    /**
     * Called when the app controller is initialized.
     * Sets up routing and initial navigation.
     * @public
     */
    onInit: function () {
      // Log initialization for debugging
      jQuery.sap.log.info("App controller initialized");

      // Get the router instance from the UI component
      var oRouter = UIComponent.getRouterFor(this);

      // Check if the router exists
      if (oRouter) {
        jQuery.sap.log.info("Router found, initializing navigation");

        // Attach a bypassed event handler for routing errors
        oRouter.attachBypassed(function (oEvent) {
          jQuery.sap.log.warning("Route bypassed:", oEvent.getParameter("hash"));
        });

        // Navigate to the main route if no hash is present or if it's the default hash
        if (!window.location.hash || window.location.hash === "#") {
          jQuery.sap.log.info("No hash found, navigating to main route");

          // Use a timeout to ensure the router is fully initialized
          setTimeout(function () {
            oRouter.navTo("main"); // Navigate to the main route
          }, 100);
        }
      } else {
        // Log an error if the router is not found
        jQuery.sap.log.error("Router not found in App controller");
      }
    }
  });
});
