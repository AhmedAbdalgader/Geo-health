<template>
  <ClientOnly>
    <div v-if="activeTab === 'pnl-search'">
      <Map @click="onMapClick">
        <!-- <Map> -->
        <ol-vector-layer>
          <ol-source-vector :features="results" />
        </ol-vector-layer>
        <!-- <ol-vector-layer :features="circleFeature" /> -->
        <!-- Working Solution -->
        <ol-vector-layer v-if='coor && sliderValue > 0'>
        <ol-source-vector>
          <ol-feature>
            <ol-geom-circle
              :center="coor"
              :radius="sliderValue * 1000"
            ></ol-geom-circle>
            <ol-style>
              <ol-style-stroke color="red" :width="3"></ol-style-stroke>
              <ol-style-fill color="rgba(255,200,0,0.2)"></ol-style-fill>
            </ol-style>
          </ol-feature>
        </ol-source-vector>
        </ol-vector-layer>
        <ol-overlay v-if="overlayPosition" :position="overlayPosition" autoPan>
          <div class="popup">
            <div v-html="overlayContent"></div>
          </div>
        </ol-overlay>
      </Map>
    </div>
    <div
      id="pnl-search"
      v-show="activeTab === 'pnl-search'"
      class="card panel panel-tool"
    >
      <div class="card-header">
        Search Health Facilities
        <span class="pull-right clickable close-icon" data-effect="fadeOut"
          ><i class="fa fa-times"></i
        ></span>
      </div>
      <div class="card-body">
        <div id="pnl-search-alert" class="alert alert-danger">Error:</div>
        <form>
          <div class="form-group">
            <label for="location-search" class="form-label">Location</label>
            <input
              id="location-search"
              type="text"
              class="form-control"
              :class="{ 'border-primary': isWaitingForMapClick }"
              placeholder="Click here and then on the map"
              :value="locationInputText"
              @focus="armMapClick"
              @keydown.esc="isWaitingForMapClick = false"
              @input="handleManualInput"
            />
          </div>
          <div class="form-group flex items-center gap-4">
            <label for="distance-slider" class="form-label"
              >Distance to search:
              <span class="inline-flex bg-red-100 w-8" id="val">
                {{ sliderValue }}
              </span>
              <span class="">km</span>
            </label>
            <!-- I want the slider only to move if the person insert location -->
            <!-- I want the location field to get the coordinate value only if the field was selected before clicking on the map -->
            <input
              id="distance-slider"
              type="range"
              class="form-range"
              min="0"
              max="1"
              step="0.1"
              :disabled="!coor"
              v-model.number="sliderValue"
              
            />
          </div>
          <div class="form-group">
            <input
              @click="btnSearchFV"
              id="btnSearch"
              type="button"
              class="btn pull-right"
              value="Search"
            />
          </div>
        </form>
        <p>
          {{
            results.length > 0
              ? `Found ${results.length} health facilities`
              : "No health facilities found"
          }}
        </p>
        <p v-if="results.length > 0">
          {{ results.length }} - {{ results[0].getGeometry() }}
          {{ results[0].get("name") }} - {{ results[0].get("amenity") }} -
          {{ results[0].get("nearest_node_id") }}
        </p>
      </div>
    </div>
  </ClientOnly>
</template>
<script setup>
import Feature from "ol/Feature";
import Point from "ol/geom/Point";
import { Icon, Style } from "ol/style";
import { ref } from "vue";
import Map from "~/components/Map.vue";
let results = ref([]);
const sliderValue = ref(0);
const coor = ref(null);
const locationInputText = ref("");
const isWaitingForMapClick = ref(false);
const projection = ref("EPSG:3857");
const activeTab = ref("pnl-search");
// the url call is : api/search_facilities?loc=3622560,1755301&distance=500&srid=3857
// response
let var01 = ref(null);
function armMapClick() {
  isWaitingForMapClick.value = true;
}

function handleManualInput(event) {
  locationInputText.value = event.target.value;
  const rawParts = event.target.value.split(",");
  const parts = rawParts.map((part) => Number(part.trim()));
  coor.value =
    parts.length === 2 &&
    rawParts.every((part) => part.trim() !== "") &&
    parts.every(Number.isFinite)
      ? parts
      : null;
}
const res = {
  number: 4,
  rows: [
    {
      amenity: "hospital",
      geom: {
        type: "MultiPoint",
        crs: { type: "name", properties: { name: "EPSG:3857" } },
        coordinates: [[3622688.077927673, 1755766.36101428]],
      },
      name_en: "Ibn Sina Hospital",
      nearest_node_id: 8770,
    },
    {
      amenity: "clinic",
      geom: {
        type: "MultiPoint",
        crs: { type: "name", properties: { name: "EPSG:3857" } },
        coordinates: [[3622666.014404597, 1754934.58055391]],
      },
      name_en: null,
      nearest_node_id: 12516,
    },
    {
      amenity: "pharmacy",
      geom: {
        type: "MultiPoint",
        crs: { type: "name", properties: { name: "EPSG:3857" } },
        coordinates: [[3622667.216655097, 1754925.023747408]],
      },
      name_en: null,
      nearest_node_id: 7001,
    },
    {
      amenity: "hospital",
      geom: {
        type: "MultiPoint",
        crs: { type: "name", properties: { name: "EPSG:3857" } },
        coordinates: [[3622634.110238535, 1755685.200553815]],
      },
      name_en: "Bin Sina Gastrointestinal Bleeding Center",
      nearest_node_id: 8771,
    },
  ],
};

function btnSearchFV() {
  if (!coor.value) {
    alert("Please enter a location");
    return;
  }
  const locString = `${coor.value[0]},${coor.value[1]}`;
  fetchClosestFacilities(locString, sliderValue.value);
}
// const r = {
//   "number": 4,
//   "rows": [
//     {
//       "amenity": "hospital",
//       "geom": "{\"type\":\"MultiPoint\",\"crs\":{\"type\":\"name\",\"properties\":{\"name\":\"EPSG:3857\"}},\"coordinates\":[[3622688.077927673,1755766.36101428]]}",
//       "name_en": "Ibn Sina Hospital",
//       "nearest_node_id": 8770
//     },
//     {
//       "amenity": "clinic",
//       "geom": "{\"type\":\"MultiPoint\",\"crs\":{\"type\":\"name\",\"properties\":{\"name\":\"EPSG:3857\"}},\"coordinates\":[[3622666.014404597,1754934.58055391]]}",
//       "name_en": null,
//       "nearest_node_id": 12516
//     },
//     {
//       "amenity": "pharmacy",
//       "geom": "{\"type\":\"MultiPoint\",\"crs\":{\"type\":\"name\",\"properties\":{\"name\":\"EPSG:3857\"}},\"coordinates\":[[3622667.216655097,1754925.023747408]]}",
//       "name_en": null,
//       "nearest_node_id": 7001
//     },
//     {
//       "amenity": "hospital",
//       "geom": "{\"type\":\"MultiPoint\",\"crs\":{\"type\":\"name\",\"properties\":{\"name\":\"EPSG:3857\"}},\"coordinates\":[[3622634.110238535,1755685.200553815]]}",
//       "name_en": "Bin Sina Gastrointestinal Bleeding Center",
//       "nearest_node_id": 8771
//     }
//   ]
// }

// const resultobj = JSON.parse(r);
// console.log(resultobj);
// console.log(typeof result);

// Function make the features and to style them.
function buildFacilityFeature(row) {
  const parsedGeom =
    typeof row.geom === "string" ? JSON.parse(row.geom) : row.geom;
  // parsedGeom?.coordinates || parsedGeom;
  const rawCoordinates = parsedGeom?.coordinates[0];
  const coordinates = Array.isArray(rawCoordinates?.[0])
    ? rawCoordinates[0]
    : rawCoordinates;
  const featureCircle = new Feature({
    // geometry: new Point(fromLonLat(coordinates)),
    geometry: new Point(coordinates),
    name: row.name_en,
    // gid: row.gid,
    amenity: row.amenity,
    nearest_node_id: row.nearest_node_id,
  });

  featureCircle.setStyle(buildFacilityStyle(row.amenity));
  return featureCircle;
}
function buildFacilityStyle(amenity) {
  // const iconColor = String(amenity || "").toLowerCase() === "hospital"
  //   ? "#d83a3a"
  //   : String(amenity || "").toLowerCase() === "pharmacy"
  //     ? "#2e7d32"
  //     : String(amenity || "").toLowerCase() === "clinic"
  //       ? "#1565c0"
  //       : "#6b7280";

  return new Style({
    image: new Icon({
      src: getFeatureIcon(amenity),
      scale: 0.05,
      // color: iconColor,
    }),
  });
}
function getFeatureIcon(amenity) {
  const key = String(amenity || "").toLowerCase();

  if (key === "hospital") {
    return "/hospital.png";
  }

  if (key === "pharmacy") {
    return "/drugstore01.png";
  }

  if (key === "clinic") {
    return "/clinic01.png";
  }

  return "/clinic.png";
}

function fetchClosestFacilities(loc, dis) {
  let errorText = "";
  console.log(
    "Fetching closest facilities for location:",
    loc,
    "with distance:",
    dis
  );
  // fetch the closest health facilities from the backend
  // For now let's hardcoded
  // fetch("api/search_facilities?loc=3622560,1755301&distance=500&srid=3857")
  // console.log("http://localhost:3000/api/closest_facilities?loc=" + coor.value + "&srid=3857");
  // ?loc=${coor.value}&distance={dis}&srid=3857
  // `api/search_facilities?loc=3622560,1755301&distance=500&srid=3857`
  console.log(
    `http://localhost:3000/api/search_facilities?loc=${loc}&distance=${dis*1000}&srid=3857`
  );
  fetch(`api/search_facilities?loc=${loc}&distance=${dis*1000}&srid=3857`)
    // fetch(`api/closest_facilities?loc=${loc}&srid=4326`)
    .then((response) => {
      // response.status !== '200'
      // !response.ok && 
      if (!response.ok) {

        console.error(` ${response.status} ${response.statusText}`);
        // errorText = `${response.status} ${response.statusText}`;  
        throw new Error(` ${response.status} ${response.statusText}`);
      }
      return response.json();
    })
    .then((data) => {
      // 2. Map the rows into a clean structure that Vue can iterate over
      console.log(
        "First row:",
        data.rows[0]["amenity"],
        data.rows[0]["name_en"],
        data.rows[0]["nearest_node_id"],
        data.rows[0]["geom"]
      );
      errorText = data.error || "";
      console.log("error:", data.error);
      console.log("results:", data.rows[0]);

      results.value = data.rows.map((row) => buildFacilityFeature(row));
      console.log("results.value:", results.value);
    })
    .catch((error) => {
      // message.value = error.message;
      console.error(`There was a problem with the fetch operation: ${errorText || error.message} `);
    });
}

// Function to draw the circle of the slider distance
// function drawCircleOnMap() {
//   const loc = document.getElementById("location-search").value;
//   const dis = document.getElementById("distance-slider").value;
//   console.log(
//     "Drawing circle on map for location:",
//     loc,
//     "with distance:",
//     dis
//   );
//   // Create a new feature for the circle
//   const circleFeature = new Feature({
//     geometry: new Point(loc),
//   });

//   // Set the style for the circle
//   circleFeature.setStyle(
//     new Style({
//       image: new Icon({
//         src: "/circle.png", // Use a circle icon or any other icon you prefer
//         // scale: dis / 1000, // Adjust the scale based on the radius
//       }),
//     })
//   );
//   console.log("circleFeature:", circleFeature);
//   return circleFeature;

  // Add the circle feature to the map (assuming you have a vector layer for circles)
  // You may need to create a separate vector layer for circles if you don't have one
  // For example:
  // const circleLayer = new VectorLayer({
  //   source: new VectorSource(),
  // });
  // map.addLayer(circleLayer);
  // circleLayer.getSource().addFeature(circleFeature);
// }

// pop-up content
const overlayPosition = ref(null);
const overlayContent = ref("");
function onMapClick(evt) {
  if (!isWaitingForMapClick.value) return;

  coor.value = evt.coordinate;
  locationInputText.value = `${evt.coordinate[0].toFixed(2)}, ${evt.coordinate[1].toFixed(2)}`;
  isWaitingForMapClick.value = false;
  // const feature = evt.map.forEachFeatureAtPixel(evt.pixel, f => f)
  // if (feature) {
  // selectedFeature.value = feature
  // console.log('Clicked feature:', feature.get('name'), feature.get('amenity'), feature.get('gid'))
  //     overlayPosition.value = evt.coordinate
  // overlayContent.value = `<span style='font-size:10px; font-family:Cambria; text-wrap:wrap;'>
  //     <p style='padding:0; margin:0; display:inline; color:white;'>Facility: </p><code style='color:white;' >${feature.get('name') || 'No name'}</code><br>
  //     <p style='padding:0; margin:0; display:inline; color:white;'>Type: </p><code style='color:white;' >${feature.get('amenity') || 'Not available'}</code><br>
  //     <p style='padding:0; margin:0; display:inline; color:white;'>Nearest node: </p><code style='color:white;' >${feature.get('nearest_node_id') || 'Not available'}</code> </span>`
  //           } else {
  //     overlayPosition.value = null
}
</script>
<style scoped>
</style>

    
