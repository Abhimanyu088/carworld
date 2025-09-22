// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  // Get buttons
  const storeBtn = document.querySelector('.store-btn');
  const retrieveBtn = document.querySelector('.retrieve-btn');
  const deleteBtn = document.querySelector('.delete-btn');
  const clearBtn = document.querySelector('.clear-btn');

  // Store Records
  storeBtn.addEventListener('click', () => {
    const brand = document.getElementById('carBrand').value.trim();
    const price = document.getElementById('price').value.trim();
    const key = document.getElementById('key').value.trim();

    if (!brand || !price || !key) {
      alert('Please fill in all fields before storing.');
      return;
    }

    const carObject = {
      brand: brand,
      price: price
    };

    localStorage.setItem(key, JSON.stringify(carObject));
    alert('Details Added Successfully');

    // Optional: Clear input fields
    document.getElementById('carBrand').value = '';
    document.getElementById('price').value = '';
    document.getElementById('key').value = '';
  });

  // Retrieve Records
  retrieveBtn.addEventListener('click', () => {
    const key = document.getElementById('retrieveKey').value.trim();

    if (!key) {
      alert('Please enter a key to retrieve data.');
      return;
    }

    const data = localStorage.getItem(key);

    if (data) {
      const car = JSON.parse(data);
      alert(`Car Brand: ${car.brand}\nPrice: ${car.price}`);
    } else {
      alert('No data found for the entered key.');
    }
  });



  // Delete Record
  deleteBtn.addEventListener('click', () => {
    const key = document.getElementById('deleteKey').value.trim();

    if (!key) {
      alert('Please enter a key to delete.');
      return;
    }

    if (localStorage.getItem(key)) {
      localStorage.removeItem(key);
      alert('Record deleted successfully.');
    } else {
      alert('No record found with the given key.');
    }
  });


  


  // Clear All Records
  clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to delete all records?')) {
      localStorage.clear();
      alert('All records have been cleared.');
    }
  });
});
