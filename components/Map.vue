<template>
  <!-- Loading State -->
  <div v-if="isLoading" class="flex items-center justify-center h-full">
    <div
      class="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"
    ></div>
    <span class="ml-2 text-gray-600">Loading map data...</span>
  </div>

  <!-- Map Content -->
  <!-- @singleclick="onMapClick" -->
  <!-- ref="mapRef" -->

  <ol-map
    v-else
    :loadTilesWhileAnimating="true"
    :loadTilesWhileInteractffffffFing="true"
    style="width: 100%; height: 595px"
  >
    <ol-view
      :center="center"
      :rotation="rotation"
      :zoom="zoom"
      :projection="projection"
    />
  
    <!-- <ol-vector-tile-layer>
      <ol-source-vector-tile
        url="https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer/tile/{z}/{y}/{x}.pbf"
        crossOrigin="anonymous"
        :format="mvtFormat"
      />
    </ol-vector-tile-layer> -->

    <ol-tile-layer class="gray-basemap">
    <ol-source-osm />
    <!-- <ol-source-xyz
  url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
  crossOrigin="anonymous"
/> -->
      <!-- <ol-source-xyz
        url='https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
        crossOrigin="anonymous"
      /> -->

      <!-- <ol-source-xyz url="http://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png" crossOrigin="anonymous" /> -->
    </ol-tile-layer>

    <ol-zoom-to-extent-control tipLabel="Fit to Khartoum" :extent="Sudan" />

    <!-- <ol-vector-layer>
            <ol-source-vector :features="featuress" />
        </ol-vector-layer> -->
    <slot>
      <!-- Here I will put either the Health services locations, the route or BOTH  -->
    </slot>
    <!-- <ol-overlay v-for="item in features" :key="item" :position="overlayPosition" autoPan>
            <div class="popup">
                <div v-html="overlayContent"></div>
            </div>
        </ol-overlay> -->
  </ol-map>

  <!-- Your legend stays the same -->
  <!-- <div id="state-legend" class="legend">
        <strong>IDP Count (Displacement)</strong>
        <div><span class="dot" style="background:#8c2d04;"></span> &gt; 1,841,030</div>
        <div><span class="dot" style="background:#d94801"></span> &gt; 936,057</div>
        <div><span class="dot" style="background:#f16913"></span> &gt; 716,434</div>
        <div><span class="dot" style="background:#fd8d3c"></span> &gt; 571,000</div>
        <div><span class="dot" style="background:#fdae6b"></span> &gt; 428,443</div>
        <div><span class="dot" style="background:#fdd0a2"></span> &gt; 249,740</div>
        <div><span class="dot" style="background:#fee6ce"></span> &gt; 141,031</div>
        <div><span class="dot" style="background:#fff5eb"></span> &lt; 141,031</div>
    </div> -->
</template>


<script setup>
import { ref } from "vue";
// import { useStateStore } from '~/stores/stateStore';
// import { Polygon } from 'ol/geom';
// import { Style, Stroke, Fill } from 'ol/style';
// Use the store
// const stateStore = useStateStore()
// Reactive variables
// Khartoum center: IN EPSG:3857 3621107,1755552
const center = ref([3621107, 1755552]); // Default center for Sudan
const zoom = ref(12.5); // Default zoom level
const mapRef = ref(null); // Reference to the map component
// I want the features to be fetched
const projection = ref("EPSG:3857");
const rotation = ref(0);

// ✅ Static data refs
// const admin1Data = ref({})
// const admin1Polygon = ref({})
const isLoading = ref(false);
// Khartoum state bounding box in EPSG:3857 (approximate)
const Sudan = [3610000, 1750000, 3630000, 1760000];
// const Sudan = [
//     2392715, 385290, 4387416, 2683965
// ]
// const overlayPosition = ref(null)
// const overlayContent = ref('')

// const features = ref([])

// const classifyColor = (idpCount) => {
//     if (idpCount > 1841030.0) return '#8c2d04'
//     if (idpCount > 936057.0) return '#d94801'
//     if (idpCount > 716434.0) return '#f16913'
//     if (idpCount > 571000.0) return '#fd8d3c'
//     if (idpCount > 428443.0) return '#fdae6b'
//     if (idpCount > 249740.0) return '#fdd0a2'
//     if (idpCount > 141031.) return '#fee6ce'
//     return '#fff5eb'
// }

// // Function to zoom to a specific state
// const zoomToState = (stateName) => {
//     const coordinates = stateStore.getStateCoordinates(stateName)

//     if (coordinates) {
//         const transformedCoords = fromLonLat(coordinates)

//         // Update center and zoom reactively
//         center.value = transformedCoords
//         zoom.value = 6

//         console.log(`Zoomed to ${stateName} at coordinates:`, coordinates)
//     }
// }

// Function to highlight the selected state
// const highlightState = (stateName) => {
//     features.value.forEach(feature => {
//         const isSelected = feature.get('name') === stateName;
//         feature.setStyle(new Style({
//             stroke: new Stroke({ color: isSelected ? '#ff0000' : '#090909', width: isSelected ? 2 : 0.3 }),
//             fill: new Fill({ color: classifyColor(feature.get('idp')), opacity: 0.4 })
//         }));
//     });
// }

// Function to load polygon data
// const loadPolygon = async () => {
//     if (!admin1Data.value[stateStore.selected_date] || Object.keys(admin1Polygon.value).length === 0) {
//         console.log('Map data not ready yet - selected_date:', stateStore.selected_date);
//         console.log('admin1Data keys:', Object.keys(admin1Data.value));
//         console.log('admin1Polygon keys:', Object.keys(admin1Polygon.value).slice(0, 5)); // Show first 5
//         return;
//     }

//     try {
//         // ✅ Get data from static file instead of API
//         const data = admin1Data.value[stateStore.selected_date] || [];
//         console.log('Loading polygons for date:', stateStore.selected_date);
//         console.log('Found data for', data.length, 'states');

//         const points = data.map(item => {
//             const poly_coords = admin1Polygon.value[item.admin1Name];
//             if (!poly_coords) {
//                 console.warn('No polygon data for state:', item.admin1Name);
//                 return null;
//             }

//             const feature = new Feature({
//                 geometry: new Polygon([poly_coords.map(coord => fromLonLat(coord))]),
//                 name: item.admin1Name,
//                 idp: item.numPresentIdpInd
//             });

//             feature.setStyle(new Style({
//                 stroke: new Stroke({ color: '#090909', width: 0.3 }),
//                 fill: new Fill({ color: classifyColor(item.numPresentIdpInd), opacity: 0.4 })
//             }));

//             return feature;
//         }).filter(Boolean);

//         features.value = points
//         console.log('Map polygons loaded:', points.length);

//         // Reset map view
//         await nextTick();
//         center.value = [3543790, 1684196];
//         zoom.value = 5;

//     } catch (error) {
//         console.error('Error loading polygons:', error);
//     }
// }

// Watch for state changes and zoom to new state
// watch(() => stateStore.selectedState, (newState) => {
//     // zoomToState(newState)
//     highlightState(newState)
// })

// watch(() => stateStore.selected_date, async (newDate) => {
//     console.log('Map: Selected date changed to:', newDate);
//     await loadPolygon(); // Reload polygons when date changes
//     // recenter the map
//     center.value = [3543790, 1684196];
//     zoom.value = 5.5;
// }, { immediate: true })

// function onMapClick(evt) {
//     const feature = evt.map.forEachFeatureAtPixel(evt.pixel, f => f)
//     if (feature) {
//         // Update selected state when clicking on map
//         const stateName = feature.get('name')
//         if (stateName) {
//             stateStore.setSelectedState(stateName)
//         }

//         overlayPosition.value = evt.coordinate
//         overlayContent.value = `<span style='font-size:10px; font-family:Cambria; text-wrap:wrap;'>
//                 <p style='padding:0; margin:0; display:inline; color:white;'>State Name: </p><code style='color:${feature.getStyle().getFill().getColor()}'>${feature.get('name') || 'No name'}</code><br>
//                 <p style='padding:0; margin:0; display:inline; color:white;'>IDP: </p><code style='color:${feature.getStyle().getFill().getColor()}'>${feature.get('idp') || 'Not available'}</code><br>
//                 <p style='padding:0; margin:0; display:inline; color:white;'>Report Date: </p><code style='color:${feature.getStyle().getFill().getColor()}'>${stateStore.selected_date}</code> </span>`
//     } else {
//         overlayPosition.value = null
//     }
// }

// ✅ Load static data on component mount
// onMounted(async () => {
//     try {
//         // Load both required data files
//         const [dateData, polygonData] = await Promise.all([
//             $fetch('/data/admin1ByDate.json'),
//             $fetch('/data/admin1_poly2_fixed.json')  // ✅ Use polygon coordinates, not center points
//         ]);

//         admin1Data.value = dateData;
//         admin1Polygon.value = polygonData;

//         console.log('Map data loaded successfully');
//         console.log('Available states in polygon data:', Object.keys(polygonData));

//         // Load polygons once data is ready
//         if (stateStore.selected_date) {
//             await loadPolygon();
//         }

//         isLoading.value = false;
//     } catch (error) {
//         console.error('Error loading map data:', error);
//         isLoading.value = false;
//     }
// });
// const data = await response.json();
// if (data.length != 0) {
//     console.log('Backend called successfully, received data:', data["number"]);
// let features = {};
// data response is like this:
// {
//     "number": 3,
//         "rows": [
//             {
//                 "amenity": "clinic",
//                 "geom": "0104000020E6100000010000000101000000D53A1680EB48404016F4835F8F362F40",
//                 "gid": 339,
//                 "name_en": null,
//                 "nearest_node_id": 3737,
//                 "rn": 1
//             },
//             {
//                 "amenity": "hospital",
//                 "geom": "0104000020E610000001000000010100000003B749A01C4A4040289EB30584362F40",
//                 "gid": 75,
//                 "name_en": "AL-Sharif Psychiatric Hospital",
//                 "nearest_node_id": 2051,
//                 "rn": 1
//             },
//             {
//                 "amenity": "pharmacy",
//                 "geom": "0104000020E610000001000000010100000091CA5E002B4A40402E7C332031342F40",
//                 "gid": 347,
//                 "name_en": null,
//                 "nearest_node_id": 18579,
//                 "rn": 1
//             }
//         ]
// }
//     const item = data["rows"][0]; // only to test then loop through all items in data["rows"]
//     console.log("Processing item: ", item['amenity'], item.name_en);
//     const featuress = new Feature(
//                 {
//                 geometry: item['geom'],
//                 name: item.name_en,
//                 gid: item.gid,
//                 amenity: item.amenity,
//                 nearest_node_id: item.nearest_node_id,
//             }
// );
// return featuress;
// } else {
//     console.warn('No data received from backend');
//     return null;
// }
</script>


<!-- Your styles stay the same -->
<style scoped >
.popup {
  background: black;
  border: 1px solid #ccc;
  padding: 8px;
  border-radius: 4px;
  /* background: white; */
  border-radius: 6px;
  font-size: 14px;
  pointer-events: auto;
  word-break: break-word;
  z-index: 1000;
}

.legend {
  background-color: #000;
  border-radius: 3px;
  bottom: 0px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  color: #fff;
  font: 12px/20px "Helvetica Neue", Arial, Helvetica, sans-serif;
  padding: 10px;
  width: fit-content;
  position: absolute;
  right: 2px;
  z-index: 1;
  align-items: center;
}

.legend h4 {
  margin: 0 0 10px;
}

.legend div span {
  border-radius: 50%;
  display: inline-block;
  height: 10px;
  margin-right: 5px;
  width: 10px;
}
</style>