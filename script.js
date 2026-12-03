document.addEventListener("DOMContentLoaded", () => {

//Get the current date and year
function updateDateTime() {
    const currentDate = new Date();

    //Extract parts of the date and time
    const year =currentDate.getFullYear();
    const day = String(currentDate.getDate()).padStart(2, '0');
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const hours = String(currentDate.getHours()).padStart(2, '0');
    const minutes =String(currentDate.getMinutes()).padStart(2, '0');
    const seconds = String(currentDate.getSeconds()).padStart(2, '0');

    //Formatted date and time
    const date = `${year}/${day}/${month}`;
    const time = `${hours}:${minutes}:${seconds}`;

    //Display the date and year in the footer
document.getElementById("gallery");
document.getElementById("footer-info").innerText = `Today's Date: ${date} | Time: ${time} | Year: ${year}`;
}

  // Initial call
  updateDateTime();

  // Update every second
  setInterval(updateDateTime, 1000);

//Image Gallery Script
const gallery = document.getElementById("gallery");
const images = [
    "assets/images/BakeryBorder.avif",
    "assets/images/Baky.jpg",
    "assets/images/BgColor.jpg",
    "assets/images/BlueberryMuffins.jfif",
    "assets/images/cappuccinomuffin2.jpg",
    "assets/images/Chocolate-chip-muffin-Recipe-new-1140x1140.jpg",
    "assets/images/coffee.jpg",
    "assets/images/Cream doughnuts.jpg",
    "assets/images/Glazed doughnut.jpg",
    "assets/images/Hero Image.jpg",
    "assets/images/HotChocolate.avif",
    "assets/images/iced coffee.jpg",
    "assets/images/JellyDoughnuts.jpg",
    "assets/images/Logo.jpg",
    "assets/images/NutellaCake.jpg",
    "assets/images/red-velvet-cake-1.jpg",
    "assets/images/small-vanilla-cake3.jpg"
];

//Select header and footer for dimming
const header = document.querySelector("header");
const footer = document.querySelector("footer");

//Load gallery images
images.forEach((src, index) => {
    const img = document.createElement("img")
    img.src = src;
    img.alt = `Image ${index + 1}`;
    img.addEventListener("click", () => openLightbox(index));
    gallery.appendChild(img);
});

// Lightbox functionality
let currentIndex = 0;
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const caption = document.getElementById("caption");

function openLightbox(index) {
    currentIndex = index;
    lightboxImg.src = images[currentIndex];
    updateCaption();
    lightbox.style.display = "flex";

    //Dim header and footer
    header.classList.add("dimmed");
    footer.classList.add("dimmed");
}

function closeLightbox() {
    lightbox.style.display = "none";

    //Restore header and footer
    header.classList.remove("dimmed");
    footer.classList.remove("dimmed");
}

function changeImage(direction) {
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = images.length - 1;
    if (currentIndex >= images.length) currentIndex = 0;
    openLightbox(currentIndex);
}

function updateCaption() {
    caption.textContent = `Image ${currentIndex + 1} of ${images.length}`;
}

// Close the lightbox when clicking the x
document.querySelector(".close").addEventListener("click", closeLightbox);

// Navigate through images
document.querySelector(".prev").addEventListener("click", () => changeImage(-1));
document.querySelector(".next").addEventListener("click", () => changeImage(1));

//Close lightbox when clicking outside the image
lightbox.addEventListener("click", (e)=> {
    if (e.target === lightbox) closeLightbox();
});
});

//Enquiry and Contact form
document.addEventListener("DOMContentLoaded", function () {
    const enquiryForm =  document.getElementById("bakeryForm");
    const contactForm =  document.getElementById("contact-form");

    //Enquiry form
    if (enquiryForm) {
    document.getElementById("bakeryForm").addEventListener("submit", function(event) {
        event.preventDefault();
        let isValid = true;

    //Clear all error messages
    document.querySelectorAll(".error").forEach(e => e.textContent = "");


    //Full name validation
    const name = document.getElementById("fullname").value.trim();
    if(name.length < 3 || name.length > 50) {

        document.getElementById("nameError").textContent = "Name must be between 3 and 50 characters.";
        isValid = false;
    }

    //Age validation
    const age = document.getElementById("age").value.trim();
    const ageValue = parseInt(age);
if (isNaN(ageValue) || ageValue < 1 || ageValue > 120) {
    document.getElementById("ageError").textContent = "Age must be a number between 1 and 120.";
    isValid = false;
}

    //Product selection
    const product = document.getElementById("product").value;
        if(!product){
            document.getElementById("productError").textContent = "Please select a product.";
            isValid = false;
        }

    //Quantity validation
    const quantity = parseInt(document.getElementById ("quantity").value);
    if (isNaN(quantity) || quantity < 1) {
        document.getElementById("quantityError").textContent = "Please enter a quantity of at least 1.";
        isValid = false;
    }

    //Date validation
    const date = document.getElementById("pickupDate").value;
    if(!date) {
        document.getElementById("dateError").textContent = "Please select a preferred date.";
        isValid = false;
    }

    //Support message validation
     const support = document.getElementById("support").value.trim();
     if (support.length < 10 || support.length > 300) {
        document.getElementById("supportError").textContent = "Message must be 10 to 300 characters.";
        isValid = false;
     }

     //Contact validation
     const contact = document.getElementById("contact").value.trim();
                    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
                    const phonePattern = /^\d{10}$/;
                    if (!emailPattern.test(contact) && !phonePattern.test(contact)) {
                        document.getElementById("contactError").textContent = "Enter a valid email or 10-digit phone number.";
                        isValid = false;
                    }

    //If valid, show response
    if (isValid) {
    const submission = document.getElementById("submission");
    submission.textContent = `Thank you, ${name}! We've received your enquiry for ${quantity} x ${product.replace(/-/g, ' ')}. We appreciate your interest and will be in touch soon!`;
    submission.style.display = "block";
        enquiryForm.reset();
        }
       });
    }

    //Contact form
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            let isValid = true;

            //Clear all error messages
            document.querySelectorAll(".error").forEach(e => e.textContent = "");

            //Full Name validation for contact form
            const fullName = document.getElementById("contact-name").value.trim();
            if (fullName.length < 3) {
                document.getElementById("contactNameError").textContent = "Name must be at least 3 characters.";
                isValid = false;
            }

            //Message type validation
            const messageType = document.getElementById("message-type").value;
            if (!messageType) {
                document.getElementById("messageTypeError").textContent = "Please choose a message type.";
                isValid = false;
            }

            //Email validation for contact form
            const email = document.getElementById("email").value.trim();
            const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
            if (!emailPattern.test(email)) {
                document.getElementById("emailError").textContent = "Enter a valid email address.";
                isValid = false;
            }

            //Phone number validation
            const phone = document.getElementById("phone").value.trim();
            const phonePattern = /^\d{10}$/;
            if(!phonePattern.test(phone)) {
                document.getElementById("phoneError").textContent = "Enter a valid phone number";
                isValid = false;
            }

            //Successful response
            if (isValid) {
                const response = document.getElementById("response");
                response.textContent = `Thanks ${fullName}! Your ${messageType} message has been sent. We'll reply soon.`;
                response.style.display = "block";
                contactForm.reset();
            }
           });
        }
    });

    document.addEventListener("DOMContentLoaded", () => {
        const searchInput = document.getElementById("search");
        const categoryFilter = document.getElementById("categoryFilter");
        const items = document.querySelectorAll(".bakery-items");
      
        function filterItems() {
          const query = searchInput.value.toLowerCase();
          const selectedCategory = categoryFilter.value;
      
          items.forEach(item => {
            const name = item.querySelector("h5").textContent.toLowerCase();
            const description = item.querySelector("p").textContent.toLowerCase();
            const itemCategory = item.getAttribute("data-category");
      
            const matchesSearch = name.includes(query) || description.includes(query);
            const matchesCategory = selectedCategory === "All" || selectedCategory === itemCategory;
      
            item.style.display = (matchesSearch && matchesCategory) ? "block" : "none";
          });
        }
      
        searchInput.addEventListener("input", filterItems);
        categoryFilter.addEventListener("change", filterItems);
      });

      var acc = document.getElementsByClassName("accordion");
      var i;
      for (i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function() {
            var panel = this.nextElementSibling;
            if (panel.style.display === "block") {
                panel.style.display = "none";
            } else {
                panel.style.display = "block";
            }
        });
      }

    