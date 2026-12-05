<template>
  <div>
    <b-navbar toggleable="lg" type="dark" sticky class="main-nav">
      <b-navbar-brand href="#" class="ml-5">
        <router-link
          :to="{ name: 'home' }"
          tag="img"
          :src="require('@/assets/animalec_line.png')"
          style="width:250px; height:50px"
          title="Página principal do Animalec"
        />
      </b-navbar-brand>

      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

      <b-collapse id="nav-collapse" is-nav>
        <!-- Right aligned nav items -->
        <b-navbar-nav class="ml-auto mr-5">
          <b-nav-item :to="{ name: 'animals' }" :disabled="!isUserLoggedIn"
            >ANIMAIS</b-nav-item
          >
          <b-nav-item :to="{ name: 'quizzes' }" :disabled="!isUserLoggedIn"
            >QUIZZES</b-nav-item
          >
          <b-nav-item to="#contacts">CONTACTOS</b-nav-item>
          <div v-if="isUserLoggedIn">
            <div v-if="getUserType === 'user'">
              <b-nav-item :to="{ name: 'profile' }">
                <img
                  class="avatar"
                  :src="
                    require(`@/assets/avatars/${
                      this.getUserLevelByPoints(
                        this.getProfile.gamification.points
                      ).avatar
                    }.png`)
                  "
                  :title="getProfileName"
                />
              </b-nav-item>
            </div>
            <div v-else>
              <b-nav-item :to="{ name: 'admin' }">ADMIN</b-nav-item>
              <!-- In the book, logout only exists on the profile page, which administrators do not have -->
              <b-nav-item @click="logout">SAIR</b-nav-item>
            </div>
          </div>
          <div v-else>
            <b-nav-item :to="{ name: 'login' }">LOGIN</b-nav-item>
          </div>
        </b-navbar-nav>
      </b-collapse>
    </b-navbar>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { AUTH_LOGOUT_SUCCESS } from "@/store/auth/auth.constants";

export default {
  computed: {
    ...mapGetters(["getUserLevelByPoints"]),
    ...mapGetters("auth", [
      "isUserLoggedIn",
      "getProfileName",
      "getUserType",
      "getProfile"
    ])
  },
  methods: {
    logout() {
      this.$confirm("Se sim, clique em OK", "Queres mesmo sair do Animalec?", "warning", {
        confirmButtonText: "OK",
        cancelButtonText: "Cancelar"
      }).then(
        () => {
          this.$store.commit(`auth/${AUTH_LOGOUT_SUCCESS}`);
          this.$router.push({ name: "home" }).catch(() => {});
        },
        () => this.$alert("Estás de volta!", "Informação", "info")
      );
    }
  }
};
</script>
