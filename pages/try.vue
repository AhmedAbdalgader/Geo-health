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
                class="toggle-button absolute top-3 right-4 max-sm:flex hidden flex-col justify-between h-5.25 w-7.5"
                @click="isMenuOpen = !isMenuOpen"
                aria-label="Toggle navigation">
                <span class="bar block h-1 w-full bg-white rounded-l "></span>
                <span class="bar block h-1 w-full bg-white rounded-l"></span>
                <span class="bar block h-1 w-full bg-white rounded-l"></span>
            </button>
            <div class="navbar-links flex max-sm:w-full" :class="isMenuOpen ? 'max-sm:flex' : 'max-sm:hidden'">
                <ul class="p-0 m-0 flex max-sm:flex-col max-sm:w-full ">
                    <li class="text-center">
                        <NuxtLink class="p-4 block hover:bg-gray-400 max-sm:py-2 max-sm:px-4 " to="/">Home</NuxtLink>
                    </li>
                    <li class="text-center">
                        <NuxtLink class="p-4 block hover:bg-gray-400 max-sm:py-2 max-sm:px-4" to="/view">About
                        </NuxtLink>
                    </li>
                </ul>
            </div>
        </div>
    </body>
</template>

<script setup>
import { ref } from 'vue';

const isMenuOpen = ref(false)
</script>

<style scoped>
* {
    box-sizing: border-box;
}

/* body {
    margin: 0;
    padding: 0;
    } */

/* .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: ;
    color: white;
} */
</style>
