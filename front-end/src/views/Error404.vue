<template>
  <section class="page-section">
    <b-container class="text-center">
      <HeaderPage title="Página não encontrada" />
      <p class="lead mb-4">O endereço que procuras não existe no Animalec.</p>
      <router-link :to="{ name: 'home' }" tag="button" class="btn btn-outline-success">
        <i class="fas fa-home"></i> PÁGINA PRINCIPAL
      </router-link>
    </b-container>
  </section>
</template>

<script>
import HeaderPage from "@/components/HeaderPage.vue";

export default {
  name: "Error404",
  components: { HeaderPage }
};
</script>
