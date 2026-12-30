// Visual budget bars
var i = 0;

function move() {
    if (i == 0) {
        i = 1;
        var bar = document.querySelector(".colour-box");
        var width = 1;
        var id = setInterval(frame, 10);
        function frame() {
            if(width >= 100) {
                clearInterval(id);
                i = 0;
            } else {
                width++;
                bar.style.width = width + "%"
            }
        }
    }
}

// Create a new budget item when clicking Add
function newElement() {
    var div = document.createElement("div");
    var div1 = document.createElement("div");
    var div2 = document.createElement("div");
    var div3 = document.createElement("div");
    var inputValue = document.getElementById("myInput").value;
    var hr = document.createElement("hr");
    div.appendChild(hr);
    if (inputValue === '') {
        alert("You must write something!");
    } else {
        document.getElementById("budgetWidget").appendChild(div);
    }
    document.getElementById("myInput").value = "";

    var category = document.createElement("SPAN");
    var categoryTxt = document.createTextNode(inputValue);

    var left = document.createElement("SPAN");
    var leftTxt = document.createTextNode("$50 left");

    var bold = document.createElement("b");

    var limit = document.createElement("SPAN")
    var limitTxt = document.createTextNode("$100 limit");

    category.className = "";
    category.appendChild(categoryTxt)

    left.className = "";
    left.appendChild(leftTxt)

    limit.className = "tertiary-text";
    limit.appendChild(limitTxt);

    div1.className = "heading";
    div1.appendChild(category)
    bold.appendChild(left)
    div1.appendChild(bold)
    

    div3.className = "colour-box";
    div2.className = "budget-box";
    div2.appendChild(div3)

    div.appendChild(div1);
    div.appendChild(div2)
    div.appendChild(limit);

    div.className = "";
    
}