
const apiURL= "https://crudcrud.com/api/4d22a5c2c30a4760b2fc534dd5332b0a/students";
const studentForm = document.getElementById('student-form');
const studentList = document.getElementById('student-list');
const countSpan = document.getElementById('student-count');

//read
window.addEventListener("DOMContentLoaded",()=>{

     axios.get(apiURL)
      .then(res=>{

          res.data.forEach(student=>{
            displayOnScreen(student)

            updateCount(res.data.length);
          })
          .catch((err)=>
            console.log(err));

        });
});

//create with handle form submission
    studentForm.addEventListener('submit',(e)=>{
        e.preventDefault();

        const studentDetails={

            name:document.getElementById('name').value,
            mobile:document.getElementById('mobile').value,
            address:document.getElementById('address').value
        };

        axios.post(apiURL,studentDetails)
        .then(res=>{
            displayOnScreen(res.data);
            updateCount(1,true);
            studentForm.reset();
        })
        .catch((err)=>
            console.log(err));
        
    })

    //display an dynamic buttons
    function displayOnScreen(student){
    
        const li = document.createElement('li');

        li.id=student._id;

       
        li.innerHTML=`<span><strong>${student.name}</strong>
                       - ${student.mobile} - ${student.address}</span>
                       
                       <div>
                       <button class="edit-btn">Edit</button>
                       <button class="delete-btn">Delete</button>
                       </div>`;


                       //delete
                       li.querySelector('.delete-btn').onclick=()=>{
                         axios.delete(`${apiURL}/${student._id}`)
                          
                         .then(()=>{
                         li.remove();
                         updateCount(-1,true);
                         })
                         .catch(err=>
                            console.log(err));
                         
                       };
                  

                       //update logic(delete then repopulate)
                        li.querySelector('.edit-btn').onclick=()=>{
                            document.getElementById('name').value=student.name;
                            document.getElementById('mobile').value=student.mobile;
                            document.getElementById('address').value = student.address;


                            //remove from cloud so user can add and re-add
                             axios.delete(`${apiURL}/${student._id}`)
                             .then(()=>{
                                li.remove();
                                updateCount(-1,true);
                             })
                             .catch(err=>
                                console.log(err));
                             
                             };
                             studentList.appendChild(li);
                        }

                        function updateCount(value,isIncremental=false){
                            let current = parseInt(countSpan.innerText);
                            countSpan.innerText=isIncremental ? current+value:value;
                        }



