const cardClicked = (card) => {
  card.style.transform = "translateY(-5px)";
  card.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";

  setTimeout(() => {
    window.location.href = "../index.html";
  }, 1000);
};