<template>

    <head>
        <title>Geo-Health | Map View</title>
    </head>

    <body class="p-0 m-0">
        <div
            class="navbar relative flex justify-between items-center bg-gray-800 text-white max-sm:flex-col max-sm:items-start ">
            <div class="app-name text-2xl m-0.5">
                Geo-Health | Khartoum
            </div>
            <button
                class="toggle-button absolute top-3 right-4 hidden flex-col justify-between h-5.25 w-7.5 max-sm:flex"
                @click="isMenuOpen = !isMenuOpen" aria-label="Toggle navigation">
                <span class="bar block h-1 w-full bg-white rounded-l "></span>
                <span class="bar block h-1 w-full bg-white rounded-l"></span>
                <span class="bar block h-1 w-full bg-white rounded-l"></span>
            </button>
            <div class="navbar-links flex max-sm:w-full" :class="isMenuOpen ? 'max-sm:flex' : 'max-sm:hidden'">
                <ul class="p-0 m-0 flex max-sm:flex-col max-sm:w-full ">
                    <li class="nav-item text-center">
                        <button type="button"
                            class="nav-link p-4 block w-full hover:bg-gray-400 max-sm:py-2 max-sm:px-4"
                            :class="activeTab === 'pnl-basemap' ? 'bg-gray-600' : ''" @click="showPanel('pnl-basemap')">
                            Base Layer
                        </button>
                    </li>
                    <li class="nav-item text-center">
                        <button type="button"
                            class="nav-link p-4 block w-full hover:bg-gray-400 max-sm:py-2 max-sm:px-4"
                            :class="activeTab === 'pnl-search' ? 'bg-gray-600' : ''" @click="showPanel('pnl-search')">
                            Search
                        </button>
                    </li>
                    <li class="nav-item text-center">
                        <button type="button"
                            class="nav-link p-4 block w-full hover:bg-gray-400 max-sm:py-2 max-sm:px-4"
                            :class="activeTab === 'pnl-service' ? 'bg-gray-600' : ''" @click="showPanel('pnl-service')">
                            Service area
                        </button>
                    </li>
                    <li class="nav-item text-center">
                        <button type="button"
                            class="nav-link p-4 block w-full hover:bg-gray-400 max-sm:py-2 max-sm:px-4"
                            :class="activeTab === 'pnl-closest' ? 'bg-gray-600' : ''" @click="showPanel('pnl-closest')">
                            Closest market
                        </button>
                    </li>
                    <li class="nav-item text-center">
                        <button type="button"
                            class="nav-link p-4 block w-full hover:bg-gray-400 max-sm:py-2 max-sm:px-4"
                            :class="activeTab === 'pnl-route' ? 'bg-gray-600' : ''" @click="showPanel('pnl-route')">
                            Shortest route
                        </button>
                    </li>
                    <li class="nav-item text-center">
                        <button type="button"
                            class="nav-link p-4 block w-full hover:bg-gray-400 max-sm:py-2 max-sm:px-4"
                            @click="clearResults(); activeTab = ''">
                            Clear results
                        </button>
                    </li>
                </ul>
            </div>
        </div>

        <!-- Cards -->
        <!-- ####  -->
        <div id="pnl-closest" v-show="activeTab === 'pnl-closest'" class="card panel panel-tool">
            <div class="card-header">
                Closest market
                <span class="pull-right clickable close-icon" data-effect="fadeOut"><i class="fa fa-times"></i></span>
            </div>
            <div class="card-body">
                <div id="pnl-closest-alert" class="alert alert-danger" v-show="isPnlClosestAlertVisible">
                    Error: {}
                </div>
                <form>
                    <div class="form-group ">
                        <label for="location-closest" class="pr-2">Location</label>

                        <input id="location-closest" type="textbox" class="form-control"
                            placeholder="Click here and then on the map">
                        <br />
                        <input @click="btnClosestFV" id="btnClosest" type="button" class="btn pull-right"
                            value="Find market">
                    </div>
                </form>
            </div>
        </div>

        <div id="pnl-route" v-show="activeTab === 'pnl-route'" class="card panel panel-tool">
            <div class="card-header">
                Shortest route
                <span class="pull-right clickable close-icon" data-effect="fadeOut"><i class="fa fa-times"></i></span>
            </div>
            <div class="card-body">
                <div id="pnl-route-alert" class="alert alert-danger">
                    Error:
                </div>
                <form>
                    <div class="form-group">
                        <label for="start">Start</label>
                        <input id="start" type="textbox" class="form-control"
                            placeholder="Click here and then on the map">
                        <label for="start">End</label>
                        <input id="end" type="textbox" class="form-control"
                            placeholder="Click here and then on the map">
                        <input id="btnRoute" type="button" class="btn pull-right" value="Find route">
                    </div>
                </form>
            </div>
        </div>

        <div id="pnl-search" v-show="activeTab === 'pnl-search'" class="card panel panel-tool">
            <div class="card-header">
                Search markets
                <span class="pull-right clickable close-icon" data-effect="fadeOut"><i class="fa fa-times"></i></span>
            </div>
            <div class="card-body">
                <div id="pnl-search-alert" class="alert alert-danger">
                    Error:
                </div>
                <form>
                    <div class="form-group">
                        <label for="location-search" class="form-label">Location</label>
                        <input id="location-search" type="textbox" class="form-control"
                            placeholder="Click here and then on the map" />
                    </div>
                    <div class="form-group">
                        <label for="distance-slider" class="form-label">Distance to search: <span
                                id="val">0</span>km</label>
                        <input id="distance-slider" type="range" class="form-range" min="0" max="50" step="0.1"
                            value="0" />
                    </div>
                    <div class="form-group">
                        <input id="btnSearch" type="button" class="btn pull-right" value="Search">
                    </div>
                </form>
            </div>
        </div>

        <div id="pnl-service" v-show="activeTab === 'pnl-service'" class="card panel panel-tool">
            <div class="card-header">
                Service area
                <span class="pull-right clickable close-icon" data-effect="fadeOut"><i class="fa fa-times"></i></span>
            </div>
            <div class="card-body">
                <div id="pnl-service-alert" class="alert alert-danger">
                    Error:
                </div>
                <form>
                    <div class="form-group">
                        <label for="location-service">Location</label>
                        <input id="location-service" type="textbox" class="form-control"
                            placeholder="Click here and then on the map" />
                    </div>
                    <div class="form-group">
                        Size of market:
                        <div class="form-check">
                            <input id="small_market" type="radio" name="size" class="form-check-input"
                                value="small_areas" checked /><label for="small_market">Small market</label>
                        </div>
                        <div class="form-check">
                            <input id="local_market" type="radio" name="size" class="form-check-input"
                                value="local_areas" /><label for="local_market">Local market</label>
                        </div>
                        <div class="form-check">
                            <input id="medium_market" type="radio" name="size" class="form-check-input"
                                value="medium_areas" /><label for="medium_market">Medium market</label>
                        </div>
                        <div class="form-check">
                            <input id="capital_market" type="radio" name="size" class="form-check-input"
                                value="capital_areas" /><label for="capital_market">Capital market</label>
                        </div>
                    </div>
                    <div class="form-group">
                        <input id="btnService" type="button" class="btn pull-right" value="Find area">
                    </div>
                </form>
            </div>
        </div>
        <!-- ### Base Layer panel /Content  -->
        <div id="pnl-basemap" v-show="activeTab === 'pnl-basemap'" class="card panel panel-tool">
            <div class="card-header">
                Base layer
                <span class="pull-right clickable close-icon" data-effect="fadeOut"><i class="fa fa-times"></i></span>
            </div>
            <div class="card-body">
                <form>
                    <div class="form-group">
                        <div class="form-check">
                            <input id="base-osm" type="radio" name="basemap" class="form-check-input" value="osm"
                                checked /><label for="base-osm">OpenStreetMap</label>
                        </div>
                        <div class="form-check">
                            <input id="base-otm" type="radio" name="basemap" class="form-check-input"
                                value="otm" /><label for="base-otm">OpenTopoMap</label>
                        </div>
                        <div class="form-check">
                            <input id="base-esri-wtm" type="radio" name="basemap" class="form-check-input"
                                value="esri_wtm" /><label for="base-esri-wtm">ESRI World Topo Map</label>
                        </div>
                        <div class="form-check">
                            <input id="base-esri-natgeo" type="radio" name="basemap" class="form-check-input"
                                value="esri_natgeo" /><label for="base-esri-natgeo">ESRI NatGeo World Map</label>
                        </div>
                        <div class="form-check">
                            <input id="base-own" type="radio" name="basemap" class="form-check-input"
                                value="own" /><label for="base-own">Own tile service</label>
                        </div>
                    </div>
                </form>
            </div>
        </div>

        <!-- About Panel -->
        <div id="pnl-about" v-show="activeTab === 'pnl-about'" class="card panel panel-info">
            <div class="card-header">
                <strong>About</strong>
                <span class="pull-right clickable close-icon" data-effect="fadeOut"><i class="fa fa-times"></i></span>
            </div>
            <div class="card-body">
                <div class="card-text">
                    This web application was developed to provide geographic health services analysis for Khartoum.
                    <br /><br />
                    Features:
                    <ul>
                        <li>Location-based market search</li>
                        <li>Service area analysis</li>
                        <li>Route optimization</li>
                        <li>Base map selection</li>
                    </ul>
                    <div />
                </div>
            </div>
        </div>

        <!-- Contact Panel -->
        <div id="pnl-contact" v-show="activeTab === 'pnl-contact'" class="card panel panel-info">
            <div class="card-header">
                <strong>Contact</strong>
                <span class="pull-right clickable close-icon" data-effect="fadeOut"><i class="fa fa-times"></i></span>
            </div>
            <div class="card-body">
                <div class="card-text">
                    For information about Geo-Health services, please reach out to us. <br /><br />
                    Contact us:
                    <ul>
                        <li><strong>Email:</strong> <a href="mailto:info@geo-health.com">info@geo-health.com</a></li>
                        <li><strong>Support:</strong> Available during business hours</li>
                    </ul>
                </div>
            </div>
        </div>

        <!-- Map Container -->
        <div id="map" class="map-container">
            <Map />
        </div>

        <!-- Footer -->
        <footer class="fixed-bottom bg-light border-top py-3" style="margin-top: auto;">
            <div class="container-fluid d-flex justify-content-center gap-4">
                <a href="#" @click.prevent="showPanel('pnl-about')" class="text-decoration-none">About</a>
                <a href="#" @click.prevent="showPanel('pnl-contact')" class="text-decoration-none">Contact</a>
            </div>
        </footer>
    </body>
</template>

<script setup>
import { Feature } from 'ol';
import { ref } from 'vue';
import Map from '~/components/Map.vue';


const isMenuOpen = ref(false)
const activeTab = ref('null')
let isPnlClosestAlertVisible = ref(false)
const features = ref([])


function showPanel(id) {
    activeTab.value = id
    isMenuOpen.value = false
}

function clearResults() {
    activeTab.value = ''
    // Clear any results from the map or panels
}

// Closet Market functionality
// Upon clicking the "Find market" button, you would implement the logic to find the closest market based on the location input and update the map accordingly. This is a placeholder for that functionality.
// The function will include ajax call to the backend.
// Implement the logic to find the closest market based on the location input
// Vue way
const btnClosestFV = async () => {
    console.log("Find market button clicked");
    // Hide any previous error messages/alerts in vue way instead of using jQuery
    isPnlClosestAlertVisible.value = false; // Assuming you have a reactive variable to control the visibility of the alert

    try {
        const response = await fetch("api/closest_facilities?loc=3623176.8,1753717.1&srid=4326");
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        const data = await response.json();
        if (data.length != 0) {
            console.log('Backend called successfully, received data:', data["number"]);
            // let features = [];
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
            const item = data["rows"][0]; // only to test then loop through all items in data["rows"]
            console.log("Processing item: ", item['amenity'], item.name_en);
            const features = new Feature(
                        {
                        geometry: item['geom'],
                        name: item.name_en,
                        gid: item.gid,
                        amenity: item.amenity,
                        nearest_node_id: item.nearest_node_id,
                    }
        );
        // add style to the feature based on the amenity type
        features.setStyle(
            new ol.style.Style({
                image: new ol.style.Icon({
                    src: '/h4.jpg',
                    width: 30 // you can adjust the size based on the amenity type if needed
                })
            })
        );
        // add it to the map - you can create a vector source and layer for this purpose

            return features;            
            // for (var i=)
            // for (var i = 0; i < data.length; i++) {
            // Nuxt way to read GeoJSON feature and add feature to the map

            // var feature = new ol.format.GeoJSON().readFeature(data[i].geometry);
            // feature.setStyle(
            //     new ol.style.Style({
            //         image: new ol.style.Icon({
            //             src: './images/market.png',
            //             width: sizes[data[i].categorie]
            //         })
            //     })
            // );
            // features.push(feature);
            // }

            // const vectorSource = new ol.source.Vector({
            //     features: features,
            // })

            // const vectorLayer = new ol.layer.Vector({
            //     name: "markets",
            //     source: vectorSource,
            // })

            // mainMap.addLayer(vectorLayer)
        }
    } catch (error) {
        console.error("Error fetching closest markets:", error);
        isPnlClosestAlertVisible.value = true;
    }
    console.log("Find market function executed: ", features.amenity, features.value.name);
}

// function btnClosestF() {
//     console.log("Find market button clicked");
// // $("#btnClosest").click(function () {
//     // removeLayerByName(Map, "markets");
//     // Hide any previous error messages/alerts in vue way instead of using jQuery
//     isPnlClosestAlertVisible.value = false; // Assuming you have a reactive variable to control the visibility of the alert

//     // $("#pnl-closest-alert").hide();
//     // calling ajax in vue way instead of using jQuery

//     $.ajax({
//         url: "/api/closest_facilities" +
//             // $("#location-closest").val() + 
//             // "&EPSG:3857",
//             "?loc=3623176.8,1753717.1" +
//             "&srid=4326",

//         type: "GET",
//         // data: JSON.stringify({
//         //     location: $("#location-closest").val()
//         // }),
//         // contentType: "application/json",
//         success: function (data) {
//             if (data.length != 0) {
//                 console.log('Backend called successfully, received data:', data[0]);
//                 let features = [];
//                 for (var i = 0; i < data.length; i++) {
//                     var feature = new ol.format.GeoJSON().readFeature(data[i].geometry);
//                     feature.setStyle(
//                         new ol.style.Style({
//                             image: new ol.style.Icon({
//                                 src: './images/market.png',
//                                 width: sizes[data[i].categorie]
//                             })
//                         })
//                     );
//                     features.push(feature);
//                 }

//                 const vectorSource = new ol.source.Vector({
//                     features: features,
//                 })

//                 const vectorLayer = new ol.layer.Vector({
//                     name: "markets",
//                     source: vectorSource,
//                 })

//                 mainMap.addLayer(vectorLayer)
//             }
//         },
//         error: function () {
//             // $("#pnl-closest-alert").text("An error occurred while finding the closest market.").show();
//             isPnlClosestAlertVisible.value = true;
//         }
//     });
// }

// Function to remove a layer by name from the map
function removeLayerByName(map, layerName) {
    const layersToRemove = [];
    map.getLayers().forEach(function (layer) {
        if (layer.get("name") === layerName) {
            layersToRemove.push(layer);
        }
    });
    layersToRemove.forEach(function (layer) {
        map.removeLayer(layer);
    });
}
// function removeLayerByName(map, layer_name){
//     let layerToRemove = null;
//     map.getLayers().forEach(function (layer) {
//         if (layer.get('name') != undefined && layer.get('name') === layer_name) {
//             layerToRemove = layer;
//         }
//     });

//     map.removeLayer(layerToRemove);
// }
// )
;


</script>

<style scoped>
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow: hidden;
}

.navbar {
    z-index: 1000;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.panel {
    position: fixed;
    right: 20px;
    top: 80px;
    width: 350px;
    max-height: 70vh;
    overflow-y: auto;
    z-index: 999;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.panel-tool {
    background-color: #fff;
}

.panel-info {
    background-color: #f8f9fa;
}

.card-header {
    background-color: #f8f9fa;
    border-bottom: 1px solid #dee2e6;
    padding: 1rem;
    font-weight: bold;
}

.close-icon {
    cursor: pointer;
    float: right;
}

.map-container {
    flex: 1;
    overflow: hidden;
    position: relative;
}

footer {
    position: fixed;
    bottom: 0;
    width: 100%;
    z-index: 500;
    padding: 10px 0;
}

footer a {
    margin: 0 15px;
    color: #333;
    font-weight: 500;
}

footer a:hover {
    color: #007bff;
}

@media (max-width: 768px) {
    .panel {
        width: 100%;
        left: 0;
        top: 60px;
        max-height: 60vh;
        border-radius: 0;
    }
}
</style>
