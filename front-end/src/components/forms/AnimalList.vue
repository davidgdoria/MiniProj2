<template>
  <div class="form-group">
    <h4>{{ title }}</h4>
    <p v-if="help" class="text-muted small">{{ help }}</p>
    <div class="row mb-2" v-for="(id, index) in value" :key="index">
      <div class="col-md-9">
        <select class="form-control form-control-lg" :value="id" @change="set(index, $event.target.value)" required :aria-label="title + ' ' + (index + 1)">
          <option value>-- SELECIONA ANIMAL --</option>
          <option v-for="animal in options" :key="animal._id" :value="animal._id">{{ animal.name }}</option>
        </select>
      </div>
      <div class="col-md-3">
        <button type="button" class="btn btn-outline-danger mt-1" @click="removeAt(index)"><i class="fas fa-trash"></i> REMOVER</button>
      </div>
    </div>
    <button type="button" class="btn btn-outline-info" @click="$emit('input', [...value, ''])"><i class="fas fa-plus-square"></i> ADICIONAR ANIMAIS</button>
  </div>
</template>

<script>
// Same pattern as "ADICIONAR QUESTÕES" in AddQuiz: one select per row, each with REMOVER.
export default {
  name: "AnimalList",
  props: { value: Array, options: Array, title: String, help: String },
  methods: {
    set(index, id) {
      const list = [...this.value];
      list[index] = id;
      this.$emit("input", list);
    },
    removeAt(index) {
      this.$emit("input", this.value.filter((_, i) => i !== index));
    }
  }
};
</script>
