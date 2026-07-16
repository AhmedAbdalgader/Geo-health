<template>
  <ClientOnly>
    <div v-if="activeTab === 'pnl-closest'">
    <Map @click="onMapClick">
      <ol-vector-layer>
        <ol-source-vector :features="results" />
      </ol-vector-layer>
      <ol-overlay v-if="overlayPosition" :position="overlayPosition" autoPan>
        <div class="popup">
          <div v-html="overlayContent"></div>
        </div>
      </ol-overlay>
    </Map>
    <p>
      {{
        results.length > 0
          ? `Found ${results.length} health facilities`
          : "No health facilities found"
      }}
    </p>
    <p v-if="results.length > 0">
      {{ results[0].geometry }} 
      <!-- -{{ results[0].lon }}- -->
      {{ results[0].name }} - {{ results[0].amenity }}
    </p>
    </div>
  </ClientOnly>
  <form>
    <div class="form-group">
      <label for="location-closest" class="pr-2">Location

      </label>

      <input
        id="location-closest"
        type="textbox"
        class="form-control"
        placeholder="Click here and then on the map" :value="coor"
      />
      
      <!-- <br />
      <span v-if="overlayPosition">Selected coordinates: {{ overlayPosition }}</span> -->
      <br />
      <input
        @click="btnClosestFV"
        id="btnClosest"
        type="button"
        class="btn pull-right"
        value="Find market"
      />
    </div>
  </form>
</template>

<script setup>
// I want to fetch the closest health facilities upon the press of a button and then display them on the map as markers.
// I will use the fetch API to get the data from the backend and then use the data to create markers on the map.
// the function will be called is btnClosestFV
// declare variables to hold the data from the backend
import Feature from "ol/Feature";
import Point from "ol/geom/Point";
import { fromLonLat } from "ol/proj";
import { Icon, Style } from "ol/style";
import { onMounted, ref, shallowRef } from "vue";
import Map from "~/components/Map.vue";
const strokeWidth = ref(10);
const stroke = ref("#ff0000");
const radius = ref(40);
const fill = ref("#ffffff");
const activeTab = ref('pnl-closest')
// watch activeTab if it's pnl-closest then show the div with the map and the form otherwise hide it

// const projection= "EPSG:4326";
// const projection = ref('EPSG:4326');
const projection = ref('EPSG:3857');
let firstRow = shallowRef(null);
let results = ref([]);
let selectedFeature = ref(null);
let coor = ref(null);
onMounted(() => {
  
});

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

function buildFacilityFeature(row) {
  const parsedGeom = typeof row.geom === "string" ? JSON.parse(row.geom) : row.geom;
  // parsedGeom?.coordinates || parsedGeom;
  const rawCoordinates = parsedGeom?.coordinates[0]
  const coordinates = Array.isArray(rawCoordinates?.[0]) ? rawCoordinates[0] : rawCoordinates;
  const feature = new Feature({
    geometry: new Point(fromLonLat(coordinates)),
    name: row.name_en,
    gid: row.gid,
    amenity: row.amenity,
    nearest_node_id: row.nearest_node_id,
  });

  feature.setStyle(buildFacilityStyle(row.amenity));
  return feature;
}

function btnClosestFV() {
  // get the location from the input field
  // The location is X, Y coordinates in the form of "X,Y" where X is the longitude and Y is the latitude.
  const loc = document.getElementById("location-closest").value;
  // check if the location is empty
  if (loc === "") {
    alert("Please enter a location");
    return;
  }
  // fetch the closest health facilities from the backend
  fetchClosestFacilities(loc);
}
function fetchClosestFacilities(loc) {
  // fetch the closest health facilities from the backend
  // For now let's hardcoded
  // fetch("api/closest_facilities?loc=3623176.8,1753717.1&srid=4326")
  // console.log("http://localhost:3000/api/closest_facilities?loc=" + coor.value + "&srid=3857");
  fetch(`api/closest_facilities?loc=${coor.value}&srid=3857`)
    // fetch(`api/closest_facilities?loc=${loc}&srid=4326`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then((data) => {
      // 2. Map the rows into a clean structure that Vue can iterate over
      console.log(
        "First row:",
        data.rows[0]["amenity"],
        data.rows[0]["name_en"]
      );
      console.log("results:", data.rows[0]);

      results.value = data.rows.map((row) => buildFacilityFeature(row));
    })
    .catch((error) => {
      console.error("There was a problem with the fetch operation:", error);
    });
}

// pop-up content
// const overlayContent = ref("");
// const overlayPosition = ref(null);
// function showPopup(feature) {
//   overlayContent.value = `<strong>${feature.get("name")}</strong><br/>${feature.get("amenity")}`;
//   overlayPosition.value = feature.getGeometry().getCoordinates();
// }

// pop-up content
const overlayPosition = ref(null)
const overlayContent = ref('')
function onMapClick(evt) {
    coor.value = evt.coordinate;
    const feature = evt.map.forEachFeatureAtPixel(evt.pixel, f => f)
    if (feature) {
    selectedFeature.value = feature
    console.log('Clicked feature:', feature.get('name'), feature.get('amenity'), feature.get('gid'))
        overlayPosition.value = evt.coordinate
    overlayContent.value = `<span style='font-size:10px; font-family:Cambria; text-wrap:wrap;'>
        <p style='padding:0; margin:0; display:inline; color:white;'>Facility: </p><code style='color:white;' >${feature.get('name') || 'No name'}</code><br>
        <p style='padding:0; margin:0; display:inline; color:white;'>Type: </p><code style='color:white;' >${feature.get('amenity') || 'Not available'}</code><br>
        <p style='padding:0; margin:0; display:inline; color:white;'>Nearest node: </p><code style='color:white;' >${feature.get('nearest_node_id') || 'Not available'}</code> </span>`
              } else {
        overlayPosition.value = null
    }
}
// For now I will hardcode the response from the backend to test the display of the markers on the map.
// The results is jsonifyed data from the backend in the form of a dictionary with a key "rows" that contains a list of dictionaries where each dictionary represents a health facility with its attributes such as "amenity", "geom", "gid", "name_en", "nearest_node_id", and "rn".

// results = {
//   number: 3,
//   rows: [
//     {
//       amenity: "clinic",
//       geom: "0104000020E6100000010000000101000000D53A1680EB48404016F4835F8F362F40",
//       gid: 339,
//       name_en: null,
//       nearest_node_id: 3737,
//       rn: 1,
//     },
//     {
//       amenity: "hospital",
//       geom: "0104000020E610000001000000010100000003B749A01C4A4040289EB30584362F40",
//       gid: 75,
//       name_en: "AL-Sharif Psychiatric Hospital",
//       nearest_node_id: 2051,
//       rn: 1,
//     },
//     {
//       amenity: "pharmacy",
//       geom: "0104000020E610000001000000010100000091CA5E002B4A40402E7C332031342F40",
//       gid: 347,
//       name_en: null,
//       nearest_node_id: 18579,
//       rn: 1,
//     },
//   ],
// };
// console.log(
//   "results:",
//   results["rows"][0]["amenity"],
//   results["rows"][0]["name_en"]
// );
// const response = await fetch("api/closest_facilities?loc=3623176.8,1753717.1&srid=4326");
//         if (!response.ok) {
//             throw new Error("Network response was not ok");
//         }
//         const data = await response.json();
</script>

<style>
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
</style>