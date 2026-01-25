import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home/Home.vue";
import ProductInner from "../pages/ProductInner/ProductInner.vue";

export const routesArr = [
  {
    id: 0,
    path: "/",
    component: Home,
    name: "Home",
  },
  {
    id: 1,
    path: "/catalog/:id",
    component: ProductInner,
    name: "Catalog",
  },
//   {
//     id: 2,
//     path: "/news",
//     component: News,
//     name: "news",
//   },
//   {
//     id: 3,
//     path: "/news/:id",
//     component: NewSingle,
//     name: "news",
//   },
];

const router = createRouter({
  history: createWebHistory(),
  routes: routesArr,
});

export default router;