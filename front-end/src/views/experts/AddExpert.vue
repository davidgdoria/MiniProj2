<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Adicionar Especialista" />
      <b-row>
        <b-col lg="2" class="d-none d-lg-block"></b-col>
        <b-col>
          <ExpertForm :expert="expert" :animals="getAnimals" label="ADICIONAR" icon="fas fa-plus-square" @submit="add" />
        </b-col>
        <b-col lg="2" class="d-none d-lg-block"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { ADD_EXPERT } from "@/store/experts/expert.constants";
import { FETCH_ANIMALS } from "@/store/animals/animal.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import ExpertForm from "@/components/forms/ExpertForm.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "AddExpert",
  components: { HeaderPage, ExpertForm },
  data: () => ({
    expert: {
      name: "", title: "", institution: "", group: "", specialty: "", description: "",
      contacts: { email: "", orcid: "", website: "" }, photo: "", validates_questions: false, animals: []
    }
  }),
  computed: {
    ...mapGetters("expert", ["getMessage"]),
    ...mapGetters("animal", ["getAnimals"])
  },
  methods: {
    add(payload) {
      this.$store.dispatch(`expert/${ADD_EXPERT}`, payload).then(
        () => {
          this.$alert(this.getMessage, "Especialista adicionado!", "success");
          router.push({ name: "listExperts" });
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
