
document.getElementById("myForm").addEventListener("submit", function(event) {
  event.preventDefault(); 
  

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  
  document.getElementById("submittedData").innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
  `;
  
  
  document.getElementById("myForm").reset();
});