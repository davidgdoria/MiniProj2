<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Adicionar Patrocinador" />
      <b-row>
        <b-col lg="2" class="d-none d-lg-block"></b-col>
        <b-col>
          <SponsorForm :sponsor="sponsor" :animals="getAnimals" label="ADICIONAR" icon="fas fa-plus-square" @submit="add" />
        </b-col>
        <b-col lg="2" class="d-none d-lg-block"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { ADD_SPONSOR } from "@/store/sponsors/sponsor.constants";
import { FETCH_ANIMALS } from "@/store/animals/animal.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import SponsorForm from "@/components/forms/SponsorForm.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "AddSponsor",
  components: { HeaderPage, SponsorForm },
  data: () => ({
    sponsor: {
      name: "", type: "", description: "", level: "", annual_value: null, start_date: "", end_date: "",
      contacts: { email: "", phone: "", website: "" }, logo: "", active: true, animals: []
    }
  }),
  computed: {
    ...mapGetters("sponsor", ["getMessage"]),
    ...mapGetters("animal", ["getAnimals"])
  },
  methods: {
    add(payload) {
      this.$store.dispatch(`sponsor/${ADD_SPONSOR}`, payload).then(
        () => {
          this.$alert(this.getMessage, "Patrocinador adicionado!", "success");
          router.push({ name: "listSponsors" });
        },
        err => this.$alert(`${err.message}`, "Erro", "error")
      );
    }
  },
  created() {
    this.$store.dispatch(`animal/${FETCH_ANIMALS}`);
  }
};
</script>
