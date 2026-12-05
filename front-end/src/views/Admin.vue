<template>
  <section class="page-section">
    <b-container fluid>
      <HeaderPage title="Gestão do Animalec"/>

      <b-row>
        <b-col lg="2" class="d-none d-lg-block"></b-col>
        <b-col lg="8">
          <b-row>
            <b-col cols="6" md="4" class="mb-4">
              <AdminOptionBox routeName="listUsers" iconName="users" title="Utilizadores"/>
            </b-col>
            <b-col cols="6" md="4" class="mb-4">
              <AdminOptionBox routeName="listAnimals" iconName="dog" title="Animais"/>
            </b-col>
            <b-col cols="6" md="4" class="mb-4">
              <AdminOptionBox routeName="listQuizzes" iconName="file-alt" title="Quizzes"/>
            </b-col>
            <b-col cols="6" md="4" class="mb-4">
              <AdminOptionBox routeName="listQuestions" iconName="question-circle" title="Questões"/>
            </b-col>
            <b-col cols="6" md="4" class="mb-4">
              <AdminOptionBox routeName="listSponsors" iconName="handshake" title="Patrocinadores"/>
            </b-col>
            <b-col cols="6" md="4" class="mb-4">
              <AdminOptionBox routeName="listExperts" iconName="user-graduate" title="Especialistas"/>
            </b-col>
          </b-row>
        </b-col>
        <b-col lg="2" class="d-none d-lg-block"></b-col>
      </b-row>
    </b-container>
  </section>
</template>
<script>
import HeaderPage from "@/components/HeaderPage.vue";
import AdminOptionBox from "@/components/AdminOptionBox.vue";

export default {
  components: {
    HeaderPage,
    AdminOptionBox
  }
};
</script>