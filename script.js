function AddWEfield() {

    //adding new element on clicking add button 
    let newNode = document.createElement("textarea");
    newNode.classList.add("form-control");
    newNode.classList.add("WeField");
    newNode.classList.add("mt-2");
    newNode.setAttribute("rows", 3);
    newNode.setAttribute('placeholder', 'Enter here');

    let We = document.getElementById("we");
    let WeaddBtn = document.getElementById("weaddBtn");

    We.insertBefore(newNode, WeaddBtn);
}

function AddaqField() {
    let newNode = document.createElement("textarea");

    newNode.classList.add("form-control");
    newNode.classList.add("aqField");
    newNode.classList.add("mt-2");
    newNode.setAttribute("rows", 2);
    newNode.setAttribute('placeholder', 'Enter here');

    let aq = document.getElementById("aq");
    let aqButton = document.getElementById("aqButton");

    aq.insertBefore(newNode, aqButton);

}


function AdddesField() {
    let newNode = document.createElement("textarea");

    newNode.classList.add("form-control");
    newNode.classList.add("descriptionField");
    newNode.classList.add("mt-2");
    newNode.setAttribute("rows", 2);
    newNode.setAttribute('placeholder', 'Enter here');

    let des = document.getElementById("des");
    let desButton = document.getElementById("desButton");

    des.insertBefore(newNode, desButton);

}

function selectGender(gender) {
    let input = document.getElementById("genderInput");
    input.value = gender;
}

//Generate CV 

function generateCV() {
    let nameField = document.getElementById("nameField").value;
    let nameT1 = document.getElementById("nameT1");
    let nameT2 = document.getElementById("nameT2");
    nameT1.innerHTML = nameField;
    nameT2.innerHTML = nameField;

    //email
    document.getElementById("emailT").innerHTML = document.getElementById("emailField").value;
    //contact
    document.getElementById("contactT").innerHTML = document.getElementById("contactField").value;

    //address
    document.getElementById("addressT").innerHTML = document.getElementById("addressField").value;

    const gender = document.getElementById("genderInput").value
    document.getElementById("genderT").innerHTML = `<p><strong>Gender:</strong> ${gender}</p>`;

    document.getElementById("gitT").innerHTML = document.getElementById("gitField").value;
    document.getElementById("linkT").innerHTML = document.getElementById("LinkedInField").value;
    // document.getElementById("otherT").innerHTML = document.getElementById("otherField").value;


    //professnl dtls

    document.getElementById("objT").innerHTML = document.getElementById("objectiveField").value;

    //wrk exprnce :nodelist addition : for...of
    let wrkEx = document.getElementsByClassName("WeField");

    let str = '';
    for (let e of wrkEx) {
        str = str + `<li> ${e.value} </li>`;
    }

    document.getElementById("weT").innerHTML = str;

    //acdmc qlfctn

    let aq = document.getElementsByClassName("aqField");

    let val = '';
    for (let e of aq) {
        val += `<li> ${e.value} </li>`;

    }
    document.getElementById("aqT").innerHTML = val;

    //des field
    let des = document.getElementsByClassName("descriptionField");

    let vals = '';
    for (let e of des) {
        vals += `<li> ${e.value} </li>`;
    }

    document.getElementById("descriptionT").innerHTML = vals;


    //projectLink

    document.getElementById("projectT").innerHTML = document.getElementById("ProjectLink").value;
    //description 

    //photo updtae 
    let file = document.getElementById("photoField").files[0];
    //using reader to read file

    let reader = new FileReader();
    reader.readAsDataURL(file);

    //setting img to temlpate

    reader.onloadend = function () {
        document.getElementById("imgTemplate").src = reader.result;
    }






    document.getElementById("cv-form").style.display = 'none';
    document.getElementById("cv-template").style.display = 'block';

}


//print cv
function printcv() {
    window.print();
}



