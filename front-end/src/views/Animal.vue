<template>
  <section class="page-section" v-if="animal">
    <b-container>
      <HeaderPage :title="animal.name" />
      <b-row>
        <b-col>
          <b-card class="overflow-hidden" style="max-width: 1540px; ">
            <b-row>
              <b-col md="6" align="center">
                <b-card-img v-if="photoUrl" :src="photoUrl" class="rounded-0 mb-2"></b-card-img>
                <br />
                <b-button variant="danger" class="mr-2" @click="setComment()">
                  <i class="fas fa-arrow-alt-circle-left"></i>
                </b-button>&nbsp;1 de 3&nbsp;
                <b-button variant="danger" class="mr-2" @click="setComment()">
                  <i class="fas fa-arrow-alt-circle-right"></i>
                </b-button>
              </b-col>
              <b-col md="6">
                <b-card-body :title="animal.name + ' (' + animal.group + ')'">
                  <b-card-text align="left">
                    <!-- Level -->
                    <i class="fas fa-medal fa-lg ml-2"></i>
                    {{animal.level}}
                    <!-- Evaluation -->
                    <i class="fas fa-star fa-lg ml-2"></i>
                    {{animal.evaluation.length}}
                    <!-- Comments -->
                    <i class="fas fa-comment fa-lg ml-2" @click="showComments()"></i>
                    {{animal.comments.length}}
                    <!-- Ranking -->
                    <i class="fas fa-clipboard-list fa-lg ml-2"></i>
                    3
                  </b-card-text>
                  <b-card-text>
                    <b>Descrição:</b>
                    {{animal.description}}
                  </b-card-text>
                  <!-- New in task 3.2: who sponsors the animal and which experts follow it -->
                  <b-card-text>
                    <b><i class="fas fa-handshake"></i> Patrocinado por:</b>
                    <b-alert show variant="success" v-for="sponsor in sponsors" :key="sponsor._id" class="mt-2 mb-1">
                      <b>{{sponsor.name}}</b> <span :class="'badge badge-level-' + sponsor.level">{{sponsor.level}}</span>
                      <br v-if="sponsor.description" /><i v-if="sponsor.description">“{{sponsor.description}}”</i>
                    </b-alert>
                    <span v-if="!sponsors.length"> ainda sem patrocinador. <a href="/#contacts">Quer patrociná-lo?</a></span>
                  </b-card-text>
                  <b-card-text>
                    <b><i class="fas fa-user-graduate"></i> Especialistas:</b>
                    <b-alert show variant="info" v-for="expert in experts" :key="expert._id" class="mt-2 mb-1">
                      <b>{{expert.title}} {{expert.name}}</b><br />{{expert.specialty}} · {{expert.institution}}
                    </b-alert>
                    <span v-if="!experts.length"> sem especialistas associados.</span>
                  </b-card-text>
                  <b-card-text>
                    <b>Comentários:</b>
                    <b-alert
                      show
                      variant="secondary"
                      v-for="comment in this.animal.comments"
                      :key="comment._id"
                    >
                      <b>{{comment.user.name}}</b>
                      ({{setCurrentDateTime(comment.date)}})
                      <br />
                      {{comment.body}}
                    </b-alert>
                  </b-card-text>
                  <b-card-text>
                    <b>Comentário:</b>
                    <div class="form-group">
                      <textarea
                        id="txtDescription"
                        class="form-control"
                        placeholder="escreve descrição"
                        cols="30"
                        rows="3"
                        v-model="comment"
                        required
                      ></textarea>
                      <br />
                      <b-button variant="danger" class="mr-2" @click="setComment()">
                        <i class="fas fa-comments"></i> COMENTAR
                      </b-button>
                      <b-button
                        variant="outline-success"
                        class="mr-2"
                        :disabled="!videoUrl"
                        @click="showVideo(videoUrl)"
                      >
                        <i class="fas fa-video"></i> VER VÍDEO
                      </b-button>

                      <router-link
                        :to="{name: 'animals'}"
                        tag="b-button"
                        variant="outline-danger"
                        align="center"
                        class="mr-2"
                      >
                        <i class="fas fa-arrow-alt-circle-left"></i> VOLTAR
                      </router-link>
                    </div>
                  </b-card-text>
                </b-card-body>
              </b-col>
            </b-row>
          </b-card>
        </b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import HeaderPage from "@/components/HeaderPage.vue";
import { EDIT_ANIMAL, FETCH_ANIMALS } from "@/store/animals/animal.constants";
import sponsorService from "@/api/sponsor.service";
import expertService from "@/api/expert.service";
import { mapGetters } from "vuex";
export default {
  name: "Animal",
  components: {
    HeaderPage
  },
  data: function() {
    return {
      animal: "",
      comment: "",
      sponsors: [],
      experts: []
    };
  },
  computed: {
    // Links are found by type instead of by position, so animals without video or sound still work.
    photoUrl() { const link = this.animal.links.find(l => l.types === "photo"); return link && link.url; },
    videoUrl() { const link = this.animal.links.find(l => l.types === "video" && l.url); return link && link.url; },
    ...mapGetters("animal", ["getAnimalsById", "getMessage"]),
    ...mapGetters("auth", ["getProfile"]),
    ...mapGetters("user", ["getUsersById","getNameById"]),
    ...mapGetters(["getUserLevelByPoints"])
  },
  methods: {
    showVideo(videoUrl) {
      this.$fire({
        title: "<strong>Vídeo</strong>",
        icon: "info",
        html: `
          <iframe width='460' height='315' 
            src='${videoUrl}' frameborder='0' 
            allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture'
            allowfullscreen></iframe> 
          `,
        focusConfirm: false,
        confirmButtonText: '<i class="fa fa-thumbs-up"></i> OK'
      });
    },
    showComments() {
      this.$fire({
        title: "<strong>Comentários</strong>",
        icon: "info",
        html: this.generateComments(),
        focusConfirm: false,
        confirmButtonText: '<i class="fa fa-thumbs-up"></i> OK'
      });
    },
    generateComments() {
      let comments = "";
      for (let comment of this.animal.comments) {
        comments += `
        <b-alert show variant="secondary">
          
          
          <b>${comment.user.name}</b> (${comment.date})<br>
          ${comment.body}  
        </b-alert>
        <br><br>
          `;
      }
      return comments;
    },
    setComment() {
      this.animal.comments.push({
        body: this.comment,
        user: this.getProfile._id,
        date: this.getCurrentDateTime()
      });
      this.$store.dispatch(`animal/${EDIT_ANIMAL}`, this.animal).then(
        () => {
          this.$alert(`Obrigado pelo comentário!`, "Comentários", "success");
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    },
    getCurrentDateTime() {
      const today = new Date();
      const date =
        today.getFullYear() +
        "-" +
        (today.getMonth() + 1) +
        "-" +
        today.getDate();
      const time = today.getHours() + ":" + today.getMinutes();
      return `${date} ${time}`;
    },
    setCurrentDateTime(commentDate) {
      const date = new Date(commentDate);
      const formatDate =
        date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
      const formatTime = date.getHours() + ":" + date.getMinutes();
      return `${formatDate} ${formatTime}`;
    }
  },
  async created() {
    const id = this.$route.params.animalId;
    if (!this.getAnimalsById(id)) await this.$store.dispatch(`animal/${FETCH_ANIMALS}`).catch(() => {});
    this.animal = this.getAnimalsById(id);
    const token = this.$store.state.auth.token;
    const [sponsors, experts] = await Promise.all([
      sponsorService.getSponsors(token, `?active=true&animal=${id}`),
      expertService.getExperts(token, `?animal=${id}`)
    ]);
    this.sponsors = sponsors.body;
    this.experts = experts.body;
  }
};
</script>
