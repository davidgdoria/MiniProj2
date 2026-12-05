<template>
  <form @submit.prevent="submit">
    <div class="form-group">
      <input v-model="sponsor.name" type="text" class="form-control form-control-lg" placeholder="escreve o nome" maxlength="80" aria-label="Nome" required />
    </div>
    <div class="form-group">
      <select v-model="sponsor.type" class="form-control form-control-lg" aria-label="Tipo" required>
        <option value>-- SELECIONA TIPO --</option>
        <option value="empresa">EMPRESA</option>
        <option value="ONG">ONG</option>
        <option value="instituição">INSTITUIÇÃO</option>
        <option value="particular">PARTICULAR</option>
      </select>
    </div>
    <div class="form-group">
      <textarea v-model="sponsor.description" class="form-control form-control-lg" rows="3" maxlength="200" placeholder="escreve a mensagem pública (aparece na ficha do animal)" aria-label="Mensagem pública"></textarea>
    </div>
    <div class="form-group">
      <select v-model="sponsor.level" class="form-control form-control-lg" aria-label="Nível" required>
        <option value>-- SELECIONA NÍVEL DE PATROCÍNIO --</option>
        <option value="bronze">BRONZE</option>
        <option value="prata">PRATA</option>
        <option value="ouro">OURO</option>
      </select>
    </div>
    <div class="form-group">
      <input v-model.number="sponsor.annual_value" type="number" min="0" step="50" class="form-control form-control-lg" placeholder="escreve o valor anual (€)" aria-label="Valor anual" required />
    </div>
    <div class="form-row">
      <div class="form-group col-md-6">
        <label for="start">Início do patrocínio</label>
        <input id="start" v-model="sponsor.start_date" type="date" class="form-control form-control-lg" required />
      </div>
      <div class="form-group col-md-6">
        <label for="end">Fim do patrocínio (opcional)</label>
        <input id="end" v-model="sponsor.end_date" type="date" :min="sponsor.start_date" class="form-control form-control-lg" />
      </div>
    </div>
    <div class="form-group">
      <input v-model="sponsor.contacts.email" type="email" class="form-control form-control-lg" placeholder="escreve o e-mail" aria-label="E-mail" required />
    </div>
    <div class="form-group">
      <input v-model="sponsor.contacts.phone" type="tel" pattern="[0-9]{9}" class="form-control form-control-lg" placeholder="escreve o telefone (9 dígitos)" aria-label="Telefone" />
    </div>
    <div class="form-group">
      <input v-model="sponsor.contacts.website" type="url" class="form-control form-control-lg" placeholder="escreve o website (https://…)" aria-label="Website" />
    </div>
    <div class="form-group">
      <input v-model="sponsor.logo" type="url" class="form-control form-control-lg" placeholder="escreve o link para o logótipo" aria-label="Logótipo" />
    </div>
    <div class="form-group form-check">
      <input id="active" v-model="sponsor.active" type="checkbox" class="form-check-input" />
      <label for="active" class="form-check-label">Patrocínio ativo (visível no site)</label>
    </div>
    <AnimalList v-model="sponsor.animals" :options="animals" title="Animais patrocinados" />
    <button type="submit" class="btn btn-outline-success btn-lg mr-2"><i :class="icon"></i> {{ label }}</button>
    <router-link :to="{ name: 'listSponsors' }" tag="button" class="btn btn-outline-danger btn-lg"><i class="fas fa-window-close"></i> CANCELAR</router-link>
  </form>
</template>

<script>
import AnimalList from "@/components/forms/AnimalList.vue";

export default {
  name: "SponsorForm",
  components: { AnimalList },
  props: { sponsor: Object, animals: Array, label: String, icon: String },
  methods: {
    submit() {
      const animals = this.sponsor.animals.filter(Boolean);
      if (!animals.length) return this.$alert("Adiciona pelo menos um animal patrocinado.", "Erro", "error");
      if (this.sponsor.end_date && this.sponsor.end_date < this.sponsor.start_date)
        return this.$alert("A data de fim tem de ser posterior à data de início.", "Erro", "error");
      this.$emit("submit", { ...this.sponsor, animals, end_date: this.sponsor.end_date || null });
    }
  }
};
</script>
