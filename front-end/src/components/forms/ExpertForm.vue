<template>
  <form @submit.prevent="submit">
    <div class="form-group">
      <input v-model="expert.name" type="text" class="form-control form-control-lg" placeholder="escreve o nome" aria-label="Nome" required />
    </div>
    <div class="form-group">
      <select v-model="expert.title" class="form-control form-control-lg" aria-label="Título académico" required>
        <option value>-- SELECIONA TÍTULO ACADÉMICO --</option>
        <option>Prof. Doutor(a)</option>
        <option>Doutor(a)</option>
        <option>Mestre</option>
        <option>Doutorando(a)</option>
      </select>
    </div>
    <div class="form-group">
      <input v-model="expert.institution" type="text" class="form-control form-control-lg" placeholder="escreve a instituição" aria-label="Instituição" required />
    </div>
    <div class="form-group">
      <select v-model="expert.group" class="form-control form-control-lg" aria-label="Grupo" required @change="dropOtherGroups">
        <option value>-- SELECIONA GRUPO --</option>
        <option value="anfibio">ANFÍBIO</option>
        <option value="ave">AVE</option>
        <option value="mamifero">MAMÍFERO</option>
        <option value="peixe">PEIXE</option>
        <option value="reptil">RÉPTIL</option>
      </select>
    </div>
    <div class="form-group">
      <input v-model="expert.specialty" type="text" class="form-control form-control-lg" placeholder="escreve a especialidade (ex.: Felídeos)" aria-label="Especialidade" required />
    </div>
    <div class="form-group">
      <textarea v-model="expert.description" class="form-control form-control-lg" rows="4" maxlength="600" placeholder="escreve uma biografia" aria-label="Biografia"></textarea>
    </div>
    <div class="form-group">
      <input v-model="expert.contacts.email" type="email" class="form-control form-control-lg" placeholder="escreve o e-mail" aria-label="E-mail" required />
    </div>
    <div class="form-group">
      <input v-model="expert.contacts.orcid" type="text" pattern="\d{4}-\d{4}-\d{4}-\d{3}[\dX]" class="form-control form-control-lg" placeholder="escreve o ORCID (0000-0000-0000-0000)" aria-label="ORCID" />
    </div>
    <div class="form-group">
      <input v-model="expert.contacts.website" type="url" class="form-control form-control-lg" placeholder="escreve a página pessoal (https://…)" aria-label="Página pessoal" />
    </div>
    <div class="form-group">
      <input v-model="expert.photo" type="url" class="form-control form-control-lg" placeholder="escreve o link para a fotografia" aria-label="Fotografia" />
    </div>
    <div class="form-group form-check">
      <input id="validates" v-model="expert.validates_questions" type="checkbox" class="form-check-input" />
      <label for="validates" class="form-check-label">Pode validar questões dos quizzes</label>
    </div>
    <AnimalList v-model="expert.animals" :options="groupAnimals" title="Animais de referência" help="Só aparecem animais do grupo escolhido." />
    <button type="submit" class="btn btn-outline-success btn-lg mr-2"><i :class="icon"></i> {{ label }}</button>
    <router-link :to="{ name: 'listExperts' }" tag="button" class="btn btn-outline-danger btn-lg"><i class="fas fa-window-close"></i> CANCELAR</router-link>
  </form>
</template>

<script>
import AnimalList from "@/components/forms/AnimalList.vue";

export default {
  name: "ExpertForm",
  components: { AnimalList },
  props: { expert: Object, animals: Array, label: String, icon: String },
  computed: {
    // Like the quiz level filters its questions in the book, the group filters which animals can be linked.
    groupAnimals() {
      return this.animals.filter(a => !this.expert.group || a.group === this.expert.group);
    }
  },
  methods: {
    dropOtherGroups() {
      this.expert.animals = this.expert.animals.filter(id => !id || this.groupAnimals.some(a => a._id === id));
    },
    submit() {
      this.$emit("submit", { ...this.expert, animals: this.expert.animals.filter(Boolean) });
    }
  }
};
</script>
