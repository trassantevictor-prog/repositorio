import { useEffect } from "react";

function useSEO({ title, description }) {
  useEffect(() => {
    // Atualiza o título da aba do navegador.
    if (title) {
      document.title = title;
    }

    // Atualiza ou cria a descrição da página.
    if (description) {
      let metaDescription = document.querySelector(
        'meta[name="description"]'
      );

      if (!metaDescription) {
        metaDescription = document.createElement("meta");
        metaDescription.setAttribute("name", "description");
        document.head.appendChild(metaDescription);
      }

      metaDescription.setAttribute("content", description);
    }
  }, [title, description]);
}

export default useSEO;