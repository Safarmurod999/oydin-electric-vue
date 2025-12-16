const filterHandler = (arr, filter) => {
  switch (filter) {
    case "ascending":
      return arr.sort((a, b) => {
        return a.name_uz
          .toLowerCase()
          .localeCompare(b.name_uz.toLowerCase(), "en", {
            sensitivity: "base",
          });
      });
    case "descending":
      return arr.sort((a, b) => {
        return b.name_uz
          .toLowerCase()
          .localeCompare(a.name_uz.toLowerCase(), "en", {
            sensitivity: "base",
          });
      });
    case "latest":
      return arr.sort((a, b) => {
        return new Date(b.created_at) - new Date(a.created_at);
      });
    default:
      return arr;
  }
};

export { filterHandler };
