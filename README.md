# Pussellawa Sustainable Tourism Web-GIS

Research-led responsive website for the University of Colombo Geography Special Degree study.

## Integrated research data

- 97 selected attractions / tourism activity points and 381 Tourism Master Inventory points are included as read-only transformed web copies. The source GeoJSON attachments are not edited.
- All 97 attraction records join exactly to one inventory feature by `master_uid`; the map draws a joined location once to avoid duplicate markers.
- Source coordinates are EPSG:32644 (WGS 84 / UTM zone 44N). The generated files include WGS84 longitude/latitude geometry for Leaflet and preserve each point's source UTM coordinate in `source_coordinates_utm44n`.
- The actual one-feature MultiPolygon geometry from the supplied `study area.geojson` is transformed and shown as **Pussellawa Tourism Study Area**. Coverage contains all 381 inventory points and all 97 attraction points. Its extent is 452505.703–471924.160 m E, 772774.205–790389.600 m N in EPSG:32644; geometry area is approximately 142.882 km² using the projected polygon. The inherited `area_sqkm` property is not used for display because it does not describe the supplied complete geometry.
- Inventory source fields and verification values are retained. A blank verification field is rendered as “Source status not recorded”; it is not treated as verified.
- Source category counts: Amenities 119; Ancillary Services 93; Attractions 89; Accommodation 71; Activities 9. The three requested categories have direct shortcut filters.
- Map basemap uses the Esri World Topographic Map tile service with provider/data attribution; internet access is required for Leaflet and tiles. The service has country-to-country variations in map detail, so it is a reference background rather than the study's analytical GIS layer. The map uses 381 unique joined points; selected attraction points have a separate visual style and can be filtered to their own 97 records.

## STEP 04 — Interactive Elevation Analysis

- Source DEM is read-only at `assets/analysis/Pussellawa_DEM_Corrected_V2.tif` in the working project. The static distribution ZIP omits this raw input. Its actual metadata was inspected with GDAL: EPSG:32644, 647 × 586, 30 m, Float32 and declared NoData -9999. The full-grid computed check was min 470.50 m, max 2164.80 m and mean 1180.71 m; these are source-raster checks only and are not shown as study-area statistics.
- The full `Pussellawa Tourism Study Area` polygon was reprojected to the DEM CRS and rasterized on the original DEM grid using GDAL's pixel-centre rule. The separate masked analytical raster is `assets/analysis/Pussellawa_DEM_StudyArea_UTM44N.tif`; this keeps the original 30 m EPSG:32644 grid for future slope/LULC/MCDA alignment.
- Study-area statistics from 158,758 valid source cells: min 522.98 m; max 2163.53 m; mean 1207.65 m; population standard deviation 343.96 m. Cell-area sum is 142.8822 km², compared with 142.8820 km² polygon area.
- Study-area elevation distribution uses 250 m intervals: 500–750 m, 7,262 cells (6.5358 km², 4.57%); 750–1,000 m, 46,757 (42.0813 km², 29.45%); 1,000–1,250 m, 45,053 (40.5477 km², 28.38%); 1,250–1,500 m, 22,947 (20.6523 km², 14.45%); 1,500–1,750 m, 21,815 (19.6335 km², 13.74%); 1,750–2,000 m, 13,620 (12.2580 km², 8.58%); 2,000–2,250 m, 1,304 (1.1736 km², 0.82%).
- The browser map uses the transparent boundary-clipped colour PNG `assets/web/pussellawa-elevation-study-area.png`, plus `Pussellawa_Elevation_StudyArea_4326.tif` as its float32 web-georeferenced companion. The output is EPSG:4326 at 0.00027° nominal pixel spacing and bilinear resampling for display only. Statistics remain from the source grid before reprojection.
- The Dashboard includes an elevation visibility toggle, opacity slider, colour legend, min/mean/max cards, 250 m distribution bars, source/method/limitation details, and keeps attractions and inventory markers above the raster.
- The source vertical datum is not specified in the supplied metadata; do not infer one. DEM vertical accuracy is also inherited from the source and not independently validated here.
- Rebuild derived rasters with `scripts/build_elevation_layer.py` using the QGIS 3.44 Python environment. Place a working copy of the original DEM at `assets/analysis/Pussellawa_DEM_Corrected_V2.tif`; the script reads it and the supplied boundary without modifying either source and writes separate derived outputs.

## Research dashboard - GIS layers and report results

- Added an interactive module selector for Elevation, Slope, LULC, Roads, Accessibility, Hazard, Environmental Constraints, all 12 MCDA scenarios, GAP Analysis, Tourism Zoning and Integrated Planning.
- Inspected the available read-only GIS sources in the thesis `Processed_Data` and `NBRO_Hazard` folders. `MCDA(4).rar` was not copied into this project, so the dashboard uses those local processed sources and the supplied research reports.
- `scripts/build_research_web_layers.py` creates separate web copies: 28 raster overlays and 15 vector layers. Raster sources retain original NoData in analysis/statistics and are rendered transparent over NoData; categorical rasters use nearest-neighbour warp and continuous rasters use bilinear display resampling. All outputs are reprojected from EPSG:32644 to EPSG:4326 for display.
- Vector layers include the official land-use polygons (1,024 features), road network, stream/water/environment layers, both NBRO hazard source layers, accessibility route lines, a 97-feature attraction GAP join and 47 GN planning/zoning units. The GAP join validates 97 unique `master_uid` values across 679 category-service records; the map draws each attraction once.
- Every analysis module has map layer selectors, ON/OFF controls, opacity, a legend and feature popups. Raster clicks identify a mapped category when a categorical legend exists; continuous RGB previews show their range/statistics because exact numeric cell values are not embedded in the light web image. Study-area raster statistics remain calculated on the source grid.
- The MCDA explorer switches between Primary Roads and Track-Inclusive families and the six assumptions in each family. Its 12 scenario maps, six-scenario agreement maps, 12-scenario agreement, high-suitability change and family-stability layers are all available.
- Selecting a dashboard module updates the map layer choices and results. Methodology, interpretation, limitations, source files and references are inside the selected module's expandable panel rather than filling the page at once.
- Report-derived zoning/GAP results are joined to spatial layers without treating missing mapped evidence as zero resources. GAP fields remain visible in the 47-unit planning layer. Hazard special codes retain a pending-legend-validation label; the 30 m water buffers are described as preliminary planning screens, not statutory setbacks.
- `assets/data/research-analysis-data.js` is a report-summary copy; `assets/data/research-layers.json` and `research-layers.js` catalogue the web layers and source metadata. Generated outputs are separate from the raw GIS sources.
- Local browser preview was blocked by the computer-use URL policy. GIS counts, joins, CRS, output files and JavaScript syntax were checked; interactive visual desktop/mobile review remains outstanding.

## Included features

- Searchable, category-filtered directory and selected-attraction explorer, paginated for mobile performance.
- Unique client-side detail route for each selected attraction: `#attraction/<master_uid>`, with category, location, source status, coordinates and Google Maps directions.
- Interactive point map, category scope selector, map search, full boundary overlay and fit-to-area control.
- Cinematic featured galleries are shown only for records explicitly designated in the editorial overlay. No attractions are predesignated as featured.
- Route concepts, sustainability, methodology and Frotoft 3D sections remain separate from measured road routing or verified access claims.

## Photos, videos, descriptions and future CMS

`assets/data/attraction-content.js` is the editorial overlay keyed by stable attraction UID. Example shape:

```js
window.PUSSELLAWA_EDITORIAL_CONTENT = {
  featured_ids: ["PUS-T012"],
  items: {
    "PUS-T012": {
      featured: true,
      description: "Researcher-approved location description.",
      photos: [{ url: "assets/media/PUS-T012/view-01.jpg", alt: "Highland view" }],
      videos: [{ url: "assets/media/PUS-T012/clip-01.mp4" }]
    }
  }
};
```

Any attraction can have its own photos, videos and description through this UID-keyed overlay. Non-featured attraction media uses a simple media section; only explicitly featured places get the cinematic gallery styling. This file is a static content handoff, not an admin login or secure upload system. A public static website cannot safely authenticate editors or protect uploaded files. For a real CMS, use an authenticated backend (role-based editor access, server-side file/type/size validation, private draft review, approved public media storage, audit history, backups and UID-based records). Keep GIS source records read-only and store editorial media/description changes as a separate UID-keyed layer.

## Deployment and data caveats

- This is a buildless static site; copy the contents to a static HTTPS host. Leaflet 1.9.4 and Esri tile access require internet. Keep provider attribution visible.
- `assets/data/pussellawa-*-wgs84.geojson` are auditable transformed copies; `pussellawa-webgis-data.js` bundles the same data for local `file://` previews where fetch restrictions would otherwise block GeoJSON loading.
- Keep the generated website data copies synchronized with the three source GeoJSON files if the research datasets change. Never overwrite or edit originals in place.
- Research GIS web layers are separate derivatives generated from the inspected thesis GIS sources. Preserve the read-only source datasets and rerun the build script if those sources change.
- The Frotoft viewer is configured for `assets/models/Frotoft_Web_Complete.glb` and `assets/data/Frotoft_Hotspots.json`. Put the Complete GLB in `assets/models/` and verify model orientation/alignment before final public deployment.

## Main files

- `index.html`, `styles.css`, `app.js`: frontend.
- `assets/data/pussellawa-*-wgs84.geojson`: transformed audit copies.
- `assets/data/pussellawa-webgis-data.js`: bundled data for file preview.
- `assets/data/attraction-content.js`: researcher-managed editorial overlay.
- `dist/`: static deployment copy.
