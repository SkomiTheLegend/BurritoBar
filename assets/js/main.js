/********************** 
   HEADER
***********************/
const navContent = [
    {
        text: 'How', 
        url: '#section-how-it-works'
    },

    {
        text: 'Meals', 
        url: '#section-meals'
    },

    {
        text: 'About us', 
        url: '#section-about'
    },

    {
        text: 'Gallery', 
        url: '#section-gallery'
    },

    {
        text: 'FAQ', 
        url: '#section-faq'
    },

    {
        text: 'Contact us', 
        url: '#section-contact'
    },

    {
        text: 'Author', 
        url: 'author.html'
    },

    {
        text: 'ZIP', 
        url: 'Burrito.zip'
    },

    {
        text: 'Docs', 
        url: 'dokumentacija.pdf'
    }
];

// Creating Navigation :
const createNavigation = function() {
    const navListContainer = document.querySelector('.header-navigation-container');
    const navList = document.createElement('ul');

    for (let element of navContent) {
        const navListItem = document.createElement('li');
        const navListLink = document.createElement('a');

        navListLink.textContent = element.text;
        navListLink.href = element.url;
        
        navListItem.appendChild(navListLink);
        navList.appendChild(navListItem);
    };
    navListContainer.appendChild(navList);
};

// Creating Burger menu :
const createBurgerMenu = function() {
    const burgerMenuContainer = document.querySelector('.burger-menu');

    for (let i = 0; i < 3; i++) {
        burgerMenuContainer.innerHTML += `
            <span class="burger-menu-line"></span>
        `;
    };

    // Burger Menu Functionality :
    const burgerMenu = document.querySelector('.burger-menu');
    const navListContainer = document.querySelector('.header-navigation-container');

    burgerMenu.addEventListener('click', function() {
        burgerMenu.classList.toggle('active');
        navListContainer.classList.toggle('active');
    });

    const navLinks = document.querySelectorAll('.header-navigation-container a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            burgerMenu.classList.remove('active');
            navListContainer.classList.remove('active');
        });
    });
};

createNavigation();
createBurgerMenu();





/********************** 
   SECTION HERO
***********************/
const heroImages = [
    'assets/img/hero-section/hero-1-burrito.jpg',
    'assets/img/hero-section/hero-2-tacos.jpg',
    'assets/img/hero-section/hero-3-guacamole.jpg'
];

const heroHeadings = [
    'Welcome to Burrito Bar!',
    'Taste the True Mexican Flavors',
    "A Taste You 'll Remember",
];

const heroTexts = [
    'Experience the bold flavors of Mexican dishes with our freshly made burritos, tacos and more. Every bite in our restaurant is a journey of taste and tradition.',
    'From spicy salsas to perfectly seasoned meats, our dishes bring authentic Mexican cuisine crafted with care and passion, straight to your table',
    'Come enjoy a delicious meal with vibrant Mexican flavors, fresh ingredients, bold spices, and a welcoming setting which makes each visit special.'
];


// Creating Slider (Hero Section) :
const createSlider = function() {
    const heroContainer = document.querySelector('.hero-container');
    const heroDots = document.querySelector('.hero-dots');

    let heroHTML = '';
    let dotsHTML = '';

    for (let i = 0; i < heroImages.length; i++) {
        heroHTML += `
            <div class="hero-item">
                <img src="${heroImages[i]}" alt="Slide: ${i + 1}" />
                <div class="hero-text-block">
                    <h2 class="hero-heading">${heroHeadings[i]}</h2>
                    <p class="hero-text">${heroTexts[i]}</p>
                    <a href="#section-how-it-works" class="hero-link">Learn more</a> 
                </div>
            </div>
        `;

        dotsHTML += `<button class="hero-dot ${i === 0 ? 'active' : ''}"></button>`;
    }

    heroContainer.innerHTML = heroHTML;
    heroDots.innerHTML = dotsHTML;
};


// Slider Functionality :
const sliderFunctionality = function() {
    const heroContainer = document.querySelector('.hero-container');
    const heroItems = document.querySelectorAll('.hero-item');
    const heroDots = document.querySelectorAll('.hero-dot');
    const previousBtn = document.querySelector('.hero-control-previous');
    const nextBtn = document.querySelector('.hero-control-next');

    let currentSlide = 0;
    const totalSlides = heroItems.length;

    function showSlide(slideIndex) {
        heroContainer.style.transform = `translateX(${-slideIndex * 100}%)`;

        heroDots.forEach(dot => {
            dot.classList.remove('active');
            
        });

        heroDots[slideIndex].classList.add('active');
    };

    function nextSlide() {
        currentSlide = currentSlide + 1;

        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }

        showSlide(currentSlide);
    }

    function previousSlide() {
        currentSlide = currentSlide - 1;

        if (currentSlide < 0) {
            currentSlide = totalSlides - 1;
        }

        showSlide(currentSlide);
    };

    previousBtn.addEventListener('click', previousSlide);
    nextBtn.addEventListener('click', nextSlide);

    heroDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    setInterval(function() {
        nextSlide();
    }, 5000);
};

createSlider();
sliderFunctionality();



/********************** 
   SECTION HOW IT WORKS
***********************/
const howContent = [
    {
        number: '1',
        heading: 'First - fresh domestic tortilla',
        ingredients: [
            {
                image: 'assets/img/ingredients/tortilla.png',
                title: 'Tortilla'
            }
        ]
    },


    {
        number: '2',
        heading: 'Add carbs - a variety of rice and beans',
        ingredients: [
            {
                image: 'assets/img/ingredients/ingredient-1.png',
                title: 'Pinto beans'
            },

            {
                image: 'assets/img/ingredients/ingredient-2.png',
                title: 'Black beans'
            },

            {
                image: 'assets/img/ingredients/ingredient-3.png',
                title: 'White rice'
            },

            {
                image: 'assets/img/ingredients/ingredient-4.png',
                title: 'Mexican rice'
            },
        ]
    },


    {
        number: '3',
        heading: 'Add protein - different kinds of meats',
        ingredients: [
            {
                image: 'assets/img/ingredients/ingredient-5.png',
                title: 'Chicken meat'
            },

            {
                image: 'assets/img/ingredients/ingredient-6.png',
                title: 'Beef meat'
            },

            {
                image: 'assets/img/ingredients/ingredient-7.png',
                title: 'Pork meat'
            },

            {
                image: 'assets/img/ingredients/ingredient-8.png',
                title: 'Spicy Pork meat'
            },
        ]
    },


    {
        number: '4',
        heading: 'Add salads - natural and seasonal veggies',
        ingredients: [
            {
                image: 'assets/img/ingredients/ingredient-9.png',
                title: 'Corn'
            },

            {
                image: 'assets/img/ingredients/ingredient-10.png',
                title: 'Tomato salad'
            },

            {
                image: 'assets/img/ingredients/ingredient-11.png',
                title: 'Lettuce mix'
            },

            {
                image: 'assets/img/ingredients/ingredient-12.png',
                title: 'Marinated Cucumber'
            },
        ]
    },


    {
        number: '5',
        heading: 'Add sauces - traditional mexican tastes',
        ingredients: [
            {
                image: 'assets/img/ingredients/sauce-1.png',
                title: 'Red salsa'
            },

            {
                image: 'assets/img/ingredients/sauce-2.png',
                title: 'Green salsa'
            },

            {
                image: 'assets/img/ingredients/sauce-3.png',
                title: 'Mayonaise'
            },

            {
                image: 'assets/img/ingredients/sauce-4.png',
                title: 'Guacamole'
            },
        ]
    }  
];


// Creating how it works section :
const createHowSection = function() {
    const howContainer = document.querySelector('.how-it-works-container');

    let howItWorksHTML = '';

    howContent.forEach(step => {
        howItWorksHTML += `
            <div class="how-it-works-item">
                <div class="how-it-works-text-block">
                    <div class="how-it-works-number">${step.number}</div>
                    <h3 class="how-it-works-heading">${step.heading}</h3>
                </div>

                <div class="how-it-works-grid">
        `;

        step.ingredients.forEach(ingredient => {
            howItWorksHTML += `
                <div class="how-it-works-ingredient">
                    <img src="${ingredient.image}" alt="${ingredient.title}" />
                    <p class="how-it-works-text">${ingredient.title}</p>
                </div>
            `;
        });


        howItWorksHTML += `
                </div>
            </div>
        `;
    });

    howContainer.innerHTML = howItWorksHTML;
};

createHowSection();






/********************** 
   SECTION MEALS
***********************/
const mealsImages = [
    'assets/img/meal-cards/burrito.jpg',
    'assets/img/meal-cards/tacos.jpg',
    'assets/img/meal-cards/quesadilla.jpg',
    'assets/img/meal-cards/enchiladas.jpg'
];

const mealsHeadings = [
    'Burrito',
    'Tacos',
    'Quesadilla',
    'Enchilada'
];

const mealsDescriptions = [
    'A burrito is the most famous mexican food, where tortilla is filled with traditional mexican ingredients like rice, beans, spicy meat, salads and fresh toppings, rolled into a wrap.',
    'Tacos are classic mexican dish made with a soft or crispy tortillas filled with spicy meat, veggies, cheese and salsa sauces, served open-faced for a burst of flavor in every bite.',
    'A quesadilla is a warm torilla filled with melted cheese, spicy meat, beans, fresh vegetables and toppings, then folded and grilled to create a crispy flavorful mexican dish.',
    'An enchilada is traditional mexican food where tortilla is filled with spicy meat, beans and cheese covered with different mexican sauces. It is baked until it\'s warm and crispy.'
];

const mealsProteins = [
    '40-50g Protein',
    '25-35g Protein',
    '35-45g Protein',
    '30-40g Protein'
];

const mealsKcal = [
    '900 kcal',
    '600 kcal',
    '750 kcal',
    '650 kcal'
];

const modalTitles = [
    'Burrito pricelist :',
    'Tacos pricelist :',
    'Quesadilla pricelist :',
    'Enchilada pricelist :'
];

const modalItems = [

    // Burrito:
    [ 
        {
            meat: 'Chicken meat',
            price: '$8',
            ingredients: 'Tortilla + Carbs + Chicken meat + Salads + Sauces'
        },  

        {
            meat: 'Beef meat',
            price: '$9',
            ingredients: 'Tortilla + Carbs + Beef meat + Salads + Sauces'
        },  

        {
            meat: 'Pork meat',
            price: '$8.5',
            ingredients: 'Tortilla + Carbs + Pork meat + Salads + Sauces'
        },  

        {
            meat: 'Spicy Pork meat',
            price: '$9',
            ingredients: 'Tortilla + Carbs + Spicy Pork meat + Salads + Sauces'
        } 
    ], 


    // Tacos :
    [
        {
            meat: 'Chicken meat',
            price: '$6',
            ingredients: 'Tortilla + Carbs + Chicken meat + Salads + Sauces'
        },  

        {
            meat: 'Beef meat',
            price: '$7',
            ingredients: 'Tortilla + Carbs + Beef meat + Salads + Sauces'
        },  

        {
            meat: 'Pork meat',
            price: '$6.5',
            ingredients: 'Tortilla + Carbs + Pork meat + Salads + Sauces'
        },  

        {
            meat: 'Spicy Pork meat',
            price: '$7',
            ingredients: 'Tortilla + Carbs + Spicy Pork meat + Salads + Sauces'
        } 
    ], 


    // Quesadilla :
    [
        {
            meat: 'Chicken meat',
            price: '$7',
            ingredients: 'Tortilla + Carbs + Chicken meat + Salads + Sauces'
        },  

        {
            meat: 'Beef meat',
            price: '$8',
            ingredients: 'Tortilla + Carbs + Beef meat + Salads + Sauces'
        },  

        {
            meat: 'Pork meat',
            price: '$7.5',
            ingredients: 'Tortilla + Carbs + Pork meat + Salads + Sauces'
        },  

        {
            meat: 'Spicy Pork meat',
            price: '$8',
            ingredients: 'Tortilla + Carbs + Spicy Pork meat + Salads + Sauces'
        } 
    ], 


    // Enchilada :
    [
        {
            meat: 'Chicken meat',
            price: '$7.5',
            ingredients: 'Tortilla + Carbs + Chicken meat + Salads + Sauces'
        },  

        {
            meat: 'Beef meat',
            price: '$8.5',
            ingredients: 'Tortilla + Carbs + Beef meat + Salads + Sauces'
        },  

        {
            meat: 'Pork meat',
            price: '$8',
            ingredients: 'Tortilla + Carbs + Pork meat + Salads + Sauces'
        },  

        {
            meat: 'Spicy Pork meat',
            price: '$8.5',
            ingredients: 'Tortilla + Carbs + Spicy Pork meat + Salads + Sauces'
        }  
    ]
];

const createMealCards = function() {
    const mealsContainer = document.querySelector('.meals-container');

    let mealsHTML = '';

    mealsImages.forEach((image, index) => {
        mealsHTML += `
            <div class="meals-item">
                <img src="${image}" alt="${mealsHeadings[index]}" class="meals-image" />
                <div class="meals-body">
                    <h3 class="meals-heading">${mealsHeadings[index]}</h3>
                    <p class="meals-text">${mealsDescriptions[index]}</p>
                    <div class="meals-badges">
                        <span class="meals-badge meals-badge-protein">${mealsProteins[index]}</span>
                        <span class="meals-badge meals-badge-kcal">${mealsKcal[index]}</span>
                    </div>
                    <div class="meals-button-box">
                        <button class="meals-btn">View prices</button>
                    </div>
                </div>
            </div>
        `;
    });

    mealsContainer.innerHTML = mealsHTML;
};


// Creating Modal :
const createMealModals = function() {
    const modalsContainer = document.querySelector('.meals-modals-container');

    let modalsHTML = '';

    modalTitles.forEach((title, index) => {
        modalsHTML += `
            <div class="modal modal-${index}">
                <div class="modal-overlay"></div>
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3 class="modal-meals-heading">${title}</h3>
                            <button class="modal-btn-close">
                                <i class="fa-solid fa-x"></i>
                            </button>
                        </div>
                        <div class="modal-body">
        `;

        modalItems[index].forEach(item => {
            modalsHTML += `
                <div class="modal-item">
                    <div class="modal-item-header">
                        <h4 class="modal-meals-meal">${item.meat}</h4>
                        <span class="modal-price">${item.price}</span>
                    </div>
                    <p class="modal-meals-text">${item.ingredients}</p>
                </div>
            `;
        });

        modalsHTML += `
                        </div>
                        <div class="modal-footer">
                            <button class="modal-close-btn">Close</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    modalsContainer.innerHTML = modalsHTML;




    // Modal Functionality :
    const mealsButtons = document.querySelectorAll('.meals-btn');
    const modalXButtons = document.querySelectorAll('.modal-btn-close');
    const modalCloseButtons = document.querySelectorAll('.modal-close-btn');
    const overlays = document.querySelectorAll('.modal-overlay');


    // Open Modal :
    mealsButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            const modal = document.querySelector(`.modal-${index}`);
            modal.classList.add('active');
        });
    });


    // Close Modal (on X) :
    modalXButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = button.closest('.modal');
            modal.classList.remove('active');
        });
    });


    // Close Modal (on Close) :
    modalCloseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = button.closest('.modal');
            modal.classList.remove('active');
        });
    });


    // Close Modal (on Overlay) :
    overlays.forEach(overlay => {
        overlay.addEventListener('click', function() {
            const modal = overlay.closest('.modal');
            modal.classList.remove('active');
        });
    });

    // Close Modal (on ESC) :
    
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                activeModal.classList.remove('active');
            }
        } 
    });
};

createMealCards();
createMealModals();




/********************** 
    SECTION ABOUT
***********************/
const aboutContent = [
    {
        heading: 'Who are we ?',
        text: 'We are more than just a regular Burrito bar, we are passionate gastronomists who make the original tastes of Mexican food for you to enjoy. From carefully seasoned meats to fresh hand-prepared ingredients, every dish we serve is a reflection of our dedication to quality and flavor. Our team consists of experienced and cheerful people that will make you feel like at home.',
        image: 'assets/img/about-section/about-us-1.jpg'
    },

    {
        heading: 'Our mission',
        text: "Our mission is simple, we tend to serve delicious, high-quality Mexican food made with love, passion and authenticity. We believe food should be fresh, filling, and full of different flavors. That's why we use only quality ingredients, make every dish with care, and strive to make every visit to our burrito bar memorable, so everyone could enjoy to the fullest.",
        image: 'assets/img/about-section/about-us-2.jpg'
    },

    {
        heading: 'Why we are better than others ?',
        text: "We aren't just a gastronomist, but also creators of extraordinary atmosphere. When you visit us, you're not just coming to our bar, but to a space where you can fully relax with delicious mexican food and enjoy engaging conversations with your friends. Along with top-notch service, we create an environment where not only your stomach enjoys, but your entire experience is elevated.",
        image: 'assets/img/about-section/about-us-3.jpg'
    }
];

// Creating About Section :
const createAboutSection = function() {
    const aboutContainer = document.querySelector('.about-container');

    let aboutHTML = '';

    aboutContent.forEach((item, index) => {
        const isReversed = index % 2 !== 0;
        const rowLayoutClass = isReversed ? 'about-item-reverse' : '';

        aboutHTML += `
            <div class="about-item ${rowLayoutClass}">
                <div class="about-text-block">
                    <h3 class="about-heading">${item.heading}</h3>
                    <p class="about-text">${item.text}</p>
                </div>
                <div class="about-image-block">
                    <img src="${item.image}" alt="About us ${index + 1}" class="about-image" />
                </div>
            </div>
        `;
    });

    aboutContainer.innerHTML = aboutHTML;
};

createAboutSection();




/********************** 
    SECTION GALLERY
***********************/
const galleryImages = [
    'assets/img/gallery/gallery-1.jpg',
    'assets/img/gallery/gallery-2.jpg',
    'assets/img/gallery/gallery-3.jpg',
    'assets/img/gallery/gallery-4.jpg',
    'assets/img/gallery/gallery-5.jpg',
    'assets/img/gallery/gallery-6.jpg',
    'assets/img/gallery/gallery-7.jpg',
    'assets/img/gallery/gallery-8.jpg',
    'assets/img/gallery/gallery-9.jpg',
];

// Creating Gallery :
const createGallery = function() {
    const galleryContainer = document.querySelector('.gallery-container');

    galleryImages.forEach((url, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.classList.add('gallery-item');

        const imageHolder = document.createElement('figure');
        imageHolder.classList.add('gallery-figure');

        const image = document.createElement('img');
        image.src = url;
        image.alt = `Gallery picture ${index + 1}`;
        image.classList.add('gallery-image');

        imageHolder.appendChild(image);
        galleryItem.appendChild(imageHolder);
        galleryContainer.appendChild(galleryItem);
    });
};

// Gallery Functionality :
const galleryFunctionality = function() {
    const galleryImages = document.querySelectorAll('.gallery-image');

    galleryImages.forEach(image => {
        image.addEventListener('mouseover', function() {
            image.style.transform = 'scale(1.25)';
        });

        image.addEventListener('mouseout', function() {
            image.style.transform = 'scale(1)';
        });
    }); 
};

createGallery();
galleryFunctionality();





/********************** 
    SECTION FAQ
***********************/
const faqContent = [
    {
        number: '01',
        question: 'Do you offer online order or delivery to the address ?',
        answer: "Of course we do both and it's included in price! You can contact us via our phone number which you will find at the bottom of page, in footer section."
    },

    {
        number: '02',
        question: 'Which payment methods do you accept ?',
        answer:'We accept all types of credit and debit cards, as well as cash payments upon delivery or at our bar if you are comming in person'
    },

    {
        number: '03',
        question: 'Is there parking available, and if so is it free ?',
        answer: "Yes, there is a parking available on-site, and it's completely free for our guests. You can easily find a spot just a few steps from the entrance."
    },

    {
        number: '04',
        question: 'Are pets allowed inside of the restaurant ?',
        answer: 'We love animals, but unfortunately, pets are not allowed in the restaurant due to strict hygiene and safety food regulations.'
    },

    {
        number: '05',
        question: 'Can I customize my meal ?',
        answer: "Absolutely! That's the whole point of our service! You choose the product and then ingredients which will be put in your meal."
    },

    {
        number: '06',
        question: 'Is smoking allowed in the restaurant ?',
        answer: 'For the comfort of all guests, our restaurant maintains a strict no-smoking policy.'
    },
];

// Creating Accordion :
const createAccordion = function() {
    const accordionContainer = document.querySelector('.accordion-container');

    let accordionHTML = '';

    faqContent.forEach(item => {
        accordionHTML += `
            <div class="accordion-item">
                <p class="accordion-number">${item.number}</p>
                <h3 class="accordion-heading">${item.question}</h3>
                <i class="accordion-icon fa-solid fa-chevron-down"></i>
                <p class="accordion-hidden-text">${item.answer}</p>
            </div> 
        `;
    });

    accordionContainer.innerHTML = accordionHTML;


    // Accordion Functionality :
    const icons = document.querySelectorAll('.accordion-icon');

    for (let icon of icons) {
        icon.addEventListener('click', function() {
            const clickedItem = icon.parentElement;
            const allAccordionItems = document.querySelectorAll('.accordion-item');

            allAccordionItems.forEach(item => {
                if (item !== clickedItem) {
                    item.classList.remove('opened-accordion');
                }
            });

            clickedItem.classList.toggle('opened-accordion');
        });
    };
};

createAccordion();






/********************** 
    SECTION CONTACT
***********************/
const inputFieldsContent = [
    {
        forIdNameValue: 'firstName',
        text: 'First name',
        type: 'text',
        placeholder: 'John',
        errorMessage: "First name can't be empty and must start with uppercase and be 3-16 letters"
    },

    {
        forIdNameValue: 'lastName',
        text: 'Last name',
        type: 'text',
        placeholder: 'Peterson',
        errorMessage: "Last name can't be empty and must start with uppercase and be 3-21 letters"
    },

    {
        forIdNameValue: 'email',
        text: 'Email',
        type: 'email',
        placeholder: 'john.johnson12@gmail.com',
        errorMessage: 'Please enter a valid email address'
    },

    {
        forIdNameValue: 'phone',
        text: 'Phone',
        type: 'tel',
        placeholder: '+38677999865',
        errorMessage: 'Phone must be 8-15 digits, space forbidden (optional + at start)'
    },
];

const ddlContent = [
    'Choose',
    'Youtube',
    'Tiktok',
    'Instagram',
    'Friends and family',
    'Others'
];

const createForm = function() {
    const form = document.querySelector('.contact-form');

    let formHTML = '';

    // Dynamic Input elements :
    inputFieldsContent.forEach(input => {
        formHTML += `
            <div class="form-item">
                <label for="${input.forIdNameValue}">${input.text}</label>
                <input type="${input.type}" id="${input.forIdNameValue}" name="${input.forIdNameValue}" placeholder="${input.placeholder}" />
                <i class="fa-solid fa-circle-exclamation"></i>
                <span class="errorInput">${input.errorMessage}</span>
            </div>
        `;
    });

    // Dynamic Select element :
    let optionsHTML = '';
    ddlContent.forEach((option, index) => {
       optionsHTML += `<option value="${index}">${option}</option>`;
    });

    formHTML += `
        <div class="form-item">
            <label for="ddlHear">Where did you hear about us ?</label>
            <select name="ddlHear" id="ddlHear">
                ${optionsHTML}
            </select>
            <span>Please select a valid option from the list!</span>
        </div>
    `;


    // Rest of form :
    formHTML += `
        <div class="form-item">
            <textarea name="message" id="message" rows="7" placeholder="Write your message..."></textarea>
            <span>Message can't be empty and must be between 10-500 characters</span>
        </div>
        <input type="submit" id="send" name="send" value="Send" />
    `;

    form.innerHTML = formHTML;
};

createForm();



// RegEx & Form Validation :
const regExfirstName = /^[A-Z][a-z]{2,15}(\s[A-Z][a-z]{2,15})*$/;
const regExlastName = /^[A-Z][a-z]{2,20}(\s[A-Z][a-z]{2,20})*$/;
const regExEmail = /^[\w\d\.]+@[\w\d\.]+\.[a-zA-Z\d]{2,}$/;
const regExPhone = /^(\+)?[0-9]{8,15}$/;
const regExMessage = /^.{10,500}$/s;

const form = document.querySelector('.contact-form');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const textAreaMsg = document.getElementById('message');


function checkRegEx(regEx, element) {
    const formItem = element.parentElement;

    if (regEx.test(element.value.trim())) {
        formItem.classList.remove('error');
        return true;
    } else {
        formItem.classList.add('error');
        return false;
    }
}


function setErrorFor(input) {
    const formItem = input.parentElement;
    const errorElement = formItem.querySelector('.errorInput');

    // Find object 
    const contentObj = inputFieldsContent.find(item => item.forIdNameValue === input.id);

    formItem.classList.add('error');

    // If object is found, set message :
    if (contentObj) errorElement.textContent = contentObj.errorMessage;
}

const checkUserInput = function() {
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        let valid = true;

        // RegEx Check :
        if (!checkRegEx(regExfirstName, firstName)) {
            setErrorFor(firstName);
            valid = false;
        }

        if (!checkRegEx(regExlastName, lastName)) {
            setErrorFor(lastName);
            valid = false;
        }

        if (!checkRegEx(regExEmail, email)) {
            setErrorFor(email);
            valid = false;
        }

        if (!checkRegEx(regExPhone, phone)) {
            setErrorFor(phone);
            valid = false;
        }

         if (!checkRegEx(regExMessage, message)) {
            setErrorFor(message);
            valid = false;
        }


        // DropDownList Check :
        const dropList = document.getElementById('ddlHear');
        
        if (dropList.selectedIndex === 0) {
            dropList.parentElement.classList.add('error');
            valid = false;
        } else {
            dropList.parentElement.classList.remove('error');
        }


        // If everything is okay :
        const textArea = document.getElementById('message');

        if (valid) {
            firstName.value = lastName.value = email.value = phone.value = textArea.value = '';
            dropList.selectedIndex = 0;
        }
    });
};

checkUserInput();