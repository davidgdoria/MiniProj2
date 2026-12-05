<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Gestão de Especialistas" />
      <!--MENU TOPO-->
      <b-row class="mb-4">
        <b-col cols="2"></b-col>
        <b-col>
          <router-link :to="{name:'addExpert'}" tag="button" class="btn btn-outline-success mr-2 mt-2">
            <i class="fas fa-plus-square"></i> ADICIONAR ESPECIALISTA
          </router-link>
          <router-link :to="{name:'admin'}" tag="button" class="btn btn-outline-info mr-2 mt-2">
            <i class="fas fa-bars"></i> MENU PRINCIPAL
          </router-link>
        </b-col>
        <b-col cols="2"></b-col>
      </b-row>

      <!--TABLE-->
      <b-row>
        <b-col cols="1"></b-col>
        <b-col>
          <table class="table table-striped">
            <thead class="thead-dark">
              <tr>
                <th scope="col">
                  NOME
                  <i class="fas fa-arrow-up" v-if="sortType===1" @click="sort()"></i>
                  <i class="fas fa-arrow-down" v-else @click="sort()"></i>
                </th>
                <th scope="col">INSTITUIÇÃO</th>
                <th scope="col">ESPECIALIDADE</th>
                <th scope="col">ANIMAIS</th>
                <th scope="col">VALIDA QUESTÕES</th>
                <th scope="col">AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="expert of experts" :key="expert._id">
                <td class="pt-4">{{expert.name}}</td>
                <td class="pt-4">{{expert.institution}}</td>
                <td class="pt-4">{{expert.specialty}}</td>
                <td class="pt-4">{{expert.animals.map(a => a.name).join(", ")}}</td>
                <td class="pt-4">{{expert.validates_questions ? "sim" : "não"}}</td>
                <td>
                  <router-link :to="{name:'editExpert', params:{expertId: expert._id}}" tag="button" class="btn btn-outline-success mr-2 mt-2">
                    <i class="fas fa-edit"></i> EDITAR
                  </router-link>
                  <button @click="viewExpert(expert._id)" type="button" class="btn btn-outline-success mr-2 mt-2">
                    <i class="fas fa-search"></i> VER
                  </button>
                  <button @click="removeExpert(expert._id)" type="button" class="btn btn-outline-danger mr-2 mt-2">
                    <i class="fas fa-trash-alt"></i> REMOVER
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </b-col>
        <b-col cols="1"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { FETCH_EXPERTS, REMOVE_EXPERT } from "@/store/experts/expert.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import { mapGetters } from "vuex";

// The detail window renders HTML, so text typed in the back-office is escaped first.
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export default {
  name: "ManageExperts",
  components: { HeaderPage },
  data: function() {
    return { experts: [], sortType: 1 };
  },
  computed: {
    ...mapGetters("expert", ["getExperts", "getMessage"])
  },
  methods: {
    fetchExperts() {
      this.$store.dispatch(`expert/${FETCH_EXPERTS}`).then(
        () => { this.experts = this.getExperts; },
        err => { this.$alert(`${err.message}`, "Erro", "error"); }
      );
    },
    sort() {
      this.experts.sort(this.compareNames);
      this.sortType *= -1;
    },
    compareNames(s1, s2) {
      if (s1.name > s2.name) return 1 * this.sortType;
      else if (s1.name < s2.name) return -1 * this.sortType;
      else return 0;
    },
    viewExpert(id) {
      const expert = this.experts.find(expert => expert._id === id);
      this.$fire({
        title: expert.name,
        html: this.generateTemplate(expert),
        imageUrl: expert.photo || undefined,
        imageWidth: 150,
        imageAlt: "Fotografia"
      });
    },
    generateTemplate(expert) {
      return `
        <h4>${esc(expert.title)} · ${esc(expert.institution)}</h4>
        <h5>${esc(expert.specialty)} (${esc(expert.group)})</h5>
        <p><i>${esc(expert.description)}</i></p>
        <p>Animais: ${esc(expert.animals.map(a => a.name).join(", ") || "—")}</p>
        <p>E-mail: ${esc(expert.contacts.email)}${expert.contacts.orcid ? " · ORCID: " + esc(expert.contacts.orcid) : ""}</p>
        <p>Valida questões: ${expert.validates_questions ? "sim" : "não"}</p>`;
    },
    removeExpert(id) {
      this.$confirm("Se sim, clique em OK", "Deseja mesmo remover o especialista?", "warning",
        { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
      ).then(
        () => {
          this.$store.dispatch(`expert/${REMOVE_EXPERT}`, id).then(
            () => {
              this.$alert(this.getMessage, "Especialista removido!", "success");
              this.fetchExperts();
            },
            err => this.$alert(`${err.message}`, "Erro", "error")
          );
        },
        () => { this.$alert("Remoção cancelada!", "Informação", "info"); }
      );
    }
  },
  created() {
    this.fetchExperts();
  }
};
</script>
