# WME Street to River PLUS (mod)

This userscript turns unsaved road segments in Waze Map Editor into area polygons for rivers, canals, forests, and other places. It supports constant or tapered widths, optional rounded ends, and extending or merging existing areas. It uses the public [Waze Map Editor SDK](https://www.waze.com/editor/sdk/) in async mode without depending on the editor's map engine.

1. In WME, draw a helper road without saving it. Optionally name it `20m Spree` for a constant width or `5m–15m Spree` for a taper. The width prefix takes precedence over the panel.
2. Select the helper segment. In its **General** properties, find **Street to River+** just below **Elevation** to set the width and choose **River**, **Canal**, **Forest**, or **Other**. Other preferences, such as rounded ends and whether to delete the helper, are under **Scripts → Street to River+**. The status below the buttons explains why an action is unavailable. If several segments are selected, the action converts only those eligible for that category. WME shortcuts use the same checks.
3. Review the unsaved edits before saving in WME. **Delete segment** removes only unsaved helper roads after a successful conversion. If a later edit fails, review the partial changes and use WME Undo if needed.

Extending or merging a POI with holes is not supported. The script leaves its geometry unchanged rather than dropping the holes.

If WME cannot automatically select a newly created POI, select it on the map. A selection error does not undo a successful conversion.

Run local regression tests with `node --test`.
