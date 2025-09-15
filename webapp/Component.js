sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/Device"
], function (UIComponent, Device) {
  "use strict";

  /**
   * @class converted.errorview.Component
   * @extends sap.ui.core.UIComponent
   * Main application component.
   */
  return UIComponent.extend("converted.errorview.Component", {
    metadata: {
      manifest: "json"
    },

    /**
     * Initializes the component.
     * @public
     * @override
     */
    init: function () {
      // Call the base component's init function
      UIComponent.prototype.init.apply(this, arguments);

      // Set device model
      this.setModel(new sap.ui.model.json.JSONModel(Device), "device");

      // Initialize the router for navigation
      this.getRouter().initialize();

      // Log the initialization
      jQuery.sap.log.info("Component initialized");
    }
  });
});
