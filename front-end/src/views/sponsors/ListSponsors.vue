<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Gestão de Patrocinadores" />
      <!--MENU TOPO-->
      <b-row class="mb-4">
        <b-col cols="2"></b-col>
        <b-col>
          <router-link :to="{name:'addSponsor'}" tag="button" class="btn btn-outline-success mr-2 mt-2">
            <i class="fas fa-plus-square"></i> ADICIONAR PATROCINADOR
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
                <th scope="col">TIPO</th>
                <th scope="col">NÍVEL</th>
                <th scope="col">ANIMAIS</th>
                <th scope="col">ATIVO</th>
                <th scope="col">AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="sponsor of sponsors" :key="sponsor._id">
                <td class="pt-4">{{sponsor.name}}</td>
                <td class="pt-4">{{sponsor.type}}</td>
                <td class="pt-4"><span :class="'badge badge-level-' + sponsor.level">{{sponsor.level}}</span></td>
                <td class="pt-4">{{sponsor.animals.map(a => a.name).join(", ")}}</td>
                <td class="pt-4">{{sponsor.active ? "sim" : "não"}}</td>
                <td>
                  <router-link :to="{name:'editSponsor', params:{sponsorId: sponsor._id}}" tag="button" class="btn btn-outline-success mr-2 mt-2">
                    <i class="fas fa-edit"></i> EDITAR
                  </router-link>
                  <button @click="viewSponsor(sponsor._id)" type="button" class="btn btn-outline-success mr-2 mt-2">
                    <i class="fas fa-search"></i> VER
                  </button>
                  <button @click="removeSponsor(sponsor._id)" type="button" class="btn btn-outline-danger mr-2 mt-2">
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
import { FETCH_SPONSORS, REMOVE_SPONSOR } from "@/store/sponsors/sponsor.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import { mapGetters } from "vuex";

// The detail window renders HTML, so text typed in the back-office is escaped first.
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export default {
  name: "ManageSponsors",
  components: { HeaderPage },
  data: function() {
    return { sponsors: [], sortType: 1 };
  },
  computed: {
    ...mapGetters("sponsor", ["getSponsors", "getMessage"])
  },
  methods: {
    fetchSponsors() {
      this.$store.dispatch(`sponsor/${FETCH_SPONSORS}`).then(
        () => { this.sponsors = this.getSponsors; },
        err => { this.$alert(`${err.message}`, "Erro", "error"); }
      );
    },
    sort() {
      this.sponsors.sort(this.compareNames);
      this.sortType *= -1;
    },
    compareNames(s1, s2) {
      if (s1.name > s2.name) return 1 * this.sortType;
      else if (s1.name < s2.name) return -1 * this.sortType;
      else return 0;
    },
    viewSponsor(id) {
      const sponsor = this.sponsors.find(sponsor => sponsor._id === id);
      this.$fire({
        title: sponsor.name,
        html: this.generateTemplate(sponsor),
        imageUrl: sponsor.logo || undefined,
        imageWidth: 150,
        imageAlt: "Logótipo"
      });
    },
    generateTemplate(sponsor) {
      const euros = Number(sponsor.annual_value).toLocaleString("pt-PT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
      const end = sponsor.end_date ? sponsor.end_date.slice(0, 10) : "sem fim";
      return `
        <h4>${esc(sponsor.type)} · nível ${esc(sponsor.level)}</h4>
        <h5>${euros} por ano</h5>
        <p><i>${esc(sponsor.description)}</i></p>
        <p>Patrocina: ${esc(sponsor.animals.map(a => a.name).join(", "))}</p>
        <p>Período: ${sponsor.start_date.slice(0, 10)} → ${end}</p>
        <p>E-mail: ${esc(sponsor.contacts.email)}${sponsor.contacts.phone ? " · Telefone: " + esc(sponsor.contacts.phone) : ""}</p>
        <p>Estado: ${sponsor.active ? "ativo" : "inativo"}</p>`;
    },
    removeSponsor(id) {
      this.$confirm("Se sim, clique em OK", "Deseja mesmo remover o patrocinador?", "warning",
        { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
      ).then(
        () => {
          this.$store.dispatch(`sponsor/${REMOVE_SPONSOR}`, id).then(
            () => {
              this.$alert(this.getMessage, "Patrocinador removido!", "success");
              this.fetchSponsors();
            },
            err => this.$alert(`${err.message}`, "Erro", "error")
          );
        },
        () => { this.$alert("Remoção cancelada!", "Informação", "info"); }
      );
    }
  },
  created() {
    this.fetchSponsors();
  }
};
</script>
