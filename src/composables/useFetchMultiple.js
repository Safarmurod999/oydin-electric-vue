import { ref, onMounted, watch } from "vue";
import axios from "axios";
import { BASE_URL } from "../const/data";

export function useFetchMultipleAPIs(urls) {
  const data = ref([]);
  const loading = ref(true);
  const error = ref(null);

  const fetchAPIs = async () => {
    loading.value = true;
    error.value = null;

    try {
      const responses = await Promise.all(
        urls.map((url) => axios.get(`${BASE_URL}${url}`))
      );
      data.value = responses.map((res) => res.data);
    } catch (err) {
      error.value = err;
    } finally {
      loading.value = false;
    }
  };

  onMounted(fetchAPIs);

  watch(
    () => urls,
    () => {
      fetchAPIs();
    },
    { deep: true }
  );  

  return { data, loading, error };
}