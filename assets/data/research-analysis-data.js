/*
 * Report summaries for the interactive Research Dashboard.
 * Web layer copies and raster statistics are generated from inspected GIS sources.
 */
window.PUSSELLAWA_RESEARCH_DATA = {
  status: "Report-derived findings; spatial outputs are being connected",
  studyArea: { gnUnits: 47, areaKm2: 142.882013, epsg: 32644, resolutionM: 30 },
  modules: [
    {
      id: "elevation", title: "Elevation & DEM", group: "Terrain", state: "map", dynamicElevation: true,
      summary: "Corrected 30 m DEM statistics are calculated from valid cells inside the complete Pussellawa Tourism Study Area.",
      method: "The EPSG:32644 source DEM was masked to the full study-area polygon using pixel-centre inclusion. Study-area statistics are calculated on the original aligned grid; reprojection to EPSG:4326 is only for browser display.",
      result: "Study-area-only elevation distribution, minimum, mean and maximum are loaded from the verified DEM statistics file.",
      limitation: "The source vertical datum and independent vertical accuracy are not documented. Resolution limits the representation of fine terrain variation.",
      source: "Pussellawa_DEM_Corrected_V2.tif; slop & elevation(6).docx"
    },
    {
      id: "slope", title: "Slope & NBRO Terrain", group: "Terrain", state: "map",
      summary: "The V2 aligned slope source contains 158,751 valid 30 m cells inside the study-area mask. Its derived terrain-class raster is available for map inspection.",
      metrics: [{label:"Mean slope",value:"17.07°"},{label:"Valid area",value:"142.8759 km²"},{label:"Resolution",value:"30 m"}],
      chartTitle: "NBRO terrain classes", chartUnit: "Share of valid cells", chart: [
        {label:"I · <5°",count:6295,area:5.6655,percent:3.97}, {label:"II · 5-11°",count:34175,area:30.7575,percent:21.53},
        {label:"III · >11-17°",count:52703,area:47.4327,percent:33.20}, {label:"IV · >17-31°",count:52307,area:47.0763,percent:32.95},
        {label:"V · >31°",count:13271,area:11.9439,percent:8.36}
      ],
      method: "Continuous slope was classified into five NBRO terrain ranges. These terrain classes are distinct from the separate 1–5 slope suitability scores used in MCDA.",
      result: "Class IV has the largest mapped share (33.06%); Classes IV–V together cover 41.72% of the valid raster-cell area.",
      limitation: "Raster validity and grid alignment do not establish independent DEM accuracy. NBRO terrain categories are not engineering approval or direct suitability ratings. Counts differ from the earlier V4 class report; this dashboard uses the inspected V2 aligned slope raster and states its thresholds explicitly.",
      source: "Pussellawa_Slope_Aligned_V2_30m.tif; MCDA New(6).docx; slop & elevation(6).docx"
    },
    {
      id: "lulc", title: "Land Use / LULC Suitability", group: "Land & Environment", state: "map",
      summary: "The copied MCDA folder contains LULC Suitability V3 on the shared 30 m EPSG:32644 grid. Statistics below are calculated from its actual source-coded raster values.",
      metrics: [{label:"Valid coded cells",value:"131,016"},{label:"Valid-cell area",value:"117.9144 km²"},{label:"Source value range",value:"1–5"},{label:"Mean coded value",value:"2.782"}],
      chartTitle: "V3 raster source-coded values", chartUnit: "Source cells · value 5 interpretation unresolved", chart: [
        {label:"Value 1",count:12686,area:11.4174,percent:9.68}, {label:"Value 2",count:5171,area:4.6539,percent:3.95},
        {label:"Value 3",count:111340,area:100.2060,percent:84.98}, {label:"Value 4",count:1682,area:1.5138,percent:1.28},
        {label:"Value 5 · source meaning not documented",count:137,area:0.1233,percent:0.10}
      ],
      method: "The V3 raster was inspected directly; statistics use its valid source cells on the 30 m EPSG:32644 grid, before web reprojection. Its values are displayed literally. The accompanying land-use report documents a researcher-defined scoring lookup of 1–4 plus exclusion classes, so the raster value 5 is not assigned an unsupported meaning.",
      result: "Value 3 is the dominant coded value (111,340 cells; 100.2060 km²; 84.98% of valid raster cells). Value 5 occurs in 137 cells; its meaning is unresolved in the supplied report and is shown separately.",
      limitation: "This V3 coded raster is not interchangeable with the categorical land-use polygons. The accompanying report does not explain value 5, and NoData/excluded cells are not treated as a suitability class. Confirm the V3 class lookup before interpreting or using that value in planning.",
      source: "MCDA/Pussellawa_LULC_Suitability_30m_V3.tif; MCDA/Notes/land use.docx; MCDA/Notes/MCDA New.docx"
    },
    {
      id: "roads", title: "Road Network & Proximity", group: "Access", state: "map",
      summary: "The copied MCDA folder supplies primary-road and track-inclusive 30 m Euclidean distance surfaces, plus official road lines.",
      metrics: [{label:"Official road features",value:"262"},{label:"Primary-road mean distance",value:"1,030.93 m"},{label:"Track-inclusive mean",value:"230.309 m"}],
      chartTitle: "Mean source-raster distance to roads", chartUnit: "Metres · Euclidean raster distance", chart: [
        {label:"Primary roads",value:1030.93,display:"1,030.93 m"},{label:"Track-inclusive",value:230.309,display:"230.309 m"}
      ],
      method: "Road lines were rasterized on a common 30 m EPSG:32644 grid, then Euclidean proximity was calculated from the nearest mapped road cell. The two copied archive rasters were checked for CRS, grid dimensions, NoData and valid-cell statistics.",
      result: "The archive road-distance means are 1,030.93 m for the primary-road surface and 230.309 m for the track-inclusive surface. This is a straight-line raster comparison.",
      limitation: "Euclidean proximity is not network travel distance, travel time, road quality, public access, public transport service or safety. Mapped tracks are not independently verified as visitor-accessible.",
      source: "MCDA/Road Distance Primaary StudyArea.tif; MCDA/Road Distance WithTracks StudyArea.tif; MCDA/Pussellawa_Official_Road_StudyArea.geojson; MCDA/Notes/Road proximity.docx; MCDA/Notes/road.docx"
    },
    {
      id: "access", title: "Accessibility & Connectivity", group: "Access", state: "map",
      summary: "Network routing and service-gap screening are available as documented outputs; they do not represent observed travel time.",
      metrics: [{label:"Attractions routed",value:"96 / 97"},{label:"Access review",value:"10 sites"},{label:"Network graph",value:"16,936 nodes"}],
      chartTitle: "Attraction-to-service relative gap screen", chartUnit: "Attractions", chart: [
        {label:"Low / moderate screen",count:65,percent:67.0,display:"65 · 67.0%"}, {label:"High relative gap",count:22,percent:22.7,display:"22 · 22.7%"}, {label:"Access review required",count:10,percent:10.3,display:"10 · 10.3%"}
      ],
      method: "A Dijkstra-based road graph and nearest-service category distances were used. Attraction snapping and route availability were checked; distance outputs are network distances on the supplied graph.",
      result: "96 of 97 attraction origins connected to the main graph. The reports classify 65 as low/moderate relative gap, 22 as high relative gap, and 10 for access review.",
      limitation: "One attraction is disconnected; snap distances and graph topology need site review. Road-network distance does not verify actual conditions, access rights, public transport service, or travel time. A relative gap does not prove service absence or demand.",
      source: "ntwork anlysis(3).docx; Gap 02(2).docx; gap(3).docx"
    },
    {
      id: "hazard", title: "Landslide Hazard Screening", group: "Land & Environment", state: "map",
      summary: "Official Kandy and Nuwara Eliya hazard polygons cover virtually all of the study area; special codes remain unclassified.",
      metrics: [{label:"Documented coverage",value:"99.99998%"},{label:"Low · Range 1",value:"11.4825 km²"},{label:"High + very high · 3–4",value:"33.6338 km²"}],
      chartTitle: "Documented polygon-area sums by Range", chartUnit: "km² · overlaps may occur", chart: [
        {label:"1 · Low",area:11.482473},{label:"2 · Modest",area:85.019373},{label:"3 · High",area:31.973233},{label:"4 · Very high",area:1.660559}
      ],
      method: "District hazard polygon sources were reprojected from EPSG:5234 to EPSG:32644, clipped to the study area, and tabulated using the documented Range codes.",
      result: "Ranges 1–4 are reported separately. Values 1000, 2000, 5000 and 6000 remain unknown codes and are not forced into these classes.",
      limitation: "Polygon class-area totals may include overlaps and are not unique land-area totals. Source-scale metadata needs confirmation. This is preliminary screening, not site-specific safety or engineering assessment.",
      source: "hazzard(5).docx; MCDA New(6).docx"
    },
    {
      id: "environment", title: "Water & Environmental Constraints", group: "Land & Environment", state: "map",
      summary: "The preliminary water buffer and dense-forest constraint were combined as a planning screen, not as a statutory exclusion boundary.",
      metrics: [{label:"Water-buffer screen",value:"18.9646 km²"},{label:"Dense forest",value:"22.3452 km²"},{label:"Combined unique constraint",value:"39.2643 km²"}],
      chartTitle: "Environmental constraint components", chartUnit: "km²", chart: [
        {label:"Dense forest",area:22.345178},{label:"Preliminary water buffer",area:18.964644},{label:"Overlap counted once",area:2.045488},{label:"Unique combined area",area:39.264334}
      ],
      method: "Official stream lines outside mapped waterbody polygons received a dissolved 30 m buffer; waterbody polygons received a dissolved 30 m buffer. The unique water-buffer areas were combined with dense forest and overlap removed.",
      result: "The unique combined vector constraint is 39.264334 km² (27.4802%). The raster mask reports 43,588 constraint cells, or 39.2292 km²; the difference is 0.035134 km².",
      limitation: "The 30 m buffer is a preliminary researcher-defined planning assumption, not a legal reservation. Areas outside the mask are not automatically suitable. Small vector/raster boundary differences remain.",
      source: "Water buffer(5).docx; Environmental Constraint Analysis(5).docx; MCDA New(6).docx"
    },
    {
      id: "mcda", title: "GIS-MCDA Scenario Explorer", group: "Suitability & Planning", state: "map",
      summary: "Twelve documented sensitivity scenarios compare six criterion/tea-score assumptions across two road-network families.",
      metrics: [{label:"Scenarios",value:"12"},{label:"Evaluated area",value:"74.4066 km²"},{label:"12/12 unanimous",value:"13.9941 km²"}],
      chartTitle: "High + very high suitability by scenario", chartUnit: "km² · report-derived", scenarios: [
        {label:"Equal weights",primary:23.7753,tracks:48.7332},{label:"Slope-dominant",primary:26.0478,tracks:46.5183},
        {label:"Road-dominant",primary:33.1947,tracks:67.4973},{label:"LULC-dominant",primary:25.5654,tracks:49.1706},
        {label:"Tea conservation",primary:17.1459,tracks:30.1437},{label:"Tea tourism-supportive",primary:33.903,tracks:62.505}
      ],
      method: "Each scenario combines NBRO-based slope suitability, Euclidean road-proximity suitability and LULC suitability. Weight alternatives are 1/3 each; 0.50/0.25/0.25; 0.25/0.50/0.25; 0.25/0.25/0.50. Two additional equal-weight scenarios set TEAA score to 2 or 4 (baseline 3), separately for primary and track-inclusive road families.",
      result: "Equal-weight high/very-high area is 23.7753 km² for primary roads and 48.7332 km² with tracks. Across all twelve assumptions, 13.9941 km² is unanimous high/very-high.",
      limitation: "Weights and LULC scores are sensitivity assumptions, not expert-derived AHP results. Agreement frequency is not probability. The final 74.4066 km² model domain excludes constraint, data-gap and unresolved-code pixels; NoData is not a suitability class. No result establishes development permission or engineering feasibility.",
      source: "MCDA New(6).docx; mcda(5).docx; Integrated Tourism Planning and Demonstration Area Selection(1).docx"
    },
    {
      id: "gap", title: "Tourism Service GAP Analysis", group: "Suitability & Planning", state: "map",
      summary: "Reported gaps are relative mapped-service-access screens and are already joined to the GN zoning and integrated planning outputs.",
      metrics: [{label:"Low / moderate",value:"65 attractions"},{label:"High relative gap",value:"22 attractions"},{label:"Review required",value:"10 attractions"}],
      chartTitle: "Mapped primary service hubs", chartUnit: "Core-service records", chart: [
        {label:"Pussellawa",count:45,diversity:16,density:7.99},{label:"Ramboda",count:21,diversity:13,density:6.93},{label:"Palagolla",count:17,diversity:7,density:2.30}
      ],
      method: "Nearest mapped facilities were assessed across seven service categories and summarized into attraction-level and GN-level connectivity fields. The same results are carried into zoning/planning attributes such as highgap_n, review_n, urb_core and hub_role.",
      result: "Documented service hubs are Pussellawa (45 core-service records), Ramboda (21), and Palagolla (17). The three screening groups sum to all 97 attractions.",
      limitation: "Record counts do not measure capacity, quality, operating status or demand. High relative gap is not proof of absence. GN planning roles are research classifications, not statutory zones. The 4-of-7 and snap-distance rules are operational screening choices, not official standards.",
      source: "Gap 02(2).docx; gap(3).docx; Integrated Tourism Planning and Demonstration Area Selection(1).docx"
    },
    {
      id: "zoning", title: "Tourism Resource Potential & Zoning", group: "Suitability & Planning", state: "map",
      summary: "Scenario B ranks mapped tourism resources across GN divisions; it does not measure land development suitability.",
      metrics: [{label:"GN units",value:"47"},{label:"Scored GNs",value:"13"},{label:"High potential class",value:"4 GNs"}],
      chartTitle: "Scenario B resource-potential classes", chartUnit: "GN divisions", chart: [
        {label:"High mapped potential",count:4},{label:"Moderate mapped potential",count:4},{label:"Emerging mapped potential",count:5},
        {label:"Limited attraction evidence",count:13},{label:"No mapped attraction evidence",count:21}
      ],
      method: "Attraction count, attraction density and functional diversity were percentile-ranked for GNs with at least three mapped attractions. Scenario B weights count/density/diversity 50%/25%/25%; top four are High, next four Moderate, remaining five Emerging.",
      result: "Scenario B high group: Ramboda (11 attractions), Pussellawa (9), Frotoft (9), and Palagolla (9). Only 13 of 47 GN units receive numerical scores; null values are not zero-resource findings.",
      limitation: "The minimum-three-attractions threshold and scenario weights are researcher-defined. GN boundaries are administrative units, not functional destination boundaries. Mapped attraction count is not visitor demand, service capacity, land suitability, or legal approval.",
      source: "Tourism Zoning(3).docx; Integrated Tourism Planning and Demonstration Area Selection(1).docx",
      references: ["Buhalis, D. (2000). Marketing the competitive destination of the future. Tourism Management, 21(1), 97–116.","Boers, B., & Cottrell, S. (2007). Sustainable tourism infrastructure planning: A GIS-supported approach. Tourism Geographies, 9(1), 1–21."]
    },
    {
      id: "planning", title: "Integrated Tourism Planning", group: "Suitability & Planning", state: "map",
      summary: "Five GN divisions were shortlisted for additional land screening by combining resource potential, service gaps, connectivity and MCDA results.",
      metrics: [{label:"Candidate GNs",value:"5"},{label:"Baseline comparison",value:"Primary vs tracks"},{label:"Spatial unit",value:"GN division"}],
      chartTitle: "High + very high MCDA area in shortlisted GNs", chartUnit: "Share of evaluated area", candidates: [
        {label:"Frotoft",primary:1.01,tracks:69.35,primaryKm2:0.0513,tracksKm2:3.5325,totalKm2:12.969},
        {label:"Kadadora",primary:52.44,tracks:52.70,primaryKm2:0.7344,tracksKm2:0.7380,totalKm2:3.783},
        {label:"Malhewa",primary:34.44,tracks:54.59,primaryKm2:0.2061,tracksKm2:0.3267,totalKm2:1.186},
        {label:"Egodawela",primary:41.83,tracks:41.83,primaryKm2:0.1683,tracksKm2:0.1683,totalKm2:1.034},
        {label:"Karagasthalawa",primary:8.68,tracks:80.39,primaryKm2:0.2610,tracksKm2:2.4165,totalKm2:6.151}
      ],
      method: "Scenario B tourism resource potential, GN connectivity fields (highgap_n, review_n, urb_core, hub_role), preliminary environmental/NBRO mask, and existing primary-road and track-inclusive equal-weight MCDA outputs were compared. No new MCDA raster was produced in this integration step.",
      result: "Frotoft, Kadadora, Malhewa, Egodawela and Karagasthalawa were shortlisted for further screening. Candidate percentages are within each GN’s evaluated MCDA area; total-GN-area percentages differ and should not be confused with them.",
      limitation: "Shortlisting is not final site selection or a confirmation of developable land. Scenario differences can be large, especially for Frotoft and Karagasthalawa. Ownership, access, hazard, environmental clearance, field checks and stakeholder input remain necessary.",
      source: "Integrated Tourism Planning and Demonstration Area Selection(1).docx; Gap 02(2).docx; Tourism Zoning(3).docx"
    }
  ],
  literature: ["Malczewski, J. (2006). GIS-based multicriteria decision analysis: A survey of the literature. International Journal of Geographical Information Science, 20(7), 703–726."]
};
