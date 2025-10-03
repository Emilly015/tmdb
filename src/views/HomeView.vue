<script setup>
import router from '@/router';
</script>
<template>
    <header>
    <div>
        <ul>
            <li @click="router.push('/')">Home</li>
            <li @click="router.push('/tv')"> Programa de Tv </li>
            <li @click="router.push('/filmes')">Filmes</li>
        </ul>
    </div>
    </header>
</template>
<style scoped>
header {
  height: 1.7rem;
  display: flex;
  background-color: black;
  color: #fff;
  font-size: 1.2rem;
  padding-left: 2rem;
}

nav {
  column-gap: 2rem;
  margin-bottom: 0;
  display: flex;
  align-items: center;
}

nav a {
  text-decoration: none;
  color: #fff;
}
ul {
    display: flex;
}
li{
    list-style: none;
    margin: 0 1.5vw 2vw 0;
}
</style>