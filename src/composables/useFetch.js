import { ref, watchEffect } from "vue";

export function useFetch(url) {
  const data = ref(null);
  const loading = ref(false);
  const error = ref(null);

  const fetchData = async () => {
    loading.value = true;
    data.value = null;
    error.value = null;

    try {
      const res = await fetch(url);
      const json = await res.json();
      data.value = json;
    } catch (error) {
      error.value = error;
    } finally {
      loading.value = false;
    }
  };

  watchEffect(() => {
    fetchData();
  });

  return { data, loading, error };
}
