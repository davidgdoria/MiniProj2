<template>
  <b-container fluid>
    <NavBar></NavBar>
    <router-view />
  </b-container>
</template>
<script>
import NavBar from "@/components/NavBar.vue";

export default {
  name: "app",
  components: {
    NavBar
  }
};
</script>

<style>
/* Styles for the elements added in task 3.2 (the book's theme lives in public/css/animalec.css). */
.badge-level-ouro, .badge-level-prata, .badge-level-bronze { color: #fff; font-size: 0.8rem; padding: 0.35em 0.6em; text-transform: uppercase; }
.badge-level-ouro { background: #c9a227; }
.badge-level-prata { background: #8a939b; }
.badge-level-bronze { background: #b0703c; }
.admin-table td { vertical-align: middle; }
.admin-table .actions { white-space: nowrap; }
.admin-table .actions .btn { margin: 0.15rem 0.25rem 0.15rem 0; }
.admin-table th { white-space: nowrap; }
</style>
