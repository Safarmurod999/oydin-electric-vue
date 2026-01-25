import axios from "axios";
import { defineStore } from "pinia";
import { BASE_URL } from "../const/data";

export const cartStore = defineStore("cart", {
  state: () => ({
    data: [],
    error: null,
    filter: "So'nggi tovarlar",
    count: 0,
    loading: false,
    name: "",
    phone_number: "",
    email: "",
    status: "",
    cart: JSON.parse(localStorage.getItem("cartItems")) || [],
    bookmarks: JSON.parse(localStorage.getItem("bookMarks")) || [],
    bookmarksLength: JSON.parse(localStorage.getItem("bookMarks"))?.length || 0,
    isModalOpen: false,
    isBookMarkOpen: false,
  }),
  actions: {
    clearCart() {
      this.cart = [];
      this.name = "";
      this.phone_number = "";
      this.bookmarksLength = "";
      localStorage.removeItem("cartItems");
    },
    addBookmark(payload) {
      const exists = this.bookmarks.some((b) => b.id === payload.id);

      if (exists) {
        this.bookmarks = this.bookmarks.filter((b) => b.id !== payload.id);
      } else {
        this.bookmarks = [...this.bookmarks, payload];
      }

      this.bookmarksLength = this.bookmarks.length;

      localStorage.setItem("bookMarks", JSON.stringify(this.bookmarks));
    },
    addItem(payload) {
      const exists = this.cart.some((item) => item.id === payload.id);

      if (!exists) {
        this.cart.push(payload);
      }

      localStorage.setItem("cartItems", JSON.stringify(this.cart));
    },
    removeBookmark(id) {
      const tempBookmarks = this.bookmarks.filter(
        (bookmark) => bookmark.id !== id
      );
      this.bookmarks = tempBookmarks;
      this.bookmarksLength = tempBookmarks.length;
      localStorage.setItem("bookMarks", JSON.stringify(tempBookmarks));
    },
    removeItem(id) {
      const tempCart = this.cart.filter((item) => item.id !== id);
      this.cart = tempCart;
      localStorage.setItem("cartItems", JSON.stringify(tempCart));
    },
    setCart() {
      this.isModalOpen = true;
      this.cart = JSON.parse(localStorage.getItem("bookMarks")) || [];
    },
    setBookmarks() {
      const data = JSON.parse(localStorage.getItem("bookMarks")) || [];
      this.bookmarks = data;
      this.bookmarksLength = data.length;
    },
    setName(payload) {
      this.name = payload;
    },
    setPhoneNumber(payload) {
      this.phone_number = payload;
    },
    setEmail(payload) {
      this.email = payload;
    },
    setStatus(payload) {
      this.status = payload;
    },
    getLength(payload) {
      this.bookmarksLength = payload.length;
    },
    setIsModalOpen(payload) {
      this.isModalOpen = payload;
    },
    setBookmarkOpen(payload) {
      this.isBookMarkOpen = payload;
    },
    setFilter(payload) {
      this.filter = payload;      
    },
    async fetchData(apiEndpoint) {
      this.loading = true
      this.error = null

      try {
        const response = await axios.get(`${BASE_URL}${apiEndpoint}`);
        
        this.data = response.data.results;
        this.count = response.data.count;        
        
      } catch (err) {
        this.error = err.response ? err.response.data : err
      } finally {
        this.loading = false
      }
    },
    async addData({ apiEndpoint, newData }) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post(
          `${BASE_URL}${apiEndpoint}`,
          newData
        );
        this.status = response.status;
      } catch (err) {
        this.error = err.response ? err.response.data : err;
      } finally {
        this.loading = false;
      }
    },
  },
});
