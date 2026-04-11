
const apiURL = "https://crudcrud.com/api/32b9b8c0918340118c5a7a1f825d522b/students";
const studentForm = document.getElementById('student-form');
const studentList = document.getElementById('student-list');
const countSpan = document.getElementById('student-count');

let editingId = null; // track if we are editing


// READ: load students on page load
window.addEventListener("DOMContentLoaded", () => {
  axios.get(apiURL)
    .then(res => {
      res.data.forEach(student => displayOnScreen(student));
      updateCount(res.data.length);
    })
    .catch(err => console.log(err));
});

// CREATE or UPDATE: handle form submission
studentForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const studentDetails = {
    name: document.getElementById('name').value,
    mobile: document.getElementById('mobile').value,
    address: document.getElementById('address').value
  };

  if (editingId) {
    // UPDATE existing student
    axios.put(`${apiURL}/${editingId}`, {

         name: studentDetails.name,
         mobile: studentDetails.mobile,
        address: studentDetails.address
    })
      .then((res) => {
           console.log("PUT response:", res.data);
        const li = document.getElementById(editingId);
        li.querySelector('span').textContent =
          `${studentDetails.name} - ${studentDetails.mobile} - ${studentDetails.address}`;
        studentForm.reset();
        editingId = null; // back to create mode
      })
      .catch(err => console.log(err));

  }
   else {
    // CREATE new student
    axios.post(apiURL, studentDetails)
      .then(res => {
        displayOnScreen(res.data);
        updateCount(1, true);
        studentForm.reset();
      })
      .catch(err => console.log(err));
  }
});

// DISPLAY student with edit/delete buttons
function displayOnScreen(student) {
  const li = document.createElement('li');
  li.id = student._id;

  li.innerHTML = `
    <span><strong>${student.name}</strong> - ${student.mobile} - ${student.address}</span>
    <div>
      <button class="edit-btn">Edit</button>
      <button class="delete-btn">Delete</button>
    </div>
  `;

  // DELETE
  li.querySelector('.delete-btn').onclick = () => {
    axios.delete(`${apiURL}/${student._id}`)
      .then(() => {
        li.remove();
        updateCount(-1, true);
      })
      .catch(err => console.log(err));
  };

  // EDIT
  li.querySelector('.edit-btn').onclick = () => {
    document.getElementById('name').value = student.name;
    document.getElementById('mobile').value = student.mobile;
    document.getElementById('address').value = student.address;
    editingId = student._id; // switch to edit mode
  };

  studentList.appendChild(li);
}

// UPDATE count display
function updateCount(value, isIncremental = false) {
  let current = parseInt(countSpan.innerText) || 0;
  countSpan.innerText = isIncremental ? current + value : value;
}
     


