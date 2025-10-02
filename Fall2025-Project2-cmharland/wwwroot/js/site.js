// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

//Initializes the jQueryUI
$(function () {

    $("#searchButton, #feelingLuckyButton, #currentTimeButton").button();
    $("#query").addClass("ui-widget ui-corner-all");

    $("#time").dialog({
        autoOpen: false,
        modal: true,
        title: "Current Time",
        width: 320
    });

});

// Calls the API and returns top 10 results upon search button press
document.getElementById("searchButton").onclick = async function search() {

    // Gets the query from the search bar
    const query = document.getElementById("query").value.trim();
    if (!query) return; // Nothing happens if empty

    // Builds the API request URL
    const url = new URL("https://customsearch.googleapis.com/customsearch/v1");

    url.searchParams.set("key", "AIzaSyBupZ4KG4ZQRx2lMCEBmo8Xklb9nWBOP9A");     // API Key
    url.searchParams.set("cx", "a302a98da8b0b4330");                            // Search Engine ID
    url.searchParams.set("q", query);                                           // Query
    url.searchParams.set("num", 10);                                            // Gets the top 10 results
    url.searchParams.set("start", 1);                                           // Starts at result 1

    try {

        const res = await fetch(url);   // Makes the API request
        const data = await res.json();  // JSON response

        // Gets container that contains the results
        const container = document.getElementById("searchResults");
        container.style.display = "block"; // Makes it unhidden
        container.innerHTML = "";          // Clears old results

        // Shows message if no results are returned
        if (!data.items || data.items.length === 0) {
            container.innerHTML = "<p>No results found.</p>";
            return;
        }

        // Loops through and creates a container for each 
        data.items.forEach(item => {

            // Creates a child div for each result
            const div = document.createElement("div");
            div.classList.add("result-card");

            // formats each result into required format which shows title, hyperlink, summary, etc.
            div.innerHTML =
                "<div class=\"url\">" + item.displayLink + "</div>" +
                "<h3><a href=\"" + item.link + "\" target=\"_blank\">" + item.title + "</a></h3>" +
                "<p>" + item.snippet + "</p>";

            //adds child div to the main searchResults div
            container.appendChild(div);
        });
    } catch (err) {

        // Overall error
        console.error(err);
        document.getElementById("searchResults").innerHTML =
            "<p style=\"color:red;\">Error: " + err.message + "</p>";
    }
};

// Creates an array that contains the file locations for each background
const backgroundImages = ["backgroundImages/background1.jpg",
                          "backgroundImages/background2.jpg",
                          "backgroundImages/background3.jpg",
                          "backgroundImages/background4.jpg",
                          "backgroundImages/background5.jpg",
                          "backgroundImages/background6.jpg"];

// Starts the iterator at 0
let backgroundIt = 0;

// Takes a click on the title and cycles through the array causing the background to change
document.getElementById("Title").onclick = function backgroundCycle() {

    backgroundIt = (backgroundIt + 1) % backgroundImages.length;
    document.body.style.backgroundImage = "url('" + backgroundImages[backgroundIt] + "')";

};

// Causes the "Current Time" button to show you the current time in a jQueryUI dialog box
document.getElementById("currentTimeButton").onclick = function showTime() {

    var currentTime = new Date();

    // Gets individual hours and minutes from the currentTime variable
    var hours = currentTime.getHours();
    var minutes = currentTime.getMinutes();

    // Determines AM or PM
    if (hours >= 12) {

        var ampm = "PM";

    }
    else {

        var ampm = "AM";

    }

    // Converts the time format into 12hr rather than 24hr
    hours = hours % 12;
    if (hours === 0) {

        hours = 12;

    }

    // Adds a "0" before the hour/minute if single digit to follow HH:MM requirement
    if (minutes < 10) {

        minutes = "0" + minutes;

    }

    if (hours < 10) {

        hours = "0" + hours;

    }

    // Formats the time string
    var formattedTime = hours + ":" + minutes + " " + ampm;

    // Creates the jQueryUI dialog box
    $("#time").html("<p style='margin:0; font-size:1.2rem;'>Current Time: " + formattedTime + "</p>");
    $("#time").dialog("open");
};

// Implements the "I'm Feeling Lucky" button by returning only the first result from the API
document.getElementById("feelingLuckyButton").onclick = async function () {

    // Gets the query from the search bar
    var query = document.getElementById("query").value.trim();
    if (!query) return; // Does nothing if search bar is empty

    // Builds the API request (SAME AS SEARCH)
    var url = new URL("https://customsearch.googleapis.com/customsearch/v1");
    url.searchParams.set("key", "AIzaSyBupZ4KG4ZQRx2lMCEBmo8Xklb9nWBOP9A");
    url.searchParams.set("cx", "a302a98da8b0b4330");
    url.searchParams.set("q", query);
    url.searchParams.set("num", 1);     // Requests only one result
    url.searchParams.set("start", 1);

    try {

        var res = await fetch(url);     // Makes the API request
        var data = await res.json();    // JSON response

        // Navigates to the first result
        var first = data.items && data.items.length > 0 ? data.items[0].link : null;

        // Opens the window if there is a result
        if (first) {

            var win = window.open("about:blank", "_blank");
            if (win) {
                win.location.href = first;
            } else {
                window.location.href = first;
            }
            
        // Otherwise says "No results found."
        } else {

            var out = document.getElementById("searchResults");

            if (out) {
                out.style.display = "block";
                out.innerHTML = "<p>No results found.</p>";
            }
        }

    } catch (err) {
        console.error(err);
        var outErr = document.getElementById("searchResults");
        if (outErr) {
            outErr.style.display = "block";
            outErr.innerHTML = "<p style='color:red;'>Error: " + err.message + "</p>";
        }
    }
};