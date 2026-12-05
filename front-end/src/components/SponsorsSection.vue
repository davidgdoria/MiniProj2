<template>
  <!-- Sponsors Section -->
  <section class="page-section bg-light" id="sponsors" v-if="sponsors.length">
    <b-container>
      <h2 class="page-section-heading text-center text-uppercase text-secondary mb-4">PATROCINADORES</h2>
      <p class="text-center text-muted mb-5">Empresas, instituições e pessoas que se identificam com os nossos animais e nos ajudam a protegê-los.</p>
      <b-row v-for="row in rows" :key="row.level" class="justify-content-center">
        <b-col v-for="sponsor in row.sponsors" :key="sponsor._id" :md="row.size" class="mb-4">
          <b-card class="text-center h-100 sponsor-card" :class="'sponsor-' + sponsor.level">
            <b-img v-if="sponsor.logo" :src="sponsor.logo" rounded="circle" width="90" height="90" class="mb-3" alt="" />
            <div v-else class="sponsor-initials mb-3" aria-hidden="true">{{ initials(sponsor.name) }}</div>
            <h4 class="h5 text-secondary">{{ sponsor.name }}</h4>
            <p class="text-uppercase small text-muted mb-1">Patrocinador {{ sponsor.level }}</p>
            <p class="small mb-0">
              Patrocina:
              <span v-for="(animal, index) in sponsor.animals" :key="animal._id">
                <router-link v-if="isUserLoggedIn" :to="{ name: 'animal', params: { animalId: animal._id } }">{{ animal.name }}</router-link>
                <template v-else>{{ animal.name }}</template><span v-if="index < sponsor.animals.length - 1">, </span>
              </span>
            </p>
          </b-card>
        </b-col>
      </b-row>
      <div class="text-center">
        <a href="#contacts" class="btn btn-outline-secondary"><i class="fas fa-handshake"></i> QUERO SER PATROCINADOR</a>
      </div>
    </b-container>
  </section>
</template>

<script>
import { FETCH_SPONSORS } from "@/store/sponsors/sponsor.constants";
import { mapGetters } from "vuex";

export default {
  name: "SponsorsSection",
  computed: {
    ...mapGetters("sponsor", ["getSponsors"]),
    ...mapGetters("auth", ["isUserLoggedIn"]),
    sponsors() {
      return this.getSponsors.filter(sponsor => sponsor.active);
    },
    // Gold sponsors get the biggest cards, then silver, then bronze.
    rows() {
      return [["ouro", 5], ["prata", 4], ["bronze", 3]]
        .map(([level, size]) => ({ level, size, sponsors: this.sponsors.filter(s => s.level === level) }))
        .filter(row => row.sponsors.length);
    }
  },
  methods: {
    initials: name => name.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase()
  },
  created() {
    this.$store.dispatch(`sponsor/${FETCH_SPONSORS}`, "?active=true").catch(() => {});
  }
};
</script>

<style scoped>
.sponsor-card { border-top: 5px solid #b0703c; }
.sponsor-card.sponsor-ouro { border-top-color: #c9a227; }
.sponsor-card.sponsor-prata { border-top-color: #9aa3ab; }
.sponsor-initials { width: 90px; height: 90px; border-radius: 50%; background: #2c3e50; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; font-weight: 700; }
</style>
