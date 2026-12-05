<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Editar Especialista" />
      <b-row>
        <b-col lg="2" class="d-none d-lg-block"></b-col>
        <b-col>
          <ExpertForm v-if="expert" :expert="expert" :animals="getAnimals" label="ATUALIZAR" icon="fas fa-edit" @submit="update" />
        </b-col>
        <b-col lg="2" class="d-none d-lg-block"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { EDIT_EXPERT } from "@/store/experts/expert.constants";
import { FETCH_ANIMALS } from "@/store/animals/animal.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import ExpertForm from "@/components/forms/ExpertForm.vue";
import expertService from "@/api/expert.service";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "EditExpert",
  components: { HeaderPage, ExpertForm },
  data: () => ({ expert: null }),
  computed: {
    ...mapGetters("expert", ["getMessage"]),
    ...mapGetters("animal", ["getAnimals"])
  },
  methods: {
    update(payload) {
      this.$store.dispatch(`expert/${EDIT_EXPERT}`, payload).then(
        () => {
          this.$alert(this.getMessage, "Especialista atualizado!", "success");
          router.push({ name: "listExperts" });
        },
        err => this.$alert(`${err.message}`, "Erro", "error")
      );
    }
  },
  async created() {
    this.$store.dispatch(`animal/${FETCH_ANIMALS}`);
    try {
      const e = (await expertService.getExpert(this.$store.state.auth.token, this.$route.params.expertId)).body;
      this.expert = { ...e, contacts: { email: "", orcid: "", website: "", ...e.contacts }, animals: e.animals.map(a => a._id || a) };
    } catch (err) {
      this.$alert(`${err.message}`, "Erro", "error");
    }
  }
};
</script>
