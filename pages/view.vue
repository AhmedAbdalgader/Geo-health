<template>

        <head>
        <title>Geo-Health | Map View</title>
        </head>
        <body>
            
        <div class="navbar flex my-2">
        <span class="app-name">
        <h1>Geo-Health | Khartoum</h1></span>
        <span class="navbar-links"><ul class="inline-flex ">
        <li class="px-4"><NuxtLink to="/">Home</NuxtLink></li>
        <li class="px-4"><NuxtLink to="/">About</NuxtLink></li>
        </ul>
        </span>
        </div>
        </body>
        <!-- <Header /> -->
        <!-- map -->
        <ClientOnly>
        <Map/>
        </ClientOnly>
            
        <!-- footer -->
        <div class="footer flex justify-center items-center">
            <p>&copy; 2024 Geo-Health. All rights reserved.</p>
        </div>
    
</template>

<script setup>
import Map from "@/components/Map.vue";
// export default {

// }

</script>

<style>
.left-header { background:red; width:100px; float:left; height:50px; }
.right-header { background:blue; max-width:200px; float:left; height:50px; }

</style>