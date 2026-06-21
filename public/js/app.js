document.addEventListener("DOMContentLoaded", () => {
  const potionsContainer = document.getElementById("potions-container");
  const checkoutModal = document.getElementById("checkout-modal");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalMessage = document.getElementById("modal-message");
  const modalIcon = document.getElementById("modal-icon");

  // Fetch potions from Web Service
  async function loadPotions() {
    try {
      const response = await fetch("/api/potions");
      if (!response.ok) {
        throw new Error("Erro ao buscar poções do servidor.");
      }
      const potions = await response.json();
      renderPotions(potions);
    } catch (error) {
      console.error(error);
      potionsContainer.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; color: #ff6b6b; padding: 2rem;">
          <span style="font-size: 2.5rem; display: block; margin-bottom: 1rem;">⚠️</span>
          Não foi possível canalizar a energia das poções. Tente novamente mais tarde.
        </div>
      `;
    }
  }

  // Render potions cards to the DOM
  function renderPotions(potions) {
    if (potions.length === 0) {
      potionsContainer.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem 0;">
          <span style="font-size: 2.5rem; display: block; margin-bottom: 1rem;">🧪</span>
          Nenhuma poção disponível no momento. Volte após a próxima lua cheia!
        </div>
      `;
      return;
    }

    potionsContainer.innerHTML = potions
      .map(
        (potion) => `
        <div class="potion-card">
          <span class="potion-price-tag">${potion.preco} moedas</span>
          <div class="potion-image-wrapper">
            <img src="${potion.imagem}" alt="${potion.nome}" onerror="this.onerror=null; this.src='/images/placeholder-potion.png';">
          </div>
          <div class="potion-info">
            <h3 class="potion-title">${potion.nome}</h3>
            <p class="potion-desc">${potion.descricao}</p>
            <button class="btn-buy" data-name="${potion.nome}" data-price="${potion.preco}">
              <span>Comprar</span> ✦
            </button>
          </div>
        </div>
      `
      )
      .join("");

    // Add event listeners to Buy buttons
    document.querySelectorAll(".btn-buy").forEach((button) => {
      button.addEventListener("click", (e) => {
        const potionName = button.getAttribute("data-name");
        const potionPrice = button.getAttribute("data-price");
        showCheckoutModal(potionName, potionPrice);
      });
    });
  }

  // Show magical checkout modal
  function showCheckoutModal(name, price) {
    modalTitle.textContent = "Solicitação de Compra!";
    modalIcon.textContent = "🦉";
    modalMessage.innerHTML = `
      Você solicitou a compra de <strong>${name}</strong> por <strong>${price} moedas</strong>.<br><br>
      Uma de nossas corujas mensageiras mais velozes foi enviada para preparar o despacho. 
      Ela chegará em breve na sua residência bruxa para concluir a troca mágica!
    `;
    checkoutModal.classList.add("active");
  }

  // Close modal logic
  btnCloseModal.addEventListener("click", () => {
    checkoutModal.classList.remove("active");
  });

  checkoutModal.addEventListener("click", (e) => {
    if (e.target === checkoutModal) {
      checkoutModal.classList.remove("active");
    }
  });

  // Initial load
  loadPotions();
});
