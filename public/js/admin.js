document.addEventListener("DOMContentLoaded", () => {
  const potionForm = document.getElementById("potion-form");
  const imageSelect = document.getElementById("imagem-select");
  const customImageGroup = document.getElementById("custom-image-group");
  const customImageUrlInput = document.getElementById("imagem-url");
  const adminPotionsList = document.getElementById("admin-potions-list");

  const adminModal = document.getElementById("admin-modal");
  const btnCloseAdminModal = document.getElementById("btn-close-admin-modal");
  const adminModalTitle = document.getElementById("admin-modal-title");
  const adminModalMessage = document.getElementById("admin-modal-message");
  const adminModalIcon = document.getElementById("admin-modal-icon");

  // Show/Hide custom image URL field
  imageSelect.addEventListener("change", () => {
    if (imageSelect.value === "custom") {
      customImageGroup.style.display = "block";
      customImageUrlInput.setAttribute("required", "true");
    } else {
      customImageGroup.style.display = "none";
      customImageUrlInput.removeAttribute("required");
    }
  });

  // Fetch and list potions
  async function loadAdminPotions() {
    try {
      const response = await fetch("/api/potions");
      if (!response.ok) {
        throw new Error("Erro ao buscar poções.");
      }
      const potions = await response.json();
      renderAdminTable(potions);
    } catch (error) {
      console.error(error);
      adminPotionsList.innerHTML = `
        <tr>
          <td colspan="4" style="text-align: center; color: #ff6b6b; padding: 2rem;">
            Erro ao carregar o estoque. Recarregue a página.
          </td>
        </tr>
      `;
    }
  }

  // Render potions table
  function renderAdminTable(potions) {
    if (potions.length === 0) {
      adminPotionsList.innerHTML = `
        <tr>
          <td colspan="4" style="text-align: center; color: var(--text-muted); padding: 2rem;">
            Nenhuma poção cadastrada no estoque.
          </td>
        </tr>
      `;
      return;
    }

    adminPotionsList.innerHTML = potions
      .map(
        (potion) => `
        <tr>
          <td>
            <img src="${potion.imagem}" alt="${potion.nome}" class="table-img" onerror="this.onerror=null; this.src='/images/placeholder-potion.png';">
          </td>
          <td>
            <strong style="color: var(--gold-primary);">${potion.nome}</strong>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px; max-width: 400px; white-space: normal;">
              ${potion.descricao}
            </p>
          </td>
          <td>
            <span style="font-weight: bold; color: #fff;">${potion.preco}</span>
            <span style="font-size: 0.8rem; color: var(--gold-primary);"> m</span>
          </td>
          <td>
            <button class="btn-delete" data-id="${potion.id}" data-name="${potion.nome}">Remover</button>
          </td>
        </tr>
      `
      )
      .join("");

    // Add delete events
    document.querySelectorAll(".btn-delete").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data-id");
        const name = button.getAttribute("data-name");
        deletePotion(id, name);
      });
    });
  }

  // Create new potion
  potionForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const descricao = document.getElementById("descricao").value;
    const preco = document.getElementById("preco").value;

    let imagem = imageSelect.value;
    if (imagem === "custom") {
      imagem = customImageUrlInput.value;
    }

    try {
      const response = await fetch("/api/potions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nome, descricao, preco, imagem }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Erro ao criar poção.");
      }

      // Reset Form
      potionForm.reset();
      customImageGroup.style.display = "none";
      customImageUrlInput.removeAttribute("required");

      showModal("Fórmula Consagrada!", `A poção <strong>${nome}</strong> foi adicionada com sucesso ao catálogo.`, "✨");
      loadAdminPotions();
    } catch (error) {
      alert("Erro ao salvar poção: " + error.message);
    }
  });

  // Delete Potion
  async function deletePotion(id, name) {
    if (!confirm(`Deseja realmente remover a poção "${name}" do estoque?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/potions/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Erro ao deletar poção.");
      }

      showModal("Fórmula Banida!", `A poção <strong>${name}</strong> foi removida das prateleiras da loja.`, "💥");
      loadAdminPotions();
    } catch (error) {
      alert("Erro ao remover poção: " + error.message);
    }
  }

  // Helper to show modal notification
  function showModal(title, message, icon) {
    adminModalTitle.textContent = title;
    adminModalIcon.textContent = icon;
    adminModalMessage.innerHTML = message;
    adminModal.classList.add("active");
  }

  // Modal events
  btnCloseAdminModal.addEventListener("click", () => {
    adminModal.classList.remove("active");
  });

  adminModal.addEventListener("click", (e) => {
    if (e.target === adminModal) {
      adminModal.classList.remove("active");
    }
  });

  // Initial load
  loadAdminPotions();
});
