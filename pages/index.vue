<template>
    <div>
        <title>Geo-Health | Khartoum</title>
		
        <div id="index-bg">
            <div id="index-overlay">
                <!-- <main class="d-flex h-100 w-100 justify-content-center "> -->
                <!-- div as container for the hearder, body, and footer -->
                <div class="flex-row">
                    <div>
                        <!-- the header -->
                    </div>
                    <div>
                        <!-- the body -->
                        <div id="index-info">
                        <h1><strong>Geo-Health</strong> | For better services</h1>
            
                        <h2>
                            Designed and developed for the good and new Sudan:<br/>
                            <strong>Using open-source GIS tools </strong>
                        </h2>

                        <NuxtLink  to="/view">
                        <span >Open app</span>
                        </NuxtLink>
                    </div>
                </div>
                    <div>
                        <!-- the footer -->
                    </div>
                    

            </div>
            </div>
    </div>
    </div>
</template>

<script setup >

</script>

<style scoped>
#index-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background-image: url("~/public/H1.webp");
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}

#index-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background-color: rgba(255, 255, 255, 0.7);
}

/* •  •  • */

#index-info {
    /* width: 80%; */
    text-align: center;
    /* align-items: center; */
    margin: 2px;
    padding: 2px;
}

h1 {
    background-color: rgb(84,130,53);
    color: white;
    padding: 3vw 0vw;
    font-size: 5vw;
    clear: both;
}

h2 {
    margin-top: 0vw;
    font-size: 3vw;
    color: black;
}

strong { font-weight: 800; }

a {
    display: inline-block;
    width: auto;
    transition-property: background-color;
    transition-duration: 1000ms;
    background-color: rgb(84,130,53);
    font-size: 2.5vw;
    margin: 4vw 1vw 0 1vw;
    padding: 1.5vw 3vw;
    color: white;
    text-decoration: none;
}

a:hover {
    transition-property: background-color;
    transition-duration: 1000ms;
    background-color: rgb(107, 168, 67);
}
</style>