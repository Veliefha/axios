const tbody = document.querySelector("#supBody");

axios.get("https://northwind.vercel.app/api/suppliers")
  .then(response => {
    const suppliers = response.data;

    suppliers.forEach(supplier => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${supplier.id}</td>
        <td>${supplier.companyName}</td>
        <td>${supplier.contactTitle}</td>
        <td>${supplier.address.country}</td>
        <td>${supplier.phone }</td>
        <td>${supplier.address.postalCode}</td>
        <td><a href="details.html?id=${supplier.id}">Link to Supplier</a></td>
        <td><button class="delete-btn" data-id="${supplier.id}">Delete</button></td>
      `;
      tbody.appendChild(tr);
    });

    document.querySelectorAll(".delete-btn").forEach(button => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data-id");
        deleteSupplier(id, button);
      });
    });

  })
  .catch(error => {
    console.error("api error:", error);
  });

function deleteSupplier(id, button) {


  axios.delete(`https://northwind.vercel.app/api/suppliers/${id}`)
    .then(() => {
      const row = button.closest("tr");
      row.remove();
      alert("Supplier silindi!");
    })
    .catch(err => {
      alert("Silinmə zamanı xəta baş verdi");
      console.error(err);
    });
}
