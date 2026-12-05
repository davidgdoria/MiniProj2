<template>
  <div class="app">
    <NavBar></NavBar>
    <main class="app-content">
      <router-view />
    </main>
    <SiteFooter />
  </div>
</template>
<script>
import NavBar from "@/components/NavBar.vue";
import SiteFooter from "@/components/SiteFooter.vue";

export default {
  name: "app",
  components: {
    NavBar,
    SiteFooter
  }
};
</script>

<style>
/* Layout: full-width sections, footer at the bottom of short pages */
.app { display: flex; flex-direction: column; min-height: 100vh; }
.app-content { flex: 1; }
body { font-family: "Lato", -apple-system, "Segoe UI", sans-serif; }
.main-nav { background: #2c3e50 !important; font-family: "Montserrat", sans-serif; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15); }
.main-nav .nav-link { font-weight: 700; letter-spacing: 1px; color: #fff !important; }
.main-nav .nav-link:hover, .main-nav .nav-link.router-link-exact-active { color: #1abc9c !important; }
.main-nav .nav-link.disabled { color: rgba(255, 255, 255, 0.4) !important; }
.masthead { padding-top: 5rem; padding-bottom: 5rem; }
.rule p { font-size: 1.05rem; }
.page-section { padding: 4rem 0; }
/* Catalogue cards: same image height so the cards line up */
article.card .card-img-top { height: 200px; object-fit: cover; }
/* One field size for every form (the book mixes small and large inputs) */
.page-section form .form-control, .page-section form select.form-control { font-size: 1rem; padding: 0.55rem 0.9rem; height: auto; }
.page-section form .btn { margin-bottom: 0.4rem; }
/* Profile statistics stay on one line each and wrap as a group */
.profile-stats { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.25rem 0.75rem; }
.profile-stats small { white-space: nowrap; }
/* Below desktop width, admin tables scroll inside their own box instead of widening the page */
@media (max-width: 991.98px) {
  .page-section .admin-table { display: block; overflow-x: auto; white-space: nowrap; }
}
/* Small screens: tables scroll inside their own box, headings and logo shrink */
@media (max-width: 767.98px) {
  .page-section .table:not(.admin-table) { font-size: 0.85rem; }
  .page-section .table:not(.admin-table) th, .page-section .table:not(.admin-table) td { padding: 0.5rem 0.4rem; }
  /* Quiz: the vertical question tabs go on top of the question */
  .tabs.row > .col-auto { flex: 0 0 100%; max-width: 100%; }
  .tabs.row > .col-auto .nav { flex-direction: row !important; flex-wrap: wrap; }
  .page-section-heading { font-size: 1.4rem !important; }
  .main-nav .navbar-brand { margin-left: 0 !important; }
  .main-nav .navbar-brand img { width: 180px !important; height: 36px !important; }
  .page-section { padding: 2.5rem 0; }
  .card .fa-5x { font-size: 3em; }
  .card .card-header { font-size: 0.8rem; padding: 0.6rem 0.4rem; }
}

/* Styles for the elements added in task 3.2 (the book's theme lives in public/css/animalec.css). */
.badge-level-ouro, .badge-level-prata, .badge-level-bronze { color: #fff; font-size: 0.8rem; padding: 0.35em 0.6em; text-transform: uppercase; }
.badge-level-ouro { background: #c9a227; }
.badge-level-prata { background: #8a939b; }
.badge-level-bronze { background: #b0703c; }
.admin-table td { vertical-align: middle; }
.admin-table .actions { white-space: nowrap; }
.admin-table .actions .btn { margin: 0.15rem 0.25rem 0.15rem 0; }
.admin-table th { white-space: nowrap; }
</style>
