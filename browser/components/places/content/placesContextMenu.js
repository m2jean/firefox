/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

document.addEventListener(
  "DOMContentLoaded",
  () => {
    const placesContext = document.getElementById("placesContext");

    placesContext.addEventListener("popupshowing", event =>
      PlacesUIUtils.placesContextShowing(event)
    );
    placesContext.addEventListener("popuphiding", event =>
      PlacesUIUtils.placesContextHiding(event)
    );

    placesContext.addEventListener("command", event => {
      switch (event.target.id) {
        case "placesContext_openBookmarkContainer:tabs":
        case "placesContext_openBookmarkLinks:tabs":
        case "placesContext_openContainer:tabs":
        case "placesContext_openLinks:tabs":
          PlacesUIUtils.openSelectionInTabs(event);
          break;
        case "contentsharing_sharefolder": {
          PlacesUIUtils.shareBookmarkFolder();
          break;
        }
      }
    });
  },
  { once: true }
);
