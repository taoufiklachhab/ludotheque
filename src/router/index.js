import { createRouter, createWebHistory } from "vue-router";
import CatalogueView from "../views/CatalogueView.vue";
import ConnexionView from "../views/ConnexionView.vue";
import InscriptionView from "../views/InscriptionView.vue";
import JeuDetailView from '../views/JeuDetailView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "catalogue",
      component: CatalogueView,
    },
    {
      path: "/connexion",
      name: "connexion",
      component: ConnexionView,
    },
    {
      path: "/inscription",
      name: "inscription",
      component: InscriptionView,
    },
    { path: "/jeux/:id",
      name: "jeu-detail", 
      component: JeuDetailView, 
    },
  ],
});

export default router;
