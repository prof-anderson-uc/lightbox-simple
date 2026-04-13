
// Vanilla JavaScript Lightbox Effect
// This code creates a "lightbox" effect, where clicking on an image displays it in a full-screen overlay with a darkened background.

// Wait until the entire page content is loaded before running this script.
document.addEventListener('DOMContentLoaded', function () {
    
    // Step 1: Select all images within the .gallery section to apply the lightbox effect.
    // 'querySelectorAll' finds every 'img' element within the section with the class 'gallery'.
    var images = document.querySelectorAll('.gallery img');
    
    // Step 2: Create the overlay element that will appear when an image is clicked.
    // This is the darkened background that displays the enlarged image.
    var lightboxOverlay = document.createElement('div');
    lightboxOverlay.id = 'lightbox-overlay'; // Assign an ID for easy styling and control.
    document.body.appendChild(lightboxOverlay); // Attach the overlay to the body of the document.

    // Step 3: Create the image element to display inside the overlay when an image is clicked.
    var lightboxImage = document.createElement('img');
    lightboxImage.id = 'lightbox-image'; // Assign an ID to control its style separately.
    lightboxOverlay.appendChild(lightboxImage); // Place the image element inside the overlay.

    // Step 4: Define a function to close the overlay.
    // This function will be used whenever we want to hide the lightbox (e.g., on overlay click or pressing Escape).
    var closeLightbox = function() {
        lightboxOverlay.style.display = 'none'; // Hide the overlay.
    };

    // Step 5: Allow closing the lightbox overlay by clicking anywhere outside the image.
    lightboxOverlay.addEventListener('click', closeLightbox);

    // Step 6: Add an event listener to close the overlay when the "Escape" key is pressed.
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') { // Check if the key pressed is "Escape".
            closeLightbox();
        }
    });

    // Step 7: Add a click event to each image that opens it in the lightbox.
    // Here, we loop through each image and add a 'click' event listener.
    images.forEach(function(image) {
        image.addEventListener('click', function(event) {
            event.preventDefault(); // Prevents default behavior (useful if images are links).
            lightboxImage.src = image.src; // Use the same source as the clicked thumbnail image.
            lightboxOverlay.style.display = 'flex'; // Show the overlay and display the image.
        });
    });
});

/* Glossary of Common JavaScript Terms:
---------------------------------------
    - var: A keyword used to declare a variable, which stores data that can change.

    - function: A reusable block of code that performs a specific task. In this script, we use functions to create actions like 'closeLightbox'.

    - event: An action that happens in the browser, like a click or keypress. We listen for events to trigger certain actions.

    - querySelectorAll: A method that selects all elements matching a specific selector (e.g., '.gallery img') and returns them as a list.

    - addEventListener: A method that attaches a function to run when a specified event occurs, like a click or keypress.

    - Method: A function that is a property of an object. In JavaScript, methods are functions that perform specific actions on objects. For example, addEventListener is a method of an HTML element object that listens for events like clicks.

	 - Parameter: A variable listed as part of a function’s definition. Parameters allow a function to accept inputs. For instance, in addEventListener('click', closeLightbox), 'click' and closeLightbox are parameters that tell the method what action to perform and what function to call.
	
    - Array: A type of variable that can hold multiple values, often listed in square brackets. For example, querySelectorAll returns an array-like list of elements that match a selector.
	
    - Loop: A way to execute the same block of code multiple times. In this script, forEach is used to loop through each image in the .gallery section.

    - Object: In JavaScript, an object is a collection of related data and functions. Objects are used to represent “things” with properties (variables) and methods (functions). For example, when you use document or an HTML element, you’re interacting with an object that has various properties and methods, like addEventListener, to work with.
*/
