<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Editar Patrocinador" />
      <b-row>
        <b-col lg="2" class="d-none d-lg-block"></b-col>
        <b-col>
          <SponsorForm v-if="sponsor" :sponsor="sponsor" :animals="getAnimals" label="ATUALIZAR" icon="fas fa-edit" @submit="update" />
        </b-col>
        <b-col lg="2" class="d-none d-lg-block"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { EDIT_SPONSOR } from "@/store/sponsors/sponsor.constants";
import { FETCH_ANIMALS } from "@/store/animals/animal.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import SponsorForm from "@/components/forms/SponsorForm.vue";
import sponsorService from "@/api/sponsor.service";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "EditSponsor",
  components: { HeaderPage, SponsorForm },
  data: () => ({ sponsor: null }),
  computed: {
    ...mapGetters("sponsor", ["getMessage"]),
    ...mapGetters("animal", ["getAnimals"])
  },
  methods: {
    update(payload) {
      this.$store.dispatch(`sponsor/${EDIT_SPONSOR}`, payload).then(
        () => {
          this.$alert(this.getMessage, "Patrocinador atualizado!", "success");
          router.push({ name: "listSponsors" });
        },
        err => this.$alert(`${err.message}`, "Erro", "error")
      );
    }
  },
  async created() {
    this.$store.dispatch(`animal/${FETCH_ANIMALS}`);
    try {
      const s = (await sponsorService.getSponsor(this.$store.state.auth.token, this.$route.params.sponsorId)).body;
      this.sponsor = {
        ...s,
        start_date: s.start_date ? s.start_date.slice(0, 10) : "",
        end_date: s.end_date ? s.end_date.slice(0, 10) : "",
        contacts: { email: "", phone: "", website: "", ...s.contacts },
        animals: s.animals.map(a => a._id || a)
      };
    } catch (err) {
      this.$alert(`${err.message}`, "Erro", "error");
    }
  }
};
</script>
